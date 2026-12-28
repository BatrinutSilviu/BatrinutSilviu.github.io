---
title: Kidokinetiq Admin
kind: Pentru un cabinet de kinetoterapie
category: management
order: 2
summary: Aplicația prin care cabinetul ține calendarul ședințelor, pacienții, evaluările, facturile și munca fiecărui terapeut.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/practice-calendar.png, alt: Calendar săptămânal cu ședințele unor pacienți inventați, caption: "Ședințele săptămânii, cu pacienți inventați" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: Lista facturilor și chitanțelor cu totalul emis și plătit, caption: "Facturi și chitanțe (date demonstrative)" }
  - { src: ../../../assets/shots/practice-statistics.png, alt: Ore lucrate și ședințe pe servicii, caption: "Ore și ședințe pe servicii (date demonstrative)" }
---

## Nevoia

Terapeuții lucrează la cabinet și acasă la pacienți. Trebuie să planifice ședințele, să urmărească progresul fiecărui copil și să știe ce s-a plătit.

## Ce am construit

- **Un calendar** pe zi, săptămână și lună, pentru fiecare terapeut și locație.
- **Pagini de pacient** cu evaluări și grafice care arată progresul în timp.
- **Pachete de ședințe, facturi și chitanțe**, cu PDF și o imagine clară a sumelor rămase de plată.
- **Acces privat pentru părinți**, printr-un link personal și un PIN.
- **Statistici și kilometrii** parcurși la vizitele acasă, pregătite pentru contabilitate.

## Cum funcționează

Are aceeași bază ca Active Management, dar are copia și baza ei de date, așa că datele celor două afaceri nu se amestecă niciodată. Este privată, așa că imaginile folosesc pacienți inventați.
