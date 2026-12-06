# Little Waves Swim Club – enrollment app (Next.js)

Parents sign their children up for swim classes on their phone: pick a season, add children, choose a group and time for each, pay. Brothers and sisters get 10% off. English and Arabic (right-to-left).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # price, payment and format rules
npm run typecheck
npm run build
```

## Where things live

| Folder | What it holds |
| --- | --- |
| `src/app` | Next.js App Router: layout, fonts, design tokens (`globals.css`) |
| `src/lib` | Pure logic, no React: club rules (`config.ts`), seasons & groups (`catalog.ts`), pricing, validation, formatting |
| `src/services` | Swappable edges: class capacity (`availability.ts`), payments (`payment.ts`). Both are demo versions today |
| `src/state` | Enrollment state: one reducer with typed actions and selectors (`enrollment.ts`), provided by `EnrollmentProvider` |
| `src/i18n` | All words in English and Arabic (`dictionaries.ts`) and the language/direction provider |
| `src/components/ui` | Generic building blocks: Button, Card, Chip, Badge, TextField, IconButton, ProgressBar |
| `src/components/layout` | App shell (phone / tablet frame / desktop 3D), headers, screen layout |
| `src/components/enroll` | Swim-club pieces: PoolHero, SeasonCard, ChildCard, GroupOption, TimeSlotGrid, OrderSummary, PaymentForm, BookingTicket |
| `src/components/steps` | One component per screen, wired together in `EnrollFlow.tsx` |

## Common changes

- **Prices, seasons, groups:** `src/lib/catalog.ts`
- **Class size, hours, discount, ages:** `src/lib/config.ts`
- **Colours, fonts, spacing:** the tokens at the top of `src/app/globals.css`
- **Wording or a new language:** `src/i18n/dictionaries.ts` (TypeScript flags any missing translation)
- **A new step:** add it to `STEPS` in `src/state/enrollment.ts` and map it in `src/components/EnrollFlow.tsx`

## Before going live

- Replace `takenPlaces` in `src/services/availability.ts` with real bookings from a database, and save each booking on the server.
- Replace the demo payment provider in `src/services/payment.ts` with a payment company's hosted checkout. Never collect raw card numbers on your own server.
- Use the club's real seasons, prices and name, and add a privacy policy and terms.
