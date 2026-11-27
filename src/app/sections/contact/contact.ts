import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';
import { ActionLink } from '../../shared/action-link';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-contact',
  imports: [ActionLink, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="container">
        <div class="banner" appReveal>
          <div class="banner__deco" aria-hidden="true"></div>
          <p class="banner__eyebrow">{{ contact.eyebrow }}</p>
          <h2 id="contact-title" class="banner__title">{{ contact.title }}</h2>
          <p class="banner__sub">{{ contact.subtitle }}</p>
          <div class="banner__ctas">
            <app-action-link [link]="links.email" variant="dark" />
            <app-action-link [link]="links.linkedin" variant="dark" />
            <app-action-link [link]="links.github" variant="dark" />
          </div>
          <p class="banner__mail">{{ person.email }}</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .banner {
      position: relative;
      overflow: hidden;
      padding: clamp(2rem, 7vw, 5rem);
      border-radius: clamp(20px, 4vw, 32px);
      background: var(--accent);
      color: var(--accent-ink);
    }
    .banner__deco {
      position: absolute;
      right: -120px;
      top: -120px;
      width: 420px;
      height: 420px;
      border-radius: 50%;
      border: 60px solid rgb(10 11 15 / 0.07);
      pointer-events: none;
    }
    .banner__eyebrow {
      position: relative;
      font: 600 0.8rem/1 var(--font-mono);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .banner__title {
      position: relative;
      margin-top: 1rem;
      max-width: 18ch;
      font-size: clamp(2rem, 6vw, 4rem);
      letter-spacing: -0.035em;
    }
    .banner__sub {
      position: relative;
      margin-top: 1.1rem;
      max-width: 50ch;
      font-size: 1.1rem;
      font-weight: 500;
    }
    .banner__ctas {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2rem;
    }
    .banner__mail {
      position: relative;
      margin-top: 1.25rem;
      font: 500 0.9rem/1.4 var(--font-mono);
      overflow-wrap: anywhere;
    }
    .banner :focus-visible { outline-color: var(--accent-ink); }
  `,
})
export class Contact {
  protected readonly contact = PORTFOLIO.contact;
  protected readonly links = PORTFOLIO.links;
  protected readonly person = PORTFOLIO.person;
}
