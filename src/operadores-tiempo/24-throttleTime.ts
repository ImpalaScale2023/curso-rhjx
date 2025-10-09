
import { asyncScheduler, distinctUntilChanged, fromEvent, map, throttleTime } from 'rxjs';

/*
ThrottleTime permite que solo se emita un valor de un observable de origen cada ciertos milisegundos; 
emite el primer valor, luego ignora los valores subsiguientes hasta que expire un temporizador, repitiendo este ciclo
 aedrtggkmm...d 
 a
 (1sg)aedrtgg
 (1seg)aedrtggkmm...d
*/


const click$ = fromEvent(document,'click');

click$.pipe(
    throttleTime(3000)
)
//.subscribe(console.log);

//ejemplo 2

const input = document.createElement('input');
document.querySelector('body').append(input);

const input$ = fromEvent<KeyboardEvent>(input, 'keyup');

 input$.pipe(
     throttleTime(1000,asyncScheduler, {
        leading:true, //primer elemento
        trailing: true //el ultimo elemento  x defecto es false
     }),
     //pluck('target','value') //deprecado, se tiene que usar map
     map(event=> (event.target as HTMLInputElement).value),
     distinctUntilChanged() //para que no vuelva a enviar el mismo valor despues de modificado   
 )
 .subscribe(console.log);