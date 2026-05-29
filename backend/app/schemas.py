from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field

from app.models import Sex


class PatientBase(BaseModel):
    full_name: str = Field(min_length=3)
    sus_card: str = Field(min_length=11, max_length=20)
    birth_date: date
    sex: Sex
    city: str = Field(min_length=2)
    health_unit: str = Field(min_length=2)


class PatientCreate(PatientBase):
    pass


class PatientUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=3)
    sus_card: str | None = Field(default=None, min_length=11, max_length=20)
    birth_date: date | None = None
    sex: Sex | None = None
    city: str | None = Field(default=None, min_length=2)
    health_unit: str | None = Field(default=None, min_length=2)


class PatientRead(PatientBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
