# Product Management App

An Angular (v22) + Tailwind CSS product catalog application with custom pipes and reusable product cards.

## Key Concepts

- `Product` interface (`id`, `name`, `price`, `category`, `image`, `stock`, `createdDate`)
- Components: `ProductList`, `ProductCards`, and `ProductDetails`
- Built-in `CurrencyPipe` (`BDT`) and custom `StockStatusPipe` (`stockStatus`)
- `@for` control flow and `@Input()` / `@Output()` event handling

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Scripts

- `npm start` — Start the development server (`ng serve`)
- `npm run build` — Build the project (`ng build`)
- `npm test` — Run unit tests (`ng test`)
