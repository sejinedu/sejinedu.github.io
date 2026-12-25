
(()=>{
 if(window.sedobiCaptionPosition||typeof 자막==='undefined')return;
 const layer=document.getElementById('자막층');if(!layer?.parentElement)return;
 window.sedobiCaptionPosition=true;let frame=0,activeRows=null,manual=false;
 function paint(){
  frame=0;const rows=자막.줄들();
  if(rows!==activeRows){activeRows=rows;manual=false;}
  const doc=Object.values(window.자막모음||{}).find(d=>d.줄===rows);
  const percent=doc?.화면?.bottom_percent;
  if(manual||!Number.isFinite(percent)){layer.style.removeProperty('bottom');return;}
  const host=layer.parentElement,w=host.clientWidth,h=host.clientHeight;
  const fh=Math.min(h,w*9/16),y=(h-fh)/2;
  const bottom=y+Math.min(fh*Math.max(0,Math.min(90,percent))/100,Math.max(0,fh-layer.offsetHeight));
  const value=bottom+'px';if(layer.style.bottom!==value)layer.style.bottom=value;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
 new MutationObserver(schedule).observe(layer,{childList:true,subtree:true,characterData:true});
 const resize=new ResizeObserver(schedule);resize.observe(layer);resize.observe(layer.parentElement);
 const change=자막.높이바꾸기;
 if(change)자막.높이바꾸기=function(...args){manual=true;const result=change.apply(this,args);schedule();return result;};
 schedule();
})();
