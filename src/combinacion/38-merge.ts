
import { fromEvent, map, merge } from 'rxjs';

/*
Merge combina varios Observables en un solo flujo, emitiendo sus valores a medida que llegan, sin esperar a que 
un Observable se complete antes de pasar al siguiente.
*/

const keyup$ =  fromEvent(document,'keyup');
const click$ =  fromEvent(document,'click');

merge(keyup$.pipe( map(ev=> ev.type)), 
    click$.pipe(map(ev=> ev.type))
 ).subscribe(console.log);

