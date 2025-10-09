
import { asyncScheduler, distinctUntilChanged, fromEvent, map, sampleTime, throttleTime } from 'rxjs';

/*
SampleTime emite el valor más reciente de un observable fuente dentro de intervalos de tiempo periódicos. 
Imagínelo como si tomara una "muestra" de la corriente de datos a intervalos regulares. Si no se ha emitido ningún valor nuevo desde la última muestra, no se emite nada.
*/


const click$ = fromEvent<MouseEvent>(document,'click');

click$.pipe(
    sampleTime(2000), //es conveniente tenerlo antes para que no procese aun el map
    map( ({x,y})=> ({x:x, y:y })),
)
.subscribe(console.log);

