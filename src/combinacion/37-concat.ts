import { concat, interval, of, take } from 'rxjs';

/*
La función concat combina varios observables suscribiéndose a ellos uno por uno, esperando a que cada uno se complete 
antes de pasar al siguiente. Esto garantiza que los valores se emitan en un orden estricto y secuencial.
*/

const interval$ = interval(1000);

concat(
    interval$.pipe(take(3)),
    interval$.pipe(take(2)),
    [1,2,3,4],
    of(5)
).subscribe(console.log);