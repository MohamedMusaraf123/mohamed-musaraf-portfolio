import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Illustrative: permit dashboard with KPI tiles, animated bars and a live-sync badge. No real data. */
@Component({
  selector: 'app-mock-permit-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./mockup.scss', './permit-dashboard.scss'],
  template: `
    <div class="mock">
      <div class="mock__bar"><i></i><i></i><i></i><span>permits / dashboard</span></div>
      <div class="mock__body">
        <div class="head">
          <span class="title">Permit overview</span>
          <span class="pill pill--live"><span class="pulse-dot"></span>Live</span>
        </div>

        <div class="kpis">
          @for (k of kpis; track k.label) {
            <div class="kpi">
              <span class="label">{{ k.label }}</span>
              <span class="skel" [style.width.%]="k.w"></span>
              <svg viewBox="0 0 60 18" class="spark" aria-hidden="true">
                <polyline [attr.points]="k.spark" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </div>
          }
        </div>

        <div class="chart">
          <div class="chart__head">
            <span class="label">Permits by status</span>
            <span class="label mono">echarts</span>
          </div>
          <div class="bars">
            @for (b of bars; track $index) {
              <span class="bar" [style.--h]="b" [style.--d]="$index * 0.18 + 's'"></span>
            }
          </div>
        </div>

        <div class="feed">
          <span class="feed__dot"></span>
          <span class="mono feed__text">ws › permit.updated → store</span>
        </div>
      </div>
    </div>
  `,
})
export class MockPermitDashboard {
  protected readonly kpis = [
    { label: 'Active', w: 45, spark: '0,14 10,10 20,12 30,6 40,8 50,3 60,5' },
    { label: 'Pending', w: 35, spark: '0,8 10,12 20,9 30,13 40,7 50,9 60,4' },
    { label: 'Closed', w: 55, spark: '0,15 10,13 20,11 30,10 40,7 50,6 60,2' },
  ];
  protected readonly bars = [0.55, 0.8, 0.45, 0.95, 0.7, 0.6, 0.85, 0.5];
}
