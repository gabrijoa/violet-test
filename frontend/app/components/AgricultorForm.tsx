'use client';

import { useState, useEffect, FormEvent } from 'react';

interface AgricultorData {
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

interface AgricultorFormProps {
  agricultor: AgricultorData | null;
  onSubmit: (data: AgricultorData) => void;
  onClose: () => void;
}

// Componente para campos de input
const InputField = ({ 
  label, 
  type = 'text', 
  required = false, 
  disabled = false, 
  value, 
  onChange, 
  placeholder 
}: {
  label: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <input
      type={type}
      required={required}
      disabled={disabled}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`input-field ${disabled ? 'bg-gray-600 cursor-not-allowed' : ''}`}
    />
  </div>
);

// Componente para select
const SelectField = ({ 
  label, 
  value, 
  onChange, 
  options 
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="input-field"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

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

  const updateFormData = (field: keyof AgricultorData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 overflow-y-auto h-full w-full flex items-center justify-center p-4">
      <div className="relative mx-auto w-full max-w-lg">
        <div className="card p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">
              {agricultor ? 'Editar Agricultor' : 'Cadastrar Novo Agricultor'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <InputField
              label="Nome Completo"
              required
              value={formData.fullName}
              onChange={(value) => updateFormData('fullName', value)}
              placeholder="Digite o nome completo"
            />

            <InputField
              label="CPF"
              required
              disabled={!!agricultor}
              value={formData.cpf}
              onChange={(value) => updateFormData('cpf', value)}
              placeholder="000.000.000-00"
            />

            <InputField
              label="Data de Nascimento"
              type="date"
              value={formData.birthDate ?? ''}
              onChange={(value) => updateFormData('birthDate', value)}
            />
              <InputField
                label="Telefone"
                type="tel"
                value={formData.phone ?? ''}
                onChange={(value) => updateFormData('phone', value)}
                placeholder="(00) 00000-0000"
              />

              {agricultor && (
              <SelectField
                label="Status"
                value={String(formData.active)}
                onChange={(value) => updateFormData('active', value === 'true')}
                options={[
                  { value: 'true', label: 'Ativo' },
                  { value: 'false', label: 'Inativo' }
                ]}
              />
            )}

            <div className="flex justify-end space-x-4 pt-6">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancelar
              </button>
              <button type="submit" className="btn-primary">
                {agricultor ? 'Atualizar' : 'Cadastrar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}