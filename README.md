# EvaCars Moldova

Run `npm run dev` in this folder and open the local address printed by Next.js. The configurator is at /#studio. Keep the server running while editing. Next.js Fast Refresh applies saved component and CSS changes to the open tab. Changes to dependencies or server configuration may require restarting.

On a fresh checkout, install dependencies once with `npm ci`. Use `npm test` for the vehicle, quote and model tests. Use `npm run build` and `npm start` for production mode.

## Source

- app/theme.css defines the storefront and responsive wizard layout.
- components/Store.jsx handles storefront navigation, cart and simulated checkout.
- components/Studio.jsx handles view controls and configuration steps.
- components/model.mjs holds the vehicle ranges and illustrative SVG geometry.
- components/shop.mjs handles selection rules and pricing.

The Romanian demo has 66 vehicle variants from evacars.md, checked 27 December 2026. Model 3 package, pad, emblem and trunk rates were verified. Other prices and geometry are illustrative. Obtain permission for the original EvaCars photos and logo before publishing.

The cart and current selection use local browser storage. No orders, personal form data or payments are sent. Phone and email links open external apps.
