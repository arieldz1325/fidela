import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { TranslatorProfile, TranslatorProfileInput, apiErrorMessage } from '../../core/api.models';
import { DocumentsApi } from '../../core/documents.api';
import { Icon } from '../../shared/icon';

const ASSOCIATIONS = [
  'ATIO — Association of Translators and Interpreters of Ontario',
  'OTTIAQ — Ordre des traducteurs, terminologues et interprètes agréés du Québec',
  'STIBC — Society of Translators and Interpreters of British Columbia',
  'ATIA — Association of Translators and Interpreters of Alberta',
  'ATIM — Association of Translators, Terminologists and Interpreters of Manitoba',
  'ATINS — Association of Translators and Interpreters of Nova Scotia',
  'CTINB — Corporation of Translators, Terminologists and Interpreters of New Brunswick',
  'ATIS — Association of Translators and Interpreters of Saskatchewan',
];

const EMPTY: TranslatorProfileInput = {
  full_name: '',
  title: 'Certified Translator',
  association: ASSOCIATIONS[0],
  member_number: '',
  languages: [],
  bio: '',
  published: true,
};

@Component({
  selector: 'fidela-translator-profiles-panel',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="list">
      @for (p of profiles(); track p.id) {
        <article class="item" [class.selected]="editingId() === p.id">
          <span class="avatar">
            @if (p.photo_url) {
              <img [src]="p.photo_url" alt="" />
            } @else {
              {{ initials(p.full_name) }}
            }
          </span>
          <span class="text">
            <strong>{{ p.full_name }}</strong>
            <small>{{ p.title }}{{ p.member_number ? ' · #' + p.member_number : '' }}</small>
          </span>
          <span class="status" [class.live]="p.published">{{ p.published ? 'On website' : 'Hidden' }}</span>
          <button type="button" class="ghost" (click)="edit(p)">Edit</button>
        </article>
      } @empty {
        <p class="empty">
          @if (loading()) {
            Loading…
          } @else {
            No profiles yet. Add the first certified translator with the form.
          }
        </p>
      }
      <a class="site-link" href="/#translator" target="_blank" rel="noopener">
        <fidela-icon name="eye" [size]="15" /> See it on the website
      </a>
    </section>

    <form class="form" (submit)="save($event)">
      <h2>{{ editingId() ? 'Edit profile' : 'Add a translator to the website' }}</h2>

      <div class="photo-row">
        <span class="avatar big">
          @if (photoPreview()) {
            <img [src]="photoPreview()" alt="" />
          } @else {
            {{ initials(draft().full_name) || '?' }}
          }
        </span>
        <label class="photo-button">
          <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,.heic" (change)="pickPhoto($event)" />
          <fidela-icon name="image" [size]="15" /> {{ photoPreview() ? 'Change photo' : 'Add photo' }}
        </label>
      </div>

      <label><span>Full name</span>
        <input type="text" required [value]="draft().full_name" (input)="set('full_name', $event)" placeholder="As registered with the association" />
      </label>
      <label><span>Title</span>
        <input type="text" [value]="draft().title" (input)="set('title', $event)" />
      </label>
      <label><span>Association</span>
        <input type="text" list="associations" [value]="draft().association" (input)="set('association', $event)" />
        <datalist id="associations">
          @for (a of associations; track a) {
            <option [value]="a"></option>
          }
        </datalist>
      </label>
      <label><span>Member number</span>
        <input type="text" [value]="draft().member_number" (input)="set('member_number', $event)" />
      </label>
      <label><span>Language pairs <em>(comma separated)</em></span>
        <input type="text" [value]="languagesText()" (input)="setLanguages($event)" placeholder="Spanish > English, English > Spanish" />
      </label>
      <label><span>Short bio</span>
        <textarea rows="3" maxlength="600" [value]="draft().bio" (input)="set('bio', $event)"
          placeholder="One or two sentences in first person, e.g. years of experience and specialties."></textarea>
      </label>
      <label class="check">
        <input type="checkbox" [checked]="draft().published" (change)="togglePublished()" />
        <span>Show on the website</span>
      </label>

      @if (error(); as message) {
        <p class="error"><fidela-icon name="alert" [size]="14" /> {{ message }}</p>
      }
      @if (notice(); as message) {
        <p class="notice"><fidela-icon name="check" [size]="14" /> {{ message }}</p>
      }

      <div class="actions">
        @if (editingId()) {
          <button type="button" class="danger" (click)="remove()" [disabled]="busy()">Delete</button>
          <button type="button" class="ghost" (click)="reset()" [disabled]="busy()">Cancel</button>
        }
        <button type="submit" class="primary" [disabled]="busy() || !canSave()">
          {{ busy() ? 'Saving…' : editingId() ? 'Save changes' : 'Add profile' }}
        </button>
      </div>
    </form>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 420px;
      gap: 20px;
      align-items: start;
    }

    .list,
    .form {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--panel);
    }

    .list {
      padding: 8px;
    }

    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border-radius: 10px;

      &.selected {
        background: var(--accent-soft);
      }
    }

    .avatar {
      display: grid;
      flex: none;
      place-items: center;
      width: 40px;
      height: 40px;
      overflow: hidden;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), #7c3aed);
      color: #fff;
      font-weight: 700;

      &.big {
        width: 72px;
        height: 72px;
        font-size: 24px;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .text {
      display: grid;
      flex: 1;
      min-width: 0;

      small {
        color: var(--text-muted);
      }
    }

    .status {
      padding: 3px 9px;
      border-radius: 999px;
      background: var(--panel-muted);
      color: var(--text-muted);
      font-size: 12px;
      font-weight: 600;

      &.live {
        background: var(--ok-soft);
        color: var(--ok);
      }
    }

    .empty {
      margin: 0;
      padding: 24px 12px;
      color: var(--text-muted);
      text-align: center;
    }

    .site-link {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 8px 10px 6px;
      color: var(--accent);
      font-weight: 600;
      text-decoration: none;
    }

    .form {
      display: grid;
      gap: 12px;
      padding: 20px;

      h2 {
        margin: 0;
        font-size: 15px;
      }

      label {
        display: grid;
        gap: 5px;
        font-weight: 600;

        em {
          color: var(--text-subtle);
          font-style: normal;
          font-weight: 400;
        }
      }

      input[type='text'],
      textarea {
        padding: 8px 10px;
        border: 1px solid var(--border-strong);
        border-radius: 8px;
        background: #fff;
        font-weight: 400;
        resize: vertical;

        &:focus {
          border-color: var(--accent);
          outline: 2px solid var(--accent-soft);
        }
      }

      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .photo-row {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .photo-button {
      display: inline-flex !important;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: pointer;

      input {
        display: none;
      }
    }

    button {
      height: 34px;
      padding: 0 14px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }

    .primary {
      border: 0;
      background: var(--accent);
      color: #fff;

      &:disabled {
        opacity: 0.6;
        cursor: default;
      }
    }

    .ghost {
      border: 1px solid var(--border);
      background: #fff;
    }

    .danger {
      margin-right: auto;
      border: 1px solid #fecaca;
      background: #fff;
      color: var(--danger);
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }

    .error,
    .notice {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0;
    }

    .error {
      color: var(--danger);
    }

    .notice {
      color: var(--ok);
    }

    @media (max-width: 900px) {
      :host {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class TranslatorProfilesPanel {
  private readonly api = inject(DocumentsApi);

  protected readonly associations = ASSOCIATIONS;
  protected readonly profiles = signal<TranslatorProfile[]>([]);
  protected readonly loading = signal(true);
  protected readonly editingId = signal<number | null>(null);
  protected readonly draft = signal<TranslatorProfileInput>({ ...EMPTY });
  protected readonly languagesText = signal('');
  protected readonly photo = signal<File | null>(null);
  protected readonly photoPreview = signal<string | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);

  protected readonly canSave = computed(() => this.draft().full_name.trim().length >= 2);

  private objectUrl: string | null = null;

  constructor() {
    this.load();
    inject(DestroyRef).onDestroy(() => this.revokePreview());
  }

  private async load(): Promise<void> {
    try {
      this.profiles.set(await this.api.translatorProfiles());
    } catch (error) {
      this.error.set(apiErrorMessage(error, 'Could not load the profiles.'));
    } finally {
      this.loading.set(false);
    }
  }

  protected edit(profile: TranslatorProfile): void {
    const { id, photo_url, ...fields } = profile;
    this.editingId.set(id);
    this.draft.set(fields);
    this.languagesText.set(fields.languages.join(', '));
    this.photo.set(null);
    this.revokePreview();
    this.photoPreview.set(photo_url);
    this.error.set(null);
    this.notice.set(null);
  }

  protected reset(): void {
    this.editingId.set(null);
    this.draft.set({ ...EMPTY });
    this.languagesText.set('');
    this.photo.set(null);
    this.revokePreview();
    this.photoPreview.set(null);
    this.error.set(null);
  }

  protected set(field: 'full_name' | 'title' | 'association' | 'member_number' | 'bio', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.draft.update(d => ({ ...d, [field]: value }));
  }

  protected setLanguages(event: Event): void {
    this.languagesText.set((event.target as HTMLInputElement).value);
  }

  protected togglePublished(): void {
    this.draft.update(d => ({ ...d, published: !d.published }));
  }

  protected pickPhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.photo.set(file);
    this.revokePreview();
    // HEIC can't be previewed by most browsers; the server converts it and returns the real preview after saving.
    this.objectUrl = URL.createObjectURL(file);
    this.photoPreview.set(this.objectUrl);
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.canSave()) return;
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);

    const body: TranslatorProfileInput = {
      ...this.draft(),
      languages: this.languagesText().split(',').map(l => l.trim().replace(/\s*(->|>)\s*/g, ' → ')).filter(Boolean),
    };
    try {
      const id = this.editingId();
      let saved = id ? await this.api.updateTranslatorProfile(id, body) : await this.api.createTranslatorProfile(body);
      const photo = this.photo();
      if (photo) saved = await this.api.uploadTranslatorPhoto(saved.id, photo);

      this.profiles.update(list => (list.some(p => p.id === saved.id) ? list.map(p => (p.id === saved.id ? saved : p)) : [...list, saved]));
      this.edit(saved);
      this.notice.set(saved.published ? 'Saved. It is now on the website.' : 'Saved. Hidden from the website.');
    } catch (error) {
      this.error.set(apiErrorMessage(error, 'Could not save the profile.'));
    } finally {
      this.busy.set(false);
    }
  }

  protected async remove(): Promise<void> {
    const id = this.editingId();
    if (!id || !confirm('Delete this profile from the website?')) return;
    this.busy.set(true);
    try {
      await this.api.deleteTranslatorProfile(id);
      this.profiles.update(list => list.filter(p => p.id !== id));
      this.reset();
      this.notice.set('Profile deleted.');
    } catch (error) {
      this.error.set(apiErrorMessage(error, 'Could not delete the profile.'));
    } finally {
      this.busy.set(false);
    }
  }

  protected initials(name: string): string {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('');
  }

  private revokePreview(): void {
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = null;
  }
}
