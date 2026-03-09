# GameCart 3D MVP

A startup-style web prototype for immersive online shopping inside a 3D supermarket.

## Run

Because this app uses ES modules from a CDN, serve it with any static server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Highlights

- Futuristic landing screen with startup positioning.
- Interactive 3D supermarket built with Three.js.
- Human-height first-person movement (WASD / arrows + mouse look).
- 25 demo products across categories:
  - Fruits & Veg
  - Dairy
  - Snacks
  - Drinks
  - Bakery
- Product detail modal + add-to-cart flow.
- Always-available floating cart (qty edits, remove, totals).
- Simple checkout modal (name, phone, address) with success state.
