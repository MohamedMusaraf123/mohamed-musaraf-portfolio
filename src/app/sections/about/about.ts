import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { PORTFOLIO, isTodo } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { isShown } from '../../shared/show-todos';
import { TxtComponent } from '../../shared/txt';

@Component({
  selector: 'app-about',
  imports: [Icon, Reveal, TxtComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './about.scss',
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container">
        <div class="intro">
          <div class="portrait" appReveal>
            @if (photoUrl(); as src) {
              <img class="portrait__img" [src]="src" [alt]="'Portrait of ' + person.name" width="480" height="560" loading="lazy" />
            } @else {
              <div class="portrait__avatar" role="img" [attr.aria-label]="person.name + ' (initials avatar)'">
                <span aria-hidden="true">{{ person.initials }}</span>
              </div>
              @if (isShown(person.photo)) {
                <p class="portrait__todo"><app-txt [value]="person.photo" /></p>
              }
            }
            <p class="portrait__loc"><app-icon name="map-pin" /> {{ person.location }}</p>
          </div>

          <div class="story" appReveal="120">
            <p class="eyebrow">{{ about.eyebrow }}</p>
            <h2 id="about-title" class="section-title">{{ about.title }}</h2>
            @for (p of about.story; track $index) {
              <p class="story__p">{{ p }}</p>
            }
          </div>
        </div>

        <h3 class="sub" appReveal>{{ about.principlesTitle }}</h3>
        <ul class="principles">
          @for (p of about.principles; track p.title; let i = $index) {
            <li class="card principle" [appReveal]="i * 100">
              <span class="principle__icon"><app-icon [name]="p.icon" /></span>
              <h4 class="principle__title">{{ p.title }}</h4>
              <p class="principle__body">{{ p.body }}</p>
            </li>
          }
        </ul>

        <h3 class="sub" appReveal>{{ about.toolboxTitle }}</h3>
        <div class="toolbox">
          @for (g of about.toolbox; track g.name; let i = $index) {
            <div class="group" [appReveal]="(i % 4) * 70">
              <h4 class="group__name">{{ g.name }}</h4>
              <ul class="chips">
                @for (s of g.skills; track s) {
                  <li class="chip">{{ s }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly about = PORTFOLIO.about;
  protected readonly person = PORTFOLIO.person;
  protected readonly isShown = isShown;
  protected readonly photoUrl = computed(() => (isTodo(this.person.photo) ? null : this.person.photo));
}
