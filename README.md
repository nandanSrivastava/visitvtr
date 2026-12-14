# Visit VTR website

A one-page, mobile-first site for Visit VTR, built with Next.js as a static export. There's no server, database or login; enquiries go to WhatsApp. The design system is in [DESIGN.md](DESIGN.md).

## Edit content

Everything visitors read is in `src/content/site.ts`: the WhatsApp and phone numbers, prices, trips, room types, FAQ and official facts. You don't need to touch any design code.

Hotel names and their published rates are in `src/content/stays-data.ts`. The site never shows them: each room type's price range is worked out from them at build time, with the margin set by `stayMarkup`.

Before launch, fill in every `TODO` in that file. `bun run build` lists the ones still left:

- Instagram URL (the link stays hidden until it's set)
- Prices for experiences (leave as `null` to show "Price on request")
- Hotel rates in `stays-data.ts`: confirm each with the hotel before launch
- `facts.lastVerified`: change it only after re-checking the official VTR site, and do that every month

To use a real hero photo, put a WebP file in `public/photos/` and set `hero.photo`.

## Commands

The project uses [Bun](https://bun.com) to install packages and run scripts. Next.js itself still runs on Node.js, so you need both.

```bash
bun install        # dependencies' install scripts are blocked (empty trustedDependencies)
bun run dev        # local preview while editing: http://localhost:3000
bun run build      # builds to out/ and runs the security and weight checks
bun run preview    # serve out/ locally: http://127.0.0.1:4321
bun run lint
bun run typecheck
```

## Deploy (Cloudflare Pages, free)

1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, connect the repository and set the build command to `bun run build` and the output folder to `out`. Cloudflare detects Bun from `bun.lock`.
3. Add your domain and turn on "Always use HTTPS".

The site's public address (used by WhatsApp and social link previews) comes from the build: set `SITE_URL` (e.g. `https://www.yourdomain.in`) in the host's environment variables. On Vercel it is picked up automatically from the project's production domain.

`out/_headers` applies the security headers: a strict Content-Security-Policy, HSTS, no framing, and no camera, microphone or location access. Netlify reads the same file.

## Security notes

- The site has no backend, so there's nothing on a server to break into or leak.
- Only this site's own scripts can run. The build pins Next's small inline startup scripts by hash and fails if any page adds inline styles, inline event handlers or unsafe links.
- Fonts are self-hosted, so the site makes no third-party requests and doesn't track visitors.
- Form input is cleaned (control and text-direction characters removed, lengths capped) before it goes into the WhatsApp link.
- Dependencies are pinned to exact versions. Run `bun audit` before each release.
- If you add analytics later, add its domain to `script-src` and `connect-src` in `public/_headers`.
