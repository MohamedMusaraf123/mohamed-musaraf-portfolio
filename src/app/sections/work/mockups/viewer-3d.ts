import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Illustrative: 3D training viewport with equipment markers, renderer chips, LIVE badge and procedure bar. */
@Component({
  selector: 'app-mock-viewer-3d',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./mockup.scss', './viewer-3d.scss'],
  template: `
    <div class="mock">
      <div class="mock__bar"><i></i><i></i><i></i><span>training / walkthrough</span></div>
      <div class="viewport">
        <div class="scene" aria-hidden="true">
          <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
          <span class="floor"></span>
        </div>

        <div class="chips">
          <span class="pill pill--chip">WebGPU</span>
          <span class="pill pill--chip pill--on">Perf mode</span>
        </div>
        <span class="pill pill--rec"><span class="rec-dot"></span>LIVE</span>

        @for (m of markers; track m.label) {
          <span class="marker" [style.left.%]="m.x" [style.top.%]="m.y">
            <span class="marker__pin"></span>
            <span class="marker__label">{{ m.label }}</span>
          </span>
        }

        <div class="hud">
          <div class="hud__row">
            <span class="label">Procedure</span>
            <span class="track"><span class="fill fill--proc"></span></span>
          </div>
          <div class="hud__row">
            <span class="label">Score</span>
            <span class="track"><span class="fill fill--score"></span></span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MockViewer3d {
  protected readonly markers = [
    { label: 'Valve', x: 24, y: 46 },
    { label: 'Panel', x: 62, y: 34 },
    { label: 'Extinguisher', x: 76, y: 60 },
  ];
}
