import React, { useState, useMemo, useCallback } from 'react';
import type { FormData } from '../types';
import { BRAZILIAN_TEAMS, SCENES } from '../constants';

interface RegistrationFormProps {
  onSuccess: (data: FormData) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [team, setTeam] = useState(BRAZILIAN_TEAMS[0].value);
  const [scenes, setScenes] = useState<string[]>([]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const handleCpfChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    let formattedCpf = value;
    if (value.length > 3) formattedCpf = `${value.slice(0, 3)}.${value.slice(3)}`;
    if (value.length > 6) formattedCpf = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
    if (value.length > 9) formattedCpf = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9, 11)}`;
    setCpf(formattedCpf);
  }, []);

  const handleSceneChange = useCallback((sceneId: string) => {
    setScenes(prev => {
      if (prev.includes(sceneId)) {
        return prev.filter(s => s !== sceneId);
      }
      if (prev.length < 3) {
        return [...prev, sceneId];
      }
      return prev;
    });
  }, []);
  
  const isFormValid = useMemo(() => {
    const isCpfValid = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return name.trim() !== '' && isEmailValid && isCpfValid && team && scenes.length > 0 && termsAccepted;
  }, [name, email, cpf, team, scenes, termsAccepted]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSuccess({ name, email, cpf, team, scenes, termsAccepted });
    }
  };

  const selectedTeamLabel = useMemo(() => BRAZILIAN_TEAMS.find(t => t.value === team)?.label || 'Time', [team]);

  return (
    <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8 space-y-6 border border-gray-200 text-gray-800">
      <h2 className="text-2xl font-black text-center text-centauro-red uppercase tracking-wide">Formulário de Cadastro</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input Fields */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-600">Nome</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm focus:ring-centauro-red focus:border-centauro-red text-gray-900 p-2" required />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-600">Email</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm focus:ring-centauro-red focus:border-centauro-red text-gray-900 p-2" required />
        </div>
        <div>
          <label htmlFor="cpf" className="block text-sm font-semibold text-gray-600">CPF</label>
          <input type="text" id="cpf" value={cpf} onChange={handleCpfChange} maxLength={14} placeholder="000.000.000-00" className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm focus:ring-centauro-red focus:border-centauro-red text-gray-900 p-2" required />
        </div>
        
        {/* Team Dropdown */}
        <div>
          <label htmlFor="team" className="block text-sm font-semibold text-gray-600">Time do Coração</label>
          <select id="team" value={team} onChange={(e) => setTeam(e.target.value)} className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm focus:ring-centauro-red focus:border-centauro-red text-gray-900 p-2">
            {BRAZILIAN_TEAMS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        
        {/* Scene Checkboxes */}
        <div>
            <label className="block text-sm font-semibold text-gray-600">Escolha até 3 cenas</label>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                {SCENES.map(scene => (
                     <div key={scene.id} className="flex items-start p-3 bg-gray-50 rounded-lg transition-all border border-gray-300 has-[:checked]:border-centauro-red has-[:checked]:bg-red-50">
                        <input id={scene.id} type="checkbox" checked={scenes.includes(scene.id)} onChange={() => handleSceneChange(scene.id)} disabled={!scenes.includes(scene.id) && scenes.length >= 3} className="h-5 w-5 text-centauro-red bg-gray-100 border-gray-300 rounded focus:ring-centauro-red mt-1 flex-shrink-0"/>
                        <div className="ml-3 text-sm">
                            <label htmlFor={scene.id} className="font-medium text-gray-900 cursor-pointer">{scene.title.replace('${teamName}', selectedTeamLabel)}</label>
                            <p className="text-gray-600">{scene.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Terms and Submit */}
        <div className="flex items-center">
          <input id="terms" type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="h-4 w-4 text-centauro-red bg-gray-100 border-gray-300 rounded focus:ring-centauro-red"/>
          <label htmlFor="terms" className="ml-2 block text-sm text-gray-600">Eu aceito os termos de uso</label>
        </div>
        
        <button type="submit" disabled={!isFormValid} className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-centauro-red hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-centauro-red transition-colors uppercase font-bold">
          Enviar Cadastro
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;