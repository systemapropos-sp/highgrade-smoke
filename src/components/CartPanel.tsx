import { useEffect } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPanel() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCart();
  useEffect(() => { document.body.style.overflow = isOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [isOpen]);
  return (<>
    <div className={`fixed inset-0 z-[99] bg-black/60 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={closeCart} />
    <div className={`fixed top-0 right-0 h-full w-full sm:w-[380px] z-[100] bg-graphite border-l border-white/5 transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between p-5 border-b border-white/5"><h2 className="font-display text-xl text-white">YOUR CART</h2><button onClick={closeCart} className="text-ash hover:text-white"><X size={20} /></button></div>
      <div className="overflow-y-auto p-5" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        {items.length === 0 ? (<div className="text-center py-16"><p className="font-display text-xl text-ash">Cart Empty</p><button onClick={closeCart} className="mt-4 px-6 py-2 bg-kush text-black font-display text-sm tracking-wider rounded hover:bg-kush-light transition-colors">SHOP NOW</button></div>) : (
          <div className="space-y-3">{items.map(i => (<div key={i.product.id} className="flex gap-3 p-3 bg-asphalt rounded-lg">
            <img src={i.product.image} alt={i.product.name} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
            <div className="flex-1 min-w-0"><p className="font-body text-sm font-semibold text-white truncate">{i.product.name}</p><p className="font-body text-sm font-bold text-kush font-tabular">${i.product.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 mt-2"><button onClick={() => updateQuantity(i.product.id, i.quantity - 1)} className="w-6 h-6 flex items-center justify-center rounded bg-graphite hover:bg-concrete transition-colors"><Minus size={12} /></button><span className="font-body text-xs font-medium w-3 text-center">{i.quantity}</span><button onClick={() => updateQuantity(i.product.id, i.quantity + 1)} className="w-6 h-6 flex items-center justify-center rounded bg-graphite hover:bg-concrete transition-colors"><Plus size={12} /></button><button onClick={() => removeItem(i.product.id)} className="ml-auto font-body text-[11px] text-ash hover:text-red-400">Remove</button></div>
            </div>
          </div>))}</div>
        )}
      </div>
      {items.length > 0 && (<div className="absolute bottom-0 left-0 right-0 p-5 bg-graphite border-t border-white/5"><div className="flex justify-between mb-1"><span className="font-body text-sm text-ash">Subtotal</span><span className="font-body text-lg font-bold text-white font-tabular">${subtotal.toFixed(2)}</span></div><button className="w-full mt-3 py-3 bg-kush text-black font-display text-sm tracking-wider rounded hover:bg-kush-light transition-colors">CHECKOUT</button></div>)}
    </div>
  </>);
}
