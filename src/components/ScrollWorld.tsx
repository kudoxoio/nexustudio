
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollWorld(){
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const [prog, setProg] = useState(0);

  useEffect(()=>{
    const c = canvasRef.current; if(!c) return; const ctx = c.getContext('2d')!;
    const dpr = window.devicePixelRatio||1;
    const resize=()=>{
      c.width=window.innerWidth*dpr; c.height=window.innerHeight*dpr;
      c.style.width=window.innerWidth+'px'; c.style.height=window.innerHeight+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    resize();
    const parts:any[]=[];
    for(let i=0;i<160;i++){ const col=i%12; const row=Math.floor(i/12); parts.push({col,row, ox:0, oy:0, ang: Math.random()*Math.PI*2})}
    const upd=()=>parts.forEach(p=>{p.ox=window.innerWidth/2+(p.col-6)*22; p.oy=window.innerHeight/2+(p.row-6.5)*22});
    upd();
    let raf:number;
    const loop=()=>{
      const el=outerRef.current; if(!el){raf=requestAnimationFrame(loop); return;}
      const p = Math.min(Math.max(-el.getBoundingClientRect().top/(el.offsetHeight-window.innerHeight),0),1);
      setProg(p);
      ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      parts.forEach(pt=>{
        const x=pt.ox+Math.cos(pt.ang)*p*650*p;
        const y=pt.oy+Math.sin(pt.ang)*p*650*p;
        ctx.fillStyle=p>0.65?'#FFA114':'#D1D0D8';
        ctx.beginPath();
        // @ts-ignore
        if(ctx.roundRect) ctx.roundRect(x,y,16,16,3); else ctx.rect(x,y,16,16);
        ctx.fill();
      });
      raf=requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('resize', ()=>{resize(); upd();});
    return ()=>cancelAnimationFrame(raf);
  },[]);

  const opacityHero = useTransform(scrollYProgress, [0,0.2,0.3], [1,1,0]);
  const opacity1 = useTransform(scrollYProgress, [0.2,0.28,0.42,0.48], [0,1,1,0]);
  const opacity2 = useTransform(scrollYProgress, [0.48,0.56,0.70,0.76], [0,1,1,0]);
  const opacity3 = useTransform(scrollYProgress, [0.76,0.84,1,1], [0,1,1,1]);

  return (
    <div ref={outerRef} id="scrollworld" className="h-[400vh] relative bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="relative z-10 w-full h-full pointer-events-none">
          <motion.div style={{opacity: opacityHero}} className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <p className="text-[11px] tracking-[0.2em] text-white/40 mb-8">• NEXUSTUDIO</p>
            <h1 className="text-[9vw] md:text-[6vw] font-[800] tracking-[-0.04em] leading-[0.9] text-white/90 max-w-4xl">Creamos marcas<br/>que se mueven.</h1>
            <p className="text-white/40 text-sm mt-6">Desliza para ver la historia tomar forma.</p>
            <div className="absolute bottom-10 right-10 flex items-center gap-3 rotate-90 origin-bottom-right"><span className="text-[10px] tracking-widest text-white/30">SCROLL</span><div className="w-[60px] h-[1px] bg-white/20" /></div>
          </motion.div>
          <motion.div style={{opacity: opacity1}} className="absolute inset-0 flex items-center px-8 md:px-20">
            <div className="max-w-xl"><p className="text-[11px] tracking-widest text-white/40 mb-4">01 — DECONSTRUIR</p><h2 className="text-4xl md:text-6xl font-bold leading-[0.95] text-white/90">Toda marca se desarma antes de entenderse.</h2></div>
          </motion.div>
          <motion.div style={{opacity: opacity2}} className="absolute inset-0 flex items-center justify-end px-8 md:px-20">
            <div className="max-w-xl text-right"><p className="text-[11px] tracking-widest text-white/40 mb-4">02 — REVELAR</p><h2 className="text-4xl md:text-6xl font-bold leading-[0.95] text-white/90">En el espacio entre las piezas, la idea se revela.</h2></div>
          </motion.div>
          <motion.div style={{opacity: opacity3}} className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
            <h2 className="text-5xl md:text-7xl font-bold text-white/90 mb-6">Armemos la tuya.</h2>
            <a href="#contacto" className="pointer-events-auto px-8 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-[#FFA114] transition">Iniciar proyecto →</a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
