-- Run this in the Supabase SQL Editor to create the guestbook table

create table guestbook (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 50),
  message text not null check (char_length(message) <= 300),
  created_at timestamptz default now() not null
);

-- Allow anyone to read messages
alter table guestbook enable row level security;

create policy "Anyone can read messages"
  on guestbook for select
  using (true);

create policy "Anyone can insert messages"
  on guestbook for insert
  with check (true);
