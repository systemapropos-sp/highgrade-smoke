import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { products, categories } from '@/data/products';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const urlCat = searchParams.get('cat');
  const [cat, setCat] = useState(urlCat || 'all');
  const [sort, setSort] = useState('featured');
  const { addItem } = useCart();
  const filtered = useMemo(() => {
    let r = [...products];
    if (cat !== 'all') r = r.filter(p => p.category === cat);
    if (sort === 'price-low') r.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') r.sort((a, b) => b.price - a.price);
    if (sort === 'rating') r.sort((a, b) => b.rating - a.rating);
    return r;
  }, [cat, sort]);

  return (<main className="bg-ink pt-24 pb-20 min-h-screen">
    <div className="section-container">
      <div className="mb-8"><span className="label-text text-kush block mb-2">Catalog</span><h1 className="font-display text-5xl md:text-7xl text-white">SHOP ALL</h1></div>
      <div className="flex flex-wrap items-center gap-3 mb-8">
        {categories.map(c => (<button key={c.id} onClick={() => setCat(c.id)} className={`px-4 py-2 rounded-lg font-body text-xs font-semibold uppercase tracking-wider transition-colors ${cat === c.id ? 'bg-kush text-black' : 'bg-graphite text-ash hover:text-white'}`}>{c.name}</button>))}
        <div className="ml-auto flex gap-2">{[{v:'featured',l:'Featured'},{v:'price-low',l:'Low Price'},{v:'price-high',l:'High Price'},{v:'rating',l:'Top Rated'}].map(s => (<button key={s.v} onClick={() => setSort(s.v)} className={`px-3 py-2 rounded-lg font-body text-[11px] font-semibold uppercase tracking-wider transition-colors ${sort === s.v ? 'bg-kush text-black' : 'bg-graphite text-ash hover:text-white'}`}>{s.l}</button>))}</div>
      </div>
      <p className="font-body text-xs text-ash uppercase tracking-wider mb-6">{filtered.length} products</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(p => (<div key={p.id} className="group bg-graphite rounded-xl overflow-hidden border border-white/5 hover:border-kush/30 transition-all">
          <Link to={`/product/${p.id}`} className="block relative aspect-square overflow-hidden"><img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {p.badges?.map(b => (<span key={b} className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase rounded ${b === 'Sale' ? 'bg-red-500 text-white' : b === 'New' ? 'bg-amber text-black' : 'bg-kush text-black'}`}>{b}</span>))}
            {p.originalPrice && <span className="absolute top-2 right-2 px-2 py-0.5 bg-red-500/80 text-white text-[10px] font-bold rounded">-{Math.round((1 - p.price / p.originalPrice) * 100)}%</span>}
          </Link>
          <div className="p-4">
            <Link to={`/product/${p.id}`}><h3 className="font-body text-sm font-semibold text-white group-hover:text-kush transition-colors truncate">{p.name}</h3></Link>
            <div className="flex items-center gap-1 mt-1"><Star size={12} className="text-amber fill-amber" /><span className="font-body text-xs text-ash">{p.rating}</span></div>
            <div className="flex items-center justify-between mt-2"><span className="font-body text-sm font-bold text-kush font-tabular">${p.price.toFixed(2)}</span><button onClick={() => addItem(p)} className="px-3 py-1.5 bg-kush/10 text-kush font-body text-[11px] font-bold uppercase rounded hover:bg-kush hover:text-black transition-colors">Add</button></div>
          </div>
        </div>))}
      </div>
    </div>
  </main>);
}
