/**
 * Lighthouse Configuration for Performance Testing
 * Advanced configuration for comprehensive performance analysis
 */

module.exports = {
  extends: 'lighthouse:default',
  settings: {
    // Performance settings
    throttlingMethod: 'devtools',
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1,
      requestLatencyMs: 0,
      downloadThroughputKbps: 0,
      uploadThroughputKbps: 0
    },

    // Screen emulation
    emulatedFormFactor: 'desktop',
    screenEmulation: {
      mobile: false,
      width: 1350,
      height: 940,
      deviceScaleFactor: 1,
      disabled: false
    },

    // Network conditions
    networkQuietThresholdMs: 1000,
    cpuQuietThresholdMs: 1000,

    // Audit settings
    skipAudits: [
      'uses-http2',
      'uses-long-cache-ttl'
    ],

    // Custom audits
    onlyAudits: [
      'first-contentful-paint',
      'largest-contentful-paint',
      'first-meaningful-paint',
      'speed-index',
      'cumulative-layout-shift',
      'total-blocking-time',
      'max-potential-fid',
      'server-response-time',
      'render-blocking-resources',
      'unused-css-rules',
      'unused-javascript',
      'modern-image-formats',
      'uses-optimized-images',
      'uses-text-compression',
      'uses-responsive-images',
      'efficient-animated-content',
      'preload-lcp-image',
      'uses-rel-preconnect',
      'uses-rel-preload',
      'font-display',
      'unminified-css',
      'unminified-javascript',
      'unused-css-rules',
      'unused-javascript',
      'legacy-javascript',
      'dom-size',
      'critical-request-chains',
      'uses-long-cache-ttl',
      'total-byte-weight',
      'offscreen-images',
      'render-blocking-resources',
      'unminified-css',
      'unminified-javascript',
      'unused-css-rules',
      'unused-javascript',
      'modern-image-formats',
      'uses-optimized-images',
      'uses-text-compression',
      'uses-responsive-images',
      'efficient-animated-content',
      'preload-lcp-image',
      'uses-rel-preconnect',
      'uses-rel-preload',
      'font-display'
    ]
  },

  // Custom categories
  categories: {
    performance: {
      title: 'Performance',
      description: 'Performance optimization metrics',
      auditRefs: [
        { id: 'first-contentful-paint', weight: 10 },
        { id: 'largest-contentful-paint', weight: 25 },
        { id: 'first-meaningful-paint', weight: 10 },
        { id: 'speed-index', weight: 10 },
        { id: 'cumulative-layout-shift', weight: 15 },
        { id: 'total-blocking-time', weight: 15 },
        { id: 'max-potential-fid', weight: 15 }
      ]
    }
  }
};
