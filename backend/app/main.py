from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routes import patients
from app.seed import seed

Base.metadata.create_all(bind=engine)
seed()

app = FastAPI(
    title="FESF SUS — Item 01 (Pacientes)",
    description="API simplificada de cadastro de pacientes para triagem hematológica",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(patients.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
