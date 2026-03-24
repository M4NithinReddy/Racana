import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { ArrowRight, Quote } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-ink/30 flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-secondary text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
            >
              Est. 2012
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-serif text-surface leading-tight mb-8"
            >
              Living Architecture
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-surface/80 text-lg md:text-xl font-serif max-w-2xl mx-auto leading-relaxed"
            >
              We design spaces that breathe, evolve, and harmonize with the natural world.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <SectionHeader label="Our Philosophy" title="Where Nature Meets Structure" />
            <p className="text-ink/60 text-lg leading-relaxed mb-8">
              At Racana, we believe that architecture should not be an imposition on the landscape, but a continuation of it. Our approach, which we call "Living Architecture," integrates organic materials, natural light, and fluid forms to create environments that nourish the human spirit.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-bold">01</span>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Material Honesty</h4>
                  <p className="text-ink/50 text-sm">We celebrate the raw beauty of stone, wood, and clay in their most authentic forms.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-bold">02</span>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Biophilic Integration</h4>
                  <p className="text-ink/50 text-sm">Every design incorporates living elements to improve air quality and mental well-being.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <img 
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800" 
              alt="Wood Texture" 
              className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl translate-y-12"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800" 
              alt="Stone Detail" 
              className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission/Vision Bento Grid */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Purpose" title="Our Mission & Vision" light />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white/5 border border-white/10 p-12 rounded-3xl">
              <h3 className="text-secondary text-2xl font-serif mb-6">The Mission</h3>
              <p className="text-surface/60 text-xl leading-relaxed">
                To redefine modern luxury as a state of being in harmony with nature. We strive to create sustainable, timeless architecture that serves as a legacy for future generations.
              </p>
            </div>
            <div className="bg-secondary p-12 rounded-3xl flex flex-col justify-between">
              <h3 className="text-primary text-2xl font-serif mb-6">The Vision</h3>
              <p className="text-primary/70 text-lg leading-relaxed">
                A world where every structure contributes to the ecological health of its surroundings.
              </p>
              <div className="mt-8 pt-8 border-t border-primary/10">
                <span className="text-primary font-bold text-4xl font-serif">2030</span>
                <p className="text-primary/50 text-xs uppercase tracking-widest mt-2">Carbon Neutral Goal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center">
        <Quote className="mx-auto text-secondary mb-8" size={48} />
        <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-12 italic">
          "Architecture is the silent language of the earth. We are simply the translators, turning the whispers of nature into the walls of home."
        </h2>
        <div className="flex flex-col items-center">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" 
            alt="Founder" 
            className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-secondary"
            referrerPolicy="no-referrer"
          />
          <span className="font-bold text-ink uppercase tracking-widest text-sm">Julian Racana</span>
          <span className="text-accent text-xs uppercase tracking-widest mt-1">Founder & Lead Architect</span>
        </div>
      </section>

      {/* Materiality Horizontal Scroll */}
      <section className="py-32 overflow-hidden bg-surface">
        <div className="px-6 max-w-7xl mx-auto mb-12">
          <SectionHeader label="Materiality" title="The Soul of Our Designs" />
        </div>
        <div className="flex gap-8 overflow-x-auto px-6 pb-12 hide-scrollbar">
          {[
            { name: 'Reclaimed Oak', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' },
            { name: 'Basalt Stone', img: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=600' },
            { name: 'Hand-fired Clay', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600' },
            { name: 'Brushed Brass', img: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=600' },
            { name: 'Organic Linen', img: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=600' },
          ].map((mat, i) => (
            <div key={i} className="flex-shrink-0 w-80 group cursor-pointer">
              <div className="overflow-hidden rounded-2xl mb-4 aspect-[4/5]">
                <img 
                  src={mat.img} 
                  alt={mat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-serif text-xl">{mat.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif text-surface mb-8">Ready to build your sanctuary?</h2>
            <button className="bg-secondary text-primary px-12 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-surface transition-colors inline-flex items-center gap-3">
              Start Your Journey <ArrowRight size={18} />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
      </section>
    </div>
  );
};
