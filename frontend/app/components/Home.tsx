// frontend/src/app/components/Home.tsx
'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import AgricultorForm from './AgricultorForm';

// Interface do Agricultor (vindo da API)
interface Agricultor {
  _id: string;
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

// Interface para os dados do formulário
interface AgricultorFormData {
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

const API_URL = 'http://localhost:3000/agricultores';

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

  // LÓGICA DE SUBMISSÃO CORRIGIDA
  const handleSubmit = async (formData: AgricultorFormData) => {
    try {
      if (editingAgricultor) {
        // Para ATUALIZAR, enviamos todos os dados, incluindo o 'active'
        const dataToSubmit = {
          fullName: formData.fullName,
          birthDate: formData.birthDate || undefined,
          phone: formData.phone || undefined,
          active: formData.active,
        };
        await axios.put(`${API_URL}/${editingAgricultor._id}`, dataToSubmit);
      } else {
        // Para CRIAR, enviamos apenas os campos permitidos pelo CreateAgricultorDto
        const dataToSubmit = {
          fullName: formData.fullName,
          cpf: formData.cpf,
          birthDate: formData.birthDate || undefined,
          phone: formData.phone || undefined,
        };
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

    try {
      if (agricultor.active) {
        // A regra de negócio exige que o usuário seja inativado primeiro
        alert('Para excluir, primeiro inative o agricultor.');
        return;
      }
      await axios.delete(`${API_URL}/${agricultor._id}`);
      fetchAgricultores();
      alert('Agricultor excluído com sucesso!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ocorreu um erro.';
      alert(`Erro ao excluir: ${errorMessage}`);
    }
  };

  return (
    <div className="w-full max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Cadastro de Agricultores</h1>
        <button
          onClick={() => handleOpenModal(null)}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
        >
          Cadastrar Novo
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome Completo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {agricultores.map((agricultor) => (
              <tr key={agricultor._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{agricultor.fullName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{agricultor.cpf}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${agricultor.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {agricultor.active ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button onClick={() => handleOpenModal(agricultor)} className="text-indigo-600 hover:text-indigo-900 mr-4">Editar</button>
                  <button onClick={() => handleToggleActive(agricultor)} className={`mr-4 ${ agricultor.active ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'}`}>
                    {agricultor.active ? 'Inativar' : 'Ativar'}
                  </button>
                  <button
                    onClick={() => handleDelete(agricultor)}
                    className="text-red-600 hover:text-red-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                    disabled={agricultor.active}
                  >
                    Excluir
                  </button>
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