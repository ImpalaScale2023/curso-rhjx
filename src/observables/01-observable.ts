
import { Observable, Observer } from 'rxjs';

//const obs$ = Observable.create();

const observer:Observer<any> ={
    next: value => console.log('siguiente [next]:', value),
    error: error => console.warn('error [obs]:',error),
    complete: ()=> console.info('completado [obs]')
};

const obs$ = new  Observable<string> ( susbs =>{
    susbs.next('Hola');
    susbs.next('Mundo');

    susbs.next('Hola');
    susbs.next('Mundo');

    //forzar un error
    // const  a=  undefined;
    // a.nombre ='Fer';

    susbs.complete();

    susbs.next('Hola');
    susbs.next('Mundo');

});

// obs$.subscribe( 
//     valor => console.log('next: ',valor),
//     error => console.warn('error: ', error),
//     ()=> console.info('Completado')
// );

//con la manera observer
obs$.subscribe( observer );