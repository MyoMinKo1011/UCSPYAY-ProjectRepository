import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl || '', supabaseServiceKey || '');

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('adminToken')?.value;

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    const text = await file.text();
    const lines = text.split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    // Parse CSV
    const projects = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Handle CSV parsing with quoted fields
      const row = parseCSVLine(line);

      if (row.length < 7) {
        return NextResponse.json(
          { error: `Invalid CSV format at row ${i + 1}. Expected at least 7 columns.` },
          { status: 400 }
        );
      }

      const project = {
        project_name: row[headers.indexOf('project_name')] || '',
        description: row[headers.indexOf('description')] || '',
        author: row[headers.indexOf('author')] || '',
        group_members: parseArray(row[headers.indexOf('group_members')] || ''),
        year: parseInt(row[headers.indexOf('year')] || '0'),
        semester: parseInt(row[headers.indexOf('semester')] || '0'),
        tech_stack: parseArray(row[headers.indexOf('tech_stack')] || ''),
        github_link: row[headers.indexOf('github_link')] || '',
      };

      // Validate required fields
      if (!project.project_name || !project.author) {
        return NextResponse.json(
          { error: `Missing required fields at row ${i + 1}. Project name and author are required.` },
          { status: 400 }
        );
      }

      if (project.year < 1 || project.year > 5) {
        return NextResponse.json(
          { error: `Invalid year at row ${i + 1}. Year must be between 1 and 5.` },
          { status: 400 }
        );
      }

      if (project.semester < 1 || project.semester > 10) {
        return NextResponse.json(
          { error: `Invalid semester at row ${i + 1}. Semester must be between 1 and 10.` },
          { status: 400 }
        );
      }

      projects.push(project);
    }

    if (projects.length === 0) {
      return NextResponse.json(
        { error: 'No valid projects found in CSV' },
        { status: 400 }
      );
    }

    // Insert projects into database
    const { data, error } = await supabase
      .from('projects')
      .insert(projects)
      .select();

    if (error) {
      return NextResponse.json(
        { error: `Database error: ${error.message}` },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: `Successfully imported ${data.length} projects`,
        imported: data.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] CSV import error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function parseCSVLine(line: string): string[] {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

function parseArray(str: string): string[] {
  // Handle formats like "item1;item2;item3" or "[item1, item2]"
  if (!str) return [];
  
  str = str.replace(/^\[/, '').replace(/\]$/, '').trim();
  return str
    .split(/[;,]/)
    .map(item => item.trim())
    .filter(item => item);
}
