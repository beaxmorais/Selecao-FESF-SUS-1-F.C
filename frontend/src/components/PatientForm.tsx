"use client";

import { FormEvent, useEffect, useState } from "react";

import { Patient, PatientInput, SEX_LABELS } from "@/services/api";
import { usePatientStore } from "@/store/patientStore";

const emptyForm: PatientInput = {
  full_name: "",
  sus_card: "",
  birth_date: "",
  sex: "female",
  city: "",
  health_unit: "",
};

interface PatientFormProps {
  editingPatient: Patient | null;
  onCancelEdit: () => void;
}

export default function PatientForm({ editingPatient, onCancelEdit }: PatientFormProps) {
  const { createPatient, updatePatient } = usePatientStore();
  const [form, setForm] = useState<PatientInput>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingPatient) {
      setForm({
        full_name: editingPatient.full_name,
        sus_card: editingPatient.sus_card,
        birth_date: editingPatient.birth_date,
        sex: editingPatient.sex,
        city: editingPatient.city,
        health_unit: editingPatient.health_unit,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingPatient]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      if (editingPatient) {
        await updatePatient(editingPatient.id, form);
        onCancelEdit();
      } else {
        await createPatient(form);
        setForm(emptyForm);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h2>{editingPatient ? "Editar paciente" : "Novo paciente"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="full_name">Nome completo</label>
        <input
          id="full_name"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          minLength={3}
          required
        />

        <label htmlFor="sus_card">Cartão SUS</label>
        <input
          id="sus_card"
          value={form.sus_card}
          onChange={(e) => setForm({ ...form, sus_card: e.target.value })}
          minLength={11}
          maxLength={20}
          required
        />

        <label htmlFor="birth_date">Data de nascimento</label>
        <input
          id="birth_date"
          type="date"
          value={form.birth_date}
          onChange={(e) => setForm({ ...form, birth_date: e.target.value })}
          required
        />

        <label htmlFor="sex">Sexo</label>
        <select
          id="sex"
          value={form.sex}
          onChange={(e) => setForm({ ...form, sex: e.target.value as PatientInput["sex"] })}
        >
          {Object.entries(SEX_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <label htmlFor="city">Município</label>
        <input
          id="city"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          minLength={2}
          required
        />

        <label htmlFor="health_unit">Unidade de saúde</label>
        <input
          id="health_unit"
          value={form.health_unit}
          onChange={(e) => setForm({ ...form, health_unit: e.target.value })}
          minLength={2}
          required
        />

        <div className="form-actions">
          <button type="submit" className="primary" disabled={submitting}>
            {submitting ? "Salvando..." : editingPatient ? "Atualizar" : "Cadastrar"}
          </button>
          {editingPatient && (
            <button type="button" className="secondary" onClick={onCancelEdit}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
