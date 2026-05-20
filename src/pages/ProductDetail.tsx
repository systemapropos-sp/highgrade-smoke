import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Truck, ShieldCheck, RotateCcw, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { getProductById, products } from '@/data/products';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>(); const navigate = useNavigate(); const { addItem } = useCart(); const [qty, setQty] = useState(1);
  const product = getProductById(id || '');
  if (!product) return (<main className="bg-ink pt-24 min-h-screen flex items-center justify-center"><div className="text-center"><p className="font-display text-3xl text-white mb-4">NOT FOUND</p><button onClick={() => navigate('/shop')} className="px-6 py-3 bg-kush text-black font-display text-sm tracking-wider rounded hover:bg-kush-light transition-colors">BACK TO SHOP</button></div></main>);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  return (<main className="bg-ink pt-24 pb-20 min-h-screen">
    <div className="section-container">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-body text-sm text-ash hover:text-kush transition-colors mb-6"><ArrowLeft size={16} /> Back</button>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-graphite"><img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.badges?.map(b => <span key={b} className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase rounded ${b === 'Sale' ? 'bg-red-500 text-white' : b === 'New' ? 'bg-amber text-black' : 'bg-kush text-black'}`}>{b}</span>)}
          {discount > 0 && <span className="absolute bottom-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded">{discount}% OFF</span>}
        </div>
        <div>
          <span className="label-text text-kush block mb-2">{product.category}</span>
          <h1 className="font-display text-4xl md:text-6xl text-white leading-[0.9]">{product.name}</h1>
          <div className="flex items-center gap-2 mt-3"><Star size={18} className="text-amber fill-amber" /><span className="font-body text-sm text-ash">{product.rating} ({product.reviews} reviews)</span></div>
          <div className="flex items-center gap-3 mt-4"><span className="font-display text-4xl text-kush font-tabular">${product.price.toFixed(2)}</span>{product.originalPrice && <span className="font-display text-2xl text-concrete line-through font-tabular">${product.originalPrice.toFixed(2)}</span>}</div>
          <p className="font-body text-sm text-ash leading-relaxed mt-5">{product.description}</p>
          {product.nicotine && <div className="mt-3 flex items-center gap-2"><span className="label-text text-ash">Nicotine:</span><span className="font-body text-sm text-white bg-graphite px-2 py-0.5 rounded">{product.nicotine}</span></div>}
          {product.flavor && <div className="mt-2 flex items-center gap-2"><span className="label-text text-ash">Flavor:</span><span className="font-body text-sm text-white bg-graphite px-2 py-0.5 rounded">{product.flavor}</span></div>}
          <div className="flex items-center gap-3 mt-8">
            <div className="flex items-center gap-2 bg-graphite rounded-lg border border-white/10 px-3 py-2"><button onClick={() => setQty(Math.max(1, qty - 1))} className="text-ash hover:text-white"><Minus size={16} /></button><span className="font-body text-sm font-bold w-4 text-center">{qty}</span><button onClick={() => setQty(qty + 1)} className="text-ash hover:text-white"><Plus size={16} /></button></div>
            <button onClick={() => { for (let i = 0; i < qty; i++) addItem(product); }} className="flex-1 py-3.5 bg-kush text-black font-display text-base tracking-wider rounded hover:bg-kush-light transition-colors flex items-center justify-center gap-2"><ShoppingCart size={18} /> ADD TO CART</button>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[{ icon: Truck, l: 'Free Shipping' }, { icon: ShieldCheck, l: 'Lab Tested' }, { icon: RotateCcw, l: '30-Day Returns' }].map(f => (<div key={f.l} className="flex flex-col items-center gap-1.5 p-3 bg-graphite rounded-lg border border-white/5 text-center"><f.icon size={18} className="text-kush" strokeWidth={1.5} /><span className="font-body text-[10px] text-ash">{f.l}</span></div>))}
          </div>
        </div>
      </div>
      {related.length > 0 && (<div className="mt-16"><h2 className="font-display text-3xl text-white mb-6">YOU MIGHT ALSO LIKE</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {related.map(p => (<button key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="group text-left bg-graphite rounded-xl overflow-hidden border border-white/5 hover:border-kush/30 transition-all">
          <div className="relative aspect-square overflow-hidden"><img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
          <div className="p-3"><p className="font-body text-sm font-semibold text-white group-hover:text-kush transition-colors truncate">{p.name}</p><p className="font-body text-sm font-bold text-kush mt-1 font-tabular">${p.price.toFixed(2)}</p></div>
        </button>))}
      </div></div>)}
    </div>
  </main>);
}
