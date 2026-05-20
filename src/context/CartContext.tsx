import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Product, CartItem } from '@/types';
interface CartCtx { items: CartItem[]; isOpen: boolean; openCart: () => void; closeCart: () => void; addItem: (p: Product) => void; removeItem: (id: string) => void; updateQuantity: (id: string, q: number) => void; totalItems: number; subtotal: number; }
const CartContext = createContext<CartCtx | undefined>(undefined);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]); const [isOpen, setIsOpen] = useState(false);
  const openCart = useCallback(() => setIsOpen(true), []); const closeCart = useCallback(() => setIsOpen(false), []);
  const addItem = useCallback((p: Product) => { setItems(prev => { const e = prev.find(i => i.product.id === p.id); return e ? prev.map(i => i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i) : [...prev, { product: p, quantity: 1 }]; }); setIsOpen(true); }, []);
  const removeItem = useCallback((id: string) => setItems(prev => prev.filter(i => i.product.id !== id)), []);
  const updateQuantity = useCallback((id: string, q: number) => { if (q <= 0) { setItems(prev => prev.filter(i => i.product.id !== id)); return; } setItems(prev => prev.map(i => i.product.id === id ? { ...i, quantity: q } : i)); }, []);
  const totalItems = items.reduce((s, i) => s + i.quantity, 0); const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  return <CartContext.Provider value={{ items, isOpen, openCart, closeCart, addItem, removeItem, updateQuantity, totalItems, subtotal }}>{children}</CartContext.Provider>;
}
export function useCart() { const c = useContext(CartContext); if (!c) throw new Error('useCart must be used within CartProvider'); return c; }
