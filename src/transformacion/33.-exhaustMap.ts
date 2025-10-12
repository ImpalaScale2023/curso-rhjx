import {  exhaustMap, fromEvent, interval, take} from 'rxjs';

/*
exhaustMap funciona proyectando cada valor de un observable fuente en un observable interno. 
Ignora todos los nuevos valores del observable fuente que llegan mientras el observable interno anterior aún está activo, 
y solo se suscribe a un nuevo observable interno una vez que el anterior se ha completado
*/

const interval$ = interval(500).pipe(
    take(3)
);
const click$ = fromEvent(document,'click');

click$.pipe(
    exhaustMap(()=> interval$) //se ejecutan en secuencia
)
.subscribe(console.log)

