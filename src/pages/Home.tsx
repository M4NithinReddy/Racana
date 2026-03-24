import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import { Page } from '../types';
import { ExplodedView } from '../components/ExplodedView';

interface HomeProps {
  onPageChange: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  const { scrollYProgress } = useScroll();
  const contentOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  return (
    <div className="relative">
      {/* 
        High-End Exploded View Animation 
        Serving as the primary home entry point.
      */}
      <div className="relative h-[300vh]">
        <div className="absolute inset-0">
          <ExplodedView />
        </div>
        
        {/* Overlaid Home Content - Sticky to Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6 text-center pointer-events-none z-20">
          <motion.div 
            style={{ opacity: contentOpacity, y: contentY }}
            className="max-w-5xl pointer-events-auto"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 block text-[10px] font-bold uppercase tracking-[0.6em] text-white/80"
            >
              Architecture & Interior Design
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8 font-serif text-6xl leading-[1.1] md:text-8xl lg:text-9xl text-white"
            >
              Spaces that <br />
              <span className="italic">Breathe.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mx-auto mb-12 max-w-2xl font-serif text-lg text-white/80 md:text-xl"
            >
              Experience the harmony of living architecture where every grain of wood and beam of light is intentional.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center justify-center gap-6 sm:flex-row"
            >
              <button
                onClick={() => onPageChange('portfolio')}
                className="group flex items-center gap-3 rounded-full bg-white text-ink px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] transition-all hover:bg-surface"
              >
                Explore Portfolio <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onPageChange('services')}
                className="rounded-full border border-white/30 bg-white/5 px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                Our Services
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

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
