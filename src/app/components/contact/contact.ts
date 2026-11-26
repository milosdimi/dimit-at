import { Component, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { ContactRequestService } from '../../services/contact-request.service';
import { CONTACT_TOPICS } from '../../models/service.model';

type SendStatus = 'idle' | 'sending' | 'sent' | 'error';

/** Antwort von public/contact.php */
interface ContactResponse {
  ok: boolean;
  error?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  lang = inject(LanguageService);
  private fb   = inject(FormBuilder);
  private http = inject(HttpClient);

  private request = inject(ContactRequestService);

  readonly status = signal<SendStatus>('idle');
  readonly topics = CONTACT_TOPICS;
  /** Kurzes Aufleuchten des Themen-Felds nach „Preis anfragen" */
  readonly highlightTopic = signal(false);

  /** Zeitpunkt, ab dem das Formular sichtbar war – Bots sind schneller als 3 Sekunden. */
  private readonly loadedAt = Date.now();

  form = this.fb.nonNullable.group({
    name:    ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email:   ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    topic:   [''],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
    privacy: [false, Validators.requiredTrue],
    website: [''], // Honeypot – muss leer bleiben
  });

  constructor() {
    // „Preis anfragen" bei einer Leistung → Thema übernehmen
    effect(() => {
      const topic = this.request.topic();
      if (!topic) return;
      untracked(() => {
        this.form.controls.topic.setValue(topic);
        this.request.topic.set(null);
        this.status.set('idle');
        this.highlightTopic.set(true);
        setTimeout(() => this.highlightTopic.set(false), 1600);
      });
    });
  }

  get name()    { return this.form.controls.name;    }
  get email()   { return this.form.controls.email;   }
  get message() { return this.form.controls.message; }
  get privacy() { return this.form.controls.privacy; }

  isInvalid(ctrl: AbstractControl): boolean {
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');

    const body = {
      ...this.form.getRawValue(),
      lang:    this.lang.lang(),
      elapsed: Date.now() - this.loadedAt,
    };

    // contact.php liegt im Web-Root (kommt aus dem Ordner public/)
    this.http.post<ContactResponse>('/contact.php', body).subscribe({
      next: res => {
        if (res.ok) {
          this.status.set('sent');
          this.form.reset();
        } else {
          this.status.set('error');
        }
      },
      error: () => this.status.set('error'),
    });
  }
}
