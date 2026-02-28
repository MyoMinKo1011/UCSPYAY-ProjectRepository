'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Edit2, Trash2, AlertCircle, ExternalLink } from 'lucide-react';

interface Project {
  id: string;
  project_name: string;
  description: string;
  author: string;
  group_members: string[];
  year: number;
  semester: number;
  tech_stack: string[];
  github_link: string;
}

interface AdminProjectListProps {
  onEdit: (id: string) => void;
}

export default function AdminProjectList({ onEdit }: AdminProjectListProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('Failed to fetch projects');
      const data = await response.json();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/projects?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete project');

      setProjects(projects.filter(p => p.id !== id));
      setDeleteConfirm(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex gap-3 rounded-lg bg-red-500/10 p-4 border border-red-500/30">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      {projects.length === 0 ? (
        <Card>
          <CardContent className="pt-8 text-center">
            <p className="text-slate-500 mb-4">No projects yet. Create your first project!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">{project.project_name}</h3>
                    <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                  </div>
                  <div className="flex gap-2 ml-4 flex-shrink-0">
                    <Button
                      onClick={() => onEdit(project.id)}
                      size="sm"
                      variant="outline"
                      className="gap-2"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      onClick={() => setDeleteConfirm(project.id)}
                      size="sm"
                      variant="outline"
                      className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>

                {/* Delete Confirmation */}
                {deleteConfirm === project.id && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-red-800 mb-3">Are you sure you want to delete this project?</p>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleDelete(project.id)}
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        Confirm Delete
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirm(null)}
                        size="sm"
                        variant="outline"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Author</p>
                    <p className="text-sm text-slate-900">{project.author}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Year & Semester</p>
                    <p className="text-sm text-slate-900">Year {project.year}, Semester {project.semester}</p>
                  </div>

                  {project.group_members.length > 0 && (
                    <div>
                      <p className="text-xs text-slate-500 font-medium uppercase">Group Members</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.group_members.map((member) => (
                          <span
                            key={member}
                            className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                          >
                            {member}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.tech_stack.length > 0 && (
                    <div>
                      <p className="text-xs text-slate-500 font-medium uppercase">Tech Stack</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.tech_stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* GitHub Link */}
                {project.github_link && (
                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
