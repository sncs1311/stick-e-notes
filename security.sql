-- Run in the Supabase SQL Editor. Safe to run more than once.

-- 1. Signed-out visitors (the "anon" role) get no access to boards at all.
revoke all on table public.boards from anon;

-- 2. Cap the size of a single canvas so nobody can fill your database.
alter table public.boards drop constraint if exists boards_size;
alter table public.boards add constraint boards_size check (pg_column_size(data) < 4000000);

-- 3. CHECK YOUR SETUP. Expected results are noted beside each query.
-- rowsecurity must be true:
select tablename, rowsecurity from pg_tables where schemaname = 'public' and tablename = 'boards';
-- exactly one policy named "own boards", cmd ALL:
select policyname, cmd, roles, qual from pg_policies where tablename = 'boards';
-- "anon" must NOT appear here:
select grantee, privilege_type from information_schema.role_table_grants where table_schema = 'public' and table_name = 'boards';