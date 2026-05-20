import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); setFormData({ name: '', email: '', subject: '', message: '' }); };
  return (<main className="bg-ink pt-24 min-h-screen">
    <div className="section-container py-12 max-w-5xl mx-auto">
      <div className="text-center mb-10"><span className="label-text text-kush block mb-3">REACH OUT</span><h1 className="font-display text-5xl md:text-7xl text-white">CONTACT</h1></div>
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-4">
          {[{ icon: MapPin, title: 'Store', desc: '710 High Street\nLos Angeles, CA 90210' }, { icon: Phone, title: 'Phone', desc: '(310) 555-0420' }, { icon: Mail, title: 'Email', desc: 'hello@highgrade.shop' }, { icon: Clock, title: 'Hours', desc: 'Mon-Sat: 10AM - 10PM\nSun: 12PM - 8PM' }].map(i => (<div key={i.title} className="flex gap-3 p-4 bg-graphite rounded-xl border border-white/5"><i.icon size={20} className="text-kush flex-shrink-0 mt-0.5" strokeWidth={1.5} /><div><h3 className="font-body text-sm font-semibold text-white">{i.title}</h3><p className="font-body text-xs text-ash mt-0.5 whitespace-pre-line leading-relaxed">{i.desc}</p></div></div>))}
          <div className="p-4 bg-kush/5 rounded-xl border border-kush/20"><h3 className="font-body text-sm font-semibold text-kush mb-1">Wholesale</h3><p className="font-body text-xs text-ash">wholesale@highgrade.shop</p></div>
        </div>
        <div className="bg-graphite rounded-xl border border-white/5 p-6">
          {sent ? (<div className="text-center py-14"><CheckCircle size={40} className="text-kush mx-auto mb-3" /><h3 className="font-display text-2xl text-white">MESSAGE SENT</h3><p className="font-body text-xs text-ash mt-1">We will hit you back within 24h.</p></div>) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4"><div><label className="label-text text-ash block mb-1.5">Name</label><input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-ink border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-concrete focus:border-kush/50 focus:outline-none transition-colors" placeholder="Your name" /></div><div><label className="label-text text-ash block mb-1.5">Email</label><input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 bg-ink border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-concrete focus:border-kush/50 focus:outline-none transition-colors" placeholder="you@email.com" /></div></div>
              <div><label className="label-text text-ash block mb-1.5">Subject</label><input required value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-3 bg-ink border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-concrete focus:border-kush/50 focus:outline-none transition-colors" placeholder="What's up?" /></div>
              <div><label className="label-text text-ash block mb-1.5">Message</label><textarea required rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 bg-ink border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-concrete focus:border-kush/50 focus:outline-none transition-colors resize-none" placeholder="Tell us..." /></div>
              <button type="submit" className="w-full py-3.5 bg-kush text-black font-display text-base tracking-wider rounded hover:bg-kush-light transition-colors flex items-center justify-center gap-2"><Send size={16} /> SEND</button>
            </form>
          )}
        </div>
      </div>
    </div>
  </main>);
}
