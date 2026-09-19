# Database Schema

The current backend schema has one MowMatch application table connected to Supabase Auth.

```text
auth.users
    |
    | 1-to-1
    v
profiles
```

`auth.users` is managed by Supabase Auth. MowMatch does not create or edit that table directly.

`profiles` contains MowMatch-specific user information:

- `id`: the same UUID as the related Supabase Auth user
- `full_name`: the user's display name
- `phone`: the user's phone number for app use
- `role`: either `customer` or `pro`
- `created_at`: when the profile row was created
- `updated_at`: when the profile row was last updated

`role = customer` represents homeowners/customers. `role = pro` represents lawn-care professionals.

Deleting a Supabase Auth user also deletes the matching profile because `profiles.id` uses `ON DELETE CASCADE`.

For now, Row Level Security allows authenticated users to read and update only their own profile. Role authorization should be hardened before production so normal profile edits cannot be used to grant elevated account permissions.
