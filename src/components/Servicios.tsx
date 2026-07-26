
import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const servicios = [
  { id:'01', title:'Diseño Web', cat:'Sitios & experiencias', desc:'Interfaces rápidas, accesibles y memorables que convierten.', img:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600' },
  { id:'02', title:'Branding', cat:'Identidad & estrategia', desc:'Sistemas de marca completos con propósito y personalidad.', img:'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600' },
  { id:'03', title:'Logotipo', cat:'Marca & símbolo', desc:'Marcas atemporales, del boceto al kit final vectorizado.', img:'https://images.unsplash.com/photo-1626785774625-6dd65b279390?w=600' },
  { id:'04', title:'Redes Sociales', cat:'Contenido & comunidad', desc:'Estrategia, contenido y gestión con una línea visual coherente.', img:'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600' },
];

export default function Servicios(){
  const [hovered,setHovered]=useState<number|null>(null);
  const mx=useMotionValue(0); const my=useMotionValue(0);
  const sx=useSpring(mx,{damping:20,stiffness:200}); const sy=useSpring(my,{damping:20,stiffness:200});
  return (
    <section id="servicios" className="bg-[#050505] py-24 px-6 md:px-8 relative" onMouseMove={(e)=>{mx.set(e.clientX); my.set(e.clientY)}}>
      <div className="max-w-[1600px] mx-auto">
        <p className="text-white/40 text-[11px] tracking-widest">• SERVICIOS</p>
        <h2 className="text-white text-4xl md:text-5xl font-bold max-w-xl leading-[0.9] mt-4">Lo que hacemos, de principio a fin.</h2>
        <div className="mt-16 border-b border-white/10">
          {servicios.map((s,i)=>(
            <div key={s.id} onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)} className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-t border-white/10 hover:bg-white/[0.02] transition">
              <div className="flex items-baseline gap-6"><span className="text-white/30 text-xs">{s.id}</span><h3 className="text-[12vw] md:text-[5vw] font-bold tracking-tight leading-none text-white group-hover:text-[#FFA114] transition-colors duration-300">{s.title}</h3></div>
              <div className="flex items-center gap-10 mt-4 md:mt-0"><div className="text-right hidden md:block"><p className="text-white/40 text-xs">{s.cat}</p><p className="text-white/40 text-sm max-w-[24ch]">{s.desc}</p></div><span className="text-white/20 group-hover:text-white transition">↗</span></div>
            </div>
          ))}
        </div>
      </div>
      {hovered!==null && (
        <motion.div style={{x:sx, y:sy}} className="fixed top-0 left-0 w-[320px] h-[220px] rounded-[16px] overflow-hidden pointer-events-none z-50 hidden md:block -translate-x-1/2 -translate-y-1/2">
          <motion.img initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} src={servicios[hovered].img} className="w-full h-full object-cover" />
        </motion.div>
      )}
    </section>
  )
}
