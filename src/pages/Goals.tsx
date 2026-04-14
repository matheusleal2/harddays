import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { useGoals } from '../hooks/useGoals';
import { Plus, Target, Trash2 } from 'lucide-react';

export function Goals() {
  const { goals, loading, addGoal, updateProgress, deleteGoal } = useGoals();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [name, setName] = useState('');
  const [type, setType] = useState<'quantitative' | 'qualitative'>('quantitative');
  const [target, setTarget] = useState(100);
  const [deadline, setDeadline] = useState('');

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    await addGoal(name, type, Number(target), deadline);
    setIsModalOpen(false);
    setName('');
    setType('quantitative');
    setTarget(100);
    setDeadline('');
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display text-primary tracking-tight">Suas Metas</h1>
          <p className="text-on-surface-variant mt-1 text-sm">Determine onde quer chegar e acompanhe o progresso.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}><Plus size={20} /> Nova Meta</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          <p className="text-on-surface-variant col-span-full">Carregando metas...</p>
        ) : goals.length === 0 ? (
          <GlassCard className="col-span-full flex flex-col items-center justify-center p-12 text-center">
            <h3 className="text-xl font-bold text-on-surface-variant font-display mb-2">Você ainda não definiu metas</h3>
            <p className="text-sm text-on-surface-variant/70 mb-6">Metas te dão um norte claro para os seus hábitos.</p>
            <Button variant="secondary" onClick={() => setIsModalOpen(true)}>Definir primeira meta</Button>
          </GlassCard>
        ) : (
          goals.map(goal => {
            const progressPct = goal.target_value > 0 ? Math.min(100, Math.round((goal.current_value / goal.target_value) * 100)) : 0;
            return (
              <GlassCard key={goal.id} className="flex flex-col gap-4 group">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold font-display text-on-surface">{goal.name}</h3>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {goal.deadline ? `Prazo: ${new Date(goal.deadline).toLocaleDateString('pt-BR')}` : 'Sem prazo definido'}
                    </p>
                  </div>
                  <button onClick={() => deleteGoal(goal.id)} className="p-2 text-on-surface-variant/40 hover:text-error transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm text-on-surface-variant mb-2">
                    <span>Progresso</span>
                    <span className="font-bold text-primary">{progressPct}%</span>
                  </div>
                  {/* Progress Bar with glowing effect */}
                  <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-primary-container transition-all duration-1000 ease-out relative"
                      style={{ width: `${progressPct}%` }}
                    >
                      <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Quick actions for updating progress */}
                {goal.type === 'quantitative' && (
                  <div className="flex justify-between items-center mt-2 border-t border-outline-variant/15 pt-4">
                    <span className="text-sm text-on-surface-variant">{goal.current_value} / {goal.target_value}</span>
                    <div className="flex gap-2">
                      <Button variant="secondary" className="px-3" onClick={() => updateProgress(goal.id, goal.current_value - 1)} disabled={goal.current_value <= 0}>-</Button>
                      <Button variant="secondary" className="px-3" onClick={() => updateProgress(goal.id, goal.current_value + 1)} disabled={goal.current_value >= goal.target_value}>+</Button>
                    </div>
                  </div>
                )}
              </GlassCard>
            )
          })
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Meta">
        <form onSubmit={handleCreate} className="space-y-5">
          <Input 
            label="O que você quer alcançar?" 
            placeholder="Ex: Correr 100km, Ler 12 livros..." 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required
            autoFocus
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-on-surface-variant mb-2 block">Tipo</label>
              <select 
                className="ghost-input w-full"
                value={type} 
                onChange={e => setType(e.target.value as 'quantitative'|'qualitative')}
              >
                <option value="quantitative">Geral (Valores numéricos)</option>
                <option value="qualitative">Baseada em Hábitos</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-on-surface-variant mb-2 block">Prazo (Opcional)</label>
              <Input 
                type="date"
                value={deadline} 
                onChange={e => setDeadline(e.target.value)} 
              />
            </div>
          </div>
          {type === 'quantitative' && (
            <Input 
              type="number"
              label="Qual é a meta final? (Ex: 100 para 100km)" 
              value={target} 
              onChange={e => setTarget(Number(e.target.value))} 
              required
            />
          )}
          <Button type="submit" disabled={!name} className="w-full">
            Salvar Meta
          </Button>
        </form>
      </Modal>
    </div>
  );
}
