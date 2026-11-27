# Bargain Beacon — Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/gugugagagugugaga313-boop/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/gugugagagugugaga313-boop/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder for shoppers, built for the
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01)
competition on [make.fun](https://make.fun).

## What it does

Bargain Beacon lists **40 Black Friday deals across 3 stores** (Amazon, Best Buy,
HexClad), each checked on 27 November 2026. Every deal shows the product, the
store, the sale price, the usual price, the discount, how much you save, a link
to the product at that store, and when and where the price was checked.

Every deal also carries an honest verdict:

- **New low** — the lowest price the source has ever tracked.
- **Strong deal** — a 365-day low or well under the last sale price.
- **Fair deal** — a real cut that only matches an earlier sale.

The finder sorts the best deals first and lets you search by name, filter by
category, store and minimum discount, and open a detail view for any deal.
Filtered views are shareable (`?category=Audio&min=40`).

## How the deals were checked

Every price was read on 27 November 2026 from the store itself or from a deals
roundup that names the store: Product Bible's Amazon Black Friday roundup, the
New York Post's live Black Friday tracker, and USA TODAY's sale roundup, all
read the same day. The "usual" price is the store's list price or its typical
price as the source states it. Prices move and stock runs out — confirm the
price at the store before you buy.

## Run it

```sh
node serve.ts --port 8080
```

Then open http://localhost:8080. No build step, no network requests: the site
is a static page with vanilla JavaScript and its own data file.

## Hand-in

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
