
import { delay, forkJoin, interval, of, take } from 'rxjs';
/*
forkJoin es un operador que espera a que todos los observables de entrada se completen, 
y luego emite un único valor: una matriz con el último valor de cada observable
*/

const numeros$ = of(1,2,3,4); //sincrono
const interval$ =  interval(1000).pipe(take(3)); // 0.1.2
const letras$ = of('a','b','c').pipe(delay(3500));

// forkJoin([
//         numeros$,
//         interval$,
//         letras$
//         ]
// ).subscribe(console.log);  //[4,2,'c'] espearndo que tods esten completos

// forkJoin([
//         numeros$,
//         interval$,
//         letras$
//         ]
// ).subscribe(resp=>{
//     console.log('numeros: ',resp[0] )
//     console.log('intervalo: ',resp[1] )
//     console.log('letras: ',resp[2] )
// })

forkJoin(
        {num: numeros$,
        int: interval$,
        let:letras$}
        
).subscribe(resp=>{
    console.log(resp)
})
