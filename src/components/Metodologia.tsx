
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { n:"01", title:"Descubrimiento", desc:"Escuchamos, investigamos y definimos objetivos, audiencia y alcance antes de empezar." },
  { n:"02", title:"Estrategia", desc:"Traducimos los hallazgos en una dirección clara: posicionamiento, mensaje y prioridades." },
  { n:"03", title:"Concepto & Diseño", desc:"Exploramos caminos visuales y definimos el lenguaje que hará que tu marca destaque." },
  { n:"04", title:"Producción", desc:"Damos vida al sistema: web, identidad, contenido y todos los touchpoints." },
  { n:"05", title:"Lanzamiento & Mejora", desc:"Lanzamos, medimos y optimizamos. Tu marca no termina, evoluciona." },
];

export default function Metodologia(){
  const [active,setActive]=useState(0);
  return (
    <section id="metodologia" className="bg-[#F2EBDA] py-24 px-6 md:px-8">
      <div className="max-w-[1600px] mx-auto">
        <p className="text-[11px] tracking-[0.2em] text-black/70">• METODOLOGÍA</p>
        <h2 className="text-[10vw] md:text-[4vw] font-bold tracking-tight leading-[0.9] mt-4 max-w-2xl text-black">Un mismo proceso para cada proyecto.</h2>
        <p className="text-black/70 max-w-lg mt-4">Web, branding, logo o redes: todo sigue el mismo camino claro, de la primera idea al lanzamiento.</p>

        <div className="relative mt-20 h-[1px] w-full bg-black/20">
          <motion.div className="absolute left-0 top-0 h-full bg-[#C4621A]" animate={{width: `${(active/4)*100}%`}} transition={{duration:0.6, ease:'easeInOut'}} />
          {steps.map((_,i)=>(
            <button key={i} onClick={()=>setActive(i)} className="absolute top-1/2 -translate-y-1/2" style={{left:`${(i/4)*100}%`}}>
              <div className="relative -translate-x-1/2">
                <div className={`rounded-full flex items-center justify-center transition-all duration-500
                  ${i===active ? 'w-9 h-9 border border-[#C4621A] bg-[#F2EBDA] shadow-[0_0_0_6px_rgba(196,98,26,0.12)]' : i<active ? 'w-7 h-7 border border-[#C4621A] bg-[#F2EBDA]' : 'w-7 h-7 border border-black/40 bg-[#F2EBDA]'}`}>
                  <div className={`${i===active ? 'w-3.5 h-3.5 bg-[#C4621A]' : i<active ? 'w-2.5 h-2.5 bg-[#C4621A]' : 'w-2.5 h-2.5 bg-black/40'} rounded-full`} />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-24 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} transition={{duration:0.4}}>
              <div className="flex items-baseline gap-6">
                <span className="text-[30vw] md:text-[12rem] font-black leading-none text-transparent" style={{WebkitTextStroke:'1px rgba(26,26,24,0.35)'}}>{steps[active].n}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="max-w-md">
              <p className="text-[#A04E12] text-[11px] tracking-widest">PASO {active+1} / 5</p>
              <h3 className="text-3xl font-bold mt-2 text-black">{steps[active].title}</h3>
              <p className="text-black/70 mt-3 leading-relaxed">{steps[active].desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
