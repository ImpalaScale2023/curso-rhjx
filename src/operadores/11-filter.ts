
import { range ,filter, from, fromEvent, map } from 'rxjs'; 
/*
filter permite dejar pasar solo los valores del observable que cumplan una condición.
*/
// range(1,10).pipe(
//     filter( val => val%2 ===1)
// ).subscribe(console.log);

range(1,10).pipe(
    filter( (val,i) => { //i= index de todos los valores y empieza en cero
       return val%2 ===1;
    })
)//.subscribe(console.log);

interface Personaje {
        tipo: string,
        nombre:string
};

const personajes:Personaje[] = [
    {
        tipo: 'heroe',
        nombre:'Batman'
    },
    {
        tipo: 'heroe',
        nombre:'Robin'
    },
    {
        tipo: 'villano',
        nombre:'Joker'
    },
]

/*
EL orden es importante para los operadores
se ejecutan de arriba hacia abajo
*/

from(personajes).pipe(
    
    filter(p=> p.tipo==='heroe')

).subscribe(console.log);

const keyup$  = fromEvent<KeyboardEvent>(document,'keyup').pipe(
    map( evento => evento.code   ), //recibe KeyboardEvent, regresa string
    filter(filtro=>filtro ==='Enter'), //recibe string, regresa string
);

keyup$.subscribe(console.log);





