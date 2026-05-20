export interface Product { id: string; name: string; price: number; originalPrice?: number; image: string; category: string; description: string; nicotine?: string; flavor?: string; rating: number; reviews: number; badges?: string[]; }
export interface CartItem { product: Product; quantity: number; }
