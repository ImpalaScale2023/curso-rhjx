
import { asyncScheduler, of , range} from 'rxjs';



//const source$ =  of(1,2,3,4,5,6,7,8,9,10);
//asyncScheduler lo vuelve asincrono
const source$ =  range(1,5, asyncScheduler); //el segundo parametro es el numero de emisiones de los siguientes valores consecutivos del primer paramtro
//sincrono
console.log('inicio');
source$.subscribe(console.log);
console.log('fin');