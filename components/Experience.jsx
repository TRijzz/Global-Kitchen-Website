'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import PhotoPot from './PhotoPot';
import { products, colors as palette } from '../lib/catalog';

export function Brand({ light = false }) {
  return <Link href="/" className={'brand '+(light?'light':'')} aria-label="Global Kitchen Center home">
    <span className="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24 H39 L35 39 Q24 44 13 39Z" fill="currentColor"/><path d="M24 25 Q8 20 12 8 Q25 9 24 25 M24 25 Q23 8 38 5 Q42 20 24 25" fill="currentColor"/><path d="M10 26 Q24 30 38 26" stroke="#f4e7d3" strokeWidth="2" fill="none"/></svg></span>
    <span>Global Kitchen<small>CENTER</small></span>
  </Link>;
}

export function ProductCard({ product }) {
  const [color,setColor]=useState(product.colors[0]);
  return <article className="product-card">
    <div className="product-visual">
      <Link href={'/shop/'+product.id} className="product-image" aria-label={'View '+product.name}>
        <PhotoPot product={product}/>
      </Link>
      <span className="product-number">{product.id}</span>
    </div>
    <div className="card-info">
      <div className="card-heading"><Link href={'/shop/'+product.id}>{product.name}</Link><Link className="arrow-circle" href={'/shop/'+product.id} aria-label={'View '+product.name}>↗</Link></div>
      <p>{product.description}</p>
      <div className="swatch-row" aria-label="Color preference">{product.colors.map(c=><button key={c} className={'swatch '+(color===c?'active':'')} style={{'--swatch':palette[c]}} onClick={()=>setColor(c)} aria-label={'Color preference '+c} aria-pressed={color===c}/>)}</div>
      <span className="color-caption">Preference: {color}</span>
    </div>
  </article>;
}

export default function Experience({ onEnquire }) {
  const stage=useRef(null);
  useEffect(()=>{
    let ctx, cancelled=false;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([g,s])=>{
      if(cancelled||!stage.current)return;
      const gsap=g.gsap||g.default; gsap.registerPlugin(s.ScrollTrigger);
      ctx=gsap.context(()=>{
        const tl=gsap.timeline({scrollTrigger:{trigger:stage.current,start:'top top+=65',end:'+=750',pin:true,scrub:1,invalidateOnRefresh:true}});
        tl.to('.hero-copy',{opacity:0,y:-25,duration:.28},0)
          .to('.photo-wash',{opacity:.12,duration:.55},0)
          .to('.terrace-backdrop',{filter:'blur(0px) brightness(1)',scale:1.025,duration:.7},.05)
          .to('.hero-pot',{x:()=>window.innerWidth>700?-stage.current.clientWidth*.29:0,y:()=>stage.current.clientHeight*(window.innerWidth > 700 ? .14 : .02),rotate:0,rotateY:0,scale:.8,duration:.7,ease:'none'},.15)
          .to('.hero-pot',{y:()=>stage.current.clientHeight*(window.innerWidth > 700 ? .18 : .035),scale:.78,duration:.15,ease:'power2.out'},.85)
          .to('.scroll-hint',{opacity:0,duration:.2},.6)
          .to('.garden-caption',{opacity:1,duration:.15},.85);
      },stage);
    });
    return ()=>{cancelled=true;ctx?.revert()};
  },[]);
  return <>
    <section className="hero-stage photo-stage" ref={stage}>
      <div className="terrace-backdrop" aria-hidden="true"/>
      <div className="photo-wash" aria-hidden="true"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> KATHMANDU · NEPAL</div>
          <h1>A little greener,<br/><em>every day.</em></h1>
          <p>Thoughtful plastic pots for homes, gardens and growing businesses. Discover the Global Kitchen Center collection.</p>
          <div className="hero-badges"><span>✦ &nbsp; Local business</span><span>▦ &nbsp; Wholesale available</span></div>
          <Link href="/shop" className="button primary">Explore products <span>↗</span></Link>
        </div>
        <div className="hero-pot photo-hero-pot"><PhotoPot product={products[1]} priority/></div>
      </div>
      <div className="scroll-hint"><span>↓</span> SCROLL TO EXPLORE</div>
      <div className="garden-caption">A garden in every corner</div>
    </section>
    <section className="story section-wrap" id="story">
      <div className="story-icon">✳</div><div><div className="eyebrow">OUR STORY</div><h2>Made for everyday spaces.</h2></div>
      <p>Based in Kathmandu, Global Kitchen Center brings practical plastic products to households and retailers across Nepal. Explore shapes and finishes for your next planting project.</p>
    </section>
    <section className="collection section-wrap" id="products">
      <div className="section-title"><div><div className="eyebrow"><span className="eyebrow-dot"/> THE COLLECTION</div><h2>Meet the pots<span className="accent">.</span></h2></div><Link className="button outline" href="/shop">View all products ↗</Link></div>
      <div className="product-grid landing-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>
    </section>
    <section className="wholesale photo-wholesale" id="wholesale">
      <div className="wholesale-content"><div className="eyebrow">FOR RETAIL PARTNERS</div><h2>Contact us for wholesale supply to retailers</h2><p>Looking to stock our pots? Tell us what your shop needs and let’s talk.</p><button className="button primary" onClick={()=>onEnquire()}>Send enquiry ↗</button></div>
      <div className="banner-pot"><PhotoPot product={products[3]}/></div>
    </section>
  </>;
}
