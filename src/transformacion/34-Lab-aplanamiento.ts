import {  tap,  map, fromEvent, mergeMap, catchError, of, switchMap, exhaustMap } from 'rxjs';
import { ajax } from 'rxjs/ajax';

//helper
// const peticionHttpLogin = ( userPass )=>{
//     return ajax.post('https://reqres.in/api/login?delay=1',userPass).pipe(
//             map(even=> even.response['token'])
//     )
// }
//como el api pider in api-key debemos cambiar de fiorma de llamado.
const peticionHttpLogin = ( userPass )=>{
    return ajax({
        url: 'https://reqres.in/api/login?delay=1',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1' 
        }, 
        body:userPass
        }).pipe(
            map(even=> even.response['token']),
            catchError(err => of('Bad!!!'))
    )
}

//creando formulario

const form =  document.createElement('form');
const inputEmail = document.createElement('input');
const inputPass = document.createElement('input');
const submibtBtn = document.createElement('button');

//configuraciones
inputEmail.type = 'email';
inputEmail.placeholder = 'Email';
inputEmail.value = 'eve.holt@reqres.in';

inputPass.type = 'password';
inputPass.placeholder = 'password';
inputPass.value = 'cityslicka';

submibtBtn.innerHTML = 'Ingresar';

form.append(inputEmail, inputPass, submibtBtn);

document.querySelector('body').append(form);

//streams

const submitForm$ = fromEvent<Event>( form, 'submit' ).pipe(
    tap(ev=> ev.preventDefault() ),
    map( ev=>({
        email: ev.target[0].value,
        password: ev.target[1].value})),
    //mergeMap( userPass => peticionHttpLogin(userPass))
    //switchMap( userPass => peticionHttpLogin(userPass))
    exhaustMap(userPass => peticionHttpLogin(userPass))

);

submitForm$.subscribe( token =>{
    console.log('Token:', token)
})