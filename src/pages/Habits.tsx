import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { useHabits } from '../hooks/useHabits';
import { Plus, Trash2 } from 'lucide-react';

const DAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export function Habits() {
  const { habits, loading, addHabit, deleteHabit } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [freq, setFreq] = useState<number[]>([1,2,3,4,5]); 

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    await addHabit(name, '', freq);
    setIsModalOpen(false);
    setName('');
    setFreq([1,2,3,4,5]);
  }

  function toggleDay(dayIdx: number) {
    if (freq.includes(dayIdx)) {
      setFreq(freq.filter(d => d !== dayIdx));
    } else {
      setFreq([...freq, dayIdx]);
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display text-primary tracking-tight">Seus Hábitos</h1>
          <p className="text-on-surface-variant mt-1 text-sm">Controle e crie novos comportamentos para a rotina.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}><Plus size={20} /> Novo Hábito</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <p className="text-on-surface-variant col-span-full">Carregando seus hábitos...</p>
        ) : habits.length === 0 ? (
          <GlassCard className="col-span-full flex flex-col items-center justify-center p-12 text-center">
            <h3 className="text-xl font-bold text-on-surface-variant font-display mb-2">Nenhum hábito cadastrado</h3>
            <p className="text-sm text-on-surface-variant/70 mb-6">Comece agora a criar rotinas que duram para sempre.</p>
            <Button variant="secondary" onClick={() => setIsModalOpen(true)}>Criar primeiro hábito</Button>
          </GlassCard>
        ) : (
          habits.map(habit => (
            <GlassCard key={habit.id} className="flex flex-col gap-4 group">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold font-display text-on-surface">{habit.name}</h3>
                  <div className="flex gap-1 mt-3">
                    {DAYS.map((d, i) => (
                      <span key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${habit.frequency_days.includes(i) ? 'bg-primary/10 text-primary ring-1 ring-primary/20' : 'bg-surface-container-high text-on-surface-variant/40'}`}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={() => deleteHabit(habit.id)} className="p-2 text-on-surface-variant/40 hover:text-error transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="mt-2 text-sm text-on-surface-variant flex items-center justify-between">
                <div>
                  Streak Atual: <span className="font-bold text-primary">{habit.streak} dias 🔥</span>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Criar Hábito">
        <form onSubmit={handleCreate} className="space-y-6">
          <Input 
            label="Nome da Nova Rotina" 
            placeholder="Ex: Treinar, Ler, Meditar..." 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required
            autoFocus
          />
          <div>
            <label className="text-sm font-medium text-on-surface-variant mb-3 block">Frequência (Dias da Semana)</label>
            <div className="flex gap-2 justify-between">
              {DAYS.map((d, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleDay(i)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all duration-200 ${freq.includes(i) ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105' : 'bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  {d}
                </button>
              ))}
            </div>
            {freq.length === 0 && <span className="text-xs text-error mt-2 block">Selecione pelo menos um dia.</span>}
          </div>
          <Button type="submit" disabled={!name || freq.length === 0} className="w-full">
            Salvar Hábito
          </Button>
        </form>
      </Modal>
    </div>
  );
}
