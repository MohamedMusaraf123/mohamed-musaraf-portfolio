import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CaseStudy } from '../../data/portfolio.data';
import { isShown } from '../../shared/show-todos';
import { TxtComponent } from '../../shared/txt';
import { MockFormEngine } from './mockups/form-engine';
import { MockPermitDashboard } from './mockups/permit-dashboard';
import { MockViewer3d } from './mockups/viewer-3d';

@Component({
  selector: 'app-case-study',
  imports: [TxtComponent, MockPermitDashboard, MockFormEngine, MockViewer3d],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './case-study.scss',
  host: { '[class.is-flipped]': 'flipped()' },
  template: `
    @let c = item();
    <article class="card case" [attr.aria-labelledby]="c.id + '-title'">
      <div class="case__text">
        <div class="case__meta">
          <span class="num" aria-hidden="true">{{ number() }}</span>
          <span class="domain">{{ c.domain }} <span aria-hidden="true">·</span> {{ c.role }}</span>
        </div>
        <h3 class="case__title" [id]="c.id + '-title'">{{ c.title }}</h3>

        @if (isShown(c.problem)) {
          <p class="problem"><strong>Problem:</strong> <app-txt [value]="c.problem" /></p>
        }

        <ul class="bullets">
          @for (b of c.bullets; track $index) {
            <li>{{ b }}</li>
          }
        </ul>

        <ul class="tiles" aria-label="Key numbers">
          @for (s of c.stats; track s.label) {
            <li class="tile">
              <span class="tile__value">{{ s.value }}</span>
              <span class="tile__label">{{ s.label }}</span>
            </li>
          }
        </ul>

        <ul class="chips" aria-label="Tech stack">
          @for (t of c.stack; track t) {
            <li class="chip">{{ t }}</li>
          }
        </ul>
      </div>

      <figure class="case__visual">
        @if (c.screenshot) {
          <img
            class="shot"
            [src]="c.screenshot"
            [alt]="c.screenshotAlt ?? c.title + ' screenshot'"
            loading="lazy"
            decoding="async"
            width="1200"
            height="800"
          />
        } @else {
          <div class="mock-wrap" role="img" [attr.aria-label]="'Illustrative mockup of the ' + c.title">
            @switch (c.mockup) {
              @case ('permit-dashboard') { <app-mock-permit-dashboard /> }
              @case ('form-engine') { <app-mock-form-engine /> }
              @case ('viewer-3d') { <app-mock-viewer-3d /> }
            }
          </div>
          <figcaption class="caption">{{ caption() }}</figcaption>
        }
      </figure>
    </article>
  `,
})
export class CaseStudyCard {
  readonly item = input.required<CaseStudy>();
  readonly number = input.required<string>();
  readonly caption = input.required<string>();
  readonly flipped = input(false);
  protected readonly isShown = isShown;
}
