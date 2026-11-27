import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-journey',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="journey" class="section journey" aria-labelledby="journey-title">
      <div class="container">
        <header appReveal>
          <p class="eyebrow">{{ journey.eyebrow }}</p>
          <h2 id="journey-title" class="section-title">{{ journey.title }}</h2>
        </header>

        <ol class="timeline">
          @for (s of journey.steps; track s.when; let i = $index; let last = $last) {
            <li class="step" [class.step--now]="last" [appReveal]="i * 110">
              <span class="step__node" aria-hidden="true"></span>
              <p class="step__when">{{ s.when }}</p>
              <h3 class="step__title">{{ s.title }}</h3>
              <p class="step__detail">{{ s.detail }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .journey { background: linear-gradient(to bottom, transparent, rgb(18 20 26 / 0.6), transparent); }
    .timeline {
      list-style: none;
      position: relative;
      display: grid;
      gap: 2.25rem;
      margin-top: clamp(2.5rem, 6vw, 3.5rem);
      padding-left: 2rem;
    }
    .timeline::before {
      content: '';
      position: absolute;
      left: 7px;
      top: 6px;
      bottom: 6px;
      width: 2px;
      background: linear-gradient(to bottom, var(--border-strong), var(--accent));
    }
    .step { position: relative; }
    .step__node {
      position: absolute;
      left: -2rem;
      top: 4px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--bg);
      border: 2px solid var(--border-strong);
      transition: border-color .3s, background-color .3s;
    }
    .step:hover .step__node { border-color: var(--accent); }
    .step--now .step__node {
      background: var(--accent);
      border-color: var(--accent);
      box-shadow: 0 0 0 6px var(--accent-soft);
    }
    .step__when {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      color: var(--accent);
    }
    .step__title { margin-top: 0.4rem; font-size: 1.3rem; }
    .step__detail { margin-top: 0.4rem; color: var(--muted); max-width: 52ch; }

    @media (min-width: 900px) {
      .timeline {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.5rem;
        padding-left: 0;
        padding-top: 2.5rem;
      }
      .timeline::before {
        left: 0; right: 0; top: 7px; bottom: auto;
        width: auto; height: 2px;
        background: linear-gradient(to right, var(--border-strong), var(--accent));
      }
      .step__node { left: 0; top: -2.5rem; }
    }
  `,
})
export class Journey {
  protected readonly journey = PORTFOLIO.journey;
}
