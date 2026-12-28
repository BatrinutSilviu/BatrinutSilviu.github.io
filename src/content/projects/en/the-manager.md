---
title: The Manager
kind: Business management app
order: 1
summary: One app for a business’s calendar, clients, invoices, stock and money. A sports community and a physical therapy practice already run on it.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/management-events.png, alt: "List of events with income, costs and profit", caption: "Events with their income, costs and profit (demo data)" }
  - { src: ../../../assets/shots/management-modules.png, alt: Page where parts of the app are turned on and off, caption: Each business turns on only the parts it needs }
  - { src: ../../../assets/shots/practice-calendar.png, alt: Week calendar with therapy sessions of invented patients, caption: "The same app set up for a practice, with invented patients" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: List of invoices and receipts with the total issued and paid, caption: "Invoices and receipts (demo data)" }
---

## The need

Many small businesses keep clients in one place, the calendar in another and the money in a spreadsheet. At the end of the month, somebody has to put it all together by hand.

## What I built

- **Events or sessions** in a calendar, each with its people, price, costs and profit.
- **Clients** with their details, notes and history.
- **Invoices, receipts and quotes** with VAT, PDFs and the e-Factura file for Romania.
- **Stock, equipment and expenses**, linked to the event they were used for.
- **Monthly reports** and what each person is owed.
- **Accounts with roles**, so each person sees and changes only what they should.

## Made to fit each business

The app is split into modules that an admin turns on or off, and each one can first be tried on made-up data. A business gets its own copy, with its name, colour, language and database, so data never mixes.

## How it runs

It’s in daily use, on a server I look after, with automatic deploys and backups. Events from the padel and events apps arrive on their own, together with their participants. The app is private, so the pictures here use demo data.
