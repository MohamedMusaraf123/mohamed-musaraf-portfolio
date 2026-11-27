import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';

/** Infinite tech-stack ticker. The second copy is aria-hidden so screen readers hear the list once. */
@Component({
  selector: 'app-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="marquee" [attr.aria-label]="marquee.label">
      <div class="marquee__track">
        <ul class="marquee__list">
          @for (item of marquee.items; track item) {
            <li class="marquee__item">{{ item }}</li>
          }
        </ul>
        <ul class="marquee__list marquee__list--clone" aria-hidden="true">
          @for (item of marquee.items; track item) {
            <li class="marquee__item">{{ item }}</li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .marquee {
      margin-top: clamp(3rem, 7vw, 5rem);
      padding-block: 1.25rem;
      border-block: 1px solid var(--border);
      background: var(--surface);
      overflow: hidden;
      mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    }
    .marquee__track {
      display: flex;
      width: max-content;
      animation: scroll 40s linear infinite;
    }
    .marquee:hover .marquee__track { animation-play-state: paused; }
    .marquee__list {
      list-style: none;
      display: flex;
      flex: none;
    }
    .marquee__item {
      display: inline-flex;
      align-items: center;
      gap: 2rem;
      padding-right: 2rem;
      font: 600 clamp(1.1rem, 2.6vw, 1.5rem)/1 var(--font-head);
      letter-spacing: -0.01em;
      white-space: nowrap;
    }
    .marquee__item::after {
      content: '';
      width: 8px;
      height: 8px;
      background: var(--accent);
      transform: rotate(45deg);
    }
    @keyframes scroll {
      to { transform: translateX(-50%); }
    }
    @media (prefers-reduced-motion: reduce) {
      .marquee { mask-image: none; }
      .marquee__track { animation: none; width: auto; }
      .marquee__list { flex-wrap: wrap; justify-content: center; row-gap: 0.75rem; padding-inline: var(--gutter); }
      .marquee__list--clone { display: none; }
    }
  `,
})
export class Marquee {
  protected readonly marquee = PORTFOLIO.marquee;
}
