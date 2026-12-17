# Renew Medical Group

[Open the reconstruction](https://talmagejsharp.github.io/renewmedgrp/)

This is a working reconstruction of **renewmedgrp.com**, the hospital physician services group. It is separate from the similarly named behavioral health website.

## Editing and testing

Use Node.js 20 or later. There are no dependencies to install.

- Run `npm test` to rebuild all pages in `dist/` and check local pages, links, anchors and assets.
- Run `python3 -m http.server 4190 --directory dist` to view the site locally. Run the build again after an edit.
- Edit specialties and recruiting regions in `content/programs.js`. The states in the map and filters come from the same data.
- Edit the team roster, biographies and portrait filenames in `content/team.js`. Keep original slugs, including case, when updating profiles.
- Edit page copy in `src/pages.js`, navigation and footer in `src/shell.js`, and common sections in `src/components.js`. Edit styling in `public/site.css` and browser behavior in `public/site.js`.
- The workflow checks and publishes the generated site on a push to main. Generated paths work under a GitHub Pages repository prefix.

## Recovery notes

On December 17, 2026, the live origin failed to serve the site. The Wayback [homepage time map](https://web.archive.org/web/timemap/json?url=renewmedgrp.com) returned an HTTP 301 redirect recorded July 13, 2025. Other archive searches did not produce a usable site backup.

Search indexes retained headings, program information, contact details, the team roster and parts of the original pages. The layout is newly built, descriptions and bios have been condensed or rewritten, and missing information has been left out. The preview includes a noindex directive.

### Pages used for recovery

- [Homepage](https://renewmedgrp.com/), [About](https://renewmedgrp.com/about/), [Services](https://renewmedgrp.com/services/), [Our Team](https://renewmedgrp.com/our-team/), [For Clinicians](https://renewmedgrp.com/for-providers/) and [Privacy Policy](https://renewmedgrp.com/privacy-policy/).
- [Anesthesia](https://renewmedgrp.com/anesthesia/), [Radiology](https://renewmedgrp.com/radiology/), [Hospital Medicine](https://renewmedgrp.com/hospital-medicine/) and [Critical Care](https://renewmedgrp.com/critical-care-icu/).
- Profile sources use the same slugs as the team data. All 16 roster entries are present. Profiles without enough biographical material show the verified name and role.
- The indexed contact template contained obvious placeholder data. The rebuilt page uses general contacts from the header, footer and recruiting material. The site uses phone and email links without collecting submissions.

### Assets

The images below came from cached search thumbnails of the original site. These origin links may remain unavailable.

| Local asset | Original file |
| --- | --- |
| renew.png | [Phoenix wordmark](https://renewmedgrp.com/wp-content/uploads/2025/03/re-new-logo.png) |
| anesthesia.jpg | [Anesthesia team](https://renewmedgrp.com/wp-content/uploads/2026/10/anesthesia-induction-team.jpg) |
| brooke-steadman.jpg | [Brooke Steadman](https://renewmedgrp.com/wp-content/uploads/2026/10/Brooke-Steadman-Headshot.jpg) |
| brandon-jensen.jpg | [Dr. Brandon Jensen](https://renewmedgrp.com/wp-content/uploads/2026/04/Connor-Ryan1.jpg) |

The original team index and indexed profile identify the Jensen image despite the source filename. Check the portrait selections against originals before launch.

The map uses [US Atlas](https://github.com/topojson/us-atlas) Census boundaries with the eight recruiting states highlighted. The original areas-of-influence layer was unavailable. The typography uses local Manrope and DM Sans files from Fontsource, with their licenses in public/fonts. The original font files and stylesheet were unavailable.

## Before production

Confirm phone and email routing, profile details, current openings, billing instructions and the scope of each program. Obtain the approved privacy policy, blank HIPAA requester verification PDF, any original forms and remaining photographs from the owner. The billing link currently contacts the billing team to request the form. Keep the noindex directive until the content is approved. The preview does not change the production domain.
