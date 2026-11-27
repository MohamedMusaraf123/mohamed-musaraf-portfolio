import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <p>{{ footer }}</p>
        <a href="#top" class="footer__top">Back to top ↑</a>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      padding-block: 2rem;
      border-top: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 0.82rem;
      color: var(--muted);
    }
    .footer__inner {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: space-between;
      align-items: center;
    }
    .footer__top { text-decoration: none; }
    .footer__top:hover { color: var(--accent); }
  `,
})
export class Footer {
  protected readonly footer = PORTFOLIO.footer;
}
