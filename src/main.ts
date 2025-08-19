import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SomaComponent } from './app/soma/soma';
import { Troco } from './app/troco/troco';
import { Quilo } from './app/quilo/quilo';
import { Reajuste } from './app/reajuste/reajuste';
import { Media } from './app/media/media';
import { Maior } from './app/maior/maior';
import { Menor } from './app/menor/menor';
import { Impar } from './app/impar/impar';
import { Codigo } from './app/codigo/codigo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SomaComponent, Troco, Quilo, Reajuste, Media, Maior, Menor, Impar, Codigo],
  template: `
    
  <app-soma></app-soma>
  <app-troco></app-troco>
  <app-quilo></app-quilo>
  <app-reajuste></app-reajuste>
  <app-media></app-media>
  <app-maior></app-maior>
  <app-menor></app-menor>
  <app-impar></app-impar>
  <app-codigo></app-codigo>
  
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
