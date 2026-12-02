'use strict';
window.mountVenuePreview = function mountVenuePreview(host, event, accessible) {
  host.dataset.ready='true';
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const choose = (selector) => host.querySelector(selector);
  const shapes = [
    {id:'stage', x:-2.45,z:-3.1,w:4.9,d:1.15,h:.56},
    {id:'audience',x:-4.15,z:-.87,w:3.1,d:.59,h:.27},
    {id:'audience',x:1.05,z:-.87,w:3.1,d:.59,h:.27},
    {id:'audience',x:-4.15,z:1.09,w:3.1,d:.57,h:.27},
    {id:'audience',x:1.05,z:1.09,w:3.1,d:.57,h:.27},
    {id:'entry',x:-.8,z:3.35,w:1.6,d:.55,h:.12}
  ];
  let turn=0,top=false,area='entry';
  const notes={
    entry:accessible?'The sample step-free route runs from the entry through the central aisle. It is not venue certification.':'The model shows a general entrance route. Use Schedule and venue access for the scenario’s step or surface notes.',
    audience:event.kind==='Outdoors'?'Audience blocks represent a fictional gathering or briefing space, not a real outdoor layout.':'Audience blocks illustrate gathering or seating zones. Demo tickets do not reserve a specific seat.',
    stage:event.kind==='Outdoors'?'This is a sample briefing point, not a concert stage or route map.':'This marks the presentation area. The mock layout is not a sightline or distance guarantee.'
  };
  const set=(element,attributes)=>{for(const [key,value] of Object.entries(attributes))element.setAttribute(key,String(value));return element;};
  const element=(tag,attributes={})=>set(document.createElementNS(ns,tag),attributes);
  svg.setAttribute('viewBox','0 0 520 315');
  svg.setAttribute('aria-hidden','true');
  choose('.venue-figure').append(svg);
  function redraw(){
    const azimuth=.63+turn*Math.PI/4, pitch=top?Math.PI/2:.68;
    const c=Math.cos(azimuth),s=Math.sin(azimuth),sp=Math.sin(pitch),cp=Math.cos(pitch),scale=top?24:34;
    const spin=([x,z])=>[c*x-s*z,s*x+c*z];
    const point=([x,z,h=0])=>{
      const [u,v]=spin([x,z]);return [260+scale*u,159+scale*(sp*v-cp*h)];
    };
    const pair=points=>points.map(p=>point(p).map(value=>value.toFixed(1)).join(',')).join(' ');
    const polygon=(points,attrs)=>svg.append(element('polygon',{points:pair(points),...attrs}));
    const line=(points,attrs)=>svg.append(element('polyline',{points:pair(points),fill:'none',...attrs}));
    svg.replaceChildren();
    polygon([[-5,-3.55],[5,-3.55],[5,3.65],[-5,3.65]],{fill:'#f4f7ff',stroke:'#869ac8','stroke-width':1.5});
    for(let i=-4;i<=4;i++)line([[i,-3.55],[i,3.65]],{stroke:'#dbe4f5','stroke-width':.8});
    for(let i=-3;i<=3;i++)line([[-5,i],[5,i]],{stroke:'#dbe4f5','stroke-width':.8});
    const path=[[0,3.54,.06],[0,.41,.06],[-2.75,.41,.06]];
    line(path,{stroke:accessible?'#247e58':'#1648e5','stroke-width':area==='entry'?5:3,'stroke-dasharray':'7 4','stroke-linecap':'round'});
    const faces=[];
    for(const {id,x,z,w,d,h} of shapes){
      const a=[x,z,0],b=[x+w,z,0],cc=[x+w,z+d,0],dd=[x,z+d,0],lift=p=>[p[0],p[1],h];
      const corners=[a,b,cc,dd],up=corners.map(lift);
      if(!top)corners.forEach((p,i)=>{const next=(i+1)%4;faces.push({id,pts:[p,corners[next],up[next],up[i]],shade:1+(i%2)});});
      faces.push({id,pts:up,shade:0});
    }
    const colors={entry:['#d3ebdc','#9cc9b3','#75aa94'],audience:['#b9d0f6','#8aa7db','#6a89ca'],stage:['#f5d28b','#d9ad59','#c38e40']};
    const depth=face=>face.pts.reduce((sum,p)=>sum+spin(p)[1],0)/4;
    faces.sort((a,b)=>depth(a)-depth(b)||b.shade-a.shade).forEach(face=>polygon(face.pts,{fill:colors[face.id][face.shade],stroke:face.id===area?'#123ac3':'#5c6c8e','stroke-width':face.id===area?2.3:1.05}));
    const anchors={entry:[0,3.58,.19],audience:[2.6,1.3,.42],stage:[0,-2.48,.7]};
    for(const [name,coord] of Object.entries(anchors)){
      const [cx,cy]=point(coord);
      svg.append(element('circle',{cx,cy,r:name===area?8:5,fill:name===area?'#1648e5':'#fff',stroke:'#1648e5','stroke-width':2}));
    }
    choose('[data-venue-zone="'+area+'"]').setAttribute('aria-pressed','true');
    host.querySelectorAll('[data-venue-zone]').forEach(button=>{if(button.dataset.venueZone!==area)button.setAttribute('aria-pressed','false');});
    choose('[data-venue-turn="top"]').setAttribute('aria-pressed',String(top));
    choose('.venue-note').textContent=notes[area];
    choose('.venue-view').textContent=top?'Top view':`Oblique view ${(turn+8)%8+1} of 8`;
  }
  function rotate(dir){if(dir==='top'){top=!top;}else{turn=(turn+(dir==='left'?-1:1)+8)%8;top=false;}redraw();}
  host.addEventListener('click',e=>{
    const action=e.target.closest('[data-venue-turn]'),zone=e.target.closest('[data-venue-zone]');
    if(action)rotate(action.dataset.venueTurn);
    if(zone){area=zone.dataset.venueZone;redraw();}
  });
  choose('.venue-figure').addEventListener('keydown',e=>{
    const command={ArrowLeft:'left',ArrowRight:'right',Home:'top'}[e.key];if(command){e.preventDefault();rotate(command);}
  });
  if(host.dataset.venueInline==='true')redraw();
  else host.addEventListener('toggle',()=>{if(host.open&&!svg.childNodes.length)redraw();});
};
