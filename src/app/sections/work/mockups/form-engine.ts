import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Illustrative: permit form with approval stepper, a conditional field and an advisory-lock query. */
@Component({
  selector: 'app-mock-form-engine',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./mockup.scss', './form-engine.scss'],
  template: `
    <div class="mock">
      <div class="mock__bar"><i></i><i></i><i></i><span>permits / new</span></div>
      <div class="mock__body">
        <ol class="stepper">
          @for (s of steps; track s.label; let i = $index) {
            <li class="step" [class]="'step step--' + s.state">
              <span class="step__dot">{{ s.state === 'done' ? '✓' : i + 1 }}</span>
              <span class="step__label">{{ s.label }}</span>
            </li>
          }
        </ol>

        <div class="form">
          <div class="field">
            <span class="label">Permit type</span>
            <span class="input">Hot work <span class="caret-down"></span></span>
          </div>
          <div class="field">
            <span class="label">Work location</span>
            <span class="input"><span class="skel" style="width: 60%"></span></span>
          </div>
          <div class="field field--row">
            <span class="label">Gas test required</span>
            <span class="toggle" aria-hidden="true"><span></span></span>
          </div>
          <div class="field field--cond">
            <span class="label">Gas reading <span class="tag">conditional</span></span>
            <span class="input"><span class="skel" style="width: 35%"></span></span>
          </div>
        </div>

        <div class="sql mono">
          <span class="c">-- gap-free permit numbers</span><br />
          <span class="k">SELECT</span> pg_advisory_xact_lock(...);
        </div>
      </div>
    </div>
  `,
})
export class MockFormEngine {
  protected readonly steps = [
    { label: 'Request', state: 'done' },
    { label: 'Review', state: 'done' },
    { label: 'Approve', state: 'current' },
    { label: 'Close', state: 'todo' },
  ] as const;
}
