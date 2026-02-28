import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('[v0] Error: Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function setupDatabase() {
  try {
    // Hash the admin password
    const password = 'ucspyay@123';
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    console.log('[v0] Creating admin table...');
    
    // Create admin table
    const { error: adminTableError } = await supabase.rpc('create_admin_table', {}).catch(() => ({
      error: { message: 'RPC not available, will try direct insert' }
    }));

    console.log('[v0] Creating projects table...');
    
    // Create projects table - try direct insert first to test connection
    const { data: testData, error: testError } = await supabase
      .from('projects')
      .select('count()', { count: 'exact', head: true });

    if (testError && testError.message.includes('does not exist')) {
      console.log('[v0] Tables do not exist yet. Using Supabase dashboard to create them.');
      console.log('[v0] Please ensure the following tables exist in your Supabase project:');
      console.log('[v0] 1. admin table with: username, password_hash');
      console.log('[v0] 2. projects table with required columns');
    }

    // Insert or update admin user
    console.log('[v0] Inserting/updating admin user...');
    const { data, error } = await supabase
      .from('admin')
      .upsert(
        {
          username: 'UCSPYAY',
          password_hash: passwordHash,
        },
        { onConflict: 'username' }
      )
      .select();

    if (error) {
      console.error('[v0] Error with admin user:', error.message);
      // Don't exit, continue
    } else {
      console.log('[v0] Admin user setup completed!');
    }

    console.log('[v0] Admin credentials:');
    console.log('[v0] Username: UCSPYAY');
    console.log('[v0] Password: ucspyay@123');
    console.log('[v0] Password hash: ' + passwordHash);
  } catch (error) {
    console.error('[v0] Database setup error:', error.message);
  }
}

setupDatabase();
