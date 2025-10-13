import { catchError, map, Observable, of, retry, single } from 'rxjs';
import { ajax } from 'rxjs/ajax';

/*
Subject vs BehaivourSubject*/

const peticionHttpLogin = ()=>{
     return ajax.get('https://rickandmortyapi.com/api/character@').pipe(
            retry(3) , //intenta volver a concetarse 3 veces+
            map(even => even.response['results'] ),
             catchError(err=> of(err))
     )
 }
 const getData$ = peticionHttpLogin();

 getData$.subscribe({
    error: err=>console.error(err)}
) 
 