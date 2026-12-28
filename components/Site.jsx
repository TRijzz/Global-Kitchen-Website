'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brand } from './Experience';
import { products, whatsapp } from '../lib/catalog';

const Enquiry = createContext(()=>{});
export const useEnquiry = () => useContext(Enquiry);

function Header() {
  const [menu,setMenu]=useState(false);
  const path=usePathname();
  useEffect(()=>setMenu(false),[path]);
  return <header className="site-header"><div className="header-inner">
    <Brand/>
    <nav className={'nav-pill '+(menu?'open':'')} aria-label="Main navigation">
      <Link onClick={()=>setMenu(false)} href="/#story">Our Story</Link>
      <Link onClick={()=>setMenu(false)} href="/shop">Products</Link>
      <Link onClick={()=>setMenu(false)} href="/#contact">Contact</Link>
    </nav>
    <Link href="/shop" className="button primary header-shop">Shop Now <span>↗</span></Link>
    <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle menu">☰</button>
  </div></header>;
}

function Footer() {
  const phone=process.env.NEXT_PUBLIC_PHONE, email=process.env.NEXT_PUBLIC_EMAIL;
  const map=process.env.NEXT_PUBLIC_MAP_URL || 'https://www.google.com/maps/search/?api=1&query=Kathmandu%2C%20Nepal';
  return <footer id="contact" className="footer"><div className="footer-inner">
    <div className="footer-brand"><Brand light/><p>Practical pots. Happier spaces.</p></div>
    <div><div className="footer-label">EXPLORE</div><div className="footer-links"><Link href="/#story">Our Story</Link><Link href="/shop">Products</Link><Link href="/#wholesale">Wholesale</Link></div></div>
    <div><div className="footer-label">CONTACT</div><p>Kathmandu, Nepal</p>
      {phone && <a href={'tel:'+phone}>{phone}</a>}
      {email && <a href={'mailto:'+email}>{email}</a>}
      <a href={whatsapp('Hello Global Kitchen Center')} target="_blank" rel="noreferrer">WhatsApp ↗</a>
      <a href={map} target="_blank" rel="noreferrer">View map ↗</a>
    </div>
  </div><div className="footer-bottom">© {new Date().getFullYear()} Global Kitchen Center <a className="photo-credit" href="https://www.pexels.com/photo/leaf-plants-pot-roof-946631/">Patio photo by Jimmy Chan on Pexels</a> · <a className="photo-credit" href="https://www.pexels.com/license/">Pexels license</a></div></footer>;
}

function EnquiryModal({ initial, close }) {
  const [form,setForm]=useState({name:'',shop:'',phone:'',product:initial?.name || '',quantity:''});
  useEffect(()=>{
    const key=e=>{if(e.key==='Escape')close()};
    window.addEventListener('keydown',key); return ()=>window.removeEventListener('keydown',key);
  },[close]);
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=e=>{
    e.preventDefault();
    const message='Hello Global Kitchen Center, I would like to enquire.\nName: '+form.name+'\nShop: '+(form.shop||'Individual')+'\nPhone: '+form.phone+'\nProduct: '+form.product+'\nQuantity: '+form.quantity;
    window.open(whatsapp(message),'_blank','noopener,noreferrer');
  };
  return <div className="modal-backdrop" onMouseDown={close}><div className="modal" role="dialog" aria-modal="true" aria-label="Send enquiry" onMouseDown={e=>e.stopPropagation()}>
    <button className="close" onClick={close} aria-label="Close">×</button>
    <div className="eyebrow">LET’S TALK</div><h2>Send an enquiry</h2>
    <p>Fill in your details to prepare a WhatsApp message.</p>
    <form onSubmit={submit}>
      <label>Your name<input autoFocus required name="name" value={form.name} onChange={update}/></label>
      <label>Shop name <small>(optional)</small><input name="shop" value={form.shop} onChange={update}/></label>
      <label>Phone<input type="tel" required name="phone" value={form.phone} onChange={update}/></label>
      <label>Product<select required name="product" value={form.product} onChange={update}><option value="">Select a product</option>{products.map(p=><option key={p.id}>{p.name}</option>)}</select></label>
      <label>Quantity<input required type="number" min="1" name="quantity" value={form.quantity} onChange={update}/></label>
      <button className="button primary" type="submit">Continue to WhatsApp ↗</button>
    </form>
  </div></div>;
}

function Chat() {
  const [open,setOpen]=useState(false), [input,setInput]=useState(''), [messages,setMessages]=useState([]), [busy,setBusy]=useState(false);
  async function send(e) {
    e.preventDefault(); if(!input.trim()||busy)return;
    const question=input.trim(); setInput(''); setMessages(m=>[...m,{role:'user',text:question}]);setBusy(true);
    try {
      const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question})});
      const data=await res.json(); if(!res.ok)throw Error();
      setMessages(m=>[...m,{role:'assistant',text:data.answer}]);
    } catch {setMessages(m=>[...m,{role:'assistant',text:'Please contact us on WhatsApp for help.'}]);}
    finally {setBusy(false);}
  }
  return <div className="chat-wrap">
    {open && <section className="chat-panel" aria-label="Product assistant"><div className="chat-title"><strong>GKC assistant</strong><button onClick={()=>setOpen(false)} aria-label="Close chat">×</button></div>
      <div className="chat-messages"><p>Ask about our pots in English or Nepali.</p>{messages.map((m,i)=><p key={i} className={m.role}>{m.text}</p>)}{busy&&<p>Thinking…</p>}</div>
      <a className="chat-contact" href={whatsapp('Hello Global Kitchen Center')} target="_blank" rel="noreferrer">Contact on WhatsApp ↗</a>
      {process.env.NEXT_PUBLIC_PHONE&&<a className="chat-contact" href={'tel:'+process.env.NEXT_PUBLIC_PHONE}>Call us</a>}
      <form onSubmit={send}><input aria-label="Your question" placeholder="Ask a question…" value={input} onChange={e=>setInput(e.target.value)}/><button aria-label="Send">➜</button></form>
    </section>}
    <button className="chat-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle product assistant">{open?'×':<><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="2"/></svg><span>Ask us</span></>}</button>
  </div>;
}

export default function Site({children}) {
  const [modal,setModal]=useState(null);
  const enquire=p=>setModal({product:p});
  return <Enquiry.Provider value={enquire}><Header/>{children}<Footer/><Chat/>
    {modal&&<EnquiryModal initial={modal.product} close={()=>setModal(null)}/>}
  </Enquiry.Provider>;
}
