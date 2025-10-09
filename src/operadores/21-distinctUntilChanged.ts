
import { distinct, distinctUntilChanged, from, of } from 'rxjs';

/*
DistinctUntilChanged  filtra las emisiones de un observable, permitiendo que solo pasen los valores que son diferentes del último valor emitido.
Esto evita que se procesen emisiones repetidas de forma consecutiva
*/

const numneros$ =  of(1,1,'1',1,3,3,2,2,4,4,5,3,1);

numneros$.pipe(
    distinctUntilChanged() //1,'1',1,3,2,4,5,3,1
).subscribe(console.log);

interface Personaje{
    nombre:string
}

const personajes:Personaje[] = [
    {
        nombre:'Megaman'
    },
    {
        nombre:'Megaman'
    },
    {
        nombre:'Dr. Zafino'
    },
    {
        nombre:'Megaman'
    },
    {
        nombre:'X'
    },
    {
        nombre:'X'
    },
    {
        nombre:'Dr. Zafino'
    },
]

from(personajes).pipe(
    //con objects trabaja diferente
    distinctUntilChanged( (anterior, actual)=> anterior.nombre === actual.nombre )
)   
.subscribe(console.log);