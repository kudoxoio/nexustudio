
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const proyectos = [
  { n:'01 / 05', cat:'Diseño Web', title:'Aurora Labs', year:'2024' },
  { n:'02 / 05', cat:'Branding', title:'Monolith', year:'2024' },
  { n:'03 / 05', cat:'Logotipo', title:'Vertex Mark', year:'2023' },
  { n:'04 / 05', cat:'Redes Sociales', title:'Halo Social', year:'2024' },
  { n:'05 / 05', cat:'Motion & Arte', title:'Kinetic', year:'2023' },
];

export default function Trabajos(){
  const ref=useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset:["start start","end end"] });
  const x = useTransform(scrollYProgress, [0,1], ["0%","-65%"]);
  return (
    <section ref={ref} id="trabajos" className="h-[400vh] relative bg-[#050505]">
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-8 overflow-hidden">
        <div className="max-w-[1600px] mx-auto w-full flex justify-between items-end mb-10">
          <div><p className="text-white/40 text-[11px] tracking-widest">• TRABAJOS</p><h2 className="text-white text-4xl md:text-5xl font-bold mt-2">Proyectos seleccionados</h2></div>
          <p className="text-white/40 text-sm hidden md:block">Desplaza para recorrer →</p>
        </div>
        <motion.div style={{x}} className="flex gap-6 w-max pr-[15vw]">
          {proyectos.map((p)=>(
            <div key={p.title} className="w-[28vw] min-w-[340px] h-[68vh] bg-[#1A1A1A] rounded-[20px] overflow-hidden relative group hover:scale-[1.02] transition-transform duration-500">
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white text-black text-[11px] font-medium">{p.n}</div>
              <div className="w-full h-[80%] bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center text-white/10 text-6xl">{p.title[0]}</div>
              <div className="absolute bottom-0 w-full p-5 flex justify-between items-end bg-gradient-to-t from-black/80 to-transparent">
                <div><p className="text-[#FFA114] text-[11px] tracking-widest">{p.cat}</p><p className="text-white text-xl font-bold">{p.title}</p></div><p className="text-white/40 text-sm">{p.year}</p>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center opacity-0 group-hover:opacity-100"><span className="px-6 py-2 rounded-full bg-white text-black text-sm">Ver proyecto ↗</span></div>
            </div>
          ))}
        </motion.div>
        <div className="max-w-[1600px] mx-auto w-full mt-8 h-[1px] bg-white/10"><motion.div style={{scaleX: scrollYProgress}} className="h-full bg-[#FFA114] origin-left" /></div>
      </div>
    </section>
  )
}
