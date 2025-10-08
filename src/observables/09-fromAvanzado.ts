
import { of, from } from 'rxjs'; 

/*
from =  aray, promise, iterable, obnservable... todo se conviente en array
*/

const observer = {
    next: value => console.log('next:', value),
    complete: ()=> console.info('complete')
};

//function* indica q es una funcion generadora
const miGenerador = function*(){
    yield 1;
    yield 2;
    yield 3;
    yield 4;
    yield 5;
} 

const miIterable =  miGenerador();

// for (const id of miIterable) {
//     console.log(id);
// }
//con rxJs
//si bien es los mismo que con el for  con from es mas manipulable la interacion
from(miIterable).subscribe (observer); 


// const source$ = from ([1,2,3,4,5]);
//const source$ = of (...[1,2,3,4,5]);
//const source$ = from ('Peter');

const source$ = from ( fetch('https://api.github.com/users/klerith'));

//source$.subscribe( observer);
//con Fetch
// source$.subscribe( async (resp)=>{
//     console.log(resp);
//     const dataResp = await resp.json();
//     console.log(dataResp);
// })
