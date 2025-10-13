import { ajax } from 'rxjs/ajax';
import {  catchError, forkJoin, of } from 'rxjs';

const GITHUB_API_URL='https://api.github.com/users';
const GITHUB_USER='ImpalaScale2023';


forkJoin({
    usuario: ajax.getJSON(
        `${ GITHUB_API_URL}/${GITHUB_USER}`
    ),
    repos: ajax.getJSON(
        `${ GITHUB_API_URL}/${GITHUB_USER}/repos123`
    ).pipe(
        catchError(err=> of(err))
    )
    ,
    gists: ajax.getJSON(
        `${ GITHUB_API_URL}/${GITHUB_USER}/gists`
    ),
}).pipe(
    catchError(err=> of(err))
)
.subscribe(console.log)
 