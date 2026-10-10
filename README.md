# AI-C · Riconoscere i contenuti generati dall'AI

Progetto del corso **Fondamenti di Human-Computer Interaction** – Politecnico di Milano, a.a. 2026/27.

Sito del progetto: `https://<utente-github>.github.io/<nome-repository>/`

## Struttura

```
index.html        homepage: progetto, team, percorso e striscia delle consegne
consegna-1.html   pagina della Consegna 1 (needfinding e sintesi)
css/style.css     stile (colori e spaziature in cima al file)
css/phosphor.css  icone Phosphor
js/main.js        menu mobile, sezione attiva e comparsa allo scroll
fonts/            font Geist e Geist Mono, icone Phosphor (file locali)
img/              immagini da inserire (initial mapping, foto del team, grafici)
docs/             PDF da linkare (questionari, guide, consensi)
```

Non serve installare nulla e non ci sono librerie esterne: font e icone sono nella cartella `fonts/`.
Geist è distribuito con licenza SIL Open Font License, Phosphor Icons con licenza MIT.

## Come pubblicarlo con GitHub Pages

1. Caricate i file nel branch `main` del repository.
2. Su GitHub: **Settings → Pages**.
3. In *Source* scegliete **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo uno o due minuti compare il link del sito ("Visit site").
5. Nella pagina del repository, nel riquadro **About**, spuntate *Use your GitHub Pages website*.

## Cosa modificare

Nei file HTML ogni punto da completare è segnato da un commento `<!-- MODIFICA -->`:
membri del team (ruolo o contributo), numeri dei metodi, partecipanti, risultati, temi, bisogni, materiali.
I valori ancora mancanti compaiono come **n.d.** (non disponibile) e vanno sostituiti.

Nella homepage, nella sezione "Il percorso", aggiornate lo stato di ogni consegna (`done`, `current`, `todo`).

## Aggiungere una consegna

1. Copiate `consegna-1.html` in `consegna-2.html` (e così via) e aggiornate titolo, intestazione e contenuti.
2. In `index.html`, nella sezione "Consegne", sostituite la cella "In arrivo" della consegna con una cella attiva che punta alla nuova pagina (la classe `cell live`, con `stretch` sul link).
3. Aggiornate la voce "Tutte le consegne" e lo stato nella sezione "Il percorso".

## Team

Davide Belmuso · Vadym Kitsul · Federico Vargas · Marco Salinas · Andrea Markvukaj · Giorgio Monchieri
