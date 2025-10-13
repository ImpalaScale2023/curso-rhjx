import { of, timestamp } from 'rxjs';

/*
El operador timestamp  añade una marca de tiempo a cada valor que emite un observable, transformando cada elemento 
en un objeto con la propiedad value y otra llamada timestamp
*/

const data$= of(1,2,3,4);

data$.pipe(
    timestamp()
)
.subscribe(console.log);