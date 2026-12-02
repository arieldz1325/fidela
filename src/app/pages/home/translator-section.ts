import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { TranslatorProfile } from '../../core/api.models';
import { DocumentsApi } from '../../core/documents.api';
import { Icon, IconName } from '../../shared/icon';
import { PREVIEW_TRANSLATOR, STATIC_TRANSLATORS } from './site-content';

@Component({
  selector: 'fidela-translator-section',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (t of profiles(); track t.id) {
      <article class="profile">
        <div class="avatar">
          @if (t.photo_url) {
            <img [src]="t.photo_url" [alt]="'Photo of ' + t.full_name" />
          } @else {
            {{ initials(t.full_name) }}
          }
        </div>
        <div class="details">
          @if (t.id === 0) {
            <span class="preview">Preview — not visible to visitors</span>
          }
          <h3>{{ t.full_name }}</h3>
          <p class="title">{{ t.title }}</p>
          @if (t.bio) {
            <p class="bio">“{{ t.bio }}”</p>
          }
          <ul class="facts">
            @if (t.association) {
              <li><fidela-icon name="shield" [size]="16" /> {{ t.association }}</li>
            }
            @if (t.member_number) {
              <li><fidela-icon name="check" [size]="16" /> Member no. {{ t.member_number }}</li>
            }
            @if (t.languages.length) {
              <li><fidela-icon name="globe" [size]="16" /> {{ t.languages.join(' · ') }}</li>
            }
          </ul>
        </div>
      </article>
    }

    <div class="guarantees">
      @for (g of guarantees; track g.title) {
        <div class="guarantee">
          <span class="icon"><fidela-icon [name]="g.icon" [size]="18" /></span>
          <div>
            <h4>{{ g.title }}</h4>
            <p>{{ g.text }}</p>
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: 24px;
    }

    .profile {
      display: flex;
      gap: 28px;
      padding: 32px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: linear-gradient(135deg, #fff, var(--accent-soft));
    }

    .avatar {
      display: grid;
      flex: none;
      place-items: center;
      width: 112px;
      height: 112px;
      overflow: hidden;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), #7c3aed);
      color: #fff;
      font-size: 36px;
      font-weight: 700;
      box-shadow: 0 10px 30px -10px rgb(79 70 229 / 0.6);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .preview {
      display: inline-block;
      margin-bottom: 8px;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--warn-soft);
      color: var(--warn);
      font-size: 12px;
      font-weight: 600;
    }

    h3 {
      margin: 0;
      font-size: 22px;
    }

    .title {
      margin: 4px 0 12px;
      color: var(--accent);
      font-weight: 600;
    }

    .bio {
      margin: 0 0 16px;
      color: var(--text-muted);
      font-size: 15px;
      font-style: italic;
      line-height: 1.6;
    }

    .facts {
      display: grid;
      gap: 8px;
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: 14px;

      li {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      fidela-icon {
        color: var(--accent);
      }
    }

    .guarantees {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .guarantee {
      display: flex;
      gap: 14px;
      padding: 22px;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: #fff;
    }

    .icon {
      display: grid;
      flex: none;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--accent-soft);
      color: var(--accent);
    }

    h4 {
      margin: 0 0 4px;
      font-size: 15px;
    }

    .guarantee p {
      margin: 0;
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.55;
    }

    @media (max-width: 760px) {
      .profile {
        flex-direction: column;
        padding: 24px;
      }

      .guarantees {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class TranslatorSection {
  readonly preview = input(false);

  private readonly published = signal<TranslatorProfile[]>([]);

  protected readonly profiles = computed(() => {
    const all = [...STATIC_TRANSLATORS, ...this.published()];
    return all.length || !this.preview() ? all : [PREVIEW_TRANSLATOR];
  });

  constructor() {
    // The section still reads well without profiles, so a slow or sleeping API is not an error here.
    inject(DocumentsApi).publishedTranslators().then(list => this.published.set(list), () => {});
  }

  protected initials(name: string): string {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('');
  }

  protected readonly guarantees: { icon: IconName; title: string; text: string }[] = [
    { icon: 'shield', title: 'Certified by a professional', text: 'Every translation is signed and sealed by a certified translator — never delivered by a machine alone.' },
    { icon: 'eye', title: 'Checked line by line', text: 'Names, dates and numbers are verified against your original document before certification.' },
    { icon: 'lock', title: 'Private by default', text: 'Your files are stored privately and only the translator assigned to your order can open them.' },
  ];
}
