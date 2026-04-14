import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { useChallenges } from '../hooks/useChallenges';
import { Plus, Flame, Trash2 } from 'lucide-react';
import { ProgressRing } from '../components/ui/ProgressRing';

export function Challenges() {
  const { challenges, createChallenge, deleteChallenge } = useChallenges();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [duration, setDuration] = useState(30);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    await createChallenge(name, duration);
    setIsModalOpen(false);
    setName('');
    setDuration(30);
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display text-primary tracking-tight">Desafios Hard Days</h1>
          <p className="text-on-surface-variant mt-1 text-sm">A regra é clara: falhou um dia, a contagem zera.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}><Plus size={20} /> Novo Desafio</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-3xl">
        {challenges.length === 0 ? (
          <GlassCard className="flex flex-col items-center justify-center p-12 text-center">
            <h3 className="text-xl font-bold text-on-surface-variant font-display mb-2">Pronto para o Modo Hard?</h3>
            <p className="text-sm text-on-surface-variant/70 mb-6">Crie um desafio para manter todos os seus hábitos diários sem falhar.</p>
            <Button variant="secondary" onClick={() => setIsModalOpen(true)}>Iniciar Hard Days</Button>
          </GlassCard>
        ) : (
          challenges.map(challenge => {
            const progressPct = Math.min(100, Math.round((challenge.current_streak / challenge.duration_days) * 100));
            return (
              <GlassCard key={challenge.id} className="relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-surface-container-high rounded-xl text-primary">
                      <Flame size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-display text-on-surface">{challenge.name}</h3>
                      <p className="text-sm text-on-surface-variant font-semibold">Desafio de {challenge.duration_days} Dias</p>
                    </div>
                  </div>
                  <button onClick={() => deleteChallenge(challenge.id)} className="p-2 text-on-surface-variant/40 hover:text-error transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="mt-8 flex items-center justify-around gap-6">
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-on-surface-variant uppercase tracking-wider font-bold mb-2">Dias Consecutivos</span>
                    <span className="text-5xl font-display font-black text-primary drop-shadow-[0_0_12px_rgba(151,67,98,0.4)]">
                      {challenge.current_streak}
                    </span>
                  </div>
                  
                  <ProgressRing progress={progressPct} size={100} strokeWidth={8}>
                    <span className="text-xl font-bold text-on-surface">{progressPct}%</span>
                  </ProgressRing>
                </div>

                <div className="mt-6 flex gap-2">
                  <p className="text-xs text-on-surface-variant/50">Iniciado em: {new Date(challenge.start_date).toLocaleDateString('pt-BR')}</p>
                </div>
              </GlassCard>
            )
          })
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Desafio">
        <form onSubmit={handleCreate} className="space-y-6">
          <Input 
            label="Escolha um nome" 
            placeholder="Ex: #75Hard, Projeto 30 Dias..." 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required
            autoFocus
          />
          <div>
            <label className="text-sm font-medium text-on-surface-variant mb-2 block">Duração</label>
            <select 
              className="ghost-input w-full"
              value={duration} 
              onChange={e => setDuration(Number(e.target.value))}
            >
              <option value={7}>7 Dias (Modo Fácil)</option>
              <option value={14}>14 Dias</option>
              <option value={21}>21 Dias (Criador de Hábitos)</option>
              <option value={30}>30 Dias</option>
              <option value={75}>75 Dias (Modo Hard)</option>
            </select>
          </div>
          <Button type="submit" disabled={!name} className="w-full">
            Aceitar o Desafio
          </Button>
        </form>
      </Modal>
    </div>
  );
}
