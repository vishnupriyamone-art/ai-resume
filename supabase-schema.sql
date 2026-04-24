-- ============================================
-- RESUMECRAFT DATABASE SCHEMA
-- Paste this into Supabase > SQL Editor > Run
-- ============================================

-- Resumes table
create table if not exists resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text default 'Untitled Resume',
  content jsonb default '{}',
  template text default 'modern',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Subscriptions table
create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  plan text default 'free' check (plan in ('free','pro','lifetime')),
  status text default 'active' check (status in ('active','cancelled','past_due')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security (RLS) — users can only see their own data
alter table resumes enable row level security;
alter table subscriptions enable row level security;

-- RLS policies for resumes
create policy "Users can view own resumes"
  on resumes for select
  using (auth.uid() = user_id);

create policy "Users can insert own resumes"
  on resumes for insert
  with check (auth.uid() = user_id);

create policy "Users can update own resumes"
  on resumes for update
  using (auth.uid() = user_id);

create policy "Users can delete own resumes"
  on resumes for delete
  using (auth.uid() = user_id);

-- RLS policies for subscriptions
create policy "Users can view own subscription"
  on subscriptions for select
  using (auth.uid() = user_id);

-- Indexes for performance
create index if not exists resumes_user_id_idx on resumes(user_id);
create index if not exists subscriptions_user_id_idx on subscriptions(user_id);
create index if not exists subscriptions_stripe_customer_idx on subscriptions(stripe_customer_id);

-- Auto-create free subscription on sign up
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
