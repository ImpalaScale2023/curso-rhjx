
import { fromEvent, map, takeWhile } from 'rxjs';
/*
takeWhile , toma los datos hasta que se cumpla la condicion
*/

const click$ = fromEvent<MouseEvent> (document,'click');

click$.pipe(
    map( ( { x , y} ) => ( { x:x , y:y})),
    //takeWhile( ({ y }) => y <= 150) 
    takeWhile( ({ y }) => y <= 150, true)  //true tomo la ultima emision que hizo terminar el while
).subscribe({
    next: value => console.log('[next]:', value),
    complete: ()=> console.info('completado')
});