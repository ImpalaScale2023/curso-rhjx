
import { fromEvent,  range } from 'rxjs'; 
import {  map, pluck, mapTo} from 'rxjs/operators'; 

//esta implementacion funciona pero no es optimo si existe mas de una subscriocion. ya que deberiamos aplciar lo mismop para todos
//range(1,5).subscribe(val=> console.log(val*10));

//lo ideal es qyue la data ya se emita lo mas procesada posible a nuestra necesidad
//  range(1,5).pipe(
//      map<number,string>(res => { //entra number, sale number
//          return (res*10).toString();
//         })
//  ).subscribe(console.log);

//se hicieoprn 3 lineas pero se púedo haber suscrito directo en una sentencia desde el mimo observable
const keyup$= fromEvent<KeyboardEvent>(document, 'keyup');
const keyUpCode$= keyup$.pipe(
    map(event=> event.code)
);

const keyupPlucks$ =keyup$.pipe(
    pluck('target','baseURI')
    //equivalente en map
    // map(event=> (event.target as HTMLElement).baseURI ) ya que pluck esta deprecado
);


/*
mapTo simplemente reemplazaba cualquier valor emitido por un valor fijo. (DEPRECADO)
*/
const keyupMapTo$ =keyup$.pipe(
    mapTo('tecla presionada')
     //equivalente en map
    //map(()=>'tecla presionada')
);




keyup$.subscribe(console.log);

keyUpCode$.subscribe(  code=> console.log('map', code));
keyupPlucks$.subscribe(  code=> console.log('pluck', code));
keyupMapTo$.subscribe(  code=> console.log('mapTo', code));