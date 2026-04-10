import { Component } from '@angular/core';

@Component({
  selector: 'app-componente-en-line',
  standalone: true,
  imports: [],
  template: `
  <h1>{{tituloComponenteInLine}}</h1>
    <p>
      Fuente más grande
    </p>
  `,
  styles: `
  h1 {
    color: green;
  }
  p{
    font-size: 20px;
  }`
  
})
export class ComponenteEnLineComponent {
tituloComponenteInLine = "Componente en Linea";
}
