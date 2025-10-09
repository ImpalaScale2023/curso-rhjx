
import { distinct, from, of } from 'rxjs';

/*
Distinct emite todos los valores que nunca antes se han emitido desde que el Observable comenzó, 
manteniendo un registro de los valores ya vistos.
*/

const numneros$ =  of(1,1,'1',1,3,3,2,2,4,4,5,3,1);

numneros$.pipe(
    distinct() //1,'1',2,3,4,5
).subscribe(console.log);

interface Personaje{
    nombre:string
}

const personajes:Personaje[] = [
    {
        nombre:'Megaman'
    },
    {
        nombre:'Phiro'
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
        nombre:'Zero'
    },
]

from(personajes).pipe(
    //con objects trabaja diferente
    distinct(p=> p.nombre )
)   
.subscribe(console.log);