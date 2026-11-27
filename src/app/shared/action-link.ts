import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LinkItem, isTodo } from '../data/portfolio.data';
import { Icon } from './icon';
import { showTodos } from './show-todos';

/**
 * A button-styled link. When the href is still a placeholder it renders
 * a non-interactive amber tag instead in development, and nothing in
 * production, so nothing ever points to a fake URL.
 */
@Component({
  selector: 'app-action-link',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    @let l = link();
    @if (missing(); as label) {
      @if (showTodos) {
        <span class="btn btn--todo" [class]="variantClass()">
          @if (l.icon) { <app-icon [name]="l.icon" /> }
          <span>{{ l.label }}</span>
          <span class="todo">[{{ label }}]</span>
        </span>
      }
    } @else {
      <a
        class="btn"
        [class]="variantClass()"
        [href]="href()"
        [attr.aria-label]="l.ariaLabel ?? null"
        [attr.target]="external() ? '_blank' : null"
        [attr.rel]="external() ? 'noopener noreferrer' : null"
      >
        @if (l.icon) { <app-icon [name]="l.icon" /> }
        <span>{{ l.label }}</span>
      </a>
    }
  `,
})
export class ActionLink {
  readonly link = input.required<LinkItem>();
  /** 'primary' | 'ghost' | 'dark' */
  readonly variant = input<'primary' | 'ghost' | 'dark'>('ghost');

  protected readonly showTodos = showTodos();

  protected readonly variantClass = computed(() => `btn btn--${this.variant()}`);
  protected readonly missing = computed(() => {
    const h = this.link().href;
    return isTodo(h) ? h.todo : null;
  });
  protected readonly href = computed(() => {
    const h = this.link().href;
    return isTodo(h) ? '' : h;
  });
  protected readonly external = computed(() => /^https?:\/\//.test(this.href()));
}
