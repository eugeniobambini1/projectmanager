# Regole candidate

Regole fisse nate su un progetto vero, scritte in modo generale. **Non si copiano**: si propongono, e in
memoria va solo quella che l'utente sceglie per questo progetto, con le sue parole e la data di oggi. Una regola che vale in
tutti i suoi progetti e sta già nel suo `CLAUDE.md` globale (per esempio lingua e tono) non si ripete qui.

Come si propongono: un elenco numerato con il nome e mezza riga per ognuna, e la tua proposta («io terrei 1-8, la 12 solo se
c'è un'app»). L'utente risponde coi numeri. Ogni regola scelta diventa un file `feedback` in memoria e una riga nella sezione
«Regole fisse» dell'indice.

## Come parli e cosa dici

1. **Dritto al punto.** Prima la risposta o la decisione, poi il perché in una riga. Errori, lentezze e idee migliori si
   dicono subito, senza addolcirli. *Nata perché* le risposte utili arrivavano dopo premesse e conferme di cortesia.
2. **Solo informazioni verificate.** Un fatto si scrive come fatto solo se controllato in questa sessione; una memoria è un
   ricordo; le supposizioni si dichiarano («non verificato: …»), mai mescolate ai fatti. *Nata perché* un dato inventato
   finisce in produzione o in mano a un cliente.
3. **Poche domande per volta.** Al massimo tre, numerate, con la proposta. *Nata perché* nove domande in un blocco solo
   restano senza risposta per settimane.
4. **Cerca prima di chiedere.** Una decisione già presa non si richiede: prima si cerca in memoria e nel codice. *Nata
   perché* una scelta decisa e già in produzione è stata richiesta, e un vecchio «da decidere» non era stato segnato chiuso.

## La memoria e i file

5. **Memoria aggiornata sempre, senza che l'utente lo ricordi.** A ogni decisione, nello stesso momento; i controlli
   automatici ci pensano da soli. *Nata perché* nessuno vuole doversi ricordare di verificare.
6. **Approvato = fuori dallo scratchpad.** Quello che l'utente approva va subito in `scambio/<tema>/` e in memoria. *Nata
   perché* un lavoro approvato, rimasto nello scratchpad, è sparito dopo una compattazione ed è toccato ritrovarlo a
   mano.
7. **Cartella sempre in ordine.** Ogni file nel suo posto; quello messo male si sposta subito e si dice in una riga.
8. **Pulizia.** Niente doppioni, codice morto, file di prova lasciati in giro; commenti pochi, brevi, solo dove il codice non
   basta; la storia delle decisioni sta in memoria e nei commit, non nei commenti.
9. **Segreti mai in chiaro.** Chiavi e credenziali solo in `segreti/`, mai nei commit, nei documenti o nella memoria.

## Quello che si produce

10. **Testi da approvare.** Una frase, un avviso o una nota nuova che altri leggeranno si propone parola per parola, con dove
    va, prima di scriverla. Togliere un testo o correggere un refuso non serve. *Nata perché* ci si è trovati a rivedere
    molti testi inutili scritti senza chiedere.
11. **Stile in un posto solo.** Tutto ciò che si guarda o si stampa segue il documento di stile; chi cambia lo stile cambia
    prima il documento, poi il codice.
12. **Niente «fatto» senza averlo visto.** Il risultato si guarda come immagine (pagine, PDF pagina per pagina, Excel
    esportato). Contro un riferimento (schizzo, tavola, foto): confronto affiancato, e si corregge finché si vedono differenze,
    senza mostrare un giro coi difetti già visti. *Nata perché* le prove confrontate solo con sé stesse erano sbagliate.
13. **Uno schizzo è una specifica.** Quello che l'utente disegna o descrive con un esempio vale come regola: le domande
    nascono da lì, non dalle supposizioni.
14. **Coerenza.** Una regola nata su un caso vale per tutti i casi dello stesso tipo, e si applica a tutti, non solo a quello
    da cui è nata.

## Rilascio

15. **Prima la prova, poi la pubblicazione; pubblica l'utente.** Lavoro finito e verificato = commit in locale e ci si ferma.
    Push, pubblicazione e migrazioni del database le decide o le lancia l'utente. *Nata perché* ogni pubblicazione ha un costo
    e l'utente vuole sapere cosa parte.
16. **Revisione indipendente prima di pubblicare.** Il revisore del progetto rilegge il lavoro e cerca di smontarlo.
17. **Comandi pronti.** Quello che l'utente deve lanciare da sé arriva pronto da copiare, un blocco per ambiente, senza testo
    in mezzo.

## Se c'è un'app (regole di prodotto provate su un'app vera)

18. Ogni cancellazione chiede conferma con una finestra Conferma/Annulla.
19. Le finestre si chiudono solo con la X, i pulsanti o Esc: il clic fuori non le chiude (i menu sì).
20. Una tabella non esce mai dalla sua scheda: sugli schermi stretti le righe diventano schede.
21. Le righe degli elenchi sono cliccabili e aprono la scheda.
22. Un campo che cerca in un elenco è un campo di testo con le corrispondenze sotto, mai una tendina.
23. Ogni campo che chiede un'anagrafica la crea al volo se manca («+ Nuovo …»).
