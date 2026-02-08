import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// تحقق من وجود المتغيرات (للتصحيح)
console.log('🔍 Checking environment variables:');
console.log('URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
console.log('Key:', supabaseKey ? '✅ Set' : '❌ Missing');

if (!supabaseUrl || !supabaseKey) {
  throw new Error(`
    ❌ Missing Supabase environment variables!
    Please check your .env.local file contains:
    
    NEXT_PUBLIC_SUPABASE_URL=your-project-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
    
    Current values:
    URL: ${supabaseUrl || 'NOT SET'}
    KEY: ${supabaseKey ? 'SET (hidden)' : 'NOT SET'}
  `);
}

export const supabase = createClient(supabaseUrl, supabaseKey);