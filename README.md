# AidLedger

AidLedger is a transparent aid-disbursement coordination dashboard concept for organizations supporting communities across Africa.

It gives an organization a simple place to plan aid programmes, monitor planned distributions, and communicate payment progress. The initial release is a frontend prototype using illustrative demo records.

## What the prototype demonstrates

- An overview of programme budgets, planned distributions, and disbursement progress.
- Programme records with goals, funding targets, and status.
- Distribution tracking with pending, processing, and completed states.
- Activity history and transaction-reference placeholders.
- A responsive dashboard layout for desktop and mobile.

## Current status

**Frontend prototype — not a live payment system.**

The current version uses sample data in the browser. It does not connect to a Stellar network, send or verify payments, authenticate organizations, or store real beneficiary records. Transaction references shown in the interface are illustrative placeholders.

## Planned Stellar integration

The project is intended to evolve toward Stellar-based disbursement tracking. Planned work includes testnet payment workflows and independent verification of transaction details against trusted Stellar network data. A transaction hash entered by a user must not, by itself, be treated as proof of payment.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Privacy and demo data

Use synthetic data only. Do not add real beneficiary names, phone numbers, addresses, bank details, identity documents, or other sensitive personal information to this public prototype.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project direction and contribution guidelines.

## License

MIT. See [LICENSE](LICENSE).
