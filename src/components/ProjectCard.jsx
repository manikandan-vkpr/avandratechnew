import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const PLACEHOLDER_IMAGE = '/images/projects/project-placeholder.svg';

export default function ProjectCard({ project }) {
  const [imgSrc, setImgSrc] = useState(
    project.image && project.image.trim() ? project.image : PLACEHOLDER_IMAGE
  );

  const hasLiveUrl =
    typeof project.projectUrl === 'string' && project.projectUrl.trim().length > 0;

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-slate-900/6 hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[16/10] bg-[#F5F8FC] overflow-hidden border-b border-slate-100">
        <img
          src={imgSrc}
          alt={`${project.title} — ${project.category}`}
          loading="lazy"
          onError={() => {
            if (imgSrc !== PLACEHOLDER_IMAGE) {
              setImgSrc(PLACEHOLDER_IMAGE);
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#0A2540] shadow-xs border border-slate-200/70">
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#0A2540] group-hover:text-[#0A9BFF] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#33475B] leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F5F8FC] text-[#0A2540] border border-slate-200/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {hasLiveUrl && (
            <div className="mt-5 pt-4 border-t border-slate-100">
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A9BFF] hover:text-[#0A2540] transition-colors"
              >
                <span>View Project</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
