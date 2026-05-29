from datetime import date

from app.database import SessionLocal
from app.models import Patient, Sex


def seed() -> None:
    db = SessionLocal()
    try:
        if db.query(Patient).first():
            print("Banco já possui pacientes. Nenhuma ação necessária.")
            return

        patients = [
            Patient(
                full_name="Ana Silva",
                sus_card="700123456789012",
                birth_date=date(1965, 3, 12),
                sex=Sex.female,
                city="São Paulo",
                health_unit="UBS Centro",
            ),
            Patient(
                full_name="Carlos Mendes",
                sus_card="700987654321098",
                birth_date=date(1958, 7, 25),
                sex=Sex.male,
                city="Campinas",
                health_unit="UBS Norte",
            ),
        ]
        db.add_all(patients)
        db.commit()
        print("Pacientes de demonstração criados com sucesso.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
