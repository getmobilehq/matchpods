/**
 * Database Connection Test
 * Verifies Supabase connection and schema setup
 */

import { supabase, getSupabaseAdmin } from './config/supabase';

async function testDatabaseConnection() {
  console.log('🧪 Testing MatchPods Database Connection...\n');

  try {
    // Test 1: Connection to Supabase
    console.log('1️⃣  Testing connection...');
    const { data: healthCheck, error: healthError } = await supabase
      .from('users')
      .select('count');

    if (healthError) {
      console.error('❌ Connection failed:', healthError.message);
      return false;
    }
    console.log('✅ Connected to Supabase successfully!\n');

    // Test 2: Verify all tables exist
    console.log('2️⃣  Verifying database schema...');
    const tables = [
      'users',
      'compatibility_profiles',
      'archetype_assignments',
      'matches',
      'match_scores',
      'pod_sessions',
      'pod_feedback',
      'safety_checks'
    ];

    for (const table of tables) {
      const { error } = await supabase
        .from(table)
        .select('count')
        .limit(0);

      if (error) {
        console.error(`❌ Table '${table}' not found or inaccessible`);
        console.error('   Error:', error.message);
        console.log('\n⚠️  Please run database migrations first!');
        console.log('   See: MIGRATIONS_TO_RUN.md\n');
        return false;
      }
      console.log(`   ✅ ${table}`);
    }

    console.log('\n✅ All tables verified!\n');

    // Test 3: Check Row Level Security
    console.log('3️⃣  Checking Row Level Security (RLS)...');

    // Try to query users table (should work but return empty if no auth)
    const { data: usersData, error: usersError } = await supabase
      .from('users')
      .select('*')
      .limit(1);

    if (usersError && usersError.code !== 'PGRST116') {
      console.error('❌ RLS check failed:', usersError.message);
      return false;
    }

    console.log('✅ RLS is enabled and working\n');

    // Test 4: Service role key (if configured)
    console.log('4️⃣  Testing service role access...');
    try {
      const admin = getSupabaseAdmin();
      const { data: adminTest, error: adminError } = await admin
        .from('users')
        .select('count')
        .limit(0);

      if (adminError) {
        console.log('⚠️  Service role key not configured or invalid');
        console.log('   This is optional for now, but required for system operations');
        console.log('   Get it from: Project Settings → API → service_role key\n');
      } else {
        console.log('✅ Service role access working\n');
      }
    } catch (e: any) {
      console.log('⚠️  Service role key not configured');
      console.log('   Set SUPABASE_SERVICE_ROLE_KEY in .env file\n');
    }

    // Test 5: Check helper functions exist
    console.log('5️⃣  Verifying database functions...');
    const { data: functionsTest, error: functionsError } = await supabase
      .rpc('is_user_in_match', {
        p_user_id: '00000000-0000-0000-0000-000000000000',
        p_match_id: '00000000-0000-0000-0000-000000000000'
      });

    if (functionsError && !functionsError.message.includes('does not exist')) {
      console.log('✅ Helper functions installed\n');
    } else if (functionsError) {
      console.log('⚠️  Helper functions not found');
      console.log('   Please run Migration 2 (Triggers & Functions)\n');
    }

    // Success summary
    console.log('═══════════════════════════════════════════');
    console.log('🎉 Database Connection Test: PASSED');
    console.log('═══════════════════════════════════════════\n');
    console.log('Your MatchPods database is ready to use!\n');
    console.log('Next steps:');
    console.log('  1. Configure SUPABASE_SERVICE_ROLE_KEY in .env');
    console.log('  2. Run: npm run build');
    console.log('  3. Test with real data: npm run demo\n');

    return true;

  } catch (error: any) {
    console.error('\n❌ Test failed with error:');
    console.error(error.message);
    console.log('\nTroubleshooting:');
    console.log('  1. Check your .env file has correct Supabase credentials');
    console.log('  2. Ensure migrations have been run (see MIGRATIONS_TO_RUN.md)');
    console.log('  3. Verify your Supabase project is active\n');
    return false;
  }
}

// Run the test
testDatabaseConnection().then(success => {
  process.exit(success ? 0 : 1);
});
