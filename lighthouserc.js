// Pages kept out of search on purpose (lib/routes.ts unlistedRoutes). They
// carry noindex, which Lighthouse's SEO category scores as a failure, so they
// are held to the same budgets except that category, and to its other audits
// one by one instead.
const unlisted = ["/open-finance/preview", "/open-finance/subscription"];
const unlistedPattern = `(${unlisted.map((route) => route.replace(/[/.]/g, "\\$&")).join("|")})\\.html$`;

const budgets = {
  "categories:performance": ["error", { minScore: 0.9 }],
  "categories:accessibility": ["error", { minScore: 0.95 }],
  "categories:best-practices": ["error", { minScore: 0.95 }],
  "largest-contentful-paint": ["error", { maxNumericValue: 3500 }],
  "first-contentful-paint": ["error", { maxNumericValue: 1800 }],
  "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
};

module.exports = {
  ci: {
    // No url list: LHCI discovers every exported HTML page in out/, so all
    // routes are held to the budgets below, not just the homepage.
    collect: {
      staticDistDir: "./out",
      numberOfRuns: 3,
      maxAutodiscoverUrls: 0,
      autodiscoverUrlBlocklist: ["/404.html", "/_not-found.html"],
    },
    assert: {
      assertMatrix: [
        {
          matchingUrlPattern: `^(?!.*${unlistedPattern}).*$`,
          assertions: { ...budgets, "categories:seo": ["error", { minScore: 0.95 }] },
        },
        {
          matchingUrlPattern: unlistedPattern,
          assertions: {
            ...budgets,
            "document-title": "error",
            "meta-description": "error",
            "http-status-code": "error",
            "link-text": "error",
            "crawlable-anchors": "error",
            "image-alt": "error",
            "hreflang": "error",
          },
        },
      ],
    },
  },
};
