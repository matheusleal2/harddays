import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Goal {
  id: string;
  name: string;
  type: 'quantitative' | 'qualitative';
  target_value: number;
  current_value: number;
  deadline: string | null;
}

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGoals();
  }, []);

  async function fetchGoals() {
    setLoading(true);
    const { data } = await supabase.from('goals').select('*').order('created_at', { ascending: false });
    if (data) setGoals(data);
    setLoading(false);
  }

  async function addGoal(name: string, type: 'quantitative' | 'qualitative', target: number, deadline: string | null) {
    // Treat empty string deadline as null to avoid DB casting issues
    const validDeadline = deadline ? deadline : null;
    const { data } = await supabase.from('goals').insert([{ name, type, target_value: target, deadline: validDeadline }]).select();
    if (data) setGoals(prev => [data[0], ...prev]);
  }

  async function updateProgress(id: string, new_value: number) {
    const { data, error } = await supabase.from('goals').update({ current_value: new_value }).eq('id', id).select();
    if (!error && data) {
      setGoals(prev => prev.map(g => g.id === id ? data[0] : g));
    }
  }

  async function deleteGoal(id: string) {
    await supabase.from('goals').delete().eq('id', id);
    setGoals(prev => prev.filter(g => g.id !== id));
  }

  return { goals, loading, addGoal, deleteGoal, updateProgress };
}
