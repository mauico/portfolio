MAURICE CORDERO | PORTFOLIO WEBSITE
===================================

OVERVIEW
--------
This is the source repository for Maurice Cordero's professional portfolio website:
https://mauico.github.io/portfolio/

The site presents selected work and experience across institutional communications,
digital publishing, commercial business development, sales and retail operations,
and B2B SaaS and technology marketing. It includes professional case studies,
creative projects, and academic work.

HOMEPAGE POSITIONING
--------------------
The homepage hero headline is:

    Proof of Concept.

The introduction identifies the site as Maurice Cordero's portfolio and summarizes
his experience across institutional, commercial, and technology-related work. The
homepage is intended to orient visitors and direct them to the relevant work areas.

SITE STRUCTURE
--------------

index.html
    Homepage and main navigation to the portfolio sections.

about.html
    Professional background, experience, and profile.

digital-content-web-operations.html
    Digital content management and website operations.

editorial-strategy-digital-publishing.html
    Editorial strategy and digital publishing.

information-architecture-digital-experience.html
    Information architecture and digital experience projects.

b2b-technology-marketing.html
    B2B technology and SaaS marketing work.

creative-production-visual-storytelling.html
    Creative production and visual storytelling projects.

academic-work.html
    Academic work and related material.

projects/
    Individual creative project pages linked from the creative production section.

styles.css
    Shared site styles, including global layout, typography, navigation, and responsive
    presentation.

Page-specific CSS files
    Additional styling for selected case-study pages. Keep these files alongside the
    HTML pages that reference them.

script.js
    Shared JavaScript used by the site.

maurice-cordero-cv.pdf
    CV linked from the portfolio.

sitemap.xml
    Sitemap for search engines.

googlefdad6369dafb2e57.html
    Google site verification file. Keep it at the repository root.

DESIGN AND PRESENTATION
-----------------------
The site uses Poppins typography and a restrained paper, dark-ink, and red visual
palette. Hero heading text uses the dark-ink color consistently. Red is retained as
an interface accent rather than as a competing treatment within hero headings.

The website is designed as a responsive, multi-page portfolio. The homepage provides
the overview; the About page provides professional context; and the case-study pages
explain selected areas of work in greater detail.

ANALYTICS AND SITE VERIFICATION
-------------------------------
The site includes the Google Tag Manager container:

    GTM-KZCKDB6Z

The Google site verification HTML file is also included in the repository. Do not
remove or rename it unless the verification setup is intentionally changed.

When editing analytics, preserve the existing Google Tag Manager installation and
verify the relevant tags and GA4 measurement configuration in Google Tag Manager.
Do not add a second tracking installation without checking the existing setup.

ASSETS AND FILE PATHS
---------------------
The assets folder contains the images and other media used by the portfolio. It may
be maintained separately from source-code update packages.

IMPORTANT: Keep the existing assets folder and its internal folder structure when
updating the website. The HTML and CSS files reference assets by their existing paths.
Do not rename, move, or delete assets unless the corresponding references in the site
code are updated as well.

The projects/ folder must also remain in its current location because the creative
project pages are linked from the main site.

UPDATING AND PUBLISHING
-----------------------
1. Keep a local backup of the current repository before making substantial changes.
2. Edit the relevant HTML, CSS, or JavaScript files.
3. Preserve filenames and relative paths unless links and references are updated.
4. Upload or commit the changed files to the same locations in the GitHub Pages
   repository.
5. Do not overwrite or remove the assets folder when uploading a source-only update.
6. Check the homepage, About page, each case-study page, and the individual project
   pages after publishing.
7. Test the site at desktop and mobile widths, and check navigation, images, downloads,
   external links, and analytics installation.

CONTENT AND EDITING PRINCIPLES
------------------------------
- Keep professional claims accurate and supported by the work presented.
- Distinguish personal contributions from work produced by colleagues or external
  providers.
- Preserve the established direct, readable writing style.
- Avoid introducing generic marketing language or inflated descriptions of the work.
- Keep page layouts and visual treatments consistent while allowing each case study
  to retain the structure needed to explain its subject.

This README describes the current portfolio source structure and maintenance notes.
It is not a record of a single code update; revise it when the site's structure,
analytics setup, or publishing process changes.
