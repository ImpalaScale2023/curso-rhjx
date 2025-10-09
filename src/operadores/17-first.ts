
import { first, fromEvent, map, of, take, tap } from 'rxjs';

const click$ = fromEvent<MouseEvent>(document,'click');

click$.pipe(
    //first()
    tap<MouseEvent>(console.log),
    //se necesito sacar los x,y del evento
    // map( event=> ({
    //     clientY: event.clientY,
    //     clientX: event.clientX
    // }) ),
    //el mismo map pero destructurado
    map( ( { clientX, clientY})=> ({
        clientY: clientY,
        clientX: clientX
    }) ),
    //first<MouseEvent>(event=> event.clientY >= 150 ) //encuentr ale primero de la condicion y lo completa
    first((event=> event.clientY >= 150 )) //aca esta recibiendo el objkecto x,y
).subscribe({
    next: val=> console.log('next',val),
    complete: ()=> console.log('complete')
})