import type { ImageMetadata } from 'astro';

// Build-time only (keeps image imports out of the client bundle). Photos: Unsplash, free to use.
const productImages = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*.jpg', { eager: true });
const roomImages = import.meta.glob<{ default: ImageMetadata }>('../assets/rooms/*.jpg', { eager: true });

export const productImage = (slug: string) => productImages[`../assets/products/${slug}.jpg`].default;
export const roomImage = (name: string) => roomImages[`../assets/rooms/${name}.jpg`].default;
