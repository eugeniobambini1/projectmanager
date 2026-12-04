# Il documento di stile (`docs/stile/DESIGN.md`)

Una fonte sola per tutto ciò che il progetto fa vedere: schermate, stampe, documenti, presentazioni, grafiche, mail, disegni.
La governa l'agente `stile-<progetto>`. Si scrive quando nasce la prima cosa da guardare, dopo che l'utente ha scelto una
direzione su una prova affiancata (due o tre varianti in `scambio/stile/`).

## Come nasce

1. **La direzione.** Due o tre proposte vere, non a parole: la stessa pagina o lo stesso documento in due o tre stili, da
   guardare accanto. Una frase che descrive l'idea («superfici calde, inchiostro nero, un solo punto di colore») aiuta a
   tenerla quando i casi si moltiplicano.
2. **Il documento**, con lo scheletro sotto. Ogni valore viene dalla prova scelta o da una misura (un contrasto calcolato),
   mai da «sembra giusto».
3. **L'agente** (`references/agenti.md`).
4. **Nel codice**, quando c'è: i valori (colori, caratteri, spaziature) in un file solo e i traduttori per mezzo (schermo,
   PDF, HTML, Excel) che li leggono da lì; un controllo che vieta valori scritti a mano nei file che producono documenti.
   Nasce da un caso vero: lo stile era copiato in più posti e ogni cambio ne dimenticava uno.

## Scheletro

```markdown
# <Progetto> — Stile (documento master)
> <l'idea in una frase>

**Ultima revisione:** <data>, <cosa è cambiato, con le parole dell'utente>.

## 0. Come si usa questo documento
È la fonte unica. Lo governa `stile-<progetto>`. Chi prepara qualcosa da guardare lo legge prima. Chi cambia lo stile
aggiorna PRIMA questo file e POI il codice. Se una scelta non è coperta non si inventa: si propone e decide l'utente (§15).
Cosa è superato e non va più usato.

## 1. Tema                       chiaro/scuro, l'idea
## 2. Colori                     tabella: nome, valore, uso; UN accento e dove si usa; contrasti misurati
## 3. Carattere                  famiglie per mezzo, pesi, scala (titolo, sezione, corpo, nota), spaziatura, maiuscole
## 4. Spaziature e forme         raggi, margini, griglia
## 5. Superfici                  quali fondi, ombre sì/no
## 6. Componenti a schermo       pulsanti, campi, tabelle, finestre, gruppi di campi, badge, stati (ogni stato ha una parola)
## 7. Do e Don't
## 8. Immagini                   foto, render, icone; cosa non si usa
## 9. Layout                     larghezze, schermi stretti, cosa succede sotto una soglia
## 10. Mezzo per mezzo           10.1 schermo · 10.2 stampe PDF/HTML · 10.3 Excel · 10.4 Word · 10.5 presentazioni ·
                                 10.6 social · 10.7 mail · 10.8 disegni tecnici (se ci sono)
## 11. Per quale identità        logo, accento e dati per ogni società o marchio; documenti per conto di altri
## 12. Dove vive nel codice      il file dei valori, i traduttori, il controllo automatico
## 13. Controllo finale          una lista di caselle da spuntare prima di consegnare
## 14. Chi governa lo stile      l'agente, le due modalità, chi decide
## 15. Da decidere               le scelte aperte, numerate; chiuse = barrate con data e decisione
```

## Regole che reggono il documento

- Una decisione nuova dell'utente entra con la data e le sue parole, nel punto giusto, e cambia l'«Ultima revisione».
- «Da decidere» non si chiude da soli: si propone e si aspetta.
- Il «Controllo finale» cresce con gli errori trovati: ogni errore visto due volte diventa una casella.
- Le prove approvate restano in `scambio/stile/` come riferimento; quelle scartate si tolgono.
