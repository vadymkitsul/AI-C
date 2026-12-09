<p align="center">
  <img src="img/favicon-blink.svg" alt="Logo di Blink" width="88">
</p>

<h1 align="center">Blink</h1>

<p align="center">
  <b>Learn it once, spot it in a blink.</b><br>
  Un'app che aiuta le famiglie a capire se un contenuto ricevuto in chat è affidabile, prima di inoltrarlo.
</p>

<p align="center">
  <a href="https://vadymkitsul.github.io/AI-C/">Sito del progetto</a> ·
  <a href="https://www.figma.com/proto/9MxnJ3GNoYTPm6ZGHEpN8V?page-id=2271%3A409&node-id=2278-4&starting-point-node-id=2278%3A4&scaling=scale-down&show-proto-sidebar=1">Prototipo Figma</a> ·
  <a href="docs/Blink-readME-valutatori.pdf">readME per i valutatori</a>
</p>

---

Progetto del gruppo **AI-C** per il corso di **Fondamenti di Human-Computer Interaction**, Politecnico di Milano, a.a. 2026/27. Tema del corso: *Vivere con l'AI*.

## Il problema

Oggi chiunque può creare in pochi secondi immagini, video, audio e testi realistici, che circolano su social e app di messaggistica senza che si capisca da dove arrivino. Molte persone si sentono capaci di riconoscerli, ma indovinano poco più che a caso, e proprio quella sicurezza spinge a condividere. Nelle chat di famiglia un contenuto falso arriva da una persona di cui ci si fida, e smentirlo può creare tensioni.

## L'idea

Blink non dà verdetti: per ogni controllo dice cosa ha trovato e perché, e insegna a rifare lo stesso controllo da soli guardando **fonte e contesto**. I dettagli visivi, come le mani sbagliate o le palpebre che non battono, non bastano più a riconoscere i contenuti creati con l'AI; il metodo invece resta valido.

- **Controlla:** si condivide un video, un'immagine, un audio o un link, anche direttamente da WhatsApp. Blink mostra l'esito (Confermato, Fuori contesto, Non confermato, Non verificabile) con gli indizi che lo motivano.
- **Famiglia:** uno spazio condiviso dove chiedere un parere e spiegare un falso a un familiare senza farlo sentire giudicato.
- **Impara:** quiz brevi divisi per livello e un Caso della settimana, con una serie di giorni consecutivi e un obiettivo settimanale.
- **Vocali e chiamate sospette:** per le truffe con voci clonate Blink indica il rischio e cosa fare, per esempio richiamare la persona da un numero già salvato.

**Utenti:** figli adulti e genitori che ricevono contenuti in chat da familiari, amici o sconosciuti.

## I tre task principali

| Task | Persona | Obiettivo |
| --- | --- | --- |
| 1 · Controllare un video ricevuto in chat | Elena | Capire se è affidabile e chi l'ha pubblicato, poi chiedere un parere o rispondere a chi l'ha mandato |
| 2 · Spiegare che un video è manipolato | Elena e Paolo | Mostrare la manipolazione a un familiare senza creare litigi |
| 3 · Controllare un vocale sospetto | Elena | Riconoscere una possibile truffa e sapere cosa fare |

## Le consegne

Ogni consegna ha la sua presentazione su Canva, raggiungibile dal [sito del progetto](https://vadymkitsul.github.io/AI-C/).

| # | Consegna | Stato |
| --- | --- | --- |
| 1 | Needfinding e sintesi | Consegnata |
| 2 | Revisione e focalizzazione | Consegnata |
| 3 | Prototipo low-fidelity | Consegnata |
| 4 | Prototipo medium-fidelity | Consegnata |
| 5 | Valutazione euristica | In corso · [readME per i valutatori](docs/Blink-readME-valutatori.pdf) |
| 6 | User testing e report finale | In arrivo |

## Team

Davide Belmuso · Vadym Kitsul · Federico Vargas · Marco Salinas · Andrea Markvukaj · Giorgio Monchieri

<details>
<summary><b>Per il gruppo: come aggiornare il sito</b></summary>

<br>

Il sito è una sola pagina statica, pubblicata con GitHub Pages dal branch `main`. Non serve installare nulla: font e icone sono nella cartella `fonts/`.

```
index.html        homepage: hero, progetto, team, percorso e consegne
css/style.css     stile (colori e spaziature in cima al file)
css/phosphor.css  icone Phosphor
js/main.js        menu mobile e sezione attiva nella navigazione
fonts/            font Geist e Geist Mono, icone Phosphor
img/              logo, motivo di sfondo, favicon, foto del team
docs/             PDF linkati dal sito (readME per i valutatori)
```

**Aggiungere la presentazione di una consegna.** Nella cella della sezione "Consegne" sostituite lo stato con questo blocco, aggiungete alla cella la classe `live` e aggiornate lo stato nella sezione "Il percorso" (`done`, `current`, `todo`):

```html
<div class="cell-foot">
  <span class="s">In corso</span>
  <a class="cta cta-sm" href="LINK-CANVA" target="_blank" rel="noopener">Apri su Canva <i class="ph ph-arrow-up-right" aria-hidden="true"></i><span class="sr-only"> (si apre in una nuova scheda)</span></a>
</div>
```

**Aggiornare il readME per i valutatori.** Sostituite `docs/Blink-readME-valutatori.pdf` con un file con lo stesso nome: i link restano validi.

Geist è distribuito con licenza SIL Open Font License, Phosphor Icons con licenza MIT.

</details>
