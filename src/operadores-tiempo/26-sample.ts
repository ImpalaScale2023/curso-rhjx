
import { fromEvent, interval, sample } from 'rxjs';

/*
Sample toma una muestra de un Observable fuente cada vez que un Observable "notificador" emite un valor, 
emitiendo el valor más reciente de la fuente desde el último muestreo.
*/

const interval$ = interval(500);
const click$ = fromEvent(document,'click');

interval$.pipe(
    sample(click$) //al dar el click tomar el ultimo valor del interval
)
.subscribe(console.log);