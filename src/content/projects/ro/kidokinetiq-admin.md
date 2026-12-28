---
title: Kidokinetiq Admin
kind: Pentru un cabinet de kinetoterapie
category: management
order: 2
summary: Tot ce ține de un pacient într-o singură fișă, de la diagnostice, evaluări și progres la pachete de ședințe, plus o pagină separată pentru părinți.
stack: [Node.js, Express, SQLite, React, Vite, Recharts, Docker, Traefik, GitHub Actions]
highlights:
  title: Construită în jurul pacientului
  items:
    - { title: Fișa pacientului, text: "Diagnostice, medici curanți, medicație, alte terapii, notițe și toate ședințele, pe o singură pagină și în PDF." }
    - { title: Evaluări și progres, text: "Cabinetul își definește propriile metode de evaluare. Fiecare rezultat apare lângă cel dinainte, iar graficele arată progresul în timp." }
    - { title: Pachete de ședințe, text: "Câte ședințe s-au făcut, câte sunt programate și câte au rămas, până când este valabil pachetul și dacă este plătit." }
    - { title: Pagina părinților, text: "Părinții intră cu un link personal și un PIN. Văd ședințele următoare, pachetele și ce au de plată, dar nu și notițele terapeutului." }
    - { title: Ședințe acasă sau la cabinet, text: "Un calendar pentru fiecare terapeut și locație, cu kilometrii până la vizitele acasă calculați pentru contabilitate." }
    - { title: Plata în tranșe, text: "O familie poate plăti o factură pe părți. Fiecare parte se bifează când este încasată, iar părinții văd ce a mai rămas." }
shots:
  - { src: ../../../assets/shots/practice-patient.png, alt: "Fișa unui pacient inventat, cu diagnostice, grafice de progres, pachete și sume de plată", caption: "Fișa unui pacient, cu grafice de progres și pachete (pacient inventat)" }
  - { src: ../../../assets/shots/practice-parent.png, alt: "Pagina pe care o vede un părinte, cu sumele de plată și ședințele următoare", caption: "Ce vede părintele aceluiași pacient inventat" }
  - { src: ../../../assets/shots/practice-calendar.png, alt: Calendar săptămânal cu ședințele unor pacienți inventați, caption: "Ședințele săptămânii, cu pacienți inventați" }
  - { src: ../../../assets/shots/practice-invoices.png, alt: Lista facturilor și chitanțelor cu totalul emis și plătit, caption: "Facturi și chitanțe (date demonstrative)" }
---

## Nevoia

Terapeuții lucrează la cabinet și acasă la pacienți. Au nevoie de toată povestea fiecărui copil la îndemână, iar părinții vor să știe când este următoarea ședință și ce au de plată.

## Prin ce diferă de Active Management

Active Management este despre evenimente: cine a venit, cât au costat și cum se împart banii. Kidokinetiq Admin este despre oameni urmăriți luni la rând, așa că în centrul ei stă fișa pacientului. Evaluările, pachetele, documentele terapeuților și pagina părinților există doar aici.

## Cum funcționează

Cele două aplicații au aceeași bază tehnică, dar cabinetul are copia și baza lui de date, așa că datele nu se amestecă niciodată. Aplicația este privată, iar imaginile folosesc pacienți inventați.
