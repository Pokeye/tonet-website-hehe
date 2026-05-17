export type NavItem = {
  id: string
  label: string
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'featured', label: 'Bouquets' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Love Notes' },
  { id: 'contact', label: 'Contact' },
]

export type Bouquet = {
  name: string
  description: string
  price: string
  variant: 'sakura' | 'peony' | 'rose'
}

export const featuredBouquets: Bouquet[] = [
  {
    name: 'Sakura Whisper',
    description: 'Soft blush petals with airy greenery — a gentle hello.',
    price: '$64',
    variant: 'sakura',
  },
  {
    name: 'Puce Peony Dream',
    description: 'Plush peonies, warm neutrals, and a premium finish.',
    price: '$88',
    variant: 'peony',
  },
  {
    name: 'Rose Latte',
    description: 'Creamy roses with a subtle puce ribbon — cozy & calm.',
    price: '$72',
    variant: 'rose',
  },
]

export type GalleryItem = {
  title: string
  variant: 'sakura' | 'peony' | 'rose'
}

export const galleryItems: GalleryItem[] = [
  { title: 'Morning Wrap', variant: 'sakura' },
  { title: 'Studio Bouquet', variant: 'peony' },
  { title: 'Ribbon Detail', variant: 'rose' },
  { title: 'Soft Showcase', variant: 'sakura' },
  { title: 'Aisle Moment', variant: 'peony' },
  { title: 'Tiny Blooms', variant: 'rose' },
  { title: 'Cafe Counter', variant: 'sakura' },
  { title: 'Hand-tied', variant: 'peony' },
  { title: 'Evening Light', variant: 'rose' },
]

export type Testimonial = {
  name: string
  note: string
  tag: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Mina',
    tag: 'Anniversary',
    note: '“The bouquet felt like a handwritten letter — delicate, warm, and so thoughtfully wrapped.”',
  },
  {
    name: 'Hana',
    tag: 'Home styling',
    note: '“Dreamy colors and premium finishing. kopi has the calmest, most elegant arrangements.”',
  },
  {
    name: 'Sora',
    tag: 'Gift',
    note: '“Everything from the scent to the ribbon was perfect. The petals stayed fresh for days.”',
  },
]
