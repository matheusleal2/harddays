import React, { useState, useEffect } from 'react';
import { useHabits, getCheckinsForDate, toggleCheckin } from '../hooks/useHabits';
import { GlassCard } from '../components/ui/GlassCard';
import { ProgressRing } from '../components/ui/ProgressRing';
import { Check } from 'lucide-react';

export function Dashboard() {
  const { habits, loading } = useHabits();
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 is Sunday
  const todayStr = today.toISOString().split('T')[0];

  const todaysHabits = habits.filter(h => h.frequency_days.includes(dayOfWeek));
  const progress = todaysHabits.length > 0 ? (completedIds.length / todaysHabits.length) * 100 : 0;

  useEffect(() => {
    async function loadCheckins() {
      const ids = await getCheckinsForDate(todayStr);
      setCompletedIds(ids);
    }
    loadCheckins();
  }, [todayStr]);

  async function handleToggle(habitId: string) {
    const isCompleted = completedIds.includes(habitId);
    const newStatus = !isCompleted;
    
    if (newStatus) {
      setCompletedIds(prev => [...prev, habitId]);
    } else {
      setCompletedIds(prev => prev.filter(id => id !== habitId));
    }

    try {
      await toggleCheckin(habitId, todayStr, newStatus);
    } catch (e) {
      if (newStatus) {
        setCompletedIds(prev => prev.filter(id => id !== habitId));
      } else {
        setCompletedIds(prev => [...prev, habitId]);
      }
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display text-primary tracking-tight">Bom dia!</h1>
          <p className="text-on-surface-variant mt-1 text-sm">Aqui está seu resumo de hoje: {today.toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="col-span-1 md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold font-display text-on-surface">Hábitos de Hoje</h2>
          {loading ? (
            <p className="text-on-surface-variant">Carregando...</p>
          ) : todaysHabits.length === 0 ? (
            <p className="text-on-surface-variant">Nenhum hábito programado para hoje. Aproveite o descanso!</p>
          ) : (
            <div className="space-y-3">
              {todaysHabits.map(habit => {
                const isCompleted = completedIds.includes(habit.id);
                return (
                  <button 
                    key={habit.id}
                    onClick={() => handleToggle(habit.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${isCompleted ? 'bg-primary/5 border-primary/20 shadow-[0_2px_12px_rgba(151,67,98,0.1)]' : 'bg-surface-container-highest/50 border-outline-variant/10 hover:border-outline-variant/30 hover:bg-surface-container-highest'}`}
                  >
                    <span className={`font-semibold font-sans transition-colors ${isCompleted ? 'text-primary line-through opacity-70' : 'text-on-surface'}`}>
                      {habit.name}
                    </span>
                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${isCompleted ? 'bg-primary border-primary text-white scale-110' : 'border-outline-variant/40 bg-transparent text-transparent'}`}>
                      <Check size={16} strokeWidth={3} />
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </GlassCard>

        <GlassCard className="col-span-1 flex flex-col items-center justify-center text-center p-8">
          <h2 className="text-lg font-bold font-display text-on-surface-variant mb-6">Progresso Diário</h2>
          <ProgressRing progress={progress} size={160} strokeWidth={12}>
            <span className="text-3xl font-bold font-display text-primary">{Math.round(progress)}%</span>
          </ProgressRing>
          <p className="mt-6 text-sm text-on-surface-variant">
            <span className="font-bold text-on-surface">{completedIds.length}</span> de <span className="font-bold">{todaysHabits.length}</span> hábitos <br/> concluídos hoje
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
