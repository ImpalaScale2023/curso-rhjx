
import { interval, reduce, take, tap } from 'rxjs';


/*
Reduce =  función acumuladora a cada valor emitido por un Observable fuente para reducirlos a un único valor. 
Este valor acumulado se actualiza con cada nuevo valor del Observable y se emite unicamente cuando el Observable fuente se completa
*/
const totalReducer = (acumulador:number, valorACtual:number)=>{
    return acumulador + valorACtual;
}

interval(1000).pipe(
    take(3),//toma los N valores de la emision y completa
    tap(console.log), //para visualizar que data esta operando
    reduce( totalReducer,0 ) //cero es el valor incial de la acumulacion
)
.subscribe({
    next: val=> console.log('next:',val),
    complete: ()=> console.log('complete')
}
);