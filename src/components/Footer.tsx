import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function Footer() {
  return (<footer className="bg-graphite border-t border-white/5">
    <div className="section-container py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-3"><Leaf size={16} className="text-kush" /><span className="font-display text-lg tracking-wider text-white">HIGH<span className="text-kush">GRADE</span></span></Link>
          <p className="font-body text-xs text-ash leading-relaxed">Premium smoke shop. Must be 21+.</p>
        </div>
        <div><h4 className="label-text text-kush mb-3">Shop</h4><ul className="space-y-2">{['Disposables','Box Mods','E-Liquids','Glassware','CBD'].map(i => (<li key={i}><Link to="/shop" className="font-body text-xs text-ash hover:text-white transition-colors">{i}</Link></li>))}</ul></div>
        <div><h4 className="label-text text-kush mb-3">Support</h4><ul className="space-y-2">{['Shipping','Returns','FAQ','Age Verify'].map(i => (<li key={i}><Link to="/about" className="font-body text-xs text-ash hover:text-white transition-colors">{i}</Link></li>))}</ul></div>
        <div><h4 className="label-text text-kush mb-3">Company</h4><ul className="space-y-2">{['About','Contact'].map(i => (<li key={i}><Link to={`/${i.toLowerCase()}`} className="font-body text-xs text-ash hover:text-white transition-colors">{i}</Link></li>))}</ul></div>
      </div>
    </div>
    <div className="border-t border-white/5"><div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2"><p className="font-body text-[10px] text-concrete">&copy; 2025 HighGrade. Must be 21+.</p><p className="font-body text-[10px] text-concrete">WARNING: This product contains nicotine.</p></div></div>
  </footer>);
}
