import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-stats',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container" aria-label="Highlights">
      <ul class="stats">
        @for (s of stats; track s.label; let i = $index) {
          <li class="card stat" [appReveal]="i * 90">
            <span class="stat__value">{{ s.value }}</span>
            <span class="stat__label">{{ s.label }}</span>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .stats {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem;
    }
    @media (min-width: 860px) {
      .stats { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.1rem; }
    }
    .stat {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      padding: clamp(1.1rem, 3vw, 1.6rem);
      overflow: hidden;
    }
    .stat::before {
      content: '';
      position: absolute;
      inset: 0 auto auto 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--accent), transparent);
      opacity: 0.7;
    }
    .stat__value {
      font: 700 clamp(1.9rem, 5vw, 2.9rem)/1 var(--font-head);
      letter-spacing: -0.03em;
      color: var(--accent);
    }
    .stat__label {
      color: var(--muted);
      font-size: 0.95rem;
      line-height: 1.35;
    }
  `,
})
export class Stats {
  protected readonly stats = PORTFOLIO.stats;
}
