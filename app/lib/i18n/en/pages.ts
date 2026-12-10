// Filename: app/lib/i18n/en/pages.ts
// Version: v0.13.45

import type { NestedTranslations } from '../types';

// Informational pages (about / sources / privacy / terms)
export const enPages: NestedTranslations = {
  info: {
    updated: 'Last updated: 2026-12-10',
    tocLabel: 'On this page',
    relatedTitle: 'Continue exploring',
    browse: 'Browse all routers',
    compare: 'Open compare page',
    feedback: 'Feedback on GitHub',
    about: {
      eyebrow: 'About',
      title: 'About RouterSpec',
      subtitle: 'An independent, open-source and verifiable router hardware database.',
      intro:
        'RouterSpec covers {routers} routers from {brands} brands, turning specifications scattered across vendor sites and datasheets into one consistent set of fields for search, filtering and side-by-side comparison.',
      sections: {
        what: {
          title: 'What we do',
          body: 'We normalize CPU, RAM, flash, wireless chipset, wireless speed, ports, antennas, protocols, dimensions, weight, release year and price range into one schema. The list supports search, filters and sorting; detail pages show 16 key spec rows, and up to four models can be compared side by side.',
        },
        openSource: {
          title: 'Open source and maintenance',
          body: 'Code, curated data and change history are public on GitHub under the MIT License. Every data revision is recorded in CHANGELOG and release notes. Router images are hosted on Vercel Blob, and builds run on Vercel.',
        },
        independence: {
          title: 'Independence',
          body: 'RouterSpec is not an official website of any brand and does not accept paid rankings. Brand names, trademarks and product images belong to their owners. Model images are used only to identify products and do not imply endorsement.',
        },
        contact: {
          title: 'Feedback and contact',
          body: 'For incorrect specs, missing images or missing models, open a GitHub Issue with the router ID, field, current value, suggested value and official product URL. Security or privacy reports can use the same channel with a clear title.',
        },
      },
    },
    sources: {
      eyebrow: 'Data method',
      title: 'Data sources and verification',
      subtitle:
        'Every field is traced back to official material where possible; unverifiable records are not invented.',
      intro:
        'RouterSpec currently covers {routers} routers. Brand product pages are the primary source, supported by official press releases, brand stores and authorized retail listings, with a traceable revision history.',
      sections: {
        official: {
          title: 'Primary sources',
          body: 'We prioritize brand product pages, datasheets, official press releases and brand stores. Aggregated tech media is used only to discover leads, not as final evidence. Regional variants of the same model are checked separately.',
        },
        images: {
          title: 'Model images',
          body: 'Images come from official galleries, press releases and brand stores, preferably on white or transparent backgrounds. They are exported as 900x900 white-background WebP files and stored on Vercel Blob. When no verifiable image exists, the brand logo is shown instead; similar models, composites and AI-generated images are not used.',
        },
        process: {
          title: 'Verification workflow',
          body: 'We confirm the full model name and region first, then compare CPU, RAM, flash, wireless standard, bands, ports and antennas field by field. When a vendor page contradicts itself, the latest product page wins and the reason is kept in the revision log.',
        },
        pricing: {
          title: 'Prices and release years',
          body: 'Prices are reference ranges from launch or public listings and vary by region and promotion; they are not quotes. Release years support filtering and sorting and do not imply simultaneous availability in every market.',
        },
        corrections: {
          title: 'Corrections',
          body: 'Correction reports should include an official product URL and screenshot. Once verified, we update data/routers.json, the compact index, related image mappings and release notes. Records that cannot be verified are removed rather than kept as guesses.',
        },
      },
    },
    privacy: {
      eyebrow: 'Privacy',
      title: 'Privacy policy',
      subtitle: 'No account required; preferences stay local, community data syncs to the server.',
      intro:
        'RouterSpec does not require registration or login and does not build user profiles. This page explains what data is processed, where it is stored and how you can control it.',
      sections: {
        collection: {
          title: 'What we process',
          body: 'We do not collect names, email addresses, accounts or payment details. When you post a review, the nickname, rating and comment you provide are publicly displayed. Likes and reviews also use a browser-generated anonymous identifier; the server stores only its irreversible hash to deduplicate actions and prevent spam. The hosting platform may briefly log IP addresses, request paths and errors for security and operations; the project does not use them for marketing or profiling.',
        },
        storage: {
          title: 'Browser and server storage',
          body: 'Theme, language, list settings, the comparison list and the anonymous engagement identifier live in browser LocalStorage under keys beginning with routerspec_. Like lists and review content are written to Vercel Blob through same-origin APIs so they can be shared across browsers. Nicknames and comments are public; do not include private information.',
        },
        cookies: {
          title: 'Cookies and tracking',
          body: 'The site itself sets no advertising, analytics or cross-site tracking cookies and includes no third-party analytics SDK. Hosting and security protection may use strictly necessary technical cookies. Clearing browser data removes local state.',
        },
        thirdparty: {
          title: 'Third-party resources',
          body: 'Router images and community engagement data are served or stored by Vercel Blob, so related requests reach the Vercel domain. GitHub links, releases and issues follow the GitHub privacy policy. We do not control those external sites.',
        },
        rights: {
          title: 'Your choices',
          body: 'You can inspect or clear LocalStorage in your browser settings, delete your own review and remove your like on the detail page. Clearing site data creates a new anonymous identifier; to remove an older server-side review, delete it on the page first.',
        },
      },
    },
    terms: {
      eyebrow: 'Terms',
      title: 'Terms of use',
      subtitle:
        'By using this site you agree to the terms below; if you disagree, please stop using it.',
      intro:
        'These terms describe the license scope, acceptable use and liability limits for RouterSpec. They apply to site pages, data files and public documentation.',
      sections: {
        license: {
          title: 'License scope',
          body: 'Project code is released under the MIT License, allowing use, modification and redistribution with copyright and license notices preserved. Curated specification data may be cited with attribution to RouterSpec and the statistics date. Brand names, trademarks and product images belong to their owners.',
        },
        attribution: {
          title: 'Attribution and sharing',
          body: 'When citing specs, link to the relevant model page or project home and note that data may change as official sources update. Comparison share links contain only model IDs, never nicknames, reviews or other local data.',
        },
        acceptable: {
          title: 'Acceptable use',
          body: 'Do not use automated requests to harm availability, scrape in bulk and present the result as official data, remove copyright notices, or use the specs for fraud, misleading marketing or false quotations.',
        },
        availability: {
          title: 'Availability and liability',
          body: 'The site is provided as is and may change or be interrupted for maintenance, hosting or data revisions. Specs and prices are reference information; verify with the brand and your own testing before purchase. The project is not liable for indirect losses.',
        },
        changes: {
          title: 'Changes to these terms',
          body: 'These terms may change with features, data and compliance requirements, and material changes are recorded in CHANGELOG and release notes. Continuing to use the site after a change means you accept the updated terms.',
        },
      },
    },
  },
};
