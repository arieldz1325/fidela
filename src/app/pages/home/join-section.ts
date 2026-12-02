import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon, IconName } from '../../shared/icon';
import { CONTACT_EMAIL } from './site-content';

@Component({
  selector: 'fidela-join-section',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inner">
      <div class="pitch">
        <span class="kicker">For certified translators</span>
        <h2>Spend your time certifying, not typing.</h2>
        <p class="lead">
          Fidela prepares a first draft that follows the layout of the original document.
          You review it, make it right, and certify it. We take care of the clients, the files and the delivery.
        </p>
        <div class="actions">
          <a class="button light" [href]="'mailto:' + email + '?subject=Joining Fidela as a certified translator'">
            <fidela-icon name="mail" [size]="16" /> Work with us
          </a>
          <a class="button outline" routerLink="/login">Translator sign in <fidela-icon name="arrowRight" [size]="16" /></a>
        </div>
      </div>

      <ul class="benefits">
        @for (b of benefits; track b.title) {
          <li>
            <span class="icon"><fidela-icon [name]="b.icon" [size]="18" /></span>
            <div>
              <h3>{{ b.title }}</h3>
              <p>{{ b.text }}</p>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding: 96px 24px;
      background:
        radial-gradient(900px 500px at 90% 0%, rgb(124 58 237 / 0.35), transparent 60%),
        radial-gradient(700px 400px at 0% 100%, rgb(79 70 229 / 0.3), transparent 60%),
        #111027;
      color: #fff;
    }

    .inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: 64px;
      align-items: center;
      max-width: 1180px;
      margin: 0 auto;
    }

    .kicker {
      color: #a5b4fc;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h2 {
      margin: 10px 0 16px;
      font-size: clamp(30px, 3.4vw, 42px);
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.1;
    }

    .lead {
      margin: 0 0 28px;
      color: #c7c9e0;
      font-size: 16.5px;
      line-height: 1.65;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 46px;
      padding: 0 20px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
    }

    .light {
      background: #fff;
      color: #111027;

      &:hover {
        background: #eef2ff;
      }
    }

    .outline {
      border: 1px solid rgb(255 255 255 / 0.25);
      color: #fff;

      &:hover {
        background: rgb(255 255 255 / 0.08);
      }
    }

    .benefits {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin: 0;
      padding: 0;
      list-style: none;

      li {
        display: flex;
        gap: 14px;
        padding: 20px;
        border: 1px solid rgb(255 255 255 / 0.1);
        border-radius: 16px;
        background: rgb(255 255 255 / 0.04);
      }
    }

    .icon {
      display: grid;
      flex: none;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: rgb(165 180 252 / 0.15);
      color: #c7d2fe;
    }

    h3 {
      margin: 0 0 4px;
      font-size: 15px;
    }

    p {
      margin: 0;
      color: #b4b6cf;
      font-size: 14px;
      line-height: 1.55;
    }

    @media (max-width: 980px) {
      .inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }

    @media (max-width: 560px) {
      :host {
        padding: 64px 16px;
      }

      .benefits {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class JoinSection {
  protected readonly email = CONTACT_EMAIL;
  protected readonly benefits: { icon: IconName; title: string; text: string }[] = [
    { icon: 'sparkles', title: 'A draft is waiting for you', text: 'Each document arrives pre-translated, keeping tables, stamps and layout in place.' },
    { icon: 'eye', title: 'Side-by-side review', text: 'Original and translation next to each other. Mark each field as verified as you go.' },
    { icon: 'printer', title: 'Certified PDF in one click', text: 'Your certification and a copy of the original are attached automatically.' },
    { icon: 'shield', title: 'You stay in control', text: 'Nothing reaches a client without your approval. Every version is saved.' },
    { icon: 'users', title: 'We bring the clients', text: 'Newcomers find us online. You receive ready-to-review orders in your dashboard.' },
    { icon: 'globe', title: 'Work from anywhere', text: 'Everything runs in the browser. No software to install.' },
  ];
}
