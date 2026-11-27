import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-nav',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './nav.scss',
  host: {
    '(document:keydown.escape)': 'close()',
    '(window:scroll)': 'onScroll()',
    '[class.is-scrolled]': 'scrolled()',
  },
  template: `
    <header class="bar">
      <div class="container bar__inner">
        <a class="logo" href="#top" (click)="close()">
          <span class="logo__mark" aria-hidden="true">{{ nav.logo }}</span>
          <span class="logo__domain">{{ nav.domain }}</span>
          <span class="visually-hidden">— {{ person.name }}, back to top</span>
        </a>

        <nav aria-label="Primary">
          <button
            type="button"
            class="menu-btn"
            aria-controls="primary-menu"
            [attr.aria-expanded]="open()"
            (click)="toggle()"
          >
            <app-icon [name]="open() ? 'close' : 'menu'" />
            <span class="visually-hidden">{{ open() ? 'Close menu' : 'Open menu' }}</span>
          </button>

          <ul id="primary-menu" class="menu" [class.is-open]="open()">
            @for (link of nav.links; track link.anchor) {
              <li><a class="menu__link" [href]="'#' + link.anchor" (click)="close()">{{ link.label }}</a></li>
            }
            <li class="menu__cta">
              <a class="btn btn--primary" [href]="'#' + nav.cta.anchor" (click)="close()">
                {{ nav.cta.label }}
                <app-icon name="arrow-right" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
})
export class Nav {
  protected readonly nav = PORTFOLIO.nav;
  protected readonly person = PORTFOLIO.person;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected onScroll(): void {
    const s = window.scrollY > 8;
    if (s !== this.scrolled()) this.scrolled.set(s);
  }
}
