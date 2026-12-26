# Rahul Kadyan · AI Engineer

[Live portfolio](https://portfoliork-gamma.vercel.app) · [Web résumé](https://portfoliork-gamma.vercel.app/resume)

Next.js App Router, TypeScript and Tailwind CSS. The homepage renders a procedural particle field on a 2D canvas. Pointer motion and transitions respect the visitor’s reduced-motion preference. The project pages and résumé are generated at build time. No API keys are needed.

Run `npm ci` and `npm run dev` to start the local site. Run `npm run lint` and `npm run build` before pushing to main, which triggers a Vercel production deployment.

Edit project case studies, skills and work history in `src/lib/data`. The featured project IDs are in `src/app/page.tsx` and `src/app/resume/page.tsx`. The GitHub profile is maintained separately in [soulrahulrk/soulrahulrk](https://github.com/soulrahulrk/soulrahulrk).

## Design references

Original implementation informed by [Kernel.dev](https://www.framer.com/marketplace/templates/kernel-dev/), [Galaxy](https://reactbits.dev/backgrounds/galaxy), [shadcn/ui](https://ui.shadcn.com/docs/components/button) and [Aceternity card interactions](https://ui.aceternity.com/components/3d-card-effect).
