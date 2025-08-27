'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import AgricultorForm from './AgricultorForm';

interface Agricultor {
  _id: string;
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

interface AgricultorFormData {
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

const API_URL = 'http://localhost:3000/agricultores';

// Componente para botões de ação
const ActionButton = ({ 
  onClick, 
  className, 
  disabled = false, 
  children 
}: { 
  onClick: () => void; 
  className: string; 
  disabled?: boolean; 
  children: React.ReactNode; 
}) => (
  <button
    onClick={onClick}
    className={`text-sm font-medium transition-colors ${className} ${
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    }`}
    disabled={disabled}
  >
    {children}
  </button>
);

// Componente para status badge
const StatusBadge = ({ active }: { active: boolean }) => (
  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
    active 
      ? 'bg-green-900 text-green-200 border border-green-700' 
      : 'bg-red-900 text-red-200 border border-red-700'
  }`}>
    {active ? 'Ativo' : 'Inativo'}
  </span>
);

export default function Home() {
  const [agricultores, setAgricultores] = useState<Agricultor[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAgricultor, setEditingAgricultor] = useState<Agricultor | null>(null);

  const fetchAgricultores = async () => {
    try {
      const response = await axios.get(API_URL);
      setAgricultores(response.data);
    } catch (error) {
      console.error('Erro ao buscar agricultores:', error);
      alert('Não foi possível carregar os dados dos agricultores.');
    }
  };

  useEffect(() => {
    fetchAgricultores();
  }, []);

  const handleOpenModal = (agricultor: Agricultor | null) => {
    setEditingAgricultor(agricultor);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAgricultor(null);
  };

  const handleSubmit = async (formData: AgricultorFormData) => {
    try {
      const dataToSubmit = editingAgricultor
        ? {
            fullName: formData.fullName,
            birthDate: formData.birthDate || undefined,
            phone: formData.phone || undefined,
            active: formData.active,
          }
        : {
            fullName: formData.fullName,
            cpf: formData.cpf,
            birthDate: formData.birthDate || undefined,
            phone: formData.phone || undefined,
          };

      if (editingAgricultor) {
        await axios.put(`${API_URL}/${editingAgricultor._id}`, dataToSubmit);
      } else {
        await axios.post(API_URL, dataToSubmit);
      }
      
      fetchAgricultores();
      handleCloseModal();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ocorreu um erro.';
      alert(`Erro: ${errorMessage}`);
    }
  };

  const handleToggleActive = async (agricultor: Agricultor) => {
    const newStatus = !agricultor.active;
    const action = newStatus ? 'ativar' : 'inativar';

    if (!window.confirm(`Tem certeza que deseja ${action} ${agricultor.fullName}?`)) return;

    try {
      await axios.put(`${API_URL}/${agricultor._id}`, { active: newStatus });
      fetchAgricultores();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ocorreu um erro.';
      alert(`Erro ao mudar status: ${errorMessage}`);
    }
  };

  const handleDelete = async (agricultor: Agricultor) => {
    if (!window.confirm(`Tem certeza que deseja excluir ${agricultor.fullName}?`)) return;

    if (agricultor.active) {
      alert('Para excluir, primeiro inative o agricultor.');
      return;
    }

    try {
      await axios.delete(`${API_URL}/${agricultor._id}`);
      fetchAgricultores();
      alert('Agricultor excluído com sucesso!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ocorreu um erro.';
      alert(`Erro ao excluir: ${errorMessage}`);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Cadastro de Agricultores</h1>
        <button
          onClick={() => handleOpenModal(null)}
          className="btn-success"
        >
          Cadastrar Novo
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="min-w-full divide-y divide-gray-600">
          <thead className="bg-gray-700">
            <tr>
              <th className="table-header">Nome Completo</th>
              <th className="table-header">CPF</th>
              <th className="table-header">Status</th>
              <th className="table-header">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-600">
            {agricultores.map((agricultor) => (
              <tr key={agricultor._id} className="hover:bg-gray-700 transition-colors">
                <td className="table-cell font-medium text-white">{agricultor.fullName}</td>
                <td className="table-cell">{agricultor.cpf}</td>
                <td className="table-cell">
                  <StatusBadge active={agricultor.active} />
                </td>
                <td className="table-cell">
                  <div className="flex space-x-3">
                    <ActionButton
                      onClick={() => handleOpenModal(agricultor)}
                      className="text-indigo-400 hover:text-indigo-300"
                    >
                      Editar
                    </ActionButton>
                    <ActionButton
                      onClick={() => handleToggleActive(agricultor)}
                      className={agricultor.active 
                        ? 'text-yellow-400 hover:text-yellow-300' 
                        : 'text-green-400 hover:text-green-300'
                      }
                    >
                      {agricultor.active ? 'Inativar' : 'Ativar'}
                    </ActionButton>
                    <ActionButton
                      onClick={() => handleDelete(agricultor)}
                      className="text-red-400 hover:text-red-300"
                      disabled={agricultor.active}
                    >
                      Excluir
                    </ActionButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <AgricultorForm
          agricultor={editingAgricultor}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}