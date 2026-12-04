# La mappa: lavori lunghi con la strada poco chiara

Per un tema che non sta in una sessione, dove le decisioni si ribaltano o l'utente dice «farraginoso», «sistemiamolo una volta
per tutte», «sessione dedicata». Ispirata a «wayfinder» di Matt Pocock. Per un lavoro che si decide
in una sessione non serve.

Perché esiste: i lavori grossi si fermano quando partono nove domande in un blocco solo (nessuno risponde), e girano in tondo
quando una decisione viene presa, confermata e ribaltata con le tre versioni scritte una sotto l'altra. La mappa chiede poco
alla volta e tiene ogni decisione in una riga sola.

## Pianificare, non fare

Finché la mappa ha domande aperte non si scrive codice: si producono decisioni. Una prova da guardare (pagina HTML, immagine,
foglio Excel in `scambio/<tema>/`) è permessa, perché serve a decidere. Se l'utente chiede di costruire un pezzo prima, si fa:
decide lui. Ma il permesso non lo scrivi mai tu nella mappa come regola generale; se serve, scrivi la sua frase con la data e
cosa copre.

## Il file

`memoria/mappa-<tema>.md`, memoria `project`, una riga nell'indice accanto alla memoria del tema, un rimando
`[[mappa-<tema>]]` in cima alla memoria del tema e una riga in `lavori-aperti.md`.

```markdown
---
name: mappa-<tema>
description: "🔴 Mappa di <tema>: <stato in una riga>"
metadata:
  type: project
---

**Destinazione.** <dove si vuole arrivare: di solito «regole scritte e approvate, pronte da costruire»>

**Stato** (<gg/mm>): <a che punto siamo e cosa si fa la prossima volta>

## Note
<preferenze fisse per questo lavoro; memorie, documenti e file da leggere prima>

## Decisioni
- **D1 <nome corto>** (<gg/mm>): <la decisione>. «<parole dell'utente>». <dove sta il dettaglio>

## Domande
- **<nome corto>** · <per te | prova | verifica | da fare> · <dipende da: …> — <la domanda, precisa>

## Non ancora definito
- <cose che si intuiscono ma non si sanno ancora chiedere bene>

## Fuori perimetro
- <cosa non fa parte di questo lavoro, e perché>
```

La mappa è un **indice**: il modello attuale resta nella memoria del tema. Una decisione che cambia si riscrive nella sua riga
(«cambiata il 26/11; prima: …») e si guarda cosa ne dipendeva.

**Domanda o «non ancora definito»?** Conta se la domanda si sa già formulare con precisione. Non spezzare in anticipo tutto il
lavoro in domande: quando le risposte arrivano, metà delle domande preparate non ha più senso.

## I quattro tipi di domanda

- **Per te**: una scelta che può fare solo l'utente. Non rispondi mai al posto suo, nemmeno «per andare avanti».
- **Prova**: il dubbio è come si vede o come si comporta. Prepari due o tre varianti da guardare; sceglie l'utente.
- **Verifica**: un fatto che trovi da solo (memoria, codice, dati in sola lettura, documenti, web). Non chiedi: guardi, e
  scrivi da dove viene.
- **Da fare**: un lavoro che deve succedere prima di decidere. Se puoi, lo fai; se tocca all'utente, gli dai l'elenco preciso.

## Aprire una mappa

1. Cerca prima: memoria del tema, codice, sessioni passate. Quello che l'utente ha già deciso va dritto in «Decisioni»; le
   domande fatte e mai risposte si riprendono da lì.
2. Proponi la destinazione in una riga: è la prima domanda.
3. Scrivi la mappa con una proposta di «Fuori perimetro» da far confermare.
4. Fai le verifiche prima di chiedere: trasformano un «elencami i casi» in «ecco i casi che ho trovato: ne manca qualcuno?».
5. Le prime domande: la destinazione e le due che sbloccano di più.

## Riprendere una mappa

Leggi mappa, «Stato» e «Note»; scegli le domande che non dipendono da altre ancora aperte; verifiche, poi domande. **Dopo ogni
risposta aggiorna subito la mappa**: la conversazione può chiudersi in qualunque momento.

## Come si chiede

Al massimo tre domande, numerate, una riga ciascuna, con le scelte e la tua proposta in mezza riga. Esempi veri del progetto
invece di regole astratte. Se una risposta contraddice una decisione già presa, lo dici subito citando la data.

## Quando è chiara

Nessuna domanda aperta e «Non ancora definito» vuoto: scrivi in poche righe cosa cambia (il piano), aspetti il sì, costruisci
con le regole del progetto. A lavoro fatto le decisioni passano nella memoria del tema e la mappa si toglie, con le sue righe
nell'indice e in `lavori-aperti.md`: la storia resta in git.
