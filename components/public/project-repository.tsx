'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X, ExternalLink, AlertCircle } from 'lucide-react';
import ProjectCard from './project-card';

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

interface Filters {
  search: string;
  year: string;
  semester: string;
  techStack: string;
  author: string;
}

export default function ProjectRepository() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>({
    search: '',
    year: '',
    semester: '',
    techStack: '',
    author: '',
  });

  // Extract unique values for filter dropdowns
  const [uniqueYears, setUniqueYears] = useState<number[]>([]);
  const [uniqueSemesters, setUniqueSemesters] = useState<number[]>([]);
  const [uniqueTechStacks, setUniqueTechStacks] = useState<string[]>([]);

  // Fetch projects on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  // Apply filters when projects or filters change
  useEffect(() => {
    applyFilters();
  }, [projects, filters]);

  // Update dropdown values when projects change
  useEffect(() => {
    if (projects.length > 0) {
      const years = [...new Set(projects.map(p => p.year))].sort();
      const semesters = [...new Set(projects.map(p => p.semester))].sort();
      const techStacks = [
        ...new Set(projects.flatMap(p => p.tech_stack))
      ].sort();

      setUniqueYears(years);
      setUniqueSemesters(semesters);
      setUniqueTechStacks(techStacks);
    }
  }, [projects]);

  const fetchProjects = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('Failed to fetch projects');
      const data = await response.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      setProjects([]);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...projects];

    // Search filter (name and description)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        p =>
          p.project_name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Year filter
    if (filters.year) {
      result = result.filter(p => p.year === parseInt(filters.year));
    }

    // Semester filter
    if (filters.semester) {
      result = result.filter(p => p.semester === parseInt(filters.semester));
    }

    // Tech stack filter
    if (filters.techStack) {
      result = result.filter(p =>
        p.tech_stack.some(t => t.toLowerCase() === filters.techStack.toLowerCase())
      );
    }

    // Author filter (search in author or group members)
    if (filters.author) {
      const authorLower = filters.author.toLowerCase();
      result = result.filter(
        p =>
          p.author.toLowerCase().includes(authorLower) ||
          p.group_members.some(m => m.toLowerCase().includes(authorLower))
      );
    }

    setFilteredProjects(result);
  };

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      year: '',
      semester: '',
      techStack: '',
      author: '',
    });
  };

  const hasActiveFilters =
    filters.search || filters.year || filters.semester || filters.techStack || filters.author;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Project Repository</h1>
          <p className="text-blue-100 text-lg">
            University of Computer Studies, Pyay
          </p>
          <p className="text-blue-100 text-sm mt-2">
            Browse and discover projects completed by students across all semesters
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 flex gap-3 rounded-lg bg-red-500/10 p-4 border border-red-500/30">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Filters Section */}
        <Card className="mb-8 bg-white border-slate-200">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search by project name or description..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="pl-10 border-slate-300"
                />
              </div>

              {/* Filter Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Author Filter */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase block mb-2">
                    Author/Member
                  </label>
                  <Input
                    type="text"
                    placeholder="Search by name..."
                    value={filters.author}
                    onChange={(e) => handleFilterChange('author', e.target.value)}
                    className="border-slate-300 text-sm"
                  />
                </div>

                {/* Year Filter */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase block mb-2">
                    Year
                  </label>
                  <select
                    value={filters.year}
                    onChange={(e) => handleFilterChange('year', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Years</option>
                    {uniqueYears.map(year => (
                      <option key={year} value={year}>
                        Year {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Semester Filter */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase block mb-2">
                    Semester
                  </label>
                  <select
                    value={filters.semester}
                    onChange={(e) => handleFilterChange('semester', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Semesters</option>
                    {uniqueSemesters.map(sem => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tech Stack Filter */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase block mb-2">
                    Tech Stack
                  </label>
                  <select
                    value={filters.techStack}
                    onChange={(e) => handleFilterChange('techStack', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Technologies</option>
                    {uniqueTechStacks.map(tech => (
                      <option key={tech} value={tech}>
                        {tech}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Clear Filters Button */}
              {hasActiveFilters && (
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <X className="h-4 w-4" />
                  Clear All Filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              {isLoading
                ? 'Loading projects...'
                : `${filteredProjects.length} Project${filteredProjects.length !== 1 ? 's' : ''} Found`}
            </h2>
            {hasActiveFilters && filteredProjects.length > 0 && (
              <p className="text-sm text-slate-600 mt-1">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
            )}
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <Card className="bg-white border-slate-200">
              <CardContent className="pt-8 pb-8 text-center">
                <AlertCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {projects.length === 0 ? 'No projects yet' : 'No projects match your filters'}
                </h3>
                <p className="text-slate-600">
                  {projects.length === 0
                    ? 'Projects will appear here once they are added by administrators.'
                    : 'Try adjusting your search or filter criteria.'}
                </p>
                {hasActiveFilters && (
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    className="mt-4"
                  >
                    Clear Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
