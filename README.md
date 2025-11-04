# Sticker Shop - Programming Language Stickers

A demo e-commerce application for showcasing an embedded checkout solution. Built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

- Browse programming language stickers
- Add items to cart
- Adjust quantities
- View order preview
- Checkout page (placeholder for embedded checkout integration)
- Order confirmation page

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Package Manager**: npm

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

## Project Structure

```
stickershop/
├── app/                      # Next.js App Router pages
│   ├── cart/                 # Shopping cart page
│   ├── checkout/             # Checkout flow
│   │   ├── preview/         # Order preview page
│   │   └── page.tsx         # Checkout page (embed integration point)
│   ├── confirmation/         # Order confirmation page
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home/shop page
├── components/              # React components
│   ├── Navigation.tsx       # Navigation bar with cart indicator
│   └── StickerCard.tsx      # Product card component
├── contexts/                # React Context providers
│   └── CartContext.tsx      # Shopping cart state management
├── data/                    # Data files
│   └── stickers.json        # Product database (JSON)
├── public/                  # Static assets
│   └── logos/              # SVG logo files
├── types/                   # TypeScript type definitions
│   └── index.ts
└── utils/                   # Utility functions
    └── orderUtils.ts        # Order ID generation
```

## Sticker Collection

All stickers feature programming language logos with permissive licenses:
- JavaScript
- TypeScript
- Python
- React
- Rust
- Go
- Node.js
- Vue.js
- Ruby
- Swift

## Embedded Checkout Integration

The checkout page (`app/checkout/page.tsx`) includes a placeholder for your embedded checkout solution.

### Integration Point

Replace the dashed placeholder box with your checkout component:

```tsx
<YourEmbeddedCheckout
  orderId={orderId}
  amount={total}
  onSuccess={() => router.push('/confirmation?orderId=' + orderId)}
/>
```

## Order Flow

1. **Shop** (`/`) - Browse and add stickers to cart
2. **Cart** (`/cart`) - Review items, adjust quantities
3. **Order Preview** (`/checkout/preview`) - Review order details
4. **Checkout** (`/checkout`) - Complete purchase (embedded checkout integration point)
5. **Confirmation** (`/confirmation`) - Order success page

## Order ID Generation

Order IDs are generated client-side using a combination of timestamp and random string:
- Format: `ORD-{timestamp}-{random}`
- Example: `ORD-LXYZ1234-ABC5678`
- **Note**: Order IDs are not persisted (suitable for demo purposes)

## Deployment

This app is ready to deploy on Fly.io or any platform that supports Next.js:

### Fly.io Deployment

1. Install the Fly CLI
2. Run `fly launch` in the project directory
3. Follow the prompts to configure your app
4. Deploy with `fly deploy`

## License Notes

All programming language logos used in this project have permissive licenses:
- JavaScript logo: Public domain
- TypeScript logo: Apache 2.0
- Python logo: PSF trademark (freely usable)
- React logo: MIT
- Rust logo: MIT/Apache 2.0
- Go logo: BSD 3-Clause
- Node.js logo: Various open licenses
- Vue.js logo: MIT
- Ruby logo: CC BY-SA
- Swift logo: Apache 2.0

## Development Notes

- Cart state is managed in memory (cleared on page refresh)
- No backend database (products loaded from JSON)
- Order IDs are generated but not stored
- Checkout page includes a "Skip to Confirmation" button for testing (remove in production)

## Next Steps

1. Integrate your embedded checkout solution in `app/checkout/page.tsx`
2. Connect to a real payment processor
3. Set up order persistence (database)
4. Add user authentication
5. Implement order history
6. Add email confirmations
7. Deploy to Fly.io
