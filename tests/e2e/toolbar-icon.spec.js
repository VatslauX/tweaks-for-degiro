// The toolbar icon: colour in a DEGIRO tab, grey elsewhere unless the background check is on (background.js; the
// rules for the default icon are in tests/unit/background.test.js). Chrome can't tell a test which image an icon shows,
// so the worker's setIcon calls are recorded, and the tab's own title (dropped with its icon) shows when Chrome
// forgets what was set for the tab.
const { test, expect, backgroundWorker } = require('./fixtures');

const ICON_ON = { 16: 'icons/icon16.png', 32: 'icons/icon32.png' };

test('a DEGIRO tab gets the colour icon; Chrome keeps it through DEGIRO\'s own moves and drops it on another site', async ({ context, degiro }) => {
  const sw = await backgroundWorker(context);
  await sw.evaluate(() => {
    globalThis.__icons = [];
    const real = chrome.action.setIcon.bind(chrome.action);
    chrome.action.setIcon = d => { globalThis.__icons.push(d); return real(d); };
  });
  const { page } = await degiro();
  await expect.poll(() => sw.evaluate(() => globalThis.__icons.filter(d => d.tabId != null))).toEqual([expect.objectContaining({ path: ICON_ON })]);
  const tabId = await sw.evaluate(() => globalThis.__icons.find(d => d.tabId != null).tabId);
  const title = () => sw.evaluate(id => chrome.action.getTitle({ tabId: id }), tabId);
  await sw.evaluate(id => chrome.action.setTitle({ tabId: id, title: 'tab own' }), tabId);

  // DEGIRO's in-app navigation changes only the hash: the tab keeps its own icon
  await page.evaluate(() => { location.hash = '#/portfolio'; });
  await expect(page).toHaveURL(/#\/portfolio$/);
  expect(await title()).toBe('tab own');

  await context.route('https://example.com/**', route => route.fulfill({ contentType: 'text/html', body: '<p>elsewhere</p>' }));
  await page.goto('https://example.com/');
  await expect.poll(title).toBe('Tweaks for DEGIRO (unofficial)');
});
