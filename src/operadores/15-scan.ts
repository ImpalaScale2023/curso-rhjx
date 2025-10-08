
import { scan, interval, reduce, take, tap, from, map } from 'rxjs';

/*
SCAN  emite cada valor intermedio de la acumulación, en lugar de esperar a que el flujo de datos se complete para 
emitir solo el resultado final
*/

const numeros = [1,2,3,4,5];

// const totalAcumulador = (acc,curr) =>{
//     return acc+curr;
// }
//lo mismo
 const totalAcumulador = (acc,curr)=> acc + curr;

 //reduce , muestr total acumulado al final
from( numeros).pipe(
    reduce(totalAcumulador, 0)
)
.subscribe(console.log);

//scan, muestra total acumulado por cada emision
from( numeros).pipe(
    scan(totalAcumulador, 0)
)
.subscribe(console.log);


//Redux
interface Usuario {
    id?:string,
    autenticado?: boolean,
    token?:string,
    edad?:number;
}

const user:Usuario[]=[
    {
        id:'PeT',
        autenticado:false,
        token:null
    },
    {
        id:'PeT',
        autenticado:true,
        token:'ABC'
    },
    {
        id:'PeT',
        autenticado:true,
        token:'ABC123'
    },
];

const state$ = from ( user ).pipe(
    scan<Usuario,Usuario>( (acc, curr) => {
        return { ...acc , ...curr}
    },{edad:33}),
);

const id$= state$.pipe(
    map(state=> state)
);

id$.subscribe(console.log);