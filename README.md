# Frutta

Customer app for Frutta — fresh juices, daily specials, weekly menus, event catering and live order tracking.
Built with Expo SDK 58, React Native 0.88 and TypeScript. All data is served by an in-memory mock backend, so the
app runs end to end without a server.

## Getting started

```bash
npm install
npm start
```

Scan the QR code with Expo Go (SDK 58) or press `a` / `i` to open an Android emulator or iOS simulator.

Sign in with any username (3+ characters) and password (6+ characters).

## Scripts

| Command                 | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| `npm start`             | Start the Metro dev server                |
| `npm run android`       | Start and open on Android                 |
| `npm run ios`           | Start and open on iOS                     |
| `npm run typecheck`     | Type-check with `tsc`                     |
| `npm run lint`          | Lint with ESLint (Expo config + Prettier) |
| `npm run lint:fix`      | Lint and auto-fix                         |
| `npm test`              | Run the Jest test suite                   |
| `npm run test:watch`    | Run tests in watch mode                   |
| `npm run test:coverage` | Run tests with a coverage report          |
| `npm run format`        | Format the codebase with Prettier         |
| `npm run format:check`  | Verify formatting                         |

## Tech stack

- Navigation: Expo Router (typed routes, protected route groups, right-side drawer, bottom tabs)
- Server state: TanStack Query with a mock API layer that simulates latency
- Client state: Zustand (session persisted in Expo SecureStore, cart in memory)
- Forms: React Hook Form + Zod
- UI: React Native StyleSheet with design tokens, Expo Image, React Native SVG icons, FlashList, Reanimated
- Fonts: Roboto and Roboto Mono via `@expo-google-fonts`
- React Compiler enabled, TypeScript strict mode

## Project structure

```
src/
  app/            Route files only (thin re-exports of feature screens) and navigator layouts
  features/       Feature modules: auth, home, catalog, events, orders, account,
                  notifications, feedback, content, service-area
    <feature>/
      api/        Service functions (mock backend calls) and React Query hooks
      components/ Feature-specific UI
      screens/    Screen components consumed by src/app
      store/      Zustand stores (where needed)
      types.ts    Domain types
      index.ts    Public API of the feature
  components/
    ui/           Shared design-system components (Text, Button, Chip, AppHeader, sheets, dialogs, states)
    app/          App-shell components (brand splash, error boundary screen)
  lib/            Framework-agnostic helpers (mock request, query client, formatting, storage, haptics, toast)
  mocks/          Mock database and fixtures used by the service layer
  theme/          Design tokens (colors, typography, spacing, radii, shadows)
  constants/      App constants and image registry
  hooks/          Shared hooks
  providers/      App-level providers
__tests__/        Router integration tests (Jest + React Native Testing Library)
assets/images/    Brand artwork and app icons
```

## Testing

Tests run on Jest 30 with the `jest-expo` preset and React Native Testing Library 14. They live in `__tests__/`
because `src/app` may only contain routes.

Every test renders the real router with `renderRouter('./src/app')` from `expo-router/testing-library` against the
mock backend:

- `first-launch.test.tsx` walks through onboarding, login validation and sign-in.
- `routes.test.tsx` opens every signed-in route and checks its heading and that React logs no errors.
- `user-flows.test.tsx` covers ordering a daily special, signing out, the account drawer, invoices, feedback and
  content pages.

`jest.setup.ts` removes the mock API latency and mocks the native splash screen and safe-area insets. Reanimated
runs through its own Jest resolver (`react-native-reanimated/jest/resolver`).

## Troubleshooting

On Windows, `npx` (and therefore `npx expo install`) can fail to start npm when the project path contains a space,
for example `D:\frutta app`. Use the npm scripts above, run binaries directly (`node node_modules/expo/bin/cli`),
or move the project to a path without spaces.

## Connecting a real backend

Screens only talk to React Query hooks, and hooks only call the service objects in each feature's `api/` folder.
To switch to a live API, replace the bodies of the `*-service.ts` functions with HTTP calls returning the same
types; screens, hooks and query keys stay unchanged. The `src/mocks` folder can then be removed.

## Conventions

- Kebab-case file names, named exports, one component per file
- Features import each other only through their `index.ts`
- Colors, radii, spacing and shadows come from `src/theme`; text always goes through the shared `Text` component
- No code comments; names and types carry the intent
