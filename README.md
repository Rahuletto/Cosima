# Cosima
A beautiful yet captivating weather application in your fingertips.

> Using [WeatherAPI](https://weatherapi.com) for the weather data

No more clutter, look at what matters the most 💖 with the aesthetics you wanted.

## Development

```sh
npm install
npm run lint          # oxlint
npm run lint:fix      # oxlint --fix
npm run format        # oxfmt
npm run format:check  # oxfmt --check
npm run build         # Next.js production build and TypeScript check
```

Linting uses oxlint (`correctness` as errors, `suspicious` as warnings) and formatting uses
oxfmt with a 100-column print width. The existing `.eslintrc.json` file and ESLint
dependencies are retained; no ESLint or Prettier configuration was removed.
