
import {  distinctUntilKeyChanged, from } from 'rxjs';

/*
DistinctUntilKeyChanged se especializa en comparar una propiedad específica de un objeto. 
Esto lo hace especialmente útil cuando el observable emite objetos, y solo te interesa filtrar las emisiones cuando la ultima propiedad 
concreta de esos objetos cambia de valor
*/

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
    distinctUntilKeyChanged( 'nombre' )
)   
.subscribe(console.log);