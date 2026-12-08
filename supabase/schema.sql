-- CampusConnect Supabase Schema
-- Run this in your Supabase SQL Editor to enable real-time cross-device sync.

create type availability_status as enum ('Available', 'Busy', 'In Class');
create type request_status as enum ('Pending', 'Approved', 'Declined', 'Rescheduled');
create type user_role as enum ('student', 'staff');

create table if not exists public.staff_members (
  id text primary key,
  name text not null,
  department text not null,
  designation text not null,
  office text not null,
  email text not null,
  availability availability_status not null default 'Available',
  updated_at timestamptz not null default now()
);

create table if not exists public.permission_requests (
  id uuid primary key default gen_random_uuid(),
  staff_id text not null references public.staff_members(id) on delete cascade,
  staff_name text not null,
  staff_department text not null,
  student_name text not null,
  student_department text not null,
  subject text not null,
  preferred_date date not null,
  preferred_time_slot text not null,
  proposed_date date,
  proposed_time_slot text,
  message text not null,
  status request_status not null default 'Pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.request_messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.permission_requests(id) on delete cascade,
  sender_role user_role not null,
  sender_name text not null,
  body text not null,
  created_at timestamptz not null default now()
);

-- Enable Realtime on all three tables
alter publication supabase_realtime add table public.staff_members;
alter publication supabase_realtime add table public.permission_requests;
alter publication supabase_realtime add table public.request_messages;
