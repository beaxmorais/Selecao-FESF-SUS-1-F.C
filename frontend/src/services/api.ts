export type Sex = "male" | "female" | "other";

export interface Patient {
  id: number;
  full_name: string;
  sus_card: string;
  birth_date: string;
  sex: Sex;
  city: string;
  health_unit: string;
  created_at: string;
}

export interface PatientInput {
  full_name: string;
  sus_card: string;
  birth_date: string;
  sex: Sex;
  city: string;
  health_unit: string;
}

export const SEX_LABELS: Record<Sex, string> = {
  male: "Masculino",
  female: "Feminino",
  other: "Outro",
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

function formatApiError(detail: unknown): string {
  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) {
          const field =
            "loc" in item && Array.isArray(item.loc) ? String(item.loc.at(-1) ?? "") : "";
          const msg = String(item.msg);
          return field ? `${field}: ${msg}` : msg;
        }
        return String(item);
      })
      .join("; ");
  }

  return "Erro na requisição";
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Erro na requisição";
    try {
      const data = await response.json();
      message = formatApiError(data.detail);
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  getPatients: () => request<Patient[]>("/patients/"),
  getPatient: (id: number) => request<Patient>(`/patients/${id}`),
  createPatient: (data: PatientInput) =>
    request<Patient>("/patients/", { method: "POST", body: JSON.stringify(data) }),
  updatePatient: (id: number, data: PatientInput) =>
    request<Patient>(`/patients/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deletePatient: (id: number) => request<void>(`/patients/${id}`, { method: "DELETE" }),
};
