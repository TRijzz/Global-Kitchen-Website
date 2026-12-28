'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Garden, { Bloom } from './Garden';
import { products, colors as palette } from '../lib/catalog';
const PotScene = dynamic(() => import('./PotScene'), { ssr: false, loading: () => <div className="canvas-placeholder"/> });

export function Brand({ light = false }) {
  return <Link href="/" className={'brand '+(light?'light':'')} aria-label="Global Kitchen Center home">
    <span className="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24 H39 L35 39 Q24 44 13 39Z" fill="currentColor"/><path d="M24 25 Q8 20 12 8 Q25 9 24 25 M24 25 Q23 8 38 5 Q42 20 24 25" fill="currentColor"/><path d="M10 26 Q24 30 38 26" stroke="#f4e7d3" strokeWidth="2" fill="none"/></svg></span>
    <span>Global Kitchen<small>CENTER</small></span>
  </Link>;
}

export function ProductCard({ product, onEnquire }) {
  const [color, setColor] = useState(product.colors[0]);
  const [chosen, setChosen] = useState(false);
  const [hoverColor, setHoverColor] = useState(null);
  return <article className="product-card">
    <div className="product-visual">
      <Bloom className="card-bloom"/>
      <Link href={'/shop/'+product.id} className="product-image" aria-label={'View '+product.name}>
        {chosen || hoverColor ? <PotScene id={product.id} color={hoverColor || color}/> : <img src={product.image} alt={product.name}/>}
      </Link>
      <span className="product-number">{product.id}</span>
    </div>
    <div className="card-info">
      <div className="card-heading"><Link href={'/shop/'+product.id}>{product.name}</Link><Link className="arrow-circle" href={'/shop/'+product.id} aria-label={'View '+product.name}>↗</Link></div>
      <p>{product.description}</p>
      <div className="swatch-row" aria-label="Product colors">{product.colors.map(c=><button key={c} className={'swatch '+(color===c?'active':'')} style={{'--swatch':palette[c]}} onMouseEnter={()=>setHoverColor(c)} onMouseLeave={()=>setHoverColor(null)} onClick={()=>{setColor(c);setChosen(true)}} aria-label={'Choose '+c} aria-pressed={color===c}/>)}</div>
    </div>
  </article>;
}

export default function Experience({ onEnquire }) {
  const stage = useRef(null);
  useEffect(() => {
    let ctx, cancelled = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([g,s])=>{
      if(cancelled || !stage.current) return;
      const gsap=g.gsap || g.default; gsap.registerPlugin(s.ScrollTrigger);
      ctx=gsap.context(()=>{
        const tl=gsap.timeline({scrollTrigger:{trigger:stage.current,start:'top top+=72',end:'+=850',pin:true,scrub:1, invalidateOnRefresh:true}});
        tl.to('.hero-copy',{opacity:0,y:-35,duration:.25},0)
          .to('.hero-sun',{opacity:0,scale:1.3,duration:.4},0)
          .to('.garden-layer',{opacity:1,filter:'blur(0px)',duration:.65},.15)
          .to('.hero-pot',{x:()=>window.innerWidth>800?-window.innerWidth*.245:0,y:()=>window.innerWidth>800?90:-35,rotate:24,scale:.72,duration:.7},.15)
          .to('.hero-pot',{y:()=>window.innerWidth>800?135:25,rotate:0,scale:.67,duration:.15},.85)
          .fromTo('.landing-bloom',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.15},.85)
          .to('.garden-caption',{opacity:1,duration:.15},.85);
      },stage);
    });
    return ()=>{cancelled=true;ctx?.revert()};
  },[]);
  return <>
    <section className="hero-stage" ref={stage}>
      <div className="sky-cloud cloud-one"/><div className="sky-cloud cloud-two"/><div className="sky-cloud cloud-three"/>
      <div className="garden-layer"><Garden/></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> KATHMANDU · NEPAL</div>
          <h1>A little greener,<br/><em>every day.</em></h1>
          <p>Thoughtful plastic pots for homes, gardens and growing businesses. Discover the Global Kitchen Center collection.</p>
          <div className="hero-badges"><span>✦ &nbsp; Local business</span><span>▦ &nbsp; Wholesale available</span></div>
          <Link href="/shop" className="button primary">Explore products <span>↗</span></Link>
        </div>
        <div className="hero-sun"><span/></div>
        <div className="hero-pot"><PotScene id="8000" color="Terracotta" floating/></div>
        <Bloom className="landing-bloom"/>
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
      <div className="product-grid landing-grid">{products.map(p=><ProductCard key={p.id} product={p} onEnquire={onEnquire}/>)}</div>
    </section>
    <Wholesale onEnquire={onEnquire}/>
  </>;
}

export function Wholesale({ onEnquire }) {
  return <section className="wholesale" id="wholesale">
    <Garden compact/>
    <div className="wholesale-content"><div className="eyebrow">FOR RETAIL PARTNERS</div><h2>Contact us for wholesale supply to retailers</h2><p>Looking to stock our pots? Tell us what your shop needs and let’s talk.</p><button className="button primary" onClick={()=>onEnquire()}>Send enquiry ↗</button></div>
    <div className="banner-pot"><PotScene id="pot" color="Ice blue"/></div>
  </section>;
}
