'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Loader } from 'lucide-react';

interface Project {
  id?: string;
  project_name: string;
  description: string;
  author: string;
  group_members: string[];
  year: number;
  semester: number;
  tech_stack: string[];
  github_link: string;
}

interface AdminProjectFormProps {
  editingId: string | null;
  onSuccess: () => void;
}

export default function AdminProjectForm({ editingId, onSuccess }: AdminProjectFormProps) {
  const [project, setProject] = useState<Project>({
    project_name: '',
    description: '',
    author: '',
    group_members: [],
    year: 1,
    semester: 1,
    tech_stack: [],
    github_link: '',
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [groupMemberInput, setGroupMemberInput] = useState('');
  const [techStackInput, setTechStackInput] = useState('');

  useEffect(() => {
    if (editingId) {
      fetchProject();
    }
  }, [editingId]);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects?id=${editingId}`);
      if (!response.ok) throw new Error('Failed to fetch project');
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setProject(data[0]);
      }
    } catch (err) {
      setError('Failed to fetch project details');
    }
  };

  const addGroupMember = () => {
    if (groupMemberInput.trim() && !project.group_members.includes(groupMemberInput.trim())) {
      setProject({
        ...project,
        group_members: [...project.group_members, groupMemberInput.trim()],
      });
      setGroupMemberInput('');
    }
  };

  const removeGroupMember = (member: string) => {
    setProject({
      ...project,
      group_members: project.group_members.filter(m => m !== member),
    });
  };

  const addTechStack = () => {
    if (techStackInput.trim() && !project.tech_stack.includes(techStackInput.trim())) {
      setProject({
        ...project,
        tech_stack: [...project.tech_stack, techStackInput.trim()],
      });
      setTechStackInput('');
    }
  };

  const removeTechStack = (tech: string) => {
    setProject({
      ...project,
      tech_stack: project.tech_stack.filter(t => t !== tech),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const method = editingId ? 'PUT' : 'POST';
      const endpoint = '/api/projects';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingId ? { ...project, id: editingId } : project),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save project');
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save project');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{editingId ? 'Edit Project' : 'Add New Project'}</CardTitle>
        <CardDescription>
          Fill in the project details below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="flex gap-3 rounded-lg bg-red-500/10 p-4 border border-red-500/30">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-500">{error}</p>
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Project Name *</label>
              <Input
                type="text"
                required
                value={project.project_name}
                onChange={(e) => setProject({ ...project, project_name: e.target.value })}
                placeholder="e.g., Student Management System"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Author *</label>
              <Input
                type="text"
                required
                value={project.author}
                onChange={(e) => setProject({ ...project, author: e.target.value })}
                placeholder="e.g., John Doe"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Description</label>
            <textarea
              value={project.description}
              onChange={(e) => setProject({ ...project, description: e.target.value })}
              placeholder="Brief description of the project"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              disabled={isLoading}
            />
          </div>

          {/* Year and Semester */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Year (1-5) *</label>
              <Input
                type="number"
                required
                min="1"
                max="5"
                value={project.year}
                onChange={(e) => setProject({ ...project, year: parseInt(e.target.value) })}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Semester (1-10) *</label>
              <Input
                type="number"
                required
                min="1"
                max="10"
                value={project.semester}
                onChange={(e) => setProject({ ...project, semester: parseInt(e.target.value) })}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* GitHub Link */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">GitHub Link</label>
            <Input
              type="url"
              value={project.github_link}
              onChange={(e) => setProject({ ...project, github_link: e.target.value })}
              placeholder="https://github.com/..."
              disabled={isLoading}
            />
          </div>

          {/* Group Members */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Group Members</label>
            <div className="flex gap-2">
              <Input
                type="text"
                value={groupMemberInput}
                onChange={(e) => setGroupMemberInput(e.target.value)}
                placeholder="Enter member name"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addGroupMember();
                  }
                }}
                disabled={isLoading}
              />
              <Button
                type="button"
                onClick={addGroupMember}
                variant="outline"
                disabled={isLoading}
              >
                Add
              </Button>
            </div>
            {project.group_members.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {project.group_members.map((member) => (
                  <div
                    key={member}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {member}
                    <button
                      type="button"
                      onClick={() => removeGroupMember(member)}
                      className="hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Tech Stack</label>
            <div className="flex gap-2">
              <Input
                type="text"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
                placeholder="e.g., React, Node.js, PostgreSQL"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTechStack();
                  }
                }}
                disabled={isLoading}
              />
              <Button
                type="button"
                onClick={addTechStack}
                variant="outline"
                disabled={isLoading}
              >
                Add
              </Button>
            </div>
            {project.tech_stack.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech_stack.map((tech) => (
                  <div
                    key={tech}
                    className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTechStack(tech)}
                      className="hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              {editingId ? 'Update Project' : 'Create Project'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
