'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, AlertCircle, CheckCircle, FileText } from 'lucide-react';

export default function AdminCSVImport() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ message: string; count: number } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a valid CSV file');
      setFile(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/import-csv', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      const data = await response.json();
      setSuccess({
        message: data.message,
        count: data.imported,
      });
      setFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Projects from CSV</CardTitle>
        <CardDescription>
          Upload a CSV file to bulk import projects
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpload} className="space-y-6">
          {error && (
            <div className="flex gap-3 rounded-lg bg-red-500/10 p-4 border border-red-500/30">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-500">{error}</p>
            </div>
          )}

          {success && (
            <div className="flex gap-3 rounded-lg bg-green-500/10 p-4 border border-green-500/30">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-900">{success.message}</p>
                <p className="text-xs text-green-800 mt-1">
                  {success.count} project{success.count !== 1 ? 's' : ''} imported successfully
                </p>
              </div>
            </div>
          )}

          {/* CSV Format Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-3">CSV Format Required</h3>
            <p className="text-sm text-blue-800 mb-3">
              Your CSV file must have the following columns (in order):
            </p>
            <div className="bg-white rounded p-3 text-xs font-mono text-blue-900 space-y-1 mb-3">
              <div>project_name, description, author, group_members, year, semester, tech_stack, github_link</div>
              <div className="text-blue-700 text-xs mt-2">Example row:</div>
              <div>
                "E-Commerce System","A full-stack e-commerce platform","John Doe","Jane Smith;Bob Wilson",3,6,"React;Node.js;PostgreSQL","https://github.com/..."
              </div>
            </div>
            <div className="text-xs text-blue-800 space-y-1">
              <p><strong>Notes:</strong></p>
              <ul className="list-disc list-inside ml-2">
                <li>Multiple values (group_members, tech_stack) should be separated by semicolons (;)</li>
                <li>Year must be 1-5, Semester must be 1-10</li>
                <li>project_name and author are required</li>
                <li>Use quotes for text containing commas</li>
              </ul>
            </div>
          </div>

          {/* File Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Select CSV File</label>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-slate-400 transition-colors">
              <div className="text-center">
                <FileText className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                <label className="cursor-pointer">
                  <span className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    Click to select a CSV file
                  </span>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isLoading}
                  />
                </label>
                <p className="text-xs text-slate-500 mt-1">or drag and drop</p>
              </div>
            </div>

            {file && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-600" />
                  <span className="text-sm text-slate-900">{file.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!file || isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2"
          >
            <Upload className="h-4 w-4" />
            {isLoading ? 'Uploading...' : 'Import Projects'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
