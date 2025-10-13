import { endWith, of, startWith } from 'rxjs';

/*
StartWith sirve para emitir uno o más valores antes de que el observable original comience a emitir sus propios valores. 
Su funcionamiento es sencillo: al suscribirse, emite inmediatamente el valor especificado y luego continúa 
emitiendo los valores del observable de origen
*/

const numeros$ = of(1,2,3).pipe(
    startWith(0),
    endWith('x','y','z')
);

numeros$.subscribe(console.log); //se mostraran 0  ,1,2,3,  4