export const PHONE = '(215) 383-3100'
export const PHONE_HREF = 'tel:+12153833100'
export const CTA = 'Get My Free Estimate'
export const CTA_HREF = '#estimate'
const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`

export const details = [
  { image: img('detail-pillows'), title: 'Pillows Fluffed and Linens Straightened by the Pure Lush Team' },
  { image: img('detail-surfaces'), title: 'Polished Surfaces, Down to the Fixtures' },
  { image: img('detail-furniture'), title: 'Furniture Set Back the Way You Like It' },
]

export const services = [
  { id: 'recurring', title: 'Recurring Cleaning', form: 'Recurring cleaning', image: img('svc-recurring'), alt: 'Folded white towels on a made bed', description: 'Weekly, every two or three weeks, or monthly. We build the plan around your home and change it when your needs change.' },
  { id: 'deep', title: 'Deep Cleaning', form: 'Deep cleaning', image: img('svc-deep'), alt: 'Gloved hand lifting books from a shelf', description: 'A top to bottom clean for a home that has gone a while without one. It is also a good way to begin a recurring plan.' },
  { id: 'onetime', title: 'One-Time Cleaning', form: 'One-time cleaning', image: img('svc-onetime'), alt: 'Clean plates in a dishwasher', description: 'For the week your in-laws visit, or the month that got away from you.' },
  { id: 'move', title: 'Move-In and Move-Out', form: 'Move-in or move-out', image: img('svc-move'), alt: 'Moving boxes behind an open door', description: 'We get the old place ready to hand over and the new one ready to sleep in.' },
  { id: 'construction', title: 'After Construction', form: 'After construction', image: img('svc-construction'), alt: 'Paint ladder in an empty room', description: 'The remodel is finished and the dust is everywhere. We get the rooms ready to use again.' },
]

export const extras = 'Interior windows, exterior windows, inside the fridge, inside the oven, inside cabinets, laundry, ironing, dishes, carpet cleaning, organization, packing, pressure washing and help with events.'

export const strengths = [
  { title: 'We See Your Home Before We Price It', text: 'We walk through the rooms with you and learn what matters. Your estimate is based on your home.' },
  { title: 'We Know Fine Finishes', text: 'Pure Lush specializes in high-end homes, so the materials that need a lighter hand get one.' },
  { title: 'One Team for Inside and Out', text: 'Ask the company that cleans your home to wash the windows, do the laundry, organize the closets or pressure wash the patio too.' },
]

export const compare = [
  { topic: 'Your Estimate', us: 'Custom, after a walkthrough of your home', them: 'Priced from a form, often before anyone sees the home' },
  { topic: 'Your Plan', us: 'Built around your rooms and schedule, and changed when you need it', them: 'Usually a preset package with add-ons' },
  { topic: 'The Finish', us: 'Pillows fluffed, linens straightened, furniture set back in place', them: 'Usually a standard checklist' },
  { topic: 'Who Comes', us: 'A vetted, trained team that works together', them: 'Often one cleaner assigned by a platform' },
  { topic: 'Who You Talk To', us: 'A local, family run team by phone, text or email', them: 'Often a support center' },
  { topic: 'Products', us: 'Supplies included, with eco-friendly options', them: 'Varies, and some ask you to provide supplies' },
]

export const GOOGLE = 'https://www.google.com/maps/place/Pure+Lush+Cleaning+Co./data=!4m2!3m1!1s0x0:0x4d0f71bf467953be?hl=en'

/* Summaries of public reviews. Swap for the full review text once the client
   confirms permission to publish it. Never edit or invent a review. */
export const THUMBTACK = 'https://www.thumbtack.com/pa/philadelphia/house-cleaning/pure-lush-cleaning-co/service/580682783094669316'

export const reviews = [
  { name: 'C J B', tag: 'Home cleaning', source: 'Google', text: 'A self-described perfectionist whose standards were exceeded, down to the thoughtful extra touches.' },
  { name: 'Jack Beck', tag: 'Returning client', source: 'Google', text: 'A returning client who points to a team that is on time, courteous and proud of the work.' },
  { name: 'Jessica R.', tag: 'Rowhome', source: 'Thumbtack', text: 'Had a 1,500 sq ft rowhome cleaned on short notice by a team of four in about two hours.' },
  { name: 'Victoria Berger', tag: 'Apartment', source: 'Google', text: 'Works from home, and had the apartment cleaned around calls in under two hours.' },
  { name: 'Jahnavi K.', tag: 'Move-out', source: 'Thumbtack', text: 'Was kept posted on arrival time for a move-out clean and received photos when it was done.' },
  { name: 'Ramesh T.', tag: 'Move-out and deep clean', source: 'Thumbtack', text: 'Booked carpet, hardwood and a deep clean, and found the team professional, punctual and responsive.' },
]

export const steps = [
  { title: 'Tell Us About Your Home', text: 'Fill in the short form or call us.' },
  { title: 'Walk Us Through It', text: 'We contact you within one business day to set a time to visit, see the rooms and hear how you like things done.' },
  { title: 'Get Your Custom Estimate', text: 'It arrives by email with the next steps.' },
  { title: 'Come Home to a Clean House', text: 'We send a confirmation before your appointment, and then we get to work.' },
]

export const faqs = [
  { q: 'How Much Does a Cleaning Cost?', a: 'It depends on the size of your home, its condition and how often you would like us to come. We look at your home first so the price fits the work. The estimate is free.' },
  { q: 'Do You Need to Visit Before Giving Me an Estimate?', a: 'Usually, yes. A walkthrough lets us quote accurately and learn what matters to you.' },
  { q: 'How Soon Can You Come?', a: 'We usually book at least two weeks ahead. Openings come up when plans change, so tell us the date you have in mind.' },
  { q: 'Are You Insured?', a: 'Yes. Pure Lush carries liability insurance, and our cleaners are vetted and trained.' },
  { q: 'Do You Bring Your Own Supplies?', a: 'Yes, our teams bring what they need. Eco-friendly products are available too.' },
  { q: 'I Have Pets. Is That Okay?', a: 'Yes, we clean homes with pets. Tell us about them when we talk.' },
]
