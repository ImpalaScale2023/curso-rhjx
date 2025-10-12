import { debounceTime, map, Observable,  mergeMap, fromEvent, switchMap} from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { GithubUser, GithubUsersResp } from '../interfaces/github-users.interface';

/*
SwitchMap funciona mapeando cada valor de un observable de origen a un nuevo observable interno; 
cuando llega un nuevo valor del observable de origen, switchMap cancela la suscripción del observable interno 
anterior y se suscribe al nuevo
*/


//const url = 'https://httpbin.org/delay/1';

const body = document.querySelector('body');
const textInput = document.createElement('input');
const orderList = document.createElement('ol');
body.append(textInput, orderList);


//helpers

const mostrarUsusarios = ( usuarios:GithubUser[])=>{
    console.log(usuarios);
    orderList.innerHTML='';
    for (const usuario of usuarios) {
        const li = document.createElement('li');
        const img =  document.createElement('img');
        img.src = usuario.avatar_url;
        
        const anchor =  document.createElement('a');
        anchor.href     =   usuario.html_url;
        anchor.text     =   'Ver pagina';
        anchor.target   =   '_blank';

        li.append( img );
        li.append( usuario.login + ' ' );
        li.append( anchor);

        orderList.append(li);
    }
}

//streams
const inputs$= fromEvent<KeyboardEvent>(textInput,'keyup');

inputs$.pipe(
    debounceTime(500),
    mergeMap<KeyboardEvent,Observable<GithubUsersResp>>( event=> {
        const texto = event.target['value']
        return ajax.getJSON(
            `https://api.github.com/search/users?q=${texto}`) //regresa un observable
    }),
    //mergeAll(), //consollida observales padre/hijos, getJson retorn un observable
    map<GithubUsersResp, GithubUser[]>( res => res.items)
)
// .subscribe(user=>{
//     console.log(user[0].organizations_url )
//});
//.subscribe(mostrarUsusarios);

const url = 'https://httpbin.org/delay/1?arg=';

inputs$.pipe(
    map(event=> event.target['value']),
    //mergeMap( text => ajax.getJSON(url + text )) //aca se consume el API por cada letra
    switchMap( text => ajax.getJSON(url + text )), //recibe varias peticioes pero cada  una que llega cancel la ateriors , asi solo al final se consume el aPI
)
.subscribe(console.log);