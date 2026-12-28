'use client';
import { useEffect, useRef } from 'react';
import PhotoPot from './PhotoPot';
import { photoFrame, blueAnchor } from '../lib/photoScene';

export default function AnchoredPot({ product }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current, section = el?.parentElement;
    if (!section) return;
    const update = () => {
      const frame = photoFrame(section.clientWidth, section.clientHeight, blueAnchor, .75, .5, .86);
      section.style.setProperty('--scene-position-x', (frame.positionX * 100) + '%');
      section.style.setProperty('--scene-position-y', (frame.positionY * 100) + '%');
      Object.assign(el.style, {
        left: frame.left + 'px', top: frame.top + 'px',
        width: frame.width + 'px', height: frame.height + 'px'
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    return () => { observer.disconnect(); section.style.removeProperty('--scene-position-x'); section.style.removeProperty('--scene-position-y'); };
  }, []);
  return <div className="scene-anchor blue-anchor" ref={ref}>
    <div className="banner-pot scene-pot"><PhotoPot product={{...product, image:'/products/pot-scene.png'}}/></div>
  </div>;
}
