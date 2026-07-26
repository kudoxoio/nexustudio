
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

type Proyecto = { n:string; cat:string; title:string; year:string; img?:string; url?:string };

const proyectos: Proyecto[] = [
  { n:'01 / 05', cat:'Diseño Web', title:'Forge', year:'2024', img:`${import.meta.env.BASE_URL}trabajos/forge.png`, url:'https://kudoxoio.github.io/forge_gym/' },
  { n:'02 / 05', cat:'Diseño Web', title:'Ember & Oak', year:'2024', img:`${import.meta.env.BASE_URL}trabajos/emberoak.png`, url:'https://kudoxoio.github.io/emberoak_resta/' },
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
          {proyectos.map((p)=>{
            const cardCls = "w-[28vw] min-w-[340px] h-[68vh] bg-[#1A1A1A] rounded-[20px] overflow-hidden relative group hover:scale-[1.02] transition-transform duration-500";
            const inner = (
              <>
                <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-white text-black text-[11px] font-medium">{p.n}</div>
                {p.img
                  ? <img src={p.img} alt={p.title} loading="lazy" className="w-full h-[80%] object-cover" />
                  : <div className="w-full h-[80%] bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center text-white/10 text-6xl">{p.title[0]}</div>}
                <div className="absolute bottom-0 w-full p-5 flex justify-between items-end bg-gradient-to-t from-black/80 to-transparent">
                  <div><p className="text-[#FFA114] text-[11px] tracking-widest">{p.cat}</p><p className="text-white text-xl font-bold">{p.title}</p></div><p className="text-white/40 text-sm">{p.year}</p>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center opacity-0 group-hover:opacity-100"><span className="px-6 py-2 rounded-full bg-white text-black text-sm">Ver proyecto ↗</span></div>
              </>
            );
            if (p.url) return <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" className={`block ${cardCls}`}>{inner}</a>;
            return <div key={p.title} className={cardCls}>{inner}</div>;
          })}
        </motion.div>
        <div className="max-w-[1600px] mx-auto w-full mt-8 h-[1px] bg-white/10"><motion.div style={{scaleX: scrollYProgress}} className="h-full bg-[#FFA114] origin-left" /></div>
      </div>
    </section>
  )
}
