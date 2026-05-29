from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.crud import create_patient, delete_patient, get_patient, get_patients, update_patient
from app.database import get_db
from app.schemas import PatientCreate, PatientRead, PatientUpdate

router = APIRouter(prefix="/patients", tags=["patients"])


@router.get("/", response_model=list[PatientRead])
def list_patients(
    db: Annotated[Session, Depends(get_db)],
    skip: int = 0,
    limit: int = 100,
) -> list[PatientRead]:
    return get_patients(db, skip=skip, limit=limit)


@router.post("/", response_model=PatientRead, status_code=status.HTTP_201_CREATED)
def create_patient_route(
    patient_in: PatientCreate,
    db: Annotated[Session, Depends(get_db)],
) -> PatientRead:
    return create_patient(db, patient_in)


@router.get("/{patient_id}", response_model=PatientRead)
def read_patient(
    patient_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> PatientRead:
    patient = get_patient(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Paciente não encontrado")
    return patient


@router.put("/{patient_id}", response_model=PatientRead)
def update_patient_route(
    patient_id: int,
    patient_in: PatientUpdate,
    db: Annotated[Session, Depends(get_db)],
) -> PatientRead:
    patient = get_patient(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Paciente não encontrado")
    return update_patient(db, patient, patient_in)


@router.delete("/{patient_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_patient(
    patient_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> None:
    patient = get_patient(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Paciente não encontrado")
    delete_patient(db, patient)
