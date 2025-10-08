
import { range, map, tap, fromEvent } from 'rxjs';

//creamos un div HTML
const text = document.createElement('div');

text.innerHTML = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse non justo quis velit ullamcorper commodo. Vestibulum ac quam neque. Vestibulum eleifend turpis vel dictum molestie. Pellentesque massa dui, accumsan fringilla mauris eget, efficitur tristique lectus. Phasellus suscipit ultricies leo, tempor euismod lacus commodo ac. Duis a purus ac mauris dapibus accumsan. In non turpis ex. Pellentesque condimentum tellus id felis lacinia interdum. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce faucibus nec ante condimentum aliquam. Proin quis ipsum odio. Sed pretium tellus nec porta iaculis. Maecenas elementum pretium tristique. Morbi vel magna ac magna viverra iaculis.
<br/><br/>
Aenean blandit ligula nulla, eget sollicitudin lectus efficitur vitae. Cras nulla felis, tempus nec mi non, sagittis iaculis tellus. Pellentesque elit odio, ullamcorper et elementum consequat, consectetur at tortor. Pellentesque at libero purus. Nam id molestie dolor, a fringilla mi. In varius, orci sit amet ullamcorper dignissim, diam massa sagittis lorem, a lobortis dui diam nec ante. Donec sagittis dolor nec felis pellentesque porta. Duis accumsan feugiat dui, at scelerisque magna scelerisque a. Morbi mi sem, laoreet vitae sagittis quis, ullamcorper et lectus. Pellentesque ex ipsum, sodales a mattis nec, tincidunt quis diam. Sed ut turpis lacus. Maecenas sit amet ex velit.
<br/><br/>
In in odio sodales, ornare massa tincidunt, faucibus dolor. Duis in lobortis metus. Proin placerat posuere suscipit. Morbi tristique vel lectus at volutpat. Quisque sem urna, hendrerit eget sapien a, convallis molestie libero. Sed at convallis urna. Phasellus ut ipsum quis urna vulputate lacinia. Praesent nisi risus, consequat volutpat elementum ut, pellentesque laoreet quam. Duis at bibendum dolor. Integer sit amet convallis ante. Duis condimentum eros vitae magna malesuada, non volutpat tortor dignissim. Praesent bibendum nec erat id tempor. Cras risus dui, faucibus et magna ut, ornare consequat mi.
<br/><br/>
Nam varius sapien turpis, eu volutpat nunc finibus sed. Sed et leo feugiat, pharetra erat a, feugiat augue. Integer eget justo vitae lorem scelerisque luctus. In vitae enim risus. Phasellus hendrerit massa at libero consequat, eu facilisis diam placerat. Aenean laoreet dui vitae eros ornare pretium eget et magna. Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed metus dolor, tempor quis orci sit amet, eleifend luctus lectus. Sed sed tristique erat. Duis tempus vel leo ut porta. Quisque lacinia aliquet nibh, eu accumsan mauris.
<br/><br/>
Nam egestas erat dignissim dolor vehicula interdum. Aliquam vehicula ullamcorper nibh, vel commodo lacus. Aenean iaculis dignissim nunc. Nunc ac consectetur sapien. Sed dapibus pellentesque eleifend. Duis eu tempus orci. Praesent et nulla mattis, blandit lectus sit amet, fringilla sem. Phasellus lobortis, urna vitae ullamcorper porta, elit turpis congue justo, sit amet pellentesque elit tellus scelerisque quam. Sed pharetra diam non dui sodales sollicitudin. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nullam sed gravida urna. Quisque interdum nisl laoreet egestas tempor.
`;

const body = document.querySelector('body');
body.append(text);


const progressBar =  document.createElement('div');
progressBar.setAttribute('class','progress-bar');
body.append(progressBar);

//funion de calculo
const calcularPorcentakeScroll = (event)=>{
    //console.log(event);
    const { 
         scrollTop,
         scrollHeight,
         clientHeight
    } = event.target.documentElement //en este caso no se pueden tipar por refencia
    //console.log({scrollTop,scrollHeight,clientHeight}); //para verificar que esten los valores.

    return ( scrollTop /( scrollHeight - clientHeight))*100;
}

//streams

const scrolls = fromEvent(document,'scroll');
// scrolls.subscribe(console.log);

const progress$ = scrolls.pipe(
    map(event=> calcularPorcentakeScroll( event)),
    tap(console.log)
);

progress$.subscribe(porc => {
    progressBar.style.width = `${porc}%`
});