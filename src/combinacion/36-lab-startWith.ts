import { endWith, of, startWith } from 'rxjs';
import { ajax } from 'rxjs/ajax';

const loadingDiv =  document.createElement('div');
loadingDiv.classList.add('loading');
loadingDiv.innerHTML = 'Cargando...';

const body = document.querySelector('body');
const url = 'https://reqres.in/api/users/2?delay=3';

const peticionUsuarios$ = ajax.getJSON(url,{
    'x-api-key': 'reqres-free-v1' 
    }).pipe(
        startWith(true)
    )
    .subscribe(resp=> {
       if (resp=== true ) {
        body.append(loadingDiv);
       }else{
        document.querySelector('.loading').remove();
       }
    })