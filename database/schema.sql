-- Database Schema for Hard Days

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Habits Table
create table public.habits (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  frequency_days integer[] default '{1,2,3,4,5,6,0}'::integer[], -- 0=Sun, 1=Mon, etc.
  streak integer default 0
);

-- 2. Habit Check-ins Tracker
create table public.habit_checkins (
  id uuid primary key default uuid_generate_v4(),
  habit_id uuid references public.habits(id) on delete cascade not null,
  completed_date date not null,
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(habit_id, completed_date)
);

-- 3. Goals Table
create table public.goals (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  type text not null, -- 'quantitative' | 'qualitative'
  target_value numeric default 100,
  current_value numeric default 0,
  deadline date
);

-- 4. Habit to Goals Mapping (Many to Many)
create table public.goal_habits (
  goal_id uuid references public.goals(id) on delete cascade not null,
  habit_id uuid references public.habits(id) on delete cascade not null,
  primary key (goal_id, habit_id)
);

-- 5. Challenges Table
create table public.challenges (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  duration_days integer not null,
  start_date date not null,
  status text default 'active', -- 'active' | 'failed' | 'completed'
  current_streak integer default 0
);

-- Setup RLS (Bypassing for personal use as requested)
alter table public.habits enable row level security;
alter table public.habit_checkins enable row level security;
alter table public.goals enable row level security;
alter table public.goal_habits enable row level security;
alter table public.challenges enable row level security;

-- Create broad policies since no auth is used for MVP
create policy "Enable all access for all users" on public.habits for all using (true) with check (true);
create policy "Enable all access for all users" on public.habit_checkins for all using (true) with check (true);
create policy "Enable all access for all users" on public.goals for all using (true) with check (true);
create policy "Enable all access for all users" on public.goal_habits for all using (true) with check (true);
create policy "Enable all access for all users" on public.challenges for all using (true) with check (true);
