# Loyalty Points Tracker

A small loyalty-card tracker for a coffee shop ("Bean & Leaf Coffee"). Members earn 10 points per $1 spent, climb Bronze → Silver → Gold tiers, and redeem points for rewards — all in the browser with realistic sample data.

## What it does

- **10 members** with points, visit counts and join dates, sorted by points
- **Tiers** — Bronze (0+), Silver (500+), Gold (1000+), each with its own perk; a progress bar shows how far a member is to the next tier
- **Earn points** — enter a purchase amount and add it: $12.50 earns 125 points and adds a visit
- **Redeem rewards** — 5 rewards from Free drip coffee (150 pts) to a Free bag of house beans (700 pts); the button is disabled when the member cannot afford it
- **Filters** — by tier (Bronze / Silver / Gold) and by name search
- **"Add sample purchase ($12.50)"** — adds 125 points to Maya Chen (1,240 → 1,365 points)
- **Reset demo** restores the original 10 members

## Sample numbers

10 members, 8,065 total points, 3 Gold members, 12 rewards redeemed in total. Maya Chen starts at 1,240 points — already Gold, the top tier.

## Run it

Open `index.html` in a browser, or serve the folder with any static server. No build step, no dependencies.

Built by [@frenkiofficial](https://github.com/frenkiofficial).
