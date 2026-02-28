'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ExternalLink, Users, Code, Calendar } from 'lucide-react';

interface ProjectCardProps {
  project: {
    id: string;
    project_name: string;
    description: string;
    author: string;
    group_members: string[];
    year: number;
    semester: number;
    tech_stack: string[];
    github_link: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const allMembers = [project.author, ...project.group_members];
  const uniqueMembers = [...new Set(allMembers)];

  return (
    <Card className="h-full bg-white border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">
              {project.project_name}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Year {project.year} • Semester {project.semester}
            </p>
          </div>
          {project.github_link && (
            <a
              href={project.github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 p-2 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 transition-colors"
              title="View on GitHub"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col pb-4">
        {/* Description */}
        <p className="text-sm text-slate-600 line-clamp-3 mb-4">
          {project.description || 'No description provided'}
        </p>

        {/* Author */}
        <div className="mb-4 pb-4 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Author</p>
          <p className="text-sm font-medium text-slate-900">{project.author}</p>
        </div>

        {/* Group Members */}
        {project.group_members.length > 0 && (
          <div className="mb-4 pb-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2 flex items-center gap-1">
              <Users className="h-3 w-3" />
              Group Members
            </p>
            <div className="flex flex-wrap gap-2">
              {project.group_members.map(member => (
                <span
                  key={member}
                  className="inline-block bg-blue-50 text-blue-700 px-2.5 py-1 rounded text-xs font-medium"
                >
                  {member}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack */}
        {project.tech_stack.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2 flex items-center gap-1">
              <Code className="h-3 w-3" />
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map(tech => (
                <span
                  key={tech}
                  className="inline-block bg-green-50 text-green-700 px-2.5 py-1 rounded text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>

      {/* GitHub Link */}
      {project.github_link && (
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50">
          <a
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            View on GitHub
          </a>
        </div>
      )}
    </Card>
  );
}
