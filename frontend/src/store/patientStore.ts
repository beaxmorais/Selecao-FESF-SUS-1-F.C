import { create } from "zustand";

import { Patient, PatientInput, api } from "@/services/api";

interface PatientState {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
  fetchPatients: () => Promise<void>;
  createPatient: (data: PatientInput) => Promise<void>;
  updatePatient: (id: number, data: PatientInput) => Promise<void>;
  deletePatient: (id: number) => Promise<void>;
  clearError: () => void;
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  isLoading: false,
  error: null,

  fetchPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      const patients = await api.getPatients();
      set({ patients, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Erro ao carregar pacientes",
        isLoading: false,
      });
    }
  },

  createPatient: async (data: PatientInput) => {
    set({ error: null });
    try {
      await api.createPatient(data);
      await get().fetchPatients();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Erro ao criar paciente" });
      throw error;
    }
  },

  updatePatient: async (id: number, data: PatientInput) => {
    set({ error: null });
    try {
      await api.updatePatient(id, data);
      await get().fetchPatients();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Erro ao atualizar paciente" });
      throw error;
    }
  },

  deletePatient: async (id: number) => {
    set({ error: null });
    try {
      await api.deletePatient(id);
      await get().fetchPatients();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Erro ao excluir paciente" });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
