
import { fromEvent, interval, map, skip, takeUntil, tap } from 'rxjs';
/*
takeUntil detiene la emisión de valores de un Observable fuente cuando un segundo Observable (el notificador) emite un valor, 
completando así la secuencia. Esto es útil para prevenir fugas de memoria
*/

/*
skip permite ignorar las primeras x emisiones de la fuente. 
Generalmente, se usa cuando un observable emite siempre ciertos valores al suscribirse y desea ignorarlos
*/

const boton = document.createElement('button');
boton.innerHTML ='Detener Timer';

document.querySelector('body').append(boton);

const counter$= interval(1000);
// const clickBtn$ = fromEvent(boton,'click');
const clickBtn$ = fromEvent(boton,'click').pipe(
    tap( ()=> console.log('tap antes de skip')),
    skip(1), //hara que recien al 2do click emita el observable
    tap( ()=> console.log('tap despues de skip')) //se ejecuta caundo pase el skip
)
;

counter$.pipe(
    takeUntil(clickBtn$) //el timer dejara de emitir cuando el boton emita
).subscribe({
    next: value => console.log('[next]:', value),
    complete: ()=> console.info('completado')
}
)