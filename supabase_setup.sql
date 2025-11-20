-- Create the table if it doesn't exist
create table if not exists todos (
  id uuid default gen_random_uuid() primary key,
  text text not null,
  completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table todos enable row level security;

-- Drop existing policies if any to avoid conflicts
drop policy if exists "Public Access" on todos;
drop policy if exists "Allow public access" on todos;
drop policy if exists "Enable read access for all users" on todos;
drop policy if exists "Enable insert for all users" on todos;
drop policy if exists "Enable update for all users" on todos;
drop policy if exists "Enable delete for all users" on todos;

-- Create a policy that allows anyone to perform any action (SELECT, INSERT, UPDATE, DELETE)
-- This is suitable for a public demo but not for production apps with user data
create policy "Public Access"
on todos
for all
using (true)
with check (true);
