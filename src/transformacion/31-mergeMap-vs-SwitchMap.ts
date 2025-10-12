import {  fromEvent, interval, mergeMap, switchMap} from 'rxjs';

/*
SwitchMap vs MergeMap
*/


const click$ = fromEvent(document,'click');
const interval$ = interval(1000);


click$.pipe(
    mergeMap( ()=>interval$) //va a generar tantos intervalos como clicks se hagan
)
//.subscribe(console.log);

click$.pipe(
    switchMap( ()=>interval$) //va a generar tantos intervalos pero el nuevo simrep cancela al anterior.
).subscribe(console.log);
