# Project Context: ENTR 3102 Entrepreneurship & Innovation

## Student
- Seif, rising senior at the American University in Cairo (AUC), New Cairo
- Major: Management of Information and Communication Technology (MICT), minor in Economics
- Background in web development, data science, business finance and business law

## Course
- **Code and title:** ENTR 3102 Entrepreneurship & Innovation
- **Instructor:** Prof. Tarek Hatem (MVP presentation announced by Mona Sheha)
- **Textbook:** Barringer & Ireland, *Entrepreneurship: Successfully Launching New Ventures* (Global Edition)
- **Course style:** Team-based semester challenge. Students form permanent teams, pick a real problem, gather evidence through interviews and observation, then build and test a venture around it.

## Course arc (from class slides)
| Class | Topic | Key ideas |
|---|---|---|
| 1-2 | Introduction to Entrepreneurship | What entrepreneurship is, entrepreneurial mindset, textbook Ch. 1 |
| Design Thinking | Orientation | Empathize, define, ideate, prototype, test |
| 3 | Assignment Workshop | Spotting problems worth solving |
| 4 | From Ideas to Semester Challenge | Problem selection, problem statement formula, evidence and stakeholder map |
| 5 | Customer Discovery | Interviewing customers, separating assumptions from evidence |
| 7 | Feasibility Analysis | Product/service, industry vs. target market, organizational, operational/technical feasibility; Proceed / Revise / Investigate further |
| AI session | Building Tools with AI (Abdalla, cofounder of BlacksmithAI) | 8-step workflow: context.md, 5Ws & H, first principles, ICP & JTBD, PRD for Google Stitch, Stitch UI, Google AI Studio build, 10-second ad (Prompt Cowboy to Gemini Omni) |

**Problem statement formula (Class 4):** [People] struggle to [task or need] when [context], which leads to [consequence].

## Assessments
- **Exam 1:** Sunday 11 October 2026. (Done.)
- **BMC/VPC presentation:** mid-November 2026. (Done.)
- **MVP presentation:** Sunday 29 November 2026. 10 minutes per group. Outline from Mona Sheha: Business Name, Project Statement, Value Proposition Statement, Minimum Viable Product (show the prototype with ads and features and how to navigate). "Ads" means the 10-second video ad from Abdalla's workflow. The prototype is the app built through Stitch and AI Studio. Deck format: Canva (PowerPoint as fallback). Presenter split to be decided by the group after the work is done.

## Group project
- **Team:** Group 6. Seif, Nour Fayed, Youssef Gharib ("Ghareeb"), Lujain Khalifa ("Lujy"), Karl Ishak ("Kiro"), Youssef Ayman ("Youssef", built the VPC)
- **Seif's past parts:** project overview and customer problem; BMC Customer Relationships, Revenue Streams and Key Resources

## CashGo: decisions for the MVP (settled 28 Nov 2026)
All decisions below were approved by Seif and will be reviewed by the group. Prices are test prices, not validated.

**Business name:** CashGo

**Product:** a mobile ATM vehicle booked through an app. (Not courier cash delivery. Earlier "Cash Now" and "Cash at Home" versions are dropped.)

**Segment:** primarily time-constrained students and working adults in Cairo. People with limited mobility appear in the problem statement only; the product, prototype and ad do not address them.

**Project statement (approved):**
> Time-constrained professionals and students in Cairo, and people with limited mobility, struggle to get physical cash when they need it, because withdrawing it means a detour to an ATM that may be far away, crowded, or out of cash. This leads to wasted time, missed payments to people who only accept cash, and dependence on others.

Note: "missed payments to people who only accept cash" comes from Seif's first-principles answers, not the three interviews. Kept by choice.

**Value proposition (approved, Youssef to review):**
> For busy working adults and students in Cairo who lose time getting cash for people who only accept cash, our on-demand mobile ATM, booked through an app, provides cash at a nearby stop on campus or at work, or at their door when they need it. Compared with driving to an ATM or sending someone else with their card, it offers no trip, no parking, no queue and no empty ATMs, for one clear fee.

Open wording issues, not yet changed: "no trip" (group stops still need a short walk) and "one clear fee" (there are several prices).

**How stops work (no fixed schedule; every stop is requested):**
1. **Contract stop:** a company, office, residential compound or other organization signs a contract and books CashGo to come at a set time. The organization pays; withdrawals are free for its employees or residents.
2. **Group stop:** students, or employees whose company has no contract, book a shared stop together. Minimum 10 people (placeholder to test). Below 10, the stop still runs and its fixed total is split among fewer people, never more than a personal order. The app shows "8 of 10 joined, invite 2 more to lower your fee". Before booking closes, each member confirms at the current price or leaves with a refund. Universities do not get contracts (one stop for a whole campus would create queues); students always use group stops or personal orders.
3. **Personal order:** door-to-door to the customer's own location.
- **Every stop uses booked time slots in the app, contract stops included,** so there is never a queue.

**How the withdrawal works:** a cardless one-time code from the app is the main method (choose amount, pay from linked card, bank account or wallet, enter code at the machine). The customer's own bank card is plan B.

**Prices (test prices):**
| Option | Who pays | Price |
|---|---|---|
| Group stop, 10+ people | Each person | EGP 25 per withdrawal |
| Group stop, under 10 | Each person | EGP 250 stop total split among members (8 people = about EGP 32 each), capped at the personal price; groups of 3 or fewer are told to order personally |
| Personal door-to-door | Customer | EGP 100 flat |
| Contract stop | Organization | EGP 25 per booked withdrawal, billed monthly, minimum 10 per visit; free for employees and residents |
Context: off-us ATM fees are capped at EGP 5 (CBE); own-bank ATMs are free; NBE Phone Cash cash-out is 1% (min EGP 2) at ATMs and 2% at Fawry. EGP 100 door-to-door is a guess at the premium end.

**Banks:** a partner bank owns the ATM and supplies the cash; CashGo runs the vehicles, app and bookings. The bank also pays CashGo (amount not stated; an untested assumption). Pitch to banks: (1) cheaper reach than a fixed ATM, because the machine goes where demand is; (2) access to new customers, such as payroll accounts, through CashGo's contracts with companies and compounds. Dropped: "multiplying transactions" and premium-customer perks.

**Pilot area:** Cairo.

**Evidence:** only the three original interviews plus market data (cash still widely used; Egyptians pay for convenience). No tests since. Everything else is labelled an assumption. Suggested before Sunday: show the prototype to 3 people who match the ICP.

## Background research (still useful)
- Agent cash-out already exists at scale (Vodafone Cash agents, Fawry, Basata), so CashGo must sell time saved and reliability.
- First-principles insight: customers need to pay people who only accept cash (doorman, plumber, microbus, kiosk); when they can't get cash in time they miss the payment. ATMs are unreliable: queues and machines that run out of cash.
- BMC/VPC deck market data: about 35% of payments in the Middle East and Africa are cash (BCG, 2025); 79% of money leaving mobile wallets in Egypt is cashed out (NTRA, Q2 2025); about 50% of Egyptians use on-demand delivery apps vs 28% worldwide (PwC, 2025).
- Pilot break-even from the BMC deck (rough assumptions): about EGP 120,000 monthly fixed costs, about 5,100 withdrawals a month.

## Jobs To Be Done (time-constrained customer)
> When I suddenly have to pay someone who only accepts cash and I don't have any on me, I want to get cash without leaving what I'm doing, so I don't miss the payment or look unreliable.
- Functional: pay a cash-only person; get cash with little effort or travel; use money already in my account or wallet
- Emotional: feel in control, not caught off guard; avoid hunting for a working ATM
- Social: not look unreliable; avoid asking a shop owner or friend for cash

## How to work with me
- Answer first, reasoning after. Concise and direct.
- Challenge my approach if it has a flaw. Don't just agree.
- Don't invent numbers, dates, stats or sources. Say so if unsure.
- Do not assume. Bring every conflict to me so we settle it together.
- **Questions:** give a short overview of everything you need, then ask one question at a time and wait for my answer.
- **Practice questions:** interactive quiz with instant feedback, not a static list or spreadsheet.
- **Tutoring vs. making things:** guide me with questions when I'm trying to understand a concept; just build it when I ask for study materials.
- **Writing style:** professional tone for deliverables (presentations, essays, emails). No em dashes, no corporate jargon, no filler openers, no emojis. Should not read as AI-written.
