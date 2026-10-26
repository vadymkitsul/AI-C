# AI-C · Riconoscere i contenuti generati dall'AI

Progetto del corso **Fondamenti di Human-Computer Interaction**, Politecnico di Milano, a.a. 2026/27.

Sito del progetto: `https://vadymkitsul.github.io/AI-C/`

## Struttura

```
index.html        homepage: hero, progetto, team, percorso e consegne
css/style.css     stile (colori e spaziature in cima al file)
css/phosphor.css  icone Phosphor
js/main.js        menu mobile e sezione attiva nella navigazione
fonts/            font Geist e Geist Mono, icone Phosphor (file locali)
img/              blink-logo-white.svg (logo), circuit.svg (motivo di sfondo), favicon, team e immagini da inserire
docs/             PDF da linkare (questionari, guide, consensi)
```

Non serve installare nulla e non ci sono librerie esterne: font e icone sono nella cartella `fonts/`.
Geist è distribuito con licenza SIL Open Font License, Phosphor Icons con licenza MIT.

Il sito è una sola pagina: non ci sono sottopagine per le consegne. Ogni consegna ha un pulsante che rimanda alla sua presentazione su Canva.

## Come pubblicarlo con GitHub Pages

1. Caricate i file nel branch `main` del repository.
2. Su GitHub: **Settings → Pages**.
3. In *Source* scegliete **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo uno o due minuti compare il link del sito ("Visit site").
5. Nella pagina del repository, nel riquadro **About**, spuntate *Use your GitHub Pages website*.

## Cosa modificare

Nel file `index.html` ogni punto da completare è segnato da un commento `<!-- MODIFICA -->`:
membri del team (ruolo o contributo) e stato delle consegne.

Nella sezione "Il percorso" aggiornate lo stato di ogni consegna (`done`, `current`, `todo`).

## Aggiungere la presentazione di una consegna

Non si creano pagine nuove. Basta il pulsante nella sezione "Consegne":

1. Nella cella della consegna, sostituite lo stato "In arrivo" con il blocco seguente:

   ```html
   <div class="cell-foot">
     <span class="s">In corso</span>
     <a class="cta cta-sm" href="LINK-CANVA" target="_blank" rel="noopener">Apri su Canva <i class="ph ph-arrow-up-right" aria-hidden="true"></i><span class="sr-only"> (si apre in una nuova scheda)</span></a>
   </div>
   ```

2. Alla cella aggiungete la classe `live` (`<li class="cell live">`).
3. Aggiornate lo stato nella sezione "Il percorso".

## Team

Davide Belmuso · Vadym Kitsul · Federico Vargas · Marco Salinas · Andrea Markvukaj · Giorgio Monchieri
