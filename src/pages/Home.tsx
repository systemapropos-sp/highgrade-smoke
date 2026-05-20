import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Zap, Truck, ShieldCheck, Leaf } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const featured = products.filter(p => p.badges?.includes('Bestseller')).slice(0, 4);
const newArrivals = products.filter(p => p.badges?.includes('New')).slice(0, 4);

export default function Home() {
  useEffect(() => { const ctx = gsap.context(() => { gsap.fromTo('.hero-anim', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.2 }); gsap.fromTo('.card', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.card-grid', start: 'top 85%' } }); }); return () => ctx.revert(); }, []);
  return (<main>
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0"><img src="/images/hero-vape.jpg" alt="HighGrade" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" /></div>
      <div className="relative z-10 section-container w-full py-28">
        <div className="max-w-2xl">
          <span className="hero-anim label-text text-kush block mb-5">EST. 2019 &mdash; PREMIUM SMOKE SHOP</span>
          <h1 className="hero-anim font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-[0.85]">SMOKE<br /><span className="text-kush">BETTER.</span></h1>
          <p className="hero-anim font-body text-base text-ash mt-6 max-w-md leading-relaxed">Premium vapes, disposables, glass, and CBD. Lab-tested. Fast shipping. Discreet packaging. Elevate your experience.</p>
          <div className="hero-anim flex flex-wrap gap-3 mt-8">
            <Link to="/shop" className="group inline-flex items-center gap-2 px-8 py-4 bg-kush text-black font-display text-base tracking-wider rounded hover:bg-kush-light transition-colors">SHOP NOW <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></Link>
            <Link to="/shop?cat=disposables" className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-display text-base tracking-wider rounded hover:bg-white/5 transition-colors">DISPOSABLES</Link>
          </div>
        </div>
      </div>
    </section>
    <section className="py-12 border-b border-white/5 bg-graphite">
      <div className="section-container"><div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[{icon:Truck,l:'FREE SHIPPING',d:'Orders $50+'},{icon:ShieldCheck,l:'LAB TESTED',d:'All Products'},{icon:Zap,l:'SAME DAY',d:'Local Pickup'},{icon:Leaf,l:'PREMIUM',d:'Curated Brands'}].map(f => (<div key={f.l} className="flex items-center gap-3"><div className="w-10 h-10 flex items-center justify-center rounded-lg bg-kush/10"><f.icon size={18} className="text-kush" /></div><div><p className="font-body text-xs font-bold text-white">{f.l}</p><p className="font-body text-[10px] text-ash">{f.d}</p></div></div>))}
      </div></div>
    </section>
    <section className="card-grid py-16 md:py-24 bg-ink">
      <div className="section-container">
        <div className="flex items-end justify-between mb-8"><div><span className="label-text text-kush block mb-2">Most Popular</span><h2 className="font-display text-4xl md:text-6xl text-white">BESTSELLERS</h2></div><Link to="/shop" className="hidden sm:inline-flex items-center gap-1 font-body text-sm text-ash hover:text-kush transition-colors">View All <ArrowRight size={14} /></Link></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{featured.map(p => (<ProductCard key={p.id} product={p} />))}</div>
      </div>
    </section>
    <section className="py-16 bg-kush"><div className="section-container text-center"><h2 className="font-display text-5xl md:text-7xl text-black leading-[0.85]">20% OFF FIRST ORDER</h2><p className="font-body text-sm text-black/60 mt-3 uppercase tracking-wider font-bold">Code: HIGH20</p><Link to="/shop" className="inline-block mt-6 px-10 py-4 bg-black text-white font-display text-base tracking-wider rounded hover:bg-graphite transition-colors">SHOP NOW</Link></div></section>
    <section className="py-16 md:py-24 bg-ink">
      <div className="section-container">
        <div className="flex items-end justify-between mb-8"><div><span className="label-text text-rust block mb-2">Just Landed</span><h2 className="font-display text-4xl md:text-6xl text-white">NEW DROPS</h2></div><Link to="/shop" className="hidden sm:inline-flex items-center gap-1 font-body text-sm text-ash hover:text-kush transition-colors">View All <ArrowRight size={14} /></Link></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{newArrivals.map(p => (<ProductCard key={p.id} product={p} />))}</div>
      </div>
    </section>
    <section className="py-16 md:py-20 bg-graphite">
      <div className="section-container">
        <h2 className="font-display text-4xl md:text-5xl text-white text-center mb-8">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[{n:'Disposables',img:'/images/vape-01.jpg',f:'disposables'},{n:'Box Mods',img:'/images/vape-02.jpg',f:'mods'},{n:'E-Liquids',img:'/images/vape-03.jpg',f:'e-liquids'},{n:'Glassware',img:'/images/vape-05.jpg',f:'glass'}].map(c => (<Link to={`/shop?cat=${c.f}`} key={c.n} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-ink"><img src={c.img} alt={c.n} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" /><div className="absolute inset-0 flex items-center justify-center"><span className="font-display text-2xl text-white group-hover:text-kush transition-colors tracking-wider">{c.n}</span></div></Link>))}
        </div>
      </div>
    </section>
  </main>);
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const { addItem } = useCart();
  return (<div className="card group bg-graphite rounded-xl overflow-hidden border border-white/5 hover:border-kush/30 transition-all">
    <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
      <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      {product.badges?.map(b => (<span key={b} className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase rounded ${b === 'Sale' ? 'bg-red-500 text-white' : b === 'New' ? 'bg-amber text-black' : 'bg-kush text-black'}`}>{b}</span>))}
      {product.originalPrice && (<span className="absolute top-2 right-2 px-2 py-0.5 bg-red-500/80 text-white text-[10px] font-bold rounded">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>)}
    </Link>
    <div className="p-4">
      <Link to={`/product/${product.id}`}><h3 className="font-body text-sm font-semibold text-white group-hover:text-kush transition-colors truncate">{product.name}</h3></Link>
      <div className="flex items-center gap-1 mt-1"><Star size={12} className="text-amber fill-amber" /><span className="font-body text-xs text-ash">{product.rating} ({product.reviews})</span></div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2"><span className="font-body text-sm font-bold text-kush font-tabular">${product.price.toFixed(2)}</span>{product.originalPrice && <span className="font-body text-xs text-concrete line-through font-tabular">${product.originalPrice.toFixed(2)}</span>}</div>
        <button onClick={() => addItem(product)} className="px-3 py-1.5 bg-kush/10 text-kush font-body text-[11px] font-bold uppercase rounded hover:bg-kush hover:text-black transition-colors">Add</button>
      </div>
    </div>
  </div>);
}
