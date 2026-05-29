"use client";

import { Patient, SEX_LABELS } from "@/services/api";
import { usePatientStore } from "@/store/patientStore";

interface PatientListProps {
  onEdit: (patient: Patient) => void;
}

export default function PatientList({ onEdit }: PatientListProps) {
  const { patients, isLoading, deletePatient } = usePatientStore();

  if (isLoading) {
    return <div className="empty">Carregando pacientes...</div>;
  }

  if (patients.length === 0) {
    return <div className="empty">Nenhum paciente cadastrado.</div>;
  }

  return (
    <section className="card">
      <h2>Pacientes cadastrados</h2>
      <div className="patient-list">
        {patients.map((patient) => (
          <article key={patient.id} className="patient-item">
            <div className="patient-header">
              <div>
                <p className="patient-name">{patient.full_name}</p>
                <p className="patient-meta">
                  SUS: {patient.sus_card} • {SEX_LABELS[patient.sex]} • {patient.city}
                </p>
                <p className="patient-meta">Unidade: {patient.health_unit}</p>
              </div>
            </div>
            <div className="patient-actions">
              <button className="secondary" onClick={() => onEdit(patient)}>
                Editar
              </button>
              <button className="danger" onClick={() => deletePatient(patient.id)}>
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
