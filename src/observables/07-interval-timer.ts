
import { interval, timer} from 'rxjs'; //asincornos

const observer = {
    next:  val => console.log('next',val),
    complete: ()=> console.log('complete')
}

const hoyEn5 =  new Date();// ahora
hoyEn5.setSeconds( hoyEn5.getSeconds() + 10 ); //l sumammos 5 segs

const interval$= interval(1000);
//const timer$ =   timer(2000); //una verz que se completa se dispara el complete
//const timer$ =   timer(2000,1000); //inicia la secuenciua de cada segunfo despies de 2 segundos
const timer$ = timer(hoyEn5); //se programa el inicio

console.log('ini');
//interval$.subscribe(observer);
timer$.subscribe(observer);
console.log('fin');