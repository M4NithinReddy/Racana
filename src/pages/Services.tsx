import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { SERVICES } from '../constants';
import { ArrowRight, CheckCircle2, Trees, Home, Coffee, Palette, Hammer } from 'lucide-react';

export const Services: React.FC = () => {
  const iconMap: Record<string, any> = {
    'Residential Interiors': Home,
    'Villa Design': Trees,
    'Cafe/Restaurant Interiors': Coffee,
    'Landscape + Indoor Green Design': Palette,
    'Custom Wooden Furniture': Hammer,
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-primary py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
          >
            Our Expertise
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-surface leading-tight mb-8"
          >
            Crafting Spaces Inspired by Nature
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-surface/60 text-lg md:text-xl font-serif max-w-2xl mx-auto leading-relaxed"
          >
            From bespoke furniture to expansive architectural landscapes, we bring the soul of the earth to every project.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.title] || Home;
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl overflow-hidden border border-ink/5 hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-primary group-hover:text-surface transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                  <p className="text-ink/50 text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent group-hover:text-primary transition-colors">
                    Learn More <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Philosophy in Practice - Bento Grid */}
      <section className="bg-surface py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Our Process" title="Philosophy in Practice" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bg-white p-12 rounded-3xl border border-ink/5">
              <h4 className="text-2xl font-serif mb-6">01. Discovery & Site Soul</h4>
              <p className="text-ink/60 leading-relaxed mb-8">
                We begin by listening to the land. Every site has a soul, and our first task is to understand its topography, light patterns, and natural flora. This ensures the architecture feels like it belongs.
              </p>
              <div className="flex flex-wrap gap-4">
                {['Site Analysis', 'Sun Path Mapping', 'Material Sourcing'].map(tag => (
                  <span key={tag} className="px-4 py-2 bg-secondary/10 text-accent text-[10px] uppercase font-bold tracking-widest rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 bg-primary p-12 rounded-3xl text-surface">
              <h4 className="text-2xl font-serif mb-6">02. The Living Blueprint</h4>
              <p className="text-surface/60 text-sm leading-relaxed">
                Our designs are not static. We create blueprints that account for seasonal changes, plant growth, and the natural aging of materials like wood and stone.
              </p>
            </div>
            <div className="md:col-span-4 bg-secondary p-12 rounded-3xl text-primary">
              <h4 className="text-2xl font-serif mb-6">03. Artisanal Craft</h4>
              <p className="text-primary/60 text-sm leading-relaxed">
                We collaborate with local craftsmen to bring the design to life using traditional techniques and sustainable materials.
              </p>
            </div>
            <div className="md:col-span-8 bg-white p-12 rounded-3xl border border-ink/5 flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-serif mb-2">04. Harmonious Handover</h4>
                <p className="text-ink/60 text-sm">Ensuring your new space is ready to evolve with you.</p>
              </div>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-surface">
                <CheckCircle2 size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Have a specific vision in mind?</h2>
          <p className="text-ink/50 text-lg mb-12">
            Whether it's a single room or a full-scale architectural project, we're here to bring your natural sanctuary to life.
          </p>
          <button className="bg-primary text-surface px-12 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-accent transition-colors">
            Book a Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
