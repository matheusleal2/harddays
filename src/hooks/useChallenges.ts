import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Challenge {
  id: string;
  name: string;
  duration_days: number;
  start_date: string;
  status: string; // 'active' | 'failed' | 'completed'
  current_streak: number;
}

export function useChallenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);

  useEffect(() => {
    fetchChallenges();
  }, []);

  async function fetchChallenges() {
    // In a real application, you'd calculate consecutive days from 'habit_checkins' here
    // and update 'current_streak' / 'status' accordingly if a day was missed.
    const { data } = await supabase.from('challenges').select('*').order('created_at', { ascending: false });
    if (data) setChallenges(data);
  }

  async function createChallenge(name: string, duration: number) {
    const start_date = new Date().toISOString().split('T')[0];
    const { data } = await supabase.from('challenges').insert([{ name, duration_days: duration, start_date }]).select();
    if (data) {
      setChallenges(prev => [data[0], ...prev]);
    }
  }

  async function deleteChallenge(id: string) {
    await supabase.from('challenges').delete().eq('id', id);
    setChallenges(prev => prev.filter(c => c.id !== id));
  }

  return { challenges, createChallenge, deleteChallenge };
}
