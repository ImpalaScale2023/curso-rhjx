
import { asyncScheduler } from 'rxjs'; //asincornos


// setTimeout(()=> {},3000 );

const saludar = ()=> console.log('Hey!');
const saludar2 = (nombre)=> console.log(`Hey! ${nombre}` );

// asyncScheduler.schedule( saludar ,2000);
// asyncScheduler.schedule( saludar2 ,2000, 'Peter' );

const subs = asyncScheduler.schedule( function(state){
    console.log('state',state);

    this.schedule( state + 1, 1000);

}, 3000 , 0 )

// setTimeout(() => {
//     subs.unsubscribe()
// }, 6000);
//otra forma de dispara el unsuibscribe
asyncScheduler.schedule( ()=> subs.unsubscribe(),6000) ;