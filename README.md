# Grammar League

App per recuperare la grammatica inglese con partite da 10 esercizi: ogni utente sceglie nome e colori della squadra, che riparte dalla Serie D e punta alla Serie A.

## Pubblicazione

GitHub Pages dal ramo `main`, cartella principale. Per ogni aggiornamento cambiare `VERSION` in `sw.js`.

## Progressi

Restano nel browser. Per allinearli tra più browser serve un repository **privato per ogni utente** (`felicat-hub/GrammarLeague-dati-1`, `-2`...) e una chiave *fine-grained* limitata a quel repository, con permesso **Contents: Read and write**. Archivio e chiave si inseriscono in *Progressi e dispositivi*, restano nel browser; la chiave non va mai scritta in questo repository. L'app salva il file `progressi.json`, senza nomi di persona.

In alternativa c'è *Copia il codice*, per spostare i progressi a mano.

## Promemoria serale

In *Progressi e dispositivi* il dispositivo si iscrive e l'iscrizione finisce in `promemoria/` nel repository dei dati. Lì l'azione *Promemoria serale* controlla ogni sera alle 19, ora italiana: avvisa solo se oggi non c'è stata nessuna partita e nella settimana sono meno di 5.

- Per un nuovo utente copiare la cartella `.github` da `GrammarLeague-dati-1` e aggiungere il secret `VAPID_PRIVATE_KEY`, uguale per tutti gli archivi. La chiave pubblica è in `index.html` e in `invia.cjs`.
- Per una prova: *Actions → Promemoria serale → Run workflow*.

## Andamento

`andamento.html` è una pagina di sola lettura: partite per settimana, risposte giuste al primo tentativo, regole più sbagliate. Usa archivio e chiave dell'utente, che possono essere anche di sola lettura. Se si aggiunge una regola in `index.html`, va aggiunta anche lì.

## Esercizi

Regole ed esercizi sono in `index.html` (`R` ed `E`). I nuovi esercizi vanno aggiunti **in coda** a `E`, perché i progressi salvati usano la posizione. La prima opzione è sempre quella giusta. `{T}` diventa il nome della squadra.
Prima di pubblicare controllare a mano ogni esercizio: una sola risposta giusta, tutte le varianti corrette elencate, spiegazione coerente.
