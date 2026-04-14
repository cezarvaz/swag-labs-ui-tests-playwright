import type { Page } from '@playwright/test';

const blockedHosts = [
  'googletagmanager.com',
  'google-analytics.com',
  'analytics.google.com',
  'doubleclick.net',
  'googlesyndication.com',
  'facebook.net',
  'connect.facebook.net',
  'clarity.ms',
  'segment.com',
  'cdn.segment.com',
  'hotjar.com',
  'script.hotjar.com',
  'fullstory.com',
  'intercom.io',
  'intercomcdn.com',
];

export async function blockThirdPartyRequests(page: Page): Promise<void> {
  const blockRoute = async (pattern: string): Promise<void> => {
    await page.route(pattern, async (route) => {
      await route.fulfill({
        status: 204,
        body: '',
      });
    });
  };

  for (const host of blockedHosts) {
    await blockRoute(`http://${host}/**`);
    await blockRoute(`https://${host}/**`);
    await blockRoute(`http://*.${host}/**`);
    await blockRoute(`https://*.${host}/**`);
  }
}
