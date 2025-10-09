
import {  debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';

/*
Debounce emite un valor de un observable fuente solo después de que ha transcurrido un período sin que llegue otro valor, 
y espera un Observable (proporcionado por una función) para determinar este retraso
*/


const click$ = fromEvent(document,'click');

click$.pipe(
    debounceTime(3000)
)
//.subscribe(console.log);

//ejemplo 2

const input = document.createElement('input');
document.querySelector('body').append(input);

const input$ = fromEvent<KeyboardEvent>(input, 'keyup');

input$.pipe(
    debounceTime(1000),
    //pluck('target','value') //deprecado, se tiene que usar map
    map(event=> (event.target as HTMLInputElement).value),
    distinctUntilChanged() //para que no vuelva a enviar el mismo valor despues de modificado   
)
.subscribe(console.log);