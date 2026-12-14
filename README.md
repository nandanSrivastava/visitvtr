# Visit VTR website

A one-page, mobile-first site for Visit VTR, built with Next.js as a static export. There's no server, database or login; enquiries go to WhatsApp. The design system is in [DESIGN.md](DESIGN.md).

## Edit content

Everything visitors read is in `src/content/site.ts`: the WhatsApp number, prices, trips, stays, FAQ and official facts. You don't need to touch any design code.

Before launch, fill in every `TODO` in that file. `npm run build` lists the ones still left:

- WhatsApp number, phone number, Instagram URL and domain
- Grievance officer name, phone and email (required by consumer law)
- Prices for trips and experiences (leave as `null` to show "Price on request")
- Partner stays, added only after you've inspected them; use only photos you took
- `facts.lastVerified`: change it only after re-checking the official VTR site, and do that every month

To use a real hero photo, put a WebP file in `public/photos/` and set `hero.photo`.

## Commands

```bash
npm install        # install scripts are disabled in .npmrc for safety
npm run dev        # local preview while editing: http://localhost:3000
npm run build      # builds to out/ and runs the security and weight checks
npm run preview    # serve out/ locally: http://127.0.0.1:4321
npm run lint
npm run typecheck
```

## Deploy (Cloudflare Pages, free)

1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, connect the repository and set the build command to `npm run build` and the output folder to `out`.
3. Add your domain and turn on "Always use HTTPS".

`out/_headers` applies the security headers: a strict Content-Security-Policy, HSTS, no framing, and no camera, microphone or location access. Netlify reads the same file.

## Security notes

- The site has no backend, so there's nothing on a server to break into or leak.
- Only this site's own scripts can run. The build pins Next's small inline startup scripts by hash and fails if any page adds inline styles, inline event handlers or unsafe links.
- Fonts are self-hosted, so the site makes no third-party requests and doesn't track visitors.
- Form input is cleaned (control and text-direction characters removed, lengths capped) before it goes into the WhatsApp link.
- Dependencies are pinned to exact versions. Run `npm audit` before each release.
- If you add analytics later, add its domain to `script-src` and `connect-src` in `public/_headers`.
