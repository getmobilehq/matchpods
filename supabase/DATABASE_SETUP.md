# MatchPods Database Setup Guide

This guide walks you through setting up the Supabase PostgreSQL database for MatchPods.

---

## Prerequisites

1. **Supabase Account** - Sign up at [supabase.com](https://supabase.com)
2. **Supabase CLI** (optional but recommended) - Install via `npm install -g supabase`

---

## Step 1: Create a New Supabase Project

1. Log in to your Supabase dashboard
2. Click **"New Project"**
3. Fill in:
   - **Name**: MatchPods (or your preferred name)
   - **Database Password**: Choose a strong password (save it securely)
   - **Region**: Select closest to your users
   - **Pricing Plan**: Free tier works for development
4. Click **"Create new project"**
5. Wait for project initialization (takes 1-2 minutes)

---

## Step 2: Get Your API Credentials

Once your project is ready:

1. Go to **Project Settings** → **API**
2. Copy these values:
   - **Project URL** → `SUPABASE_URL`
   - **`anon` `public` key** → `SUPABASE_ANON_KEY`
   - **`service_role` `secret` key** → `SUPABASE_SERVICE_ROLE_KEY`

⚠️ **Important**: The service role key bypasses RLS. Never expose it client-side.

---

## Step 3: Configure Environment Variables

Create a `.env` file in the root of your project:

```bash
cp .env.example .env
```

Update the `.env` file with your credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

---

## Step 4: Run Database Migrations

You have two options:

### Option A: Using Supabase CLI (Recommended)

```bash
# Initialize Supabase in your project (if not already done)
supabase init

# Link to your remote project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

### Option B: Manual SQL Execution

1. Go to your Supabase dashboard
2. Navigate to **SQL Editor**
3. Run each migration file in order:

**Migration 1: Initial Schema**
- Copy content from `supabase/migrations/20250101000001_initial_schema.sql`
- Paste into SQL Editor
- Click **"Run"**

**Migration 2: Triggers & Functions**
- Copy content from `supabase/migrations/20250101000002_triggers_and_functions.sql`
- Paste into SQL Editor
- Click **"Run"**

**Migration 3: Row Level Security**
- Copy content from `supabase/migrations/20250101000003_row_level_security.sql`
- Paste into SQL Editor
- Click **"Run"**

---

## Step 5: Verify Installation

### Check Tables

Go to **Table Editor** in Supabase dashboard. You should see:
- ✅ users
- ✅ compatibility_profiles
- ✅ archetype_assignments
- ✅ matches
- ✅ match_scores
- ✅ pod_sessions
- ✅ pod_feedback
- ✅ safety_checks

### Test Connection

Run this command in your project:

```bash
npm run test-db
```

Or create a simple test script:

```typescript
import { supabase } from './src/config/supabase';

async function testConnection() {
  const { data, error } = await supabase
    .from('users')
    .select('count');

  if (error) {
    console.error('Connection failed:', error);
  } else {
    console.log('✅ Database connected successfully!');
  }
}

testConnection();
```

---

## Step 6: Enable Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider (enabled by default)
3. Optional: Enable **OAuth providers** (Google, GitHub, etc.)
4. Configure **Email Templates** under **Authentication** → **Email Templates**

### Email Template Customization

Customize the following templates to match MatchPods branding:
- Welcome email
- Email confirmation
- Password reset

---

## Step 7: Configure Storage (Optional)

For profile photos and media:

1. Go to **Storage**
2. Create a new bucket: **"profile-photos"**
3. Set bucket to **Public** if photos should be publicly accessible
4. Configure RLS policies:

```sql
-- Allow users to upload their own photos
CREATE POLICY "Users can upload own photos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'profile-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to view photos
CREATE POLICY "Anyone can view photos"
ON storage.objects FOR SELECT
USING (bucket_id = 'profile-photos');
```

---

## Step 8: Set Up Database Backups (Production)

For production deployments:

1. Go to **Project Settings** → **Database**
2. Enable **Daily Backups** (available on Pro plan)
3. Configure **Point-in-Time Recovery** for added safety

---

## Database Schema Overview

### Core Tables

**users** - User profiles (extends auth.users)
- Stores basic profile info (name, age, location, denomination)

**compatibility_profiles** - Questionnaire responses
- 44+ data points for matching algorithm

**archetype_assignments** - Personality archetypes
- Primary + secondary archetype per user

**matches** - Match pairs
- Tracks status, mutual interest, revelation

**match_scores** - Compatibility scores
- 6-pillar scoring system (100-point scale)

**pod_sessions** - Video conversation sessions
- 5 guided pods per match

**pod_feedback** - User feedback after pods
- Ratings, safety checks, sentiment

**safety_checks** - Content monitoring log
- Flagged content for admin review

---

## Row Level Security (RLS)

All tables have RLS enabled. Key policies:

- Users can only see their **own data**
- Users can see data of **matched partners**
- System operations use **service role** to bypass RLS
- Safety checks are **admin-only**

---

## Common Commands

### View database schema
```bash
supabase db dump --schema-only
```

### Export data
```bash
supabase db dump --data-only
```

### Reset database (development only)
```bash
supabase db reset
```

### View logs
```bash
supabase logs db
```

---

## Troubleshooting

### "relation does not exist" error
- Ensure all migrations have been run
- Check **Table Editor** to confirm tables exist

### "permission denied" error
- Check RLS policies
- Verify you're using correct API key (anon vs service role)

### Connection timeout
- Check **Project Settings** → **Database** for connection details
- Verify network/firewall settings

### Migration conflicts
- Use `supabase db reset` in development to start fresh
- Review migration file syntax for SQL errors

---

## Next Steps

Once your database is set up:

1. **Test the API** - Use the repositories to create/read data
2. **Set up authentication** - Register test users
3. **Run the demo** - `npm run demo` should now work with real database
4. **Build the frontend** - Connect React components to Supabase
5. **Deploy** - Use Vercel, Netlify, or your preferred platform

---

## Security Checklist

Before going to production:

- [ ] RLS policies tested and working
- [ ] Service role key is **never** exposed client-side
- [ ] Email confirmation enabled for new users
- [ ] Rate limiting configured (via Supabase settings)
- [ ] Backup strategy in place
- [ ] SSL/TLS connections enforced
- [ ] Database password is strong and secure
- [ ] API keys rotated regularly

---

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)

---

Need help? Check the [MatchPods GitHub Issues](https://github.com/getmobilehq/matchpods/issues) or Supabase support.
