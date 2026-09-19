# Backend Setup

MowMatch is prepared to connect to Supabase from the Vite React app.

1. Create a Supabase account and project.
2. In the Supabase project settings, copy the Project URL.
3. Copy the publishable key.
4. Create a local `.env.local` file in the `mowmatch` project root.
5. Add these values:

```text
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

6. Restart the Vite development server after adding or changing environment variables.

Never put the Supabase service-role key in the React frontend.

## Apply the Profiles Migration

1. Open your Supabase project.
2. Open the SQL Editor.
3. Create a new query.
4. Copy the contents of `supabase/migrations/001_create_profiles.sql`.
5. Run the query.
6. Confirm `profiles` appears in the Table Editor.

## Test Authentication

1. Start the Vite app.
2. Visit `/auth-test`.
3. Create a Customer account.
4. Open Supabase Authentication -> Users and confirm the user exists.
5. Open Table Editor -> profiles and confirm the matching profile exists with `role = customer`.
6. Repeat with a Pro account and confirm the matching profile has `role = pro`.
7. If email confirmation is enabled, confirm the account email before testing login.
