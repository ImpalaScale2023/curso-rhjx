
import { Observable, Observer, Subject } from 'rxjs';

const observer: Observer<any> = {
    next: value => console.log('[next]:', value),
    error: error => console.warn('error:', error),
    complete: () => console.info('completado')
};

const intervalo$ = new Observable<number>(subs => {
    const intervalID = setInterval(() => {
        subs.next(Math.random())
    }, 1000);

    return () => { //esta linea se ejecuta al darse unsuscribe
        clearInterval(intervalID);
        console.log('interval destroyed')
    }
});

/*
1- casteo multiple, distribuye la info a todos los suscritos
2. tambien es un observer
3. NExt, error y complete
*/

const subject$ = new Subject();

const susbcription = intervalo$.subscribe(subject$);

//los valores son distintos por cada subscripcion
// const susbcription1 = intervalo$.subscribe(rnd => console.log('subs1', rnd));
// const susbcription2 = intervalo$.subscribe(rnd => console.log('subs2', rnd));

//en este caso los valores seran los mismos en todas las susbcripciones
const susbcription1 = subject$.subscribe(rnd => console.log('subs1', rnd));
const susbcription2 = subject$.subscribe(rnd => console.log('subs2', rnd));

setTimeout(() => {
    subject$.next(100);
    subject$.complete();
    susbcription.unsubscribe();
}, 3500);