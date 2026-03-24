import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Filter } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const categories = ['All', 'Living Rooms', 'Bedrooms', 'Kitchens', 'Offices', 'Exteriors'];

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
            >
              Our Work
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl md:text-9xl font-serif text-ink leading-none mb-8"
            >
              Portfolio.
            </motion.h1>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-ink/50 text-lg md:text-xl font-serif max-w-md leading-relaxed mb-4"
          >
            A curated selection of living spaces that redefine the boundaries between nature and architecture.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-40 bg-surface/80 backdrop-blur-md border-y border-ink/5 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-8 hide-scrollbar">
          <div className="flex items-center gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat ? 'text-primary' : 'text-ink/30 hover:text-ink'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="cat-dot" className="w-1 h-1 bg-primary rounded-full mx-auto mt-1" />
                )}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2 text-ink/40">
            <Filter size={14} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Filter Projects</span>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group cursor-pointer ${i % 3 === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className={`relative overflow-hidden rounded-3xl bg-ink/5 ${i % 3 === 0 ? 'aspect-[21/9]' : 'aspect-square'}`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-12">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">
                          {project.category}
                        </span>
                        <h3 className="text-surface text-3xl font-serif">{project.title}</h3>
                      </div>
                      <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center text-primary transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <ArrowUpRight size={24} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 md:hidden">
                  <span className="text-accent text-[10px] uppercase tracking-widest font-bold">{project.category}</span>
                  <h3 className="text-xl font-serif mt-1">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-secondary rounded-[3rem] p-12 md:p-24 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-serif text-primary mb-6 leading-tight">Start Your Journey with Racana.</h2>
            <p className="text-primary/60 text-lg font-serif">Let's create a space that reflects your soul and honors the earth.</p>
          </div>
          <button className="bg-primary text-surface px-12 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-ink transition-colors whitespace-nowrap">
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
};
