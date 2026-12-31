import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function initStory(){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const steps=$$('[data-stage]'),panels=$$('[data-stage-panel]');
 const desktop=matchMedia('(min-width: 901px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active=-1,context=null,trigger=null;
 function select(i){i=Math.max(0,Math.min(3,i));if(i===active)return;active=i;panels.forEach((p,j)=>p.classList.toggle('active',i===j));steps.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
 function setup(){
  context?.revert();context=null;trigger=null;
  const animate=desktop.matches&&!reduced.matches&&!document.body.classList.contains('reduce-motion');
  if(animate)context=gsap.context(()=>{
   trigger=ScrollTrigger.create({trigger:'.evolution-track',start:'top 20%',end:'bottom 75%',onUpdate:self=>select(Math.round(self.progress*3))});
   $$('.story-section').forEach(section=>{
    const heading=section.querySelector('.story-section-head h2');if(heading)gsap.fromTo(heading,{y:12,opacity:.75},{y:0,opacity:1,scrollTrigger:{trigger:section,start:'top 90%',end:'top 55%',scrub:true}});
   });
  });
  steps.forEach((b,i)=>b.onclick=()=>{if(trigger)window.scrollTo({top:trigger.start+(trigger.end-trigger.start)*i/3,behavior:'smooth'});select(i)});
 }
 desktop.addEventListener('change',setup);reduced.addEventListener('change',setup);window.addEventListener('taipora-motion-change',setup);select(0);setup();
}
