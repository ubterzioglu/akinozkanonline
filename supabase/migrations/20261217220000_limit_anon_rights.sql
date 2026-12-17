-- The database image gives anon and authenticated every right on new tables. Leave only reading.
revoke all on public.appointment_slots, public.blog_posts, public.page_contents from anon, authenticated;
grant select on public.appointment_slots, public.blog_posts, public.page_contents to anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
