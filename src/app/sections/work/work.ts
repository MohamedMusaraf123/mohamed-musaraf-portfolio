import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { ActionLink } from '../../shared/action-link';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { isShown } from '../../shared/show-todos';
import { TxtComponent } from '../../shared/txt';
import { CaseStudyCard } from './case-study';

@Component({
  selector: 'app-work',
  imports: [CaseStudyCard, Reveal, Icon, TxtComponent, ActionLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './work.scss',
  template: `
    <section id="work" class="section" aria-labelledby="work-title">
      <div class="container">
        <header appReveal>
          <p class="eyebrow">{{ work.eyebrow }}</p>
          <h2 id="work-title" class="section-title">{{ work.title }}</h2>
          <p class="section-intro">{{ work.intro }}</p>
        </header>

        <div class="cases">
          @for (c of work.cases; track c.id; let i = $index; let odd = $odd) {
            <app-case-study
              appReveal
              [item]="c"
              [number]="pad(i + 1)"
              [caption]="work.mockupCaption"
              [flipped]="odd"
            />
          }
        </div>

        <h3 class="more-title" appReveal>{{ work.moreTitle }}</h3>
        <ul class="more">
          @for (p of work.more; track p.kicker; let i = $index) {
            <li class="card project" [appReveal]="(i % 3) * 90">
              <span class="project__icon"><app-icon [name]="p.icon" /></span>
              <p class="project__kicker">{{ p.kicker }}</p>
              @if (isShown(p.title)) {
                <h4 class="project__title"><app-txt [value]="p.title" /></h4>
              }
              <p class="project__desc">{{ p.description }}</p>
              @if (isShown(p.note)) {
                <p class="project__note"><app-txt [value]="p.note!" /></p>
              }
              @if (p.link) {
                <div class="project__link"><app-action-link [link]="p.link" /></div>
              }
              <ul class="chips project__tags" aria-label="Tags">
                @for (t of p.tags; track t) {
                  <li class="chip">{{ t }}</li>
                }
              </ul>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Work {
  protected readonly work = PORTFOLIO.work;
  protected readonly isShown = isShown;
  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
