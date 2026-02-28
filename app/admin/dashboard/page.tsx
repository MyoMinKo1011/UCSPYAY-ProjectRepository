'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, LogOut, Upload, Trash2, Edit2, AlertCircle } from 'lucide-react';
import AdminProjectForm from '@/components/admin/admin-project-form';
import AdminProjectList from '@/components/admin/admin-project-list';
import AdminCSVImport from '@/components/admin/admin-csv-import';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'list' | 'create' | 'import'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    // Check if admin is logged in by checking for cookie
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/projects', {
          method: 'GET',
        });
        
        // If we can fetch projects, the admin has a valid session
        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          router.push('/admin/login');
        }
      } catch (err) {
        // Assume not authenticated if request fails
        router.push('/admin/login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
    });
    router.push('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Project Repository Admin</h1>
            <p className="text-slate-600 text-sm mt-1">University of Computer Studies, Pyay</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="gap-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-200">
          <button
            onClick={() => {
              setActiveTab('list');
              setEditingId(null);
            }}
            className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'list'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'create'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'import'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="h-4 w-4" />
            Import CSV
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'list' && (
            <AdminProjectList
              onEdit={(id) => {
                setEditingId(id);
                setActiveTab('create');
              }}
            />
          )}

          {activeTab === 'create' && (
            <AdminProjectForm
              editingId={editingId}
              onSuccess={() => {
                setActiveTab('list');
                setEditingId(null);
              }}
            />
          )}

          {activeTab === 'import' && <AdminCSVImport />}
        </div>
      </div>
    </main>
  );
}
