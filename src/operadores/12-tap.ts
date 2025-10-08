
import { range , map, tap } from 'rxjs'; 


/*

El operador tap en RxJS se usa para ejecutar efectos secundarios (como console.log o actualizar variables externas) en un Observable 
sin modificar el flujo de datos ni alterar los valores emitido
*/

const numeros$=  range(1,5);

numeros$.pipe(
    tap( x => {
        console.log('antes',x)
        return 100; //para este caso se ignora ya que tap no cambia flujo de inforamcion
    } ),
    map( val=> val*10),
    // tap( x => {
    //     console.log('despues',x)
    // } )
    tap( { 
        next: valor=>console.log('despues',valor),
        complete: ()=>console.log('se termino todo') //se ejecuta al final del recorrido del objservable
    })
)
.subscribe(val => console.log('subs',val));