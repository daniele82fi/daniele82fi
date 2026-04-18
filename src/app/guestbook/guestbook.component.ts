import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { SupabaseService, GuestMessage } from '../services/supabase.service';

@Component({
  selector: 'app-guestbook',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './guestbook.component.html',
  styleUrl: './guestbook.component.scss',
})
export class GuestbookComponent implements OnInit {
  messages = signal<GuestMessage[]>([]);
  loading = signal(false);
  submitting = signal(false);
  error = signal<string | null>(null);
  success = signal(false);

  name = '';
  message = '';

  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    await this.loadMessages();
  }

  async loadMessages() {
    this.loading.set(true);
    this.error.set(null);
    try {
      this.messages.set(await this.supabase.getMessages());
    } catch {
      this.error.set('Could not load messages. Check your Supabase configuration.');
    } finally {
      this.loading.set(false);
    }
  }

  async submit() {
    if (!this.name.trim() || !this.message.trim()) return;
    this.submitting.set(true);
    this.error.set(null);
    try {
      await this.supabase.addMessage(this.name.trim(), this.message.trim());
      this.name = '';
      this.message = '';
      this.success.set(true);
      setTimeout(() => this.success.set(false), 3000);
      await this.loadMessages();
    } catch {
      this.error.set('Could not send message. Try again later.');
    } finally {
      this.submitting.set(false);
    }
  }
}
