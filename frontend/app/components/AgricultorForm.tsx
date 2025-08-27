// frontend/src/app/components/AgricultorForm.tsx
'use client';

import { useState, useEffect, FormEvent } from 'react';

// Esta interface agora será usada tanto para os dados do formulário quanto para a prop
interface AgricultorData {
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

// A prop `agricultor` agora espera a interface completa
interface AgricultorFormProps {
  agricultor: AgricultorData | null;
  onSubmit: (data: AgricultorData) => void;
  onClose: () => void;
}

export default function AgricultorForm({ agricultor, onSubmit, onClose }: AgricultorFormProps) {
  const [formData, setFormData] = useState<AgricultorData>({
    fullName: '',
    cpf: '',
    birthDate: '',
    phone: '',
    active: true,
  });

  useEffect(() => {
    if (agricultor) {
      setFormData({
        fullName: agricultor.fullName,
        cpf: agricultor.cpf,
        birthDate: agricultor.birthDate ? new Date(agricultor.birthDate).toISOString().split('T')[0] : '',
        phone: agricultor.phone || '',
        active: agricultor.active,
      });
    }
  }, [agricultor]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    // O JSX do return continua exatamente o mesmo
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
      <div className="relative mx-auto p-8 border w-full max-w-lg shadow-lg rounded-md bg-white">
        <h3 className="text-2xl font-bold mb-6">{agricultor ? 'Editar Agricultor' : 'Cadastrar Novo Agricultor'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nome Completo</label>
              <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">CPF</label>
              <input type="text" required disabled={!!agricultor} value={formData.cpf} onChange={(e) => setFormData({ ...formData, cpf: e.target.value })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm disabled:bg-gray-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Data de Nascimento (Opcional)</label>
              <input type="date" value={formData.birthDate} onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Telefone (Opcional)</label>
              <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>

            {agricultor && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  value={String(formData.active)}
                  onChange={(e) => setFormData({ ...formData, active: e.target.value === 'true' })}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                >
                  <option value="true">Ativo</option>
                  <option value="false">Inativo</option>
                </select>
              </div>
            )}
          </div>
          <div className="mt-8 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}