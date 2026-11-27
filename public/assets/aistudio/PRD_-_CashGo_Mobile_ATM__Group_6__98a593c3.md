# PRD: CashGo Mobile ATM (Group 6)

28 Nov 2026 · Seif Molokhia

## Overview

CashGo is a mobile ATM vehicle that customers book through an app, so they get cash at a nearby stop or at their door instead of detouring to an ATM. This PRD describes the MVP app for Google Stitch and Google AI Studio. Every price and rule here is a test version to validate, not a proven result.

**Project statement**

Time-constrained professionals and students in Cairo, and people with limited mobility, struggle to get physical cash when they need it, because withdrawing it means a detour to an ATM that may be far away, crowded, or out of cash. This leads to wasted time, missed payments to people who only accept cash, and dependence on others.

**Value proposition**

For busy working adults and students in Cairo who lose time getting cash for people who only accept cash, our on-demand mobile ATM, booked through an app, provides cash at a nearby stop on campus or at work, or at their door when they need it. Compared with driving to an ATM or sending someone else with their card, it offers no trip, no parking, no queue and no empty ATMs, for one clear fee.

**Scope:** the MVP serves time-constrained students and working adults in Cairo. People with limited mobility are part of the problem but are not addressed in this version.

## Users and stop types

CashGo has no fixed schedule: every stop happens because someone requested it, and every stop uses booked time slots so nobody queues.

| Stop type | Who uses it | Who pays | How it is triggered |
| --- | --- | --- | --- |
| Contract stop | Employees or residents of a company, office or residential compound with a CashGo contract | The organization; free for its people | The organization books a visit at a set time |
| Group stop | Students, and employees whose company has no contract | Each person, per withdrawal | People book together; target 10 people |
| Personal order | Anyone | The customer | One customer orders CashGo to their own location |

**Group stop rules**

- The target is 10 people. This is a placeholder to test, not a researched number.
- Below 10 people the stop still runs, and its fixed total is split among the people who joined. Each person pays more, but never more than a personal order.
- Groups of 3 or fewer are told to order personally, because splitting would cost more.
- Before booking closes, each member confirms at the current price or leaves and gets a refund.
- Universities do not get contracts. One stop for a whole campus would create queues, so students always use group stops or personal orders.

**Other users**

- **Organization admin:** books contract visits, sees usage and monthly bills.
- **CashGo operations:** assigns vehicles, confirms routes and handles cancellations.
- **Partner bank:** owns the ATM and the cash inside it.

## Core features (MVP)

The MVP has one job: let a customer book a withdrawal, know exactly when CashGo arrives, and take the cash with a code in under a minute.

| Feature | MVP | Later |
| --- | --- | --- |
| Choose stop type: join a group stop, book a personal order, or use your organization's contract stop | Yes | |
| Pick a time slot | Yes | |
| Choose the withdrawal amount | Yes | |
| See the price before booking | Yes | |
| Pay the fee and fund the withdrawal from a linked card, bank account or wallet | Yes | More wallets |
| Group progress bar ("8 of 10 joined") with a live fee and an invite link | Yes | |
| Confirm or leave a group before booking closes, with a refund | Yes | |
| Live vehicle tracking and arrival alerts | Yes | |
| Cardless one-time code to withdraw at the machine | Yes, the main method | |
| Withdraw with your own bank card | Yes, as plan B | |
| Booking history and receipts | Basic | Exportable statements |
| Organization dashboard to book visits and see monthly usage | Simple view | Full admin tools |
| Accessibility features for limited mobility | No | Later version |

## Key screens and flows

The customer app has 8 screens; the main flow goes from Home to the withdrawal code in 5 taps.

1. **Home.** Greeting, one big button "Get cash", and three cards below it: "Join a group stop near you", "Order to my location (EGP 100)", and "My company stop" (shown only if the user's organization has a contract). Upcoming booking shown at the top if there is one.
2. **Group stops near you.** A list of open group stops with place (e.g. "AUC Gate 4", "Office Park, New Cairo"), time slot, a progress bar like "8 of 10 joined", and the current fee per person. Button: "Start a new group stop".
3. **Group stop details.** Map pin, time slot, live fee ("Your fee now: EGP 32. Invite 2 more to drop it to EGP 25"), an invite link button, and "Join".
4. **Personal order.** Current location on a map, editable address, choose a time ("As soon as possible" or a later slot), flat fee EGP 100.
5. **Amount and payment.** Choose the withdrawal amount with quick picks (EGP 500, 1,000, 2,000, custom). Pay from a linked card, bank account or wallet. A summary shows the amount, the fee and the total before "Confirm booking".
6. **Booking confirmed and tracking.** Live map with the CashGo vehicle, arrival time, slot time, and a status line ("On the way", "Arrived"). For group stops: "Booking closes in 2 hours. Confirm at EGP 32 or leave with a refund."
7. **Withdraw.** A large one-time code with a countdown, the instruction "Enter this code at the CashGo machine", and a small link underneath: "Use my card instead".
8. **Activity.** Past withdrawals with date, place, amount, fee and receipt.

**Organization admin (simple web view):** book a contract visit (date, time, address, expected number of people), see upcoming visits, and see the monthly bill (number of withdrawals x EGP 25).

**Main flow:** Home, choose stop type, pick slot, choose amount and pay, track, enter the code at the machine, take the cash.

## Pricing and business model

CashGo charges a flat fee per withdrawal, because it competes with ATMs that cost EGP 0 to 5 and must be worth the time it saves. All prices below are test prices.

| Option | Who pays | Price |
| --- | --- | --- |
| Group stop, 10 or more people | Each person | EGP 25 per withdrawal |
| Group stop, under 10 people | Each person | The EGP 250 stop total split among members (8 people = about EGP 32 each), never more than EGP 100 |
| Personal order, door-to-door | The customer | EGP 100 flat |
| Contract stop | The organization | EGP 25 per booked withdrawal, billed monthly, minimum 10 per visit; free for employees and residents |

**Revenue streams**

- Withdrawal fees from group stops and personal orders
- Monthly contract bills from companies, offices and residential compounds
- Payments from partner banks (amount not set; an untested assumption)

**Partner banks**

A partner bank owns the ATM and supplies the cash; CashGo runs the vehicles, the app and the bookings. The bank pays CashGo because:

1. **Cheaper reach than a fixed ATM.** The machine goes where the demand is instead of waiting in one rented spot.
2. **New customers through CashGo's contracts.** Each company or compound CashGo serves puts the bank in front of its employees and residents, a natural route to payroll accounts.

**What customers pay today:** the CBE caps off-us ATM withdrawal fees at EGP 5 (Zawya), and banks still charge EGP 5 in 2026 (FABMISR schedule of charges, June 2026). NBE Phone Cash charges 1% (minimum EGP 2) at ATMs and 2% at Fawry (Banky).

## Design direction

Functional and minimal: every screen does one thing, and the next action is always one obvious button.

- Mobile app, portrait
- White background, one accent colour for buttons and the vehicle on the map, dark grey text
- Large type for prices, times and the withdrawal code
- Prices always shown in EGP before any confirm button
- No ads, banners or promotions inside the app
- English first, with room for Arabic later

## Assumptions to test

Our evidence so far is three customer interviews plus market data; everything below is still an assumption.

| Assumption | Why it matters | How to test |
| --- | --- | --- |
| Students and working adults will pay EGP 25 for a group stop and EGP 100 for door-to-door | The whole revenue model depends on it | Show the prototype with prices to people who match our customer and ask them to book |
| 10 people is the right group target | Sets the fee and whether stops cover their cost | Track how often groups reach 10 in a pilot |
| Companies and compounds will sign contracts | Contracts are our steady revenue | Pitch to 2 or 3 companies or compounds |
| A bank will own the ATM and also pay CashGo | Without a bank partner there is no machine | Talk to a bank's retail or digital team |
| Customers miss payments to people who only accept cash | Part of our problem statement; comes from our own analysis, not interviews | Ask in the next interviews |
| Regulation allows a bank-owned ATM run from a third-party vehicle | Could block the model | Check Central Bank of Egypt rules with the partner bank |

**Evidence we have:** about 35% of payments in the Middle East and Africa are still cash (BCG, 2025); 79% of money leaving mobile wallets in Egypt is cashed out (NTRA, Q2 2025); about half of Egyptians use on-demand delivery apps, versus 28% worldwide (PwC, 2025).
