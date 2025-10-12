import {  concatMap, fromEvent, interval,  take} from 'rxjs';

/*
concatMap funciona transformando cada valor emitido por un observable de origen en otro observable. 
Lo crucial es que se suscribe a estos nuevos observables en secuencia, esperando a que uno termine antes de comenzar el siguiente.
*/

const interval$ = interval(500).pipe(
    take(3)
);
const click$ = fromEvent(document,'click');

click$.pipe(
    concatMap(()=> interval$) //se ejecutan en secuencia
)
.subscribe(console.log)

