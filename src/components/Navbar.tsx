import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, Leaf } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { label: 'HOME', href: '/' }, { label: 'SHOP', href: '/shop' },
  { label: 'DISPOSABLES', href: '/shop?cat=disposables' },
  { label: 'E-LIQUIDS', href: '/shop?cat=e-liquids' },
  { label: 'CBD', href: '/shop?cat=cbd' }, { label: 'ABOUT', href: '/about' }, { label: 'CONTACT', href: '/contact' },
];

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { const h = () => setScrolled(window.scrollY > 60); window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h); }, []);
  useEffect(() => setMobileOpen(false), [location]);

  return (<>
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-ink/95 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`}>
      <div className="section-container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Leaf size={20} className="text-kush" strokeWidth={2.5} />
          <span className="font-display text-2xl tracking-wider text-white">HIGH<span className="text-kush">GRADE</span></span>
        </Link>
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map(l => (<Link key={l.label} to={l.href} className={`font-body text-[11px] font-semibold tracking-[0.15em] transition-colors ${location.pathname === l.href.split('?')[0] ? 'text-kush' : 'text-ash hover:text-white'}`}>{l.label}</Link>))}
        </div>
        <div className="flex items-center gap-4">
          <button onClick={openCart} className="relative text-ash hover:text-kush transition-colors">
            <ShoppingCart size={20} strokeWidth={1.5} />
            {totalItems > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-kush text-black text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-ash hover:text-white"><Menu size={22} /></button>
        </div>
      </div>
    </nav>
    {mobileOpen && <div className="fixed inset-0 z-40 bg-ink pt-16 lg:hidden">
      <div className="flex flex-col p-6 gap-0">
        {navLinks.map(l => (<Link key={l.label} to={l.href} className="font-display text-3xl text-ash hover:text-kush transition-colors py-3 border-b border-white/5">{l.label}</Link>))}
      </div>
    </div>}
  </>);
}
