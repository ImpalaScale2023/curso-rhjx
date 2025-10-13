
import { combineLatest, fromEvent, map } from 'rxjs';

/*
CombineLatest toma un array de Observable y crea uno nuevo que emite un array con los valores más recientes de cada uno, 
cada vez que cualquiera de los Observable originales emite un valor
*/
//sample 1
// const keyup$ =  fromEvent(document,'keyup');
// const click$ =  fromEvent(document,'click');

// combineLatest([
//                 keyup$.pipe( map(ev=> ev.type)), 
//                 click$.pipe(map(ev=> ev.type))
//               ]
//  ).subscribe(console.log);

//sample 2
const input1 = document.createElement('input');
const input2 = document.createElement('input');

input1.placeholder = 'email@gmai.com';

input2.placeholder = '******';
input2.type = 'password';

document.querySelector('body').append(input1, input2);

//helper
const getInputStream = (elem: HTMLElement) =>{
    return fromEvent<KeyboardEvent>(elem,'keyup').pipe(
        map<KeyboardEvent,string>(env => env.target['value']))
    }

combineLatest([
        getInputStream(input1),
        getInputStream(input2),
    ]).subscribe(console.log);