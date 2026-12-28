'use client';
import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { products, colors } from '../lib/catalog';
import { ProductCard } from './Experience';
import { useEnquiry } from './Site';
const PotScene=dynamic(()=>import('./PotScene'),{ssr:false});

export function Shop() {
  const [query,setQuery]=useState(''), [category,setCategory]=useState('All');
  const categories=['All',...new Set(products.map(p=>p.category))];
  const filtered=products.filter(p=>(category==='All'||p.category===category)&&[p.name,p.description,p.id,p.category].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return <main className="shop-page section-wrap"><div className="eyebrow"><span className="eyebrow-dot"/> GLOBAL KITCHEN CENTER</div>
    <h1>Shop the collection<span className="accent">.</span></h1><p className="page-intro">Find a pot for your space or enquire about wholesale supply.</p>
    <div className="shop-controls"><div className="category-list">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <input type="search" placeholder="Search products…" aria-label="Search products" value={query} onChange={e=>setQuery(e.target.value)}/></div>
    <div className="product-grid shop-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>
    {!filtered.length&&<p className="empty">No products match your search. Try another term or category.</p>}
  </main>;
}

export function ProductDetail({id}) {
  const product=products.find(p=>p.id===id);
  const [color,setColor]=useState(product?.colors[0]), [preview,setPreview]=useState(false);
  const enquire=useEnquiry();
  if(!product)return <main className="section-wrap shop-page"><h1>Product not found</h1><Link href="/shop">Back to shop</Link></main>;
  return <main className="detail-page section-wrap">
    <Link className="back-link" href="/shop">← Back to collection</Link>
    <div className="detail-grid"><div className="detail-visual">{preview?<PotScene id={id} color={color} floating/>:<img src={product.image} alt={product.name}/>}</div>
      <div className="detail-copy"><div className="eyebrow">{product.category} · {product.id}</div><h1>{product.name}</h1><p>{product.description}</p>
        <div className="swatch-label">Color · {color}</div><div className="swatch-row">{product.colors.map(c=><button key={c} className={'swatch '+(c===color?'active':'')} style={{'--swatch':colors[c]}} onClick={()=>{setColor(c);setPreview(true)}} aria-label={c} aria-pressed={c===color}/>)}</div>
        <button className="text-button" onClick={()=>setPreview(!preview)}>{preview?'View product photo':'View 3D model'}</button>
        <button className="button primary" onClick={()=>enquire(product)}>Enquire on WhatsApp ↗</button>
        <p className="detail-note">Colors shown in 3D are illustrative. Confirm availability with our team.</p>
      </div>
    </div>
  </main>;
}
