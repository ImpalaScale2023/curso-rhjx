import { fromEvent, interval, map, mergeMap, of, take, takeUntil } from 'rxjs';
/*
MergeMap es un operador de mapeo que proyecta cada valor de un observable de origen en un observable interno, 
y luego fusiona todos los observables internos en un único observable de salida, sin esperar a que los anteriores se completen
*/

const letras$= of('a','b','c');

//esta generando 3 observers un iternval por cada letra
letras$.pipe(
    mergeMap( (letra)=> interval(1000).pipe(
        map(i=> letra + i),
        take(3)
    ))
)
// .subscribe({
//     next: val=> console.log('next',val),
//     complete: ()=> console.log('Complete')
// });

const mouseDown$ = fromEvent(document,'mousedown');
const mouseUp$ = fromEvent(document,'mouseup');
const interval$ = interval();

//mienstras mantenga el mouse presionado el interval corre , todo termina hasta levantar el mouse
mouseDown$.pipe(
    mergeMap(()=> interval$.pipe(
        takeUntil (  mouseUp$ )
    ) )
)
.subscribe(console.log);
