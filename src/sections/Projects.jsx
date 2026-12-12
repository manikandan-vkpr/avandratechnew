import React, { useMemo, useState } from 'react';
import { FolderOpen } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects.json';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES = [
  'All',
  'Website Development',
  'E-commerce',
  'Web Applications',
  'Digital Marketing',
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { ref, isVisible } = useReveal();

  const filteredProjects = useMemo(() => {
    if (!Array.isArray(projects)) return [];
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#F5F8FC]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionTitle
          eyebrow="Our Projects"
          title="Selected Work & Solution Architectures"
          subtitle="Explore examples of web platforms, e-commerce storefronts, custom applications, and digital marketing frameworks we build."
        />

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0A2540] text-white shadow-sm'
                    : 'bg-white text-[#33475B] border border-slate-200 hover:border-[#0A9BFF] hover:text-[#0A9BFF]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-12 max-w-xl mx-auto rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#0A9BFF]/10 text-[#0A9BFF] flex items-center justify-center mx-auto">
              <FolderOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0A2540]">
              No Projects Listed in This Category Yet
            </h3>
            <p className="mt-2 text-sm text-[#33475B]">
              Project entries can be managed in <code className="text-[#0A2540]">src/data/projects.json</code>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
