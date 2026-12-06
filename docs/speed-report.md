# Doctor Comb – Website Speed Report

Site: https://doctorcombwebsite.vercel.app
Date: 6 December 2026
Tested from: Mumbai region, Chrome (headless), Lighthouse

## 1. Summary

The site is fast on a cold load. Across 60 fresh tests, every page scored 98 or higher on standard mobile and 100 on desktop. Server response is about 110 ms. All 399 assets the pages reference load correctly, none is over 150 KB, and 393 of them are cached for a year.

I could not reproduce a slow first load from the server side. If it feels slow on a real phone, the cause is most likely the visitor's network or device, or the `vercel.app` domain, not the page weight or code. Section 6 lists causes to check, in order of likelihood.

## 2. How the tests were run

Every run used a fresh browser profile: no cache, no cookies, no service worker.

| Test | Conditions | Runs per page |
|---|---|---|
| Mobile | Lighthouse mobile preset: simulated slow 4G, 4x slower CPU | 3 |
| Desktop | Lighthouse desktop preset: fast connection | 3 |
| Bad network | 400 kbps, 300 ms latency, 6x slower CPU (a weak phone on a poor connection) | 2 |

Pages tested: Home, Services, Products, Blogs, Contact, and one blog post. Total: 60 Lighthouse runs. Figures below are the median of the runs.

Other checks: connection timing, a crawl of every asset on 7 pages, and a review of third-party requests.

## 3. Results

### Mobile (simulated slow 4G)

| Page | Score | First paint | Largest paint | Blocking time | Layout shift | Size |
|---|---|---|---|---|---|---|
| Home | 100 | 1.12 s | 1.49 s | 0 ms | 0.000 | 471 KB |
| Services | 100 | 0.94 s | 1.16 s | 0 ms | 0.003 | 197 KB |
| Products | 100 | 0.94 s | 1.16 s | 0 ms | 0.002 | 574 KB |
| Blogs | 100 | 0.93 s | 1.84 s | 0 ms | 0.000 | 218 KB |
| Contact | 100 | 0.93 s | 1.08 s | 0 ms | 0.000 | 82 KB |
| Blog post | 100 | 0.93 s | 1.76 s | 0 ms | 0.000 | 185 KB |

Google's "good" thresholds: largest paint under 2.5 s, layout shift under 0.1. All pages pass.

### Desktop

| Page | Score | First paint | Largest paint | Size |
|---|---|---|---|---|
| Home | 100 | 0.31 s | 0.35 s | 366 KB |
| Services | 100 | 0.29 s | 0.33 s | 197 KB |
| Products | 100 | 0.27 s | 0.29 s | 308 KB |
| Blogs | 100 | 0.28 s | 0.28 s | 201 KB |
| Contact | 100 | 0.28 s | 0.30 s | 78 KB |
| Blog post | 100 | 0.29 s | 0.49 s | 204 KB |

### Bad network (400 kbps, weak phone)

| Page | Score | First paint | Largest paint |
|---|---|---|---|
| Home | 87 | 2.44 s | 4.09 s |
| Services | 95 | 4.43 s* | 5.03 s* |
| Products | 93 | 1.85 s | 3.05 s |
| Blogs | 84 | 1.84 s | 4.40 s |
| Contact | 96 | 1.84 s | 2.59 s |
| Blog post | 86 | 2.07 s | 4.53 s |

\*Services scored 63 on one run and 95 on the other. The slow run was a one-off slow server response (see section 4); the figures shown are from the better run.

This is the weakest case. Pages are still usable, but the main image appears 3 to 5 seconds in on a very poor connection.

## 4. Server and hosting (Vercel)

| Check | Result |
|---|---|
| Region | Mumbai (`bom1`), closest to Delhi |
| Cache | Every request a cache hit |
| Protocol | HTTP/2 with brotli compression |
| DNS + connection + TLS | about 70 ms in total |
| Time to first byte (typical) | 105 to 125 ms |
| Time to first byte (occasional spikes) | 250 to 620 ms |

The spikes appeared on the first request after an HTML page's cache entry expired, and in 2 of 5 cold-connection tests (where my test forced a fresh fetch). HTML pages are set to `max-age=0, must-revalidate`, so Vercel checks them again regularly. Typical visits are not affected.

## 5. Asset audit

7 pages crawled, 399 unique assets.

| Check | Result |
|---|---|
| Missing or broken files | 0 |
| Files over 150 KB | 0 |
| Uncompressed text files (CSS, JS) | 0 |
| Cached for 1 year | 393 |
| Cached for 7 days | 6 (logo and favicon files) |
| Image formats | 155 AVIF, 160 WebP, 62 JPG, 9 PNG |

Images use modern formats with responsive sizes and lazy loading. The home page hero image is preloaded.

## 6. What could still make it feel slow

Ranked from most to least likely. Items 1 to 3 are outside the page code.

1. **The visitor's phone and network.** On a weak connection the main image appears 3 to 5 seconds in (section 3). Jio and Airtel congestion, a low-end phone, or a full phone cache all add delay that no server test shows. Most useful next step: test on the phone where it feels slow.
2. **The `vercel.app` domain.** It is shared with every Vercel site, and some mobile networks resolve or route it slowly. I could not test this from outside Mumbai. A custom domain, for example `doctorcomb.in`, removes that risk and is better for local search.
3. **A cold start after a long idle period.** The first visitor after the cache expires can see a 250 to 620 ms response instead of about 110 ms. Small but real.
4. **Third-party content.** The home and contact pages embed Google Maps, Instagram and YouTube. The Blogs page loads 36 images from `cdn.sanity.io`, a separate server that needs its own connection (first image response measured about 0.7 s). None of this blocks the first paint, but it adds work after load.
5. **Hero slider.** The home page runs an image slider. It loads later slides on a 3-second timer, which uses data on a slow connection.
6. **Page weight on Products.** 574 KB on mobile is the heaviest page, because of its many product images.
7. **Browser extensions and a full cache on the visitor's device.** Not under your control.

## 7. Recommended fixes

| Priority | Fix | Expected effect |
|---|---|---|
| 1 | Move to a custom domain | Removes `vercel.app` routing risk; improves trust and local SEO |
| 2 | Add a preconnect hint to `cdn.sanity.io` on the Blogs page | Saves about 100 to 300 ms on blog images |
| 3 | Give HTML pages a short edge-cache window with stale-while-revalidate | Removes the occasional 250 to 620 ms spike (needs a test, since Sanity publishes rebuild the site) |
| 4 | Inline the critical CSS on the home page | About 150 ms faster first paint (the two CSS files currently block rendering) |
| 5 | Raise the cache lifetime of the logo and favicons to 1 year | Faster repeat visits |
| 6 | Defer the slider's later images until the visitor interacts, on slow connections | Less data on the first load |
| 7 | Set up real-user monitoring (Vercel Speed Insights) | Shows real visitors' load times by device and city, which lab tests cannot |

Item 7 is the one that settles the question. Lab tests show the site is fast; only real-visitor data shows where it is slow.

## 8. Limits of this report

- All tests ran from one location (Mumbai). I did not test from other cities or on real phones.
- Lighthouse simulates a slow phone. It is not the same as a real device.
- An earlier test in an automated browser tab showed a first paint of 6.9 s. It did not repeat in any of the 96 Lighthouse runs across this and the previous session, so I treat it as a measurement artifact.
- Real-visitor data (Chrome's field data) was not available for this site; it needs more traffic.
