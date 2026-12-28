---
title: Active Management
kind: For a sports community
category: management
order: 1
summary: The app the organisers use for events, participants, money, stock and what each person is owed.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/management-dashboard.png, alt: "Dashboard with the year’s income, expenses, profit and a chart by month", caption: "The dashboard, with the year at a glance (demo data)" }
  - { src: ../../../assets/shots/management-events.png, alt: "List of events with income, costs and profit", caption: "Events with their income, costs and profit (demo data)" }
  - { src: ../../../assets/shots/management-modules.png, alt: Page where parts of the app are turned on and off, caption: An admin turns on only the parts that are needed }
---

## The need

Active organises dozens of events in several sports. Fees, venue costs, prizes and the organisers’ share used to be followed in a spreadsheet.

## What I built

- **Events** with participants, prices, discounts, costs and the profit of each.
- **Monthly reports**, community funds and what each organiser is owed.
- **Clients, invoices and quotes** with VAT, PDFs and the e-Factura file for Romania.
- **Stock, equipment, vouchers and partners**, linked to the events they’re used for.
- **Accounts with roles**, so each person sees and changes only what they should.

## Connected to the other apps

Events from Active Padel and Active Events arrive on their own, together with their participants. Nobody types them in twice.

## How it runs

It’s in daily use, on a server I look after, with automatic deploys and backups. The app is split into modules, so the same foundation also runs Kidokinetiq Admin. It’s private, so the pictures here use demo data.
