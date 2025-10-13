import { catchError, map, of, retry } from 'rxjs';
import { ajax } from 'rxjs/ajax';

/*
El operador retry reintenta la suscripción a un observable fuente un número específico de veces si ocurre un error
*/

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
 