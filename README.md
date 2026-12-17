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

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Changing either one signs everyone out.

## Optional services

The site runs without any of these. See `.env.local.example` for the variables.

- **Supabase:** needed for `/admin` edits, appointments and the blog. Run the files in `supabase/migrations/` in name order on a project used only for this site.
- **Resend:** needed for the contact form and booking alerts. Without it the form is hidden and the direct contact links remain.
- **CV files:** set the links under `/admin/pages?page=shared`, or in `content/page-defaults.ts`. The CV buttons appear once a link exists.
