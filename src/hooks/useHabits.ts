import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Habit {
  id: string;
  name: string;
  description: string | null;
  frequency_days: number[]; // 0=sun, 6=sat
  streak: number;
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  async function fetchHabits() {
    setLoading(true);
    const { data, error } = await supabase.from('habits').select('*').order('created_at', { ascending: false });
    if (!error && data) {
      setHabits(data);
    }
    setLoading(false);
  }

  async function addHabit(name: string, description: string, frequency: number[]) {
    const { data, error } = await supabase.from('habits').insert([{ name, description, frequency_days: frequency }]).select();
    if (!error && data) {
      setHabits(prev => [data[0], ...prev]);
    }
  }

  async function deleteHabit(id: string) {
    const { error } = await supabase.from('habits').delete().eq('id', id);
    if (!error) {
      setHabits(prev => prev.filter(h => h.id !== id));
    }
  }

  return { habits, loading, addHabit, deleteHabit, refresh: fetchHabits };
}

export async function getCheckinsForDate(dateStr: string) {
  const { data, error } = await supabase.from('habit_checkins').select('habit_id').eq('completed_date', dateStr);
  if (!error && data) {
    return data.map(d => d.habit_id);
  }
  return [];
}

export async function toggleCheckin(habitId: string, dateStr: string, isChecked: boolean) {
  if (isChecked) {
    await supabase.from('habit_checkins').insert([{ habit_id: habitId, completed_date: dateStr }]);
  } else {
    await supabase.from('habit_checkins').delete().match({ habit_id: habitId, completed_date: dateStr });
  }
}
