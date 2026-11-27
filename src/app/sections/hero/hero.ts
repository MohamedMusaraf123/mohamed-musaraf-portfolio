import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CodeValue, PORTFOLIO } from '../../data/portfolio.data';
import { ActionLink } from '../../shared/action-link';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-hero',
  imports: [ActionLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero.scss',
  template: `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="badge"><span class="pulse-dot"></span>{{ hero.badge }}</p>

          <h1 id="hero-title" class="hero__title">
            {{ hero.headline.before }}<span class="hl">{{ hero.headline.highlight }}</span>{{ hero.headline.after }}
          </h1>

          <p class="hero__summary">{{ hero.summary }}</p>

          <div class="hero__ctas">
            <a class="btn btn--primary" [href]="'#' + hero.primaryCta.anchor">
              {{ hero.primaryCta.label }}
              <app-icon name="arrow-right" />
            </a>
            <app-action-link [link]="links.email" />
          </div>
          <div class="hero__links">
            <app-action-link [link]="links.linkedin" />
            <app-action-link [link]="links.github" />
            <app-action-link [link]="links.resume" />
          </div>
        </div>

        <div class="hero__visual">
          <figure class="window float" aria-label="Code snippet describing Musaraf as a TypeScript object">
            <div class="window__bar" aria-hidden="true">
              <span class="dot dot--r"></span><span class="dot dot--y"></span><span class="dot dot--g"></span>
              <span class="window__file">{{ hero.codeFile }}</span>
            </div>
            <pre class="code" ngPreserveWhitespaces><code><span class="ln" aria-hidden="true">1</span><span class="kw">const</span> <span class="var">{{ hero.codeVar }}</span> <span class="p">= {{ '{' }}</span>
@for (entry of hero.code; track entry.key; let i = $index) {<span class="ln" aria-hidden="true">{{ i + 2 }}</span>  <span class="key">{{ entry.key }}</span><span class="p">: </span>@switch (kind(entry.value)) {@case ('bool') {<span class="bool">{{ entry.value }}</span>}@case ('list') {<span class="p">[</span>@for (item of asList(entry.value); track item; let last = $last) {<span class="str">'{{ item }}'</span>@if (!last) {<span class="p">, </span>}}<span class="p">]</span>}@default {<span class="str">'{{ entry.value }}'</span>}}<span class="p">,</span>
}<span class="ln" aria-hidden="true">{{ hero.code.length + 2 }}</span><span class="p">{{ '}' }};</span><span class="caret" aria-hidden="true"></span></code></pre>
          </figure>

          <figure class="terminal" aria-label="Test suite output">
            <div class="terminal__bar" aria-hidden="true">
              <span class="dot dot--r"></span><span class="dot dot--y"></span><span class="dot dot--g"></span>
              <span class="window__file">zsh</span>
            </div>
            <pre class="terminal__body" ngPreserveWhitespaces><code><span class="prompt">❯</span> {{ hero.terminalCommand }}
@for (line of hero.terminal; track line.tool) {<span class="ok">●</span> <span class="tool">{{ line.tool }}</span> <span class="p">—</span> {{ line.text }}
}</code></pre>
          </figure>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly hero = PORTFOLIO.hero;
  protected readonly links = PORTFOLIO.links;

  protected kind(v: CodeValue): 'bool' | 'list' | 'str' {
    return typeof v === 'boolean' ? 'bool' : Array.isArray(v) ? 'list' : 'str';
  }

  protected asList(v: CodeValue): readonly string[] {
    return Array.isArray(v) ? v : [];
  }
}
