
import { auditTime, fromEvent, map, tap } from 'rxjs';

/*
AuditTime  funciona emitiendo el valor más reciente de un flujo de datos una vez que ha transcurrido 
un período de tiempo específico, y solo después de que ha llegado un nuevo valor
*/

const click$ = fromEvent<MouseEvent>(document,'click');

click$.pipe(
    map( ({ x })=> ({x:x})),
    tap(val=> console.log('tap',val)),
    auditTime(5000) //emite el valor mas reciente
)
.subscribe(console.log);