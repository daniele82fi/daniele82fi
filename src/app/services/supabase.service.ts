import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export interface GuestMessage {
  id?: number;
  name: string;
  message: string;
  created_at?: string;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  async getMessages(): Promise<GuestMessage[]> {
    const { data, error } = await this.supabase
      .from('guestbook')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) throw error;
    return data ?? [];
  }

  async addMessage(name: string, message: string): Promise<void> {
    const { error } = await this.supabase
      .from('guestbook')
      .insert({ name, message });

    if (error) throw error;
  }
}
