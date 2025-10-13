import { catchError, of, single } from 'rxjs';

/*
En el caso de single , al proporcionar un filtro , 
se modifica su reacción ante flujos vacíos. Si no hay elementos en el Observable, se emite un error.
    Si exactamente uno cumple la condición → lo emite y completa.
    Si más de uno cumple → lanza un error.
    Si ninguno cumple → lanza un error.
*/

const data$= of(1,2,3,3,4,5,6);

data$.pipe(
    single( num => num ===3),
    catchError(err=> of(err) )

)
.subscribe(console.log);