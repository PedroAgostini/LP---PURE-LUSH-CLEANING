import 'maplibre-gl/dist/maplibre-gl.css'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { useEffect, useRef, useState } from 'react'

maplibregl.setWorkerUrl(workerUrl)

type Box = [[number, number], [number, number]]
type Props = { active: string | null; onPick: (name: string) => void; onReady: () => void; onFail: () => void }
type Feature = { properties: { name: string; state: string }; geometry: { type: string; coordinates: never } }

const ALL: Box = [[-75.7, 39.5], [-74.39, 40.61]]
const wide = () => window.matchMedia('(min-width: 1024px)').matches
// On desktop the glass panel covers the left side, so the counties are framed in the free space.
const padding = () => (wide() ? { left: 500, right: 44, top: 34, bottom: 44 } : { left: 22, right: 22, top: 22, bottom: 56 })

function ringsOf(g: Feature['geometry']): number[][][] {
  const c = g.coordinates as unknown as number[][][] | number[][][][]
  return g.type === 'Polygon' ? [(c as number[][][])[0]] : (c as number[][][][]).map((p) => p[0])
}
function boxOf(g: Feature['geometry']): Box {
  const pts = ringsOf(g).flat()
  const x = pts.map((p) => p[0])
  const y = pts.map((p) => p[1])
  return [[Math.min(...x), Math.min(...y)], [Math.max(...x), Math.max(...y)]]
}

/* Street map from OpenFreeMap (OpenStreetMap data), county lines from the US Census Bureau. */
export default function ServiceMap({ active, onPick, onReady, onFail }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const boxes = useRef<Record<string, Box>>({})
  const tags = useRef<Record<string, HTMLElement>>({})
  const pick = useRef(onPick)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { pick.current = onPick }, [onPick])

  useEffect(() => {
    if (!el.current) return
    let map: maplibregl.Map
    try {
      map = new maplibregl.Map({
        container: el.current,
        style: 'https://tiles.openfreemap.org/styles/positron',
        bounds: ALL,
        fitBoundsOptions: { padding: padding() },
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: { compact: false },
      })
    } catch {
      onFail()
      return
    }
    mapRef.current = map
    let done = false
    const timer = setTimeout(() => { if (!done) onFail() }, 15000)
    map.touchZoomRotate.disableRotation()
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    map.on('load', async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}counties.json`)
        if (!res.ok) throw new Error(String(res.status))
        const { areas, labels } = await res.json()
        for (const l of map.getStyle().layers) {
          if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', '#f1f8f9')
          else if (l.type === 'fill' && /water/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', '#a9dcea')
          else if (l.type === 'line' && /^waterway/.test(l.id)) map.setPaintProperty(l.id, 'line-color', '#a9dcea')
          else if (l.type === 'fill' && /park|wood|landcover/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', '#dff0e6')
          else if (l.type === 'symbol') {
            if (/poi|shield|highway|airport|county|boundary/.test(l.id)) map.setLayoutProperty(l.id, 'visibility', 'none')
            else {
              const tf = map.getLayoutProperty(l.id, 'text-field')
              // The county tag already says Philadelphia.
              if (Array.isArray(tf)) map.setLayoutProperty(l.id, 'text-field', ['case', ['==', ['get', 'name'], 'Philadelphia'], '', tf])
            }
          }
        }
        const first = map.getStyle().layers.find((l: { type: string }) => l.type === 'symbol')?.id
        const holes = (areas.features as Feature[]).flatMap((f) => ringsOf(f.geometry))
        map.addSource('mask', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-100, 20], [-50, 20], [-50, 55], [-100, 55], [-100, 20]], ...holes] } } })
        map.addLayer({ id: 'mask', type: 'fill', source: 'mask', paint: { 'fill-color': '#f1f8f9', 'fill-opacity': 0.45 } }, first)
        const tone: maplibregl.ExpressionSpecification = ['match', ['get', 'state'], 'PA', '#0a7390', '#12907c']
        map.addSource('areas', { type: 'geojson', data: areas, promoteId: 'name' })
        map.addLayer({ id: 'area-fill', type: 'fill', source: 'areas', paint: { 'fill-color': tone, 'fill-opacity': ['case', ['boolean', ['feature-state', 'on'], false], 0.62, 0.3], 'fill-opacity-transition': { duration: 250 } } }, first)
        map.addLayer({ id: 'area-case', type: 'line', source: 'areas', layout: { 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 5 } }, first)
        map.addLayer({ id: 'area-line', type: 'line', source: 'areas', layout: { 'line-join': 'round' }, paint: { 'line-color': tone, 'line-width': ['case', ['boolean', ['feature-state', 'on'], false], 4, 2] } }, first)
        for (const f of areas.features as Feature[]) boxes.current[f.properties.name] = boxOf(f.geometry)
        for (const f of labels.features) {
          const tag = document.createElement('div')
          tag.className = `county-tag ${f.properties.state === 'PA' ? 'is-pa' : 'is-nj'}`
          tag.textContent = f.properties.name
          tags.current[f.properties.name] = tag
          new maplibregl.Marker({ element: tag }).setLngLat(f.geometry.coordinates).addTo(map)
        }
        map.on('click', 'area-fill', (e: maplibregl.MapLayerMouseEvent) => { const n = e.features?.[0]?.properties?.name; if (n) pick.current(n) })
        map.on('mouseenter', 'area-fill', () => { map.getCanvas().style.cursor = 'pointer' })
        map.on('mouseleave', 'area-fill', () => { map.getCanvas().style.cursor = '' })
        done = true
        setLoaded(true)
        onReady()
      } catch {
        onFail()
      }
    })
    return () => { clearTimeout(timer); mapRef.current = null; map.remove() }
  }, [onReady, onFail])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !loaded) return
    for (const n of Object.keys(boxes.current)) {
      map.setFeatureState({ source: 'areas', id: n }, { on: n === active })
      tags.current[n]?.classList.toggle('is-on', n === active)
      tags.current[n]?.classList.toggle('is-off', !!active && n !== active)
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.fitBounds(active ? boxes.current[active] : ALL, { padding: padding(), maxZoom: 10.4, duration: reduce ? 0 : 900 })
  }, [active, loaded])

  return <div ref={el} className="h-full w-full" />
}
