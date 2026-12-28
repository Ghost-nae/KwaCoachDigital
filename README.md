# Kwa Coach Digital

A restaurant ordering and operations platform prototype for Kwa Coach, Klipspruit, Soweto.

## Project status

**Milestone 0 — foundation scaffold.** This repository is a development prototype, not an official Kwa Coach ordering service. Public launch requires the restaurant's approval and confirmation of menu details, imagery, operating hours, payment arrangements and policies.

## Planned architecture

- `frontend/customer-web`: React + TypeScript customer ordering experience.
- `backend/kwa-coach-api`: Java 17 + Spring Boot REST API.
- `database`: schema and migration resources.
- `docs`: requirements and architecture decisions.

## Initial business rules

- Customer-facing fulfilment is **collection only**.
- Delivery is a future capability and must remain disabled and absent from public UI until explicitly enabled.
- Sides are optional; no side is required to place an order.
- Pap rules:
  - Half Dolo includes pap.
  - Full Dolo: pap is optional at R10.
  - Liver & Heart Combo includes one pap.
  - Beef Ribs, Pork Ribs and Head: pap is optional at R10.
- Other sides are selected separately.
- Prices below are customer-supplied working prices and must be confirmed by Kwa Coach before launch.

## Working menu

| Item | Price |
|---|---:|
| Head | R200 |
| Beef Ribs | R110 |
| Pork Ribs | R100 |
| Liver | R45 |
| Heart | R45 |
| Liver & Heart Combo | R80 |
| Wors | R50 |
| Full Dolo | R100 |
| Half Dolo | R50 |
| Belly | R70 |
| Steak | R55 |
| Pork Chops | R50 |
| Achaar | approximately R6–R7 |
| Chilli Beans | approximately R6–R7 |

Side prices are estimates, not final catalogue prices.

## Development

### Customer web
```bash
cd frontend/customer-web
npm install
npm run dev
```

### Backend
```bash
cd backend/kwa-coach-api
./mvnw spring-boot:run
```

The Maven wrapper will be added with the backend build setup in a later milestone.

## Roadmap

1. Foundation and requirements
2. Customer menu and product customisation
3. Cart and checkout (collection only)
4. Backend catalogue and order API
5. Cashier and kitchen operations
6. Management portal, reporting and notifications
7. Security, testing and deployment

## Branding and assets

Use only assets that are approved for this project. Publicly discoverable photos are not automatically licensed for commercial reuse. Replace prototype imagery with restaurant-approved photographs before launch.
