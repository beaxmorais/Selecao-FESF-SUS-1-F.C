# FESF SUS — Cadastro de Pacientes (Item 01)

Versão simplificada do sistema de triagem hematológica para comprovar o **Item 01 – BAREMA**: API funcional com FastAPI e SQLAlchemy, e interface com React/Next.js e gestão de estado com Zustand.

Parte do portfólio [Selecao-FESF-SUS](https://github.com/beaxmorais/Selecao-FESF-SUS).

**Stack:** FastAPI + SQLAlchemy + SQLite | Next.js + React + Zustand + TypeScript

## Requisitos atendidos (Item 01)

- [x] API funcional com **FastAPI**
- [x] Persistência com **SQLAlchemy** (SQLite)
- [x] Interface com **React/Next.js**
- [x] Gestão de estado com **Zustand**
- [x] CRUD completo de pacientes
- [x] Instruções de instalação e execução

## Domínio

Cadastro simplificado de pacientes para triagem hematológica no SUS, com:

- Nome completo
- Cartão SUS
- Data de nascimento
- Sexo
- Município
- Unidade de saúde

## Pré-requisitos

- Python 3.11+
- Node.js 18+
- npm

## Backend (FastAPI + SQLAlchemy)

### Instalação (Windows / PowerShell)

```powershell
cd backend
python -m venv .venv
pip install -r requirements.txt
```

Se aparecer erro ao ativar o venv (`running scripts is disabled`), **não precisa ativar**. Use os executáveis direto:

```powershell
.\.venv\Scripts\pip.exe install -r requirements.txt
```

Para permitir scripts no futuro (opcional, uma vez):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Execução

```powershell
cd backend
.\.venv\Scripts\uvicorn.exe app.main:app --reload
```

Alternativa com venv ativado (após ajustar a política acima):

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

A API ficará disponível em `http://localhost:8000`.

Documentação interativa (Swagger): `http://localhost:8000/docs`

### Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/patients/` | Listar pacientes |
| POST | `/patients/` | Criar paciente |
| GET | `/patients/{id}` | Buscar paciente |
| PUT | `/patients/{id}` | Atualizar paciente |
| DELETE | `/patients/{id}` | Excluir paciente |

Na primeira execução, o backend cria automaticamente pacientes de demonstração.

## Frontend (Next.js + Zustand)

### Instalação (Windows / PowerShell)

Se `npm` falhar com `running scripts is disabled`, use o `.cmd`:

```powershell
cd frontend
& "C:\Program Files\nodejs\npm.cmd" install
```

### Execução

```powershell
cd frontend
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Alternativa após `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`:

```powershell
npm install
npm run dev
```

A interface ficará disponível em `http://localhost:3000`.

O frontend usa proxy local (`/api` → `http://127.0.0.1:8000`) configurado em `next.config.ts`.

## Validação funcional

1. Inicie o backend e o frontend em terminais separados.
2. Acesse `http://localhost:3000`.
3. Verifique os pacientes de demonstração na listagem.
4. Cadastre um novo paciente pelo formulário.
5. Edite e exclua um paciente.
6. Acesse `http://localhost:8000/docs` e valide os mesmos dados via Swagger.

## Tecnologias

- FastAPI
- SQLAlchemy
- SQLite
- Next.js
- React
- Zustand
- TypeScript

## Relação com os demais repositórios

| Repositório | Foco |
|-------------|------|
| **Este (Item 01)** | Stack fullstack base (FastAPI + Next.js + Zustand) |
| [Selecao-FESF-SUS-2-F.C](https://github.com/beaxmorais/Selecao-FESF-SUS-2-F.C) | Docker + OAuth2 |
| [Selecao-FESF-SUS-3-F.C](https://github.com/beaxmorais/Selecao-FESF-SUS-3-F.C) | Redis/cache |
| [Selecao-FESF-SUS-4-F.C](https://github.com/beaxmorais/Selecao-FESF-SUS-4-F.C) | Testes Pytest |
| [Selecao-FESF-SUS](https://github.com/beaxmorais/Selecao-FESF-SUS) | Sistema completo |
