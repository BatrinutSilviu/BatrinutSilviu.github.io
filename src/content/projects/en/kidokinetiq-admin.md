---
title: Kidokinetiq Admin
kind: For a physical therapy practice
category: management
order: 2
summary: Everything about a patient in one file, from diagnoses, evaluations and progress to session packages, and a page of their own for the parents.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
highlights:
  title: Built around the patient
  items:
    - { title: The patient’s file, text: "Diagnoses, attending doctors, medication, other therapies, notes and every session, on one page and as a PDF." }
    - { title: Evaluations and progress, text: "The practice defines its own evaluation methods. Each result sits next to the one before, and charts show the progress over time." }
    - { title: Session packages, text: "How many sessions are done, booked and left, until when the package is valid, and whether it’s paid." }
    - { title: The parents’ page, text: "Parents open it with a personal link and a PIN. They see upcoming sessions, packages and what there is to pay, but not the therapist’s notes." }
    - { title: Sessions at home or at the practice, text: "A calendar for each therapist and location, with the kilometres driven to home visits worked out for accounting." }
    - { title: Payment in batches, text: "A family can pay an invoice in parts. Each part is ticked when it comes in, and parents see what’s left." }
shots:
  - { src: ../../../assets/shots/practice-patient.png, alt: "An invented patient’s file with diagnoses, progress charts, packages and amounts owed", caption: "A patient’s file, with progress charts and packages (invented patient)" }
  - { src: ../../../assets/shots/practice-parent.png, alt: "The page a parent sees, with amounts to pay and upcoming sessions", caption: "What the parent of the same invented patient sees" }
  - { src: ../../../assets/shots/practice-calendar.png, alt: Week calendar with therapy sessions of invented patients, caption: "The week’s sessions, with invented patients" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: List of invoices and receipts with the total issued and paid, caption: "Invoices and receipts (demo data)" }
---

## The need

Therapists work at the practice and at patients’ homes. They need each child’s whole story at hand, and parents want to know when the next session is and what they have to pay.

## How it differs from Active Management

Active Management is about events: who came, what they cost and how the money is divided. Kidokinetiq Admin is about people followed over months, so the patient’s file is at its centre. Evaluations, packages, therapists’ documents and the parents’ page exist only here.

## How it runs

Both apps share the same technical foundation, but the practice has its own copy and its own database, so data never mixes. The app is private, and the pictures here use invented patients.
