# Ihsan-Ahmad Sodeko: Portfolio

React + TypeScript + Tailwind CSS (Vite). Deploys to Vercel as a static site.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## CV

All "View CV" buttons open the Google Drive link in `PROFILE.cv` (`src/data/content.ts`) in a new tab. Change it there.

## Structure

```
public/                      static assets (CV, images, favicons, manifest)
src/data/content.ts          ALL copy: profile, projects, experience, testimonials, case study
src/data/tech.ts             technology registry (icons + labels)
src/components/              Header, Hero, About, Projects, ProjectModal, CaseStudy, Diagrams, ...
src/lib/hooks.ts             theme, hash routing, scroll reveal, active-section hooks
vercel.json                  Vite preset, caching headers
```

Edit text in `src/data/content.ts`; components rarely need touching.

## Notes

- The flagship case study is intentionally generic: no client name, product name, data or metrics. Keep it that way.
- The case study uses hash routing (`#/case-study/enterprise-platform`), so no server rewrites are needed.
- GitHub stats are fetched live from the public GitHub API and hide themselves if the request fails.
- Design originally adapted from the Hudson template by [StyleShout](https://styleshout.com/). Its licence requires attribution, which is kept in the footer; see `HUDSON-LICENSE.txt`.
