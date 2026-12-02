import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { CONTACT_EMAIL, PRICING } from './site-content';

@Component({
  selector: 'fidela-pricing-section',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="plans">
      <article>
        <h3>Standard</h3>
        <p class="price"><strong>\${{ pricing.perPage }}</strong> CAD / page</p>
        <p class="when"><fidela-icon name="clock" [size]="15" /> {{ pricing.standardTurnaround }}</p>
        <ul>
          @for (item of standard; track item) {
            <li><fidela-icon name="check" [size]="15" /> {{ item }}</li>
          }
        </ul>
        <a class="cta" href="#upload">Start your translation</a>
      </article>

      <article class="featured">
        <span class="tag">Most requested</span>
        <h3>Express</h3>
        <p class="price"><strong>+\${{ pricing.expressFee }}</strong> CAD / order</p>
        <p class="when"><fidela-icon name="clock" [size]="15" /> Ready in {{ pricing.expressTurnaround }}</p>
        <ul>
          <li><fidela-icon name="check" [size]="15" /> Everything in Standard</li>
          <li><fidela-icon name="check" [size]="15" /> Priority with your translator</li>
          <li><fidela-icon name="check" [size]="15" /> For urgent IRCC or job deadlines</li>
        </ul>
        <a class="cta" href="#upload">Upload now</a>
      </article>

      <article>
        <h3>Families & businesses</h3>
        <p class="price"><strong>Custom</strong> quote</p>
        <p class="when"><fidela-icon name="users" [size]="15" /> Several people or many documents</p>
        <ul>
          <li><fidela-icon name="check" [size]="15" /> One order for the whole family</li>
          <li><fidela-icon name="check" [size]="15" /> Volume pricing for companies</li>
          <li><fidela-icon name="check" [size]="15" /> One point of contact</li>
        </ul>
        <a class="cta" [href]="'mailto:' + email + '?subject=Quote request'">Ask for a quote</a>
      </article>
    </div>
    <p class="note">
      Price per page of the original document. We confirm the final quote by email before starting.
    </p>
  `,
  styles: `
    .plans {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      align-items: stretch;
    }

    article {
      position: relative;
      display: flex;
      flex-direction: column;
      padding: 28px;
      border: 1px solid var(--border);
      border-radius: 18px;
      background: #fff;

      &.featured {
        border-color: var(--accent);
        box-shadow: 0 18px 40px -20px rgb(49 46 129 / 0.45);
      }
    }

    .tag {
      position: absolute;
      top: -12px;
      left: 28px;
      padding: 4px 10px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--accent), #7c3aed);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
    }

    h3 {
      margin: 0;
      font-size: 17px;
    }

    .price {
      margin: 14px 0 4px;
      color: var(--text-muted);
      font-size: 14px;

      strong {
        color: var(--text);
        font-size: 34px;
        letter-spacing: -0.02em;
      }
    }

    .when {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0 0 18px;
      color: var(--accent);
      font-size: 14px;
      font-weight: 600;
    }

    ul {
      display: grid;
      gap: 10px;
      margin: 0 0 24px;
      padding: 0;
      list-style: none;
      color: var(--text-muted);
      font-size: 14px;
    }

    li {
      display: flex;
      align-items: flex-start;
      gap: 8px;

      fidela-icon {
        flex: none;
        margin-top: 2px;
        color: var(--ok);
      }
    }

    .cta {
      display: grid;
      place-items: center;
      height: 44px;
      margin-top: auto;
      border: 1px solid var(--border);
      border-radius: 12px;
      color: var(--text);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;

      &:hover {
        background: var(--panel-muted);
      }
    }

    .featured .cta {
      border: 0;
      background: var(--text);
      color: #fff;

      &:hover {
        background: #000;
      }
    }

    .note {
      margin: 20px 0 0;
      color: var(--text-muted);
      font-size: 13.5px;
      text-align: center;
    }

    @media (max-width: 980px) {
      .plans {
        grid-template-columns: 1fr;
        gap: 28px;
      }
    }
  `,
})
export class PricingSection {
  protected readonly pricing = PRICING;
  protected readonly email = CONTACT_EMAIL;
  protected readonly standard = [
    'Signed and sealed by a certified translator',
    'Certified PDF with a copy of the original',
    'For IRCC, WES, DriveTest, schools and employers',
  ];
}
