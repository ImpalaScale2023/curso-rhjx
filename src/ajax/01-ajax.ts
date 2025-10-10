
import { catchError, map, of } from 'rxjs';
import {  ajax, AjaxError } from 'rxjs/ajax';
 

const url = 'https://api.github.com/users?per_page=5';

const manejaErrores =  ( response: Response) =>{
    if (!response.ok) {
        throw new Error( response.statusText);
    }
    return response;
};

const attrapaError = (err: AjaxError)=> {
        console.warn('error en:', err.message)
        return of([])
    }


// const fetchPromesa = fetch(url);

// fetchPromesa
// .then(manejaErrores)
// .then(res=> res.json())
// .then(console.log)
// .catch(err=> console.warn('err de usaurio', err));
//como queremos ver body y este es "ReadableStream" se tiene q ejecutar otra promesa para leerlo

//usando ajax
ajax(url).pipe(
    map( resp=> resp.response),
    catchError( attrapaError )
)
.subscribe( users => console.log('usuarios:',users));