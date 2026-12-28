import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { photoFrame, redAnchor } from '../lib/photoScene';
gsap.registerPlugin(ScrollTrigger);

export function animateHero(stage) {
  const frame = () => photoFrame(stage.clientWidth, stage.clientHeight, redAnchor, .53);
  const initial = () => {
    const w=stage.clientWidth, h=stage.clientHeight;
    if (w <= 700) return {left:w*.17,top:h*.49,width:w*.66,height:h*.43};
    const inner=Math.min(w,1500);
    return {left:(w-inner)/2+inner*.54,top:h*.13,width:inner*.37,height:h*.72};
  };
  const ctx=gsap.context(()=>{
    const tl=gsap.timeline({scrollTrigger:{
      trigger:stage,start:'top top+=65',end:'+=750',pin:true,scrub:1,invalidateOnRefresh:true
    }});
    tl.to('.hero-copy',{opacity:0,y:-25,duration:.28},0)
      .to(stage,{'--text-blur':0,duration:.35},0)
      .to('.photo-wash',{opacity:.12,duration:.55},0)
      .to('.terrace-backdrop',{
        filter:'blur(0px) brightness(1)',
        backgroundPositionX:()=>frame().positionX*100+'%',
        backgroundPositionY:()=>frame().positionY*100+'%',
        duration:.7,ease:'none'
      },.05)
      .fromTo('.photo-hero-pot',
        {left:()=>initial().left,top:()=>initial().top,width:()=>initial().width,
         height:()=>initial().height,rotation:-6,rotationY:-8,transformPerspective:1100},
        {left:()=>frame().left,top:()=>frame().top,width:()=>frame().width,
         height:()=>frame().height,rotation:0,rotationY:0,duration:.85,ease:'power1.inOut'},.15)
      .to('.scroll-hint',{opacity:0,duration:.2},.6)
      .to('.garden-caption',{opacity:1,duration:.15},.85);
  },stage);
  return ()=>ctx.revert();
}
