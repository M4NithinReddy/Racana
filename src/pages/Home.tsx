import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  onPageChange: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  const { scrollY } = useScroll();
  
  // Parallax effects for the hero
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <div className="relative">
      {/* Full-screen Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-primary">
        {/* Background Image Layer with Motion */}
        <motion.div 
          style={{ y: y1, scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2400" 
            alt="Luxury Living Room" 
            className="h-full w-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-primary/20" />

        {/* Content Layer */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center text-surface">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ opacity }}
            className="max-w-5xl"
          >
            <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.6em] text-secondary">
              Architecture & Interior Design
            </span>
            <h1 className="mb-8 font-serif text-6xl leading-[1.1] md:text-8xl lg:text-9xl">
              Spaces that <br /> 
              <span className="italic">Breathe.</span>
            </h1>
            <p className="mx-auto mb-12 max-w-2xl font-serif text-lg text-surface/70 md:text-xl">
              Experience the harmony of living architecture where every grain of wood and beam of light is intentional.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <button 
                onClick={() => onPageChange('portfolio')}
                className="group flex items-center gap-3 rounded-full bg-secondary px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] text-primary transition-all hover:bg-surface"
              >
                Explore Portfolio <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button 
                onClick={() => onPageChange('services')}
                className="rounded-full border border-surface/30 bg-white/5 px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] text-surface backdrop-blur-md transition-all hover:bg-white/10"
              >
                Our Services
              </button>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-12 flex flex-col items-center gap-4 text-surface/40"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll to Walkthrough</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-12 w-[1px] bg-gradient-to-b from-surface/40 to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* Walkthrough Intro Section */}
      <section className="bg-surface py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-24 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-label">The Experience</span>
              <h2 className="mb-8 font-serif text-5xl leading-tight text-ink md:text-6xl">
                A Journey Through <br /> <span className="italic text-accent">Intentional Design.</span>
              </h2>
              <p className="mb-10 text-lg leading-relaxed text-ink/60">
                We don't just build structures; we curate experiences. Our design philosophy centers on the emotional connection between human and space, utilizing natural materials to ground the modern soul.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-ink/10 pt-10">
                <div>
                  <span className="mb-2 block font-serif text-4xl text-primary">12+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Years of Excellence</span>
                </div>
                <div>
                  <span className="mb-2 block font-serif text-4xl text-primary">150+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Bespoke Projects</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] overflow-hidden rounded-[3rem] shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="Interior Detail" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="bg-primary py-32 px-6 text-surface">
        <div className="mx-auto max-w-7xl text-center">
          <span className="section-label text-secondary">Selected Works</span>
          <h2 className="mb-20 font-serif text-4xl md:text-6xl">Crafting the Extraordinary.</h2>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: 'The Obsidian Atrium', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
              { title: 'Cedar & Silk Retreat', img: 'https://images.unsplash.com/photo-1616594111705-3f513b2e5072?auto=format&fit=crop&q=80&w=800' },
              { title: 'Azure Coast Villa', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
                onClick={() => onPageChange('portfolio')}
              >
                <div className="mb-6 aspect-[3/4] overflow-hidden rounded-2xl">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-serif text-xl">{item.title}</h4>
                <span className="mt-2 block text-[10px] uppercase tracking-widest text-secondary opacity-60">View Project</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
