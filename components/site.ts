export const SITE = {
  name: 'Te Pishat',
  fullName: 'Restaurant Te Pishat',
  tagline: 'Restaurant familjar',
  bio: 'Restaurant familjar, me çmimet më konkurruese dhe specialitete të përgatitura me shumë përkushtim.',
  address: 'Novolan, Vushtrri',
  country: 'Kosovë',
  phoneDisplay: '049 888 545',
  phoneHref: 'tel:+38349888545',
  email: 'restauranttepishat@gmail.com',
  whatsapp: '38349888545', // international format, no + or spaces
  instagram: 'https://www.instagram.com/tepishatrestaurant/',
  instagramHandle: '@tepishatrestaurant',
  facebook: 'https://www.facebook.com/search/top?q=Restaurant%20Te%20Pishat',
  mapsQuery: 'Restaurant Te Pishat, Novolan, Vushtrri, Kosovo',
}

export const scrollTo = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

/** Opens the reservation form overlay from anywhere on the page. */
export const openBooking = () => window.dispatchEvent(new Event('open-booking'))

/** WhatsApp chat link with an optional pre-filled message. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
