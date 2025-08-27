'use client';

import { useState, useEffect, FormEvent } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import AgricultorTable from '../components/AgricultorTable';
import AgricultorForm from '../components/AgricultorForm';

interface Agricultor {
  _id: string;
  fullName: string;
  cpf: string;
  birthDate?: string;
  phone?: string;
  active: boolean;
}

const API_URL = 'http://localhost:3000/agricultores';

export default function HomePage() {
  const [agricultores, setAgricultores] = useState<Agricultor[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingAgricultor, setEditingAgricultor] = useState<Agricultor | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    cpf: '',
    birthDate: '',
    phone: '',
    active: true, // Por padrão ativo
  });

  // Buscar agricultores da API
  const fetchAgricultores = async () => {
    try {
      const response = await axios.get(API_URL);
      setAgricultores(response.data);
    } catch (error) {
      console.error('Erro ao buscar agricultores:', error);
      alert('Não foi possível carregar os dados.');
    }
  };

  useEffect(() => {
    fetchAgricultores();
  }, []);

  // Abrir modal (edição ou novo)
  const handleOpenModal = (agricultor: Agricultor | null) => {
    if (agricultor) {
      setIsEditing(true);
      setEditingAgricultor(agricultor);
      setFormData({
        fullName: agricultor.fullName,
        cpf: agricultor.cpf,
        birthDate: agricultor.birthDate ? new Date(agricultor.birthDate).toISOString().split('T')[0] : '',
        phone: agricultor.phone || '',
        active: agricultor.active,
      });
    } else {
      setIsEditing(false);
      setEditingAgricultor(null);
      setFormData({ fullName: '', cpf: '', birthDate: '', phone: '', active: true });
    }
    setIsModalOpen(true);
  };

  // Fechar modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAgricultor(null);
  };

  // Submeter formulário (criar ou editar)
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      birthDate: formData.birthDate || undefined,
      phone: formData.phone || undefined,
    };

    try {
      if (isEditing && editingAgricultor) {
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

  // Excluir agricultor
  const handleDelete = async (agricultor: Agricultor) => {
    if (!window.confirm(`Deseja excluir ${agricultor.fullName}?`)) return;

    try {
      if (agricultor.active) {
        await axios.put(`${API_URL}/${agricultor._id}`, { active: false });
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
    <>
      <Header />
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Cadastro de Agricultores</h1>
          <button
            onClick={() => handleOpenModal(null)}
            className="px-4 py-2 bg-[#3F0A4F] text-white rounded hover:bg-purple-900 transition"
          >
            Novo Agricultor
          </button>
        </div>

        <AgricultorTable
          agricultores={agricultores}
          onEdit={handleOpenModal}
          onDelete={handleDelete}
        />

        <AgricultorForm
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleSubmit}
          formData={formData}
          setFormData={setFormData}
          isEditing={isEditing}
        />
      </main>
    </>
  );
}
