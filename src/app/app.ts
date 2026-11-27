import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Footer } from './sections/footer/footer';
import { Hero } from './sections/hero/hero';
import { Journey } from './sections/journey/journey';
import { Marquee } from './sections/marquee/marquee';
import { Nav } from './sections/nav/nav';
import { Stats } from './sections/stats/stats';
import { Work } from './sections/work/work';
import { Seo } from './shared/seo';

@Component({
  selector: 'app-root',
  imports: [Nav, Hero, Stats, Marquee, Work, Journey, About, Contact, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="top"></div>
    <app-nav />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-stats />
      <app-marquee />
      <app-work />
      <app-journey />
      <app-about />
      <app-contact />
    </main>
    <app-footer />
  `,
  styles: `
    :host { display: block; }
    main:focus { outline: none; }
  `,
})
export class App {
  constructor() {
    inject(Seo).apply();
  }
}
