# Release notes

## 1.25.1 — 2026-12-02
- **Toolbar icon**: the Tweaks icon is coloured on a DEGIRO tab and while *Check in the background* is on, and grey otherwise, so you can see at a glance when the extension is at work.
- **Switch orders from the chart**: with DEGIRO's *Adjust order* form open, clicking another order badge on the chart now switches the form to that order instead of closing it. Nothing is saved.
- **Fix**: after an order badge opened the *Adjust order* form, DEGIRO's "Adjust order" tooltip could stay on the page.

## 1.25.0 — 2026-11-25
- **Alarm sound** (new, *Sound* under *Price alarms*, on by default): a short chime plays when a price alarm fires, because Chrome on macOS shows notifications without a sound. In DEGIRO, the tab that saw the price reached plays it once (Chrome lets a tab play sound only after you have clicked in it; before that, the background check plays it if it is on). With DEGIRO closed, it plays while *Check in the background* is on. This needs a new optional permission, `offscreen`, with no install warning; it is requested and removed together with the background check's permissions. Computers that switched the background check on before this version see *Allow sound with DEGIRO closed* under *Sound*. *Send a test notification* plays the chime too.
- **Alarm notifications** are no longer silent: they play the system's notification sound wherever the system allows it.
- **Fix**: an alarm a DEGIRO tab fired while the background check was running could fire a second time with Yahoo's older price: a second notification, and the banner showing the older price. The tab's firing now wins.
- **Fix**: an alarm the background check had fired could fire again in a DEGIRO tab that saw the price at the same time, or that came back to the Favourites page later with the price still past the alarm: a second chime, and the banner showing the tab's price instead. The tab now recognises the background check's firing, and a *Once* alarm is switched off before its notification.
- **Fix**: a *Once* alarm, or a *Once a day* alarm on its first firing, could fire twice in a DEGIRO tab when alarm data was being saved at the same moment (for another alarm by the same tab, by another tab, or by the background check): a second chime, and the banner replaced. It now fires once. A *Once* alarm whose switch-off can't be saved no longer fires again on every check.
- **Fix**: when the background check fired an alarm, or found that a DEGIRO tab had just fired it, it could put back an older price and time a DEGIRO tab had seen for that product moments before. The background check could then wrongly treat the product as not open in DEGIRO, and compare Yahoo's price with an older DEGIRO price. A tab's price now stays.
- **Fix**: when a DEGIRO tab saved a product's latest price just as the background check or another tab fired that product's alarm, the firing could be forgotten (its banner stayed). A *Once a day* or *Every time* alarm could then fire again later: a second chime and notification. The firing now stays.
- **Fix**: alarm data saved by a DEGIRO tab, the background check and the settings page at the same moment could lose one of the saves (a banner closed, an alarm switched or edited, a firing, *Clear saved data*); they now take turns, DEGIRO first.
- **Fix**: adding an alarm when alarms synced from another computer had just filled the list said *Could not save the alarm*. It now says the list is full.
- **Fix**: an alarm you had just switched off in a DEGIRO tab could briefly switch itself back on, and fire with a chime and a banner, when alarm data was saved elsewhere at the same moment (another tab, another computer, the background check). Likewise, an alarm you had just deleted could briefly come back, and one you had just added briefly disappear. Your change now stays.
- **Fix**: when Chrome refused to save an alarm's firing in a DEGIRO tab, the tab could forget it at its next save of the price, and a *Once a day* or *Every time* alarm fired again: a second chime. The tab now keeps the firing and saves it with its next save, unless the alarm was edited or fired elsewhere meanwhile.

## 1.24.1 — 2026-11-20
- **No change in behaviour**: this release only updates the extension's tests, so the extension works exactly as in 1.24.0.

## 1.24.0 — 2026-11-20
- **Check price alarms in the background** (new, off by default): under *Price alarms*, *Check in the background* checks your alarms every minute while Chrome runs, even with DEGIRO closed or logged out, using Yahoo Finance prices (usually 15 minutes delayed). Only ticker symbols are sent to Yahoo; when a product's ticker doesn't match, its ISIN is looked up once on Yahoo instead (*✓ AVGO (via ISIN)*). Société Générale's own products (turbos, leverage products, certificates), which Yahoo doesn't have, are checked with Société Générale's live bid from sgbeurs.nl (*✓ SU054L (Société Générale)*); only their ISINs and SG's own product fields are sent there. A reached alarm shows a system notification, and the same banner as today appears in DEGIRO. Chrome asks for notification, Yahoo Finance and Société Générale (sgbeurs.nl) access when you switch it on, and removes them when you switch it off. *Send a test notification* under the status line shows what an alarm will look like.
- **Background column on the Alarms page**: with the background check on, a *Background* column after *Status* shows where each switched-on alarm stands (it can be hidden in *Columns*; a switched-off alarm shows –). *Seen* now sits after *Distance*.
  - *✓ ASML.AS*: checked with that Yahoo ticker.
  - *Checking with Yahoo…*: the ticker is waiting to be confirmed.
  - *… not checked yet*: the background check isn't running on this computer.
  - *… not found on Yahoo*, *… other currency* or *… price doesn't match*: Yahoo's ticker doesn't fit. These, and *No Yahoo ticker for …*, are in orange.
  - *No Yahoo ticker for …*: an exchange or product type (e.g. futures) Yahoo doesn't cover, with no ISIN to look up.
  - *Not linked yet*: the product hasn't been seen since its alarm was set. The tooltip says how to link it.
- **Tickers are linked by themselves**: from the Favourites list on screen, a product's page, or, for alarm products in other lists, DEGIRO's own product details (symbol, ISIN, exchange), requested once while you're logged in and the background check is on. You don't need to open each list or product.
- **Shorter settings popup**: every section starts collapsed and shows how many of its switches are on (*On this page* sums up its states, e.g. *9 Working · 3 Not on this page*); the sections you open are remembered on this computer. A switch next to each section's title turns everything in it on or off, and *All settings* at the top does the same for every switch. Turning everything on never switches on *Check in the background*. A switch can't be clicked again until its change is saved.
- **Clear saved data** (new, at the bottom of the settings): erases everything the extension has saved (settings, price alarms and their history, table sort and columns, the background check's links, status and permissions, the *Cash columns on the chart* switch) after a second click within 5 seconds. Synced data (settings, alarms, ticker links, table sort and columns) is erased on all your computers, the rest on this one.
- **Fix**: on a wide Alarms page, the *On* switch sits next to *Edit*. The spare width goes to the text columns instead of a gap between them.
- **Fix**: the extension's text on DEGIRO's charts (alarm and order badges, the drag-selection label and, on Portfolio, the cash and change next to the total) uses the font next to it on the page, so it matches DEGIRO's own text.

## 1.23.1 — 2026-11-16
- **Light-theme grey lines**: the grey borders in light mode now use DEGIRO's own grey, on the Orders and Transactions filter pickers, the merged Portfolio table, the alarm panel and the Alarms page.
- **Fix**: the portfolio chart's cash columns, hover tooltip cash and drag selection now line up with the points DEGIRO draws, so the tooltip no longer shows the previous day's cash and a column or selection edge no longer sits between two points.
- **Portfolio chart ends at today**: the line gets a point for today at the current portfolio total, as DEGIRO's own chart does, so the period change matches the total shown next to *Today*.
- **Fix**: on the Orders and Transactions pages, DEGIRO's *Inbox* item no longer looks current next to the extension's Orders or Transactions link (two items looked selected at once).

## 1.23.0 — 2026-11-11
- **Alarms page columns**: a *Columns* menu on the Alarms page chooses which columns to show (Product and On always show); all columns are visible by default. The old *Latest* column is now separate *Price*, *Last* and *Seen* columns, each on one line.
- **Cash on the portfolio chart** (new switch, *Cash on portfolio chart*, on by default): today's cash per currency next to the portfolio total, and a *Cash columns on the chart* switch that shows the cash as stacked columns over the selected period, EUR at the bottom. Amounts are not converted.
- **Whole units on the portfolio chart**: the period change, the drag-selection label, the cash and (with *Cash on portfolio chart* on) DEGIRO's *Portfolio value* in the hover tooltip are shown in whole units (e.g. € 124.288). The portfolio total keeps its cents.
- **Full product names** in the merged Portfolio table: the Product column keeps DEGIRO's own width by default; the » button in its header shows full names. Remembered only with *Remember Portfolio table sort & columns* on.
- **Merged Portfolio table columns**: *Exchange* and *Last update* are no longer in the merged table. *Symbol/ISIN* and *Delay* are hidden by default.

## 1.22.0 — 2026-11-06
- **Merged Portfolio table** (optional): a new switch in Settings, *Merge holdings into one table*, combines Shares, Trackers (ETFs) and Structured products into one sortable table on the Portfolio page, with a *Type* column and a *Columns* menu. Off by default.
- **Remember Portfolio table sort & columns**: a sub-setting that keeps the merged table's sort and hidden columns across reloads. Off by default.
- **Fix**: the merged Portfolio table's *Delay* column shows each holding's own colour dot again (real-time, delayed, end-of-day), instead of one colour copied for the whole column.
- **Fix**: rows in the merged Portfolio table match DEGIRO's own row height again, instead of running slightly taller.
- **Fix**: a product name in the merged Portfolio table opens that product's page again, like DEGIRO's own table.

## 1.21.6 — 2026-11-05
- **Fix**: the *Edit price alarm* panel opened from a gold alarm badge on the product chart no longer closes by itself a second later. It stays open on that product page until you close it, save, or leave the page.

## 1.21.5 — 2026-11-03
- **Price alarm without a current price**: when DEGIRO shows no current price yet, the *Set price alarm* panel now asks for the direction (*Rises to* or *Falls to*) instead of showing an error for a valid price. *Set* is enabled once you pick one.
- **DEGIRO font**: the extension's chart range-selection tooltip, portfolio period change, order badges and alarm badges now use Roboto (DEGIRO's own font), replacing a stale Inter reference.

## 1.21.4 — 2026-11-02
- **Fix**: dragging on the portfolio chart to select two dates no longer throws an error and stops working when DEGIRO redraws the chart at the same moment. The drag now resets cleanly and works again on the next try, without a reload.
- **Fix**: on a product chart, pressing Esc while still dragging a range selection no longer leaves a stale selection that reappears — wrongly anchored at the chart's start — on the next move before you release the pointer.
- **DEGIRO colours**: the red, blue and grey of the extension's values, labels and chart markers now match DEGIRO's current palette.
- **Tests and developer notes**: unit coverage of the shared helpers and the settings sanitizer, integration coverage of hidden sections, compact pricing data, the header dates, the period change and the status report.

## 1.21.2 — 2026-10-31
- **Faster**: open orders appear on the chart about 2 seconds sooner after a product page opens, and the portfolio change appears as soon as DEGIRO's chart data arrives.
- **Earnings date in the product header**: the next earnings date from DEGIRO's Earnings section sits after the ex-dividend date. Click it to jump to Earnings. It has its own switch in Settings.
- **Click alarm badge to edit**: clicking a gold alarm badge on the product chart opens the alarm editor for that price, matching the order-badge click-to-edit behaviour. The sub-setting *Click badge to edit* (under *Alarms on the chart*) can switch it off.
- **Buy and Sell buttons on the Alarms page**: each alarm row now has DEGIRO's own "B"/"S" pill buttons before the product name, matching Transactions and Orders. Navigates to that product's overview page.
- **Alarms page rows on one line**: the product shows only its name, like Transactions; the symbol is in the name's tooltip. Two products with the same name (one ETF on two exchanges) show their symbol after it: *iShares Core MSCI World · IWDA*.
- **Remember the Orders sort order**: Orders → Outstanding keeps the column and direction you last sorted by, across reloads and navigating away and back. Its own switch in Settings, *Remember Orders sort order*.

## 1.21.0 — 2026-10-30
- **Price alarms.** An *Alarm* button (bell) after *Sell* on the page of a product in your Favourites opens a *Set price alarm* panel: price, direction (above or below, from the current price) and repeat (*Once*, *Once a day*, *Every time*), with this product's alarms. The button shows how many of the product's alarms are switched on. When the price is reached, a banner appears in every open DEGIRO tab.
- **Alarms page and sidebar item**: all alarms sorted by product, then price (high to low), with status filters, a product picker, on/off switches, **Edit** (change the price and repeat of an alarm), delete and live prices. The status (*Waiting*, *Fired*, *No trading now*, *Not in current list*, off) is shown as a coloured label, and a "?" next to *Status* explains each one. The sidebar item shows how many banners are open.
- **Alarms on the chart**: a gold badge at the price of each switched-on alarm on the product chart (▲/▼ at the edge when out of range).
- Alarms are checked only while DEGIRO's Favourites or a product page is open; up to 25 alarms. The list syncs with your Chrome profile. *Price alarms* and *Alarms on the chart* each have their own switch in Settings.
- **Fix**: when Chrome couldn't read the settings, features you had switched off came back on until the next good read; the last good settings now stay.
- **Fix**: on Transactions, a fee shown as "–" now counts as 0 in the Fees total, and a "–" value is no longer read as a currency.
- **Fix**: the Transactions filters and totals were missing while DEGIRO's upper panel was open.
- **Fix**: hovering *Products* in the sidebar no longer highlights the Orders and Transactions links.
- **Fix**: in the product header, the extension's values (period change, spread, ex-dividend date) no longer touch DEGIRO's daily change.

## 1.20.1 — 2026-10-28
- **Feedback link** in Settings: opens a new issue on the project's GitHub page, with the extension version, Chrome version and language filled in.

## 1.20.0 — 2026-10-28
- **Transactions: filters and totals.** Filter by Buy/Sell, currency and product; total buy, total sell and net (buy − sell) per currency, and the fees, for the transactions shown.
- **Choose the columns** on *Orders → Outstanding* and *Transactions* (every column but Product). Hidden by default: *Exchange* on Orders; *Exchange*, *Venue*, *Exchange Rate* and *AutoFX Fee* on Transactions. The choice is remembered and synced.
- **Full product names** on both pages: the other columns fit their content and Product gets the spare width.
- **Orders and Transactions in the sidebar**, below Products, with their own switch in Settings.
- **Orders filter** now recognises Buy/Sell in any DEGIRO language, and drops a picked currency that is no longer in the table.
- **Fix**: on the Portfolio chart, the range selection could be drawn over the top of the page after coming back from another page.

## 1.19.3 — 2026-10-27
- **Order badges**: one badge per order. Orders at the same price no longer add up into one badge that opened only the first; they sit side by side, and each opens its own order.

## 1.19.2 — 2026-10-26
First public release on the Chrome Web Store.
- **Bid/ask spread** row in *Pricing data*, and the spread in the product header.
- **Ex-dividend date** in the product header.
- **Compact Pricing data.**
- **Change for the selected chart period** in the product header.
- **Chart range selection:** drag on the price chart to see the change between two points.
- **Portfolio chart:** change for the selected period, and range selection; respects DEGIRO's "hide values" mode.
- **Open orders on the chart**, with click-to-edit (opens DEGIRO's *Adjust order*).
- **Filters and totals on Orders → Outstanding.**
- **Click outside or Esc closes *Adjust order*** without saving.
- **Hides *Cash compensation*** and any section titles you add.
- **Settings** with a switch for every feature, applied live; the popup shows whether each feature works on the current page.
- Works in every DEGIRO language and number format, in the dark theme and the narrow layout. Translated into English, Dutch, German, French, Spanish, Italian and Portuguese.
