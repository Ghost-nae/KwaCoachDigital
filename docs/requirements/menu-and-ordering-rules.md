# Menu and Ordering Rules

Status: working requirements supplied by the project requester. Confirm with Kwa Coach before public launch.

## Fulfilment

- Public checkout supports collection only.
- Delivery may be implemented behind a disabled feature flag for future use.
- Do not expose delivery controls, copy or navigation in the customer experience while disabled.

## Menu prices

| Product | Price (ZAR) |
|---|---:|
| Head | 200.00 |
| Beef Ribs | 110.00 |
| Pork Ribs | 100.00 |
| Liver | 45.00 |
| Heart | 45.00 |
| Liver & Heart Combo | 80.00 |
| Wors | 50.00 |
| Full Dolo | 100.00 |
| Half Dolo | 50.00 |
| Belly | 70.00 |
| Steak | 55.00 |
| Pork Chops | 50.00 |
| Achaar | 6.00–7.00 (estimate) |
| Chilli Beans | 6.00–7.00 (estimate) |

## Pap options

- Half Dolo includes one pap.
- Full Dolo does not include pap; customer may add pap for R10.
- Liver & Heart Combo includes one pap.
- Head, Beef Ribs and Pork Ribs do not include pap; customer may add pap for R10.
- No other pap inclusion rule has been supplied yet. Do not infer one.

## Sides

- Achaar and chilli beans are optional add-ons.
- Sides are never compulsory.
- The customer may order a main dish without any sides.
- Current side prices are approximate and must be confirmed before checkout is enabled in production.

## Price integrity

- The backend must calculate order totals from trusted catalogue prices and option rules.
- Never trust a total submitted by the browser.
- Preserve the price charged on each order line as a snapshot so later menu price changes do not rewrite historical orders.

## Launch safeguards

- Treat all prices and rules as working data until approved by the restaurant.
- Do not represent this prototype as Kwa Coach's official ordering platform without written approval.
- Use restaurant-approved photos, logo and branding before launch.
