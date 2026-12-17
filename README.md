# akinozkan.online

Personal site of Akın Özkan. Next.js 15, React 19, TypeScript and Tailwind CSS 3, deployed with Docker on Coolify.

## Commands

```bash
npm ci
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Where things are

| What | Where |
|---|---|
| English text, experience, education, skills | `content/profile.ts`, `content/page-defaults.ts` |
| Turkish page | `content/turkish.ts` |
| Name, role, navigation | `content/site.ts` |
| Portrait | `public/akin-ozkan.webp` |
| Database schema | `supabase/migrations/` |

## Pages

- `/` English, `/tr` Turkish, `/faq`, `/privacy`, `/blog`
- `/admin` edits page text, CV links, appointment slots, requests and blog posts

## Admin sign-in

Only the addresses in `ADMIN_EMAIL` (separated by commas) can sign in, and `AUTH_SESSION_SECRET` (32 or more random characters) is always required. Two methods, each shown once it is set up:

- **Google:** `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. The OAuth client's redirect URI is `https://akinozkan.online/api/auth/google/callback`.
- **Password:** `ADMIN_PASSWORD`.

Changing the email, the password or the session secret signs everyone out.

## Database

The live database is the Coolify service `akinozkan-db`, built from `infra/db/compose.yaml`: PostgreSQL, PostgREST, an internal gateway and a daily backup. It has no public address; the site reaches it over the server's internal network.

For a schema change, add a file to `supabase/migrations/`, put the new archive in the service's `MIGRATIONS` variable (`tar -czf - -C supabase/migrations . | base64 -w0`) and restart the service. Files that already ran are skipped.

## Optional services

The site runs without any of these. See `.env.local.example` for the variables.

- **Database:** needed for `/admin` edits, appointments and the blog. The `SITE_SUPABASE_*` variables point at the gateway above.
- **Resend:** needed for the contact form and booking alerts. Without it the form is hidden and the direct contact links remain.
- **CV files:** set the links under `/admin/pages?page=shared`, or in `content/page-defaults.ts`. The CV buttons appear once a link exists.
