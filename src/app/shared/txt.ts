import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Txt, isTodo } from '../data/portfolio.data';
import { showTodos } from './show-todos';

/**
 * Renders known text as-is, and a missing fact as an amber "[placeholder]"
 * in development; in production a missing fact renders nothing.
 */
@Component({
  selector: 'app-txt',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (missing(); as label) {
      @if (showTodos) {
        <span class="todo">[{{ label }}]</span>
      }
    } @else {
      {{ value() }}
    }
  `,
})
export class TxtComponent {
  readonly value = input.required<Txt>();
  protected readonly showTodos = showTodos();
  protected readonly missing = computed(() => {
    const v = this.value();
    return isTodo(v) ? v.todo : null;
  });
}
