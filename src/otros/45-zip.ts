import { zip, of } from 'rxjs';

/*
ZIP caso de uso común es cuando necesitas realizar varias llamadas HTTP simultáneamente y solo quieres 
realizar una acción cuando todas hayan respondido correctamente. Por ejemplo, 
si una página de tu aplicación depende de los datos de un usuario y los datos de un producto
*/

const usuario$ = of({ nombre: 'Juan' });
const producto$ = of({ id: 123, nombre: 'Laptop' });

zip(usuario$, producto$).subscribe(([usuario, producto]) => {
  console.log('Datos combinados:', { usuario, producto });
});
