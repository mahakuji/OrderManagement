# Balaji – Restaurant Order Desk

A static ordering web app. No backend or build step is required.

## Files
- `index.html` – page structure
- `style.css` – styling and responsive layout
- `inventory.js` – branch registry and shared unit rules
- `inventory/*.js` – one product catalogue per branch
- `script.js` – search, catalogue UI, cart, and WhatsApp message generation

## Run
Open `index.html` in a modern browser.

## WhatsApp
Enter the vendor's WhatsApp number with country code (for India, start with `91`, without `+` or spaces). The app opens WhatsApp with the order prefilled; the user reviews and taps Send.

## Inventory
Each branch catalogue is kept in its own file under `inventory/`. Oil is ordered in litres, except ghee and Dalda; those and all other items can be ordered in kilograms or grams.
