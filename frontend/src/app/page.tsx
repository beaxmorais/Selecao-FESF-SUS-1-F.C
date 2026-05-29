"use client";

import { useEffect, useState } from "react";

import PatientForm from "@/components/PatientForm";
import PatientList from "@/components/PatientList";
import { Patient } from "@/services/api";
import { usePatientStore } from "@/store/patientStore";

export default function HomePage() {
  const { fetchPatients, error } = usePatientStore();
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  return (
    <main>
      <p className="badge">FESF SUS • Item 01</p>
      <h1>Cadastro de Pacientes</h1>
      <p className="subtitle">
        Versão simplificada do sistema de triagem hematológica para comprovar o item do barema 01.
      </p>

      {error && <div className="error">{error}</div>}

      <PatientForm editingPatient={editingPatient} onCancelEdit={() => setEditingPatient(null)} />
      <PatientList onEdit={setEditingPatient} />
    </main>
  );
}
