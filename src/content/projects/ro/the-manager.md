---
title: The Manager
kind: Aplicație de administrare
order: 1
summary: O singură aplicație pentru calendarul, clienții, facturile, stocul și banii unei afaceri. O folosesc deja o comunitate sportivă și un cabinet de kinetoterapie.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
shots:
  - { src: ../../../assets/shots/management-events.png, alt: "Lista evenimentelor cu încasări, costuri și profit", caption: "Evenimente cu încasările, costurile și profitul lor (date demonstrative)" }
  - { src: ../../../assets/shots/management-modules.png, alt: Pagina din care se pornesc și se opresc părți ale aplicației, caption: Fiecare afacere pornește doar părțile de care are nevoie }
  - { src: ../../../assets/shots/practice-calendar.png, alt: Calendar săptămânal cu ședințele unor pacienți inventați, caption: "Aceeași aplicație pregătită pentru un cabinet, cu pacienți inventați" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: Lista facturilor și chitanțelor cu totalul emis și plătit, caption: "Facturi și chitanțe (date demonstrative)" }
---

## Nevoia

Multe afaceri mici țin clienții într-un loc, calendarul în altul și banii într-un tabel. La sfârșitul lunii, cineva trebuie să le pună cap la cap de mână.

## Ce am construit

- **Evenimente sau ședințe** în calendar, cu oamenii, prețul, costurile și profitul fiecăreia.
- **Clienți** cu datele, notițele și istoricul lor.
- **Facturi, chitanțe și oferte** cu TVA, PDF și fișierul pentru e-Factura.
- **Stoc, echipamente și cheltuieli**, legate de evenimentul la care au fost folosite.
- **Rapoarte lunare** și cât i se cuvine fiecăruia.
- **Conturi cu roluri**, ca fiecare să vadă și să schimbe doar ce trebuie.

## Potrivită fiecărei afaceri

Aplicația este împărțită în module pe care un administrator le pornește sau le oprește, iar fiecare poate fi încercat mai întâi pe date inventate. O afacere primește copia ei, cu numele, culoarea, limba și baza ei de date, așa că datele nu se amestecă niciodată.

## Cum funcționează

Este folosită zi de zi, pe un server de care am grijă eu, cu publicare automată și backup. Evenimentele din aplicațiile de padel și de evenimente ajung singure aici, împreună cu participanții. Aplicația este privată, așa că imaginile folosesc date demonstrative.
