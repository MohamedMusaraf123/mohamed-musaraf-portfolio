import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../data/portfolio.data';

/** Inline SVG icon set (stroke icons, 24x24 grid). Decorative by default. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'icon', 'aria-hidden': 'true' },
  styles: `
    :host { display: inline-flex; width: var(--icon-size, 1.15em); height: var(--icon-size, 1.15em); flex: none; }
    svg { width: 100%; height: 100%; }
  `,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @switch (name()) {
        @case ('arrow-right') { <svg:path d="M5 12h14M12 5l7 7-7 7" /> }
        @case ('arrow-up-right') { <svg:path d="M7 17 17 7M7 7h10v10" /> }
        @case ('mail') { <svg:rect x="2" y="4" width="20" height="16" rx="2" /><svg:path d="m22 7-10 6L2 7" /> }
        @case ('linkedin') {
          <svg:path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <svg:rect x="2" y="9" width="4" height="12" /><svg:circle cx="4" cy="4" r="2" />
        }
        @case ('github') {
          <svg:path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        }
        @case ('file') {
          <svg:path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><svg:path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        }
        @case ('menu') { <svg:path d="M3 6h18M3 12h18M3 18h18" /> }
        @case ('close') { <svg:path d="M18 6 6 18M6 6l12 12" /> }
        @case ('shield-check') { <svg:path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><svg:path d="m9 12 2 2 4-4" /> }
        @case ('git-branch') {
          <svg:circle cx="6" cy="18" r="3" /><svg:circle cx="18" cy="6" r="3" /><svg:path d="M6 3v12M18 9a9 9 0 0 1-9 9" />
        }
        @case ('zap') { <svg:path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" /> }
        @case ('key') { <svg:circle cx="7.5" cy="15.5" r="5.5" /><svg:path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" /> }
        @case ('smartphone') { <svg:rect x="5" y="2" width="14" height="20" rx="2" /><svg:path d="M12 18h.01" /> }
        @case ('heart-pulse') {
          <svg:path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <svg:path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        }
        @case ('plug') { <svg:path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" /> }
        @case ('sprout') {
          <svg:path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10" />
          <svg:path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
          <svg:path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
        }
        @case ('map-pin') { <svg:path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><svg:circle cx="12" cy="10" r="3" /> }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
}
