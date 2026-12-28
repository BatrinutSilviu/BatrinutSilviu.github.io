---
title: Kidokinetiq Admin
kind: For a physical therapy practice
category: management
order: 2
summary: The app the practice uses for its session calendar, patients, evaluations, invoices and the work of each therapist.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/practice-calendar.png, alt: Week calendar with therapy sessions of invented patients, caption: "The week’s sessions, with invented patients" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: List of invoices and receipts with the total issued and paid, caption: "Invoices and receipts (demo data)" }
  - { src: ../../../assets/shots/practice-statistics.png, alt: Hours worked and sessions by service, caption: "Hours and sessions by service (demo data)" }
---

## The need

Therapists work at the practice and at patients’ homes. They need to plan sessions, follow each child’s progress and know what has been paid.

## What I built

- **A calendar** by day, week and month, for each therapist and location.
- **Patient pages** with evaluations and charts that show progress over time.
- **Packages of sessions, invoices and receipts**, with PDFs and a clear view of what is still owed.
- **Private access for parents**, through a personal link and a PIN.
- **Statistics and kilometres** driven to home visits, ready for accounting.

## How it runs

It shares its foundation with Active Management, but has its own copy and its own database, so the two businesses’ data never mixes. It’s private, so the pictures here use invented patients.
