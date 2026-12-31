# Rahul Kadyan · AI Engineer

[Live portfolio](https://portfoliork-gamma.vercel.app) · [Web résumé](https://portfoliork-gamma.vercel.app/resume)

Next.js App Router, TypeScript and Tailwind CSS. The homepage renders a procedural particle field on a 2D canvas. Pointer motion and transitions respect the visitor’s reduced-motion preference. The project pages and résumé are generated at build time. No API keys are needed.

Run `npm ci` and `npm run dev` to start the local site. Run `npm run lint` and `npm run build` before pushing to main, which triggers a Vercel production deployment.

Edit project case studies, skills and work history in `src/lib/data`. The featured project IDs are in `src/app/page.tsx` and `src/app/resume/page.tsx`. The GitHub profile is maintained separately in [soulrahulrk/soulrahulrk](https://github.com/soulrahulrk/soulrahulrk).

## Design references

Original implementation informed by [Kernel.dev](https://www.framer.com/marketplace/templates/kernel-dev/), [Galaxy](https://reactbits.dev/backgrounds/galaxy), [shadcn/ui](https://ui.shadcn.com/docs/components/button) and [Aceternity card interactions](https://ui.aceternity.com/components/3d-card-effect).

## Interactive portfolio

The project explorer searches titles, technologies and model names. Filter by discipline, live apps or browser demos. Radix Dialog provides keyboard navigation and focus management for the preview galleries. The site adapts [React Bits AnimatedContent](https://reactbits.dev/animations/animated-content) and [Aceternity UI 3D Card](https://ui.aceternity.com/components/3d-card-effect) with reduced-motion checks. The LeetCode summary is a static snapshot from the GitHub profile.

The Qwen, Jack and Placement demos in public/demos mirror browser-demo/index.html in their repositories. The other seven projects link to deployed services. To refresh one, test the project demo first, then copy it to public/demos using the case study ID and the .html extension. Demos use browser state, recorded outputs and local calculations. They never access production records, external inference or credentials.

The first preview for each project is a screenshot of its app or browser demo. Additional assets in public/previews come from the projects' docs/screenshots, evidence or docs/report_assets directories, the local voyage frontend, and the existing GitHub profile. Text examples are based on the SHL submission CSV, the sample jobs file and Jack's documented conversation.
