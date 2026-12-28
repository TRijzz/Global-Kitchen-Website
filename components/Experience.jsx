'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import PhotoPot from './PhotoPot';
import AnchoredPot from './AnchoredPot';
import { products } from '../lib/catalog';

export function Brand({ light = false }) {
  return <Link href="/" className={'brand '+(light?'light':'')} aria-label="Global Kitchen Center home">
    <span className="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24 H39 L35 39 Q24 44 13 39Z" fill="currentColor"/><path d="M24 25 Q8 20 12 8 Q25 9 24 25 M24 25 Q23 8 38 5 Q42 20 24 25" fill="currentColor"/><path d="M10 26 Q24 30 38 26" stroke="#f4e7d3" strokeWidth="2" fill="none"/></svg></span>
    <span>Global Kitchen<small>CENTER</small></span>
  </Link>;
}

export function ProductCard({ product }) {
  return <article className="product-card" data-product-code={product.id}>
    <div className="product-visual">
      <Link href={'/shop/'+product.id} className="product-image" aria-label={'View '+product.name}>
        <PhotoPot product={product}/>
      </Link>
      <span className="product-number">{product.id}</span>
    </div>
    <div className="card-info">
      <div className="card-heading"><Link href={'/shop/'+product.id}>{product.name}</Link><Link className="arrow-circle" href={'/shop/'+product.id} aria-label={'View '+product.name}>↗</Link></div>
      <p>{product.description}</p>
    </div>
  </article>;
}

export default function Experience({ onEnquire }) {
  const stage=useRef(null);
  useEffect(()=>{
    let cleanup, cancelled=false;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    import('./heroMotion').then(({animateHero})=>{
      if(!cancelled && stage.current) cleanup=animateHero(stage.current);
    });
    return ()=>{cancelled=true;cleanup?.()};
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
      </div>
      <div className="hero-pot photo-hero-pot scene-pot"><PhotoPot product={{...products[1],image:"/products/8000-scene.png"}} priority/></div>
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
      <AnchoredPot product={products[3]}/>
    </section>
  </>;
}
