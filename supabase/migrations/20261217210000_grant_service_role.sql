-- The admin panel and booking flow use service_role. State its rights here instead of relying on
-- the default privileges of the database image.
grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete
on public.appointment_slots, public.appointments, public.blog_posts, public.page_contents
to service_role;

-- Booking requests hold personal data and are only read and written on the server with service_role.
revoke all on public.appointments from anon, authenticated;
drop policy if exists "Public appointment requests can be created" on public.appointments;
