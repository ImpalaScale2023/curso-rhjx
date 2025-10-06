
import { Observable, Observer  } from 'rxjs';

const observer:Observer<any> ={
    next: value => console.log('[next]:', value),
    error: error => console.warn('error:',error),
    complete: ()=> console.info('completado')
};

let contador =0;

const  intervalo$ =  new Observable<number>((subscriber)=>{
    
    const intervalo = setInterval(() => {
        //cada segundova
        contador ++;
        subscriber.next(contador);
        console.log('NuM:', contador);
    }, 1000);

    setTimeout(() => {
        subscriber.complete(); //cuando se realice el complete solo termina la emisions , es diferente al unsubscrivber
    }, 2500);

    return ()=>{//esta linea se ejecuta al darse unsuscribe
        clearInterval(intervalo);
        console.log('Intervalos destruido.');
    }
}); 


const susbcription1 = intervalo$.subscribe( observer );
const susbcription2 = intervalo$.subscribe( observer );
const susbcription3 = intervalo$.subscribe( observer );

//encadenamois las suscripciones. para cerrar todo en  un unsuscribe
susbcription1.add(susbcription2)
susbcription1.add(susbcription3);


    setTimeout(() => {
        //a pesar que se hace el unsuscribe el codigo interno, es decir setinterval sigue corriendo
        susbcription1.unsubscribe(); 
        // susbcription2.unsubscribe(); 
        // susbcription3.unsubscribe(); 
        console.log('Observable completed.');
    }, 6000);