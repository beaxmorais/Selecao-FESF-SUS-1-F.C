# Gerenciador de Tarefas

Projeto simples para comprovar o desenvolvimento funcional dos requisitos do Item 01 – BAREMA


## Pré-requisitos

- Python 3.11+
- Node.js 18+
- npm

## Backend (FastAPI + SQLAlchemy)

### Instalação

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### Execução

```bash
uvicorn app.main:app --reload
```

A API ficará disponível em `http://localhost:8000`.

Documentação interativa (Swagger): `http://localhost:8000/docs`

### Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/tasks` | Listar tarefas |
| POST | `/tasks` | Criar tarefa |
| GET | `/tasks/{id}` | Buscar tarefa |
| PUT | `/tasks/{id}` | Atualizar tarefa |
| DELETE | `/tasks/{id}` | Excluir tarefa |

## Frontend (Next.js + Zustand)

### Instalação

```bash
cd frontend
npm install
```

### Execução

```bash
npm run dev
```

A interface ficará disponível em `http://localhost:3000`.

A URL da API pode ser configurada com a variável de ambiente:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Validação Funcional

1. Inicie o backend e o frontend em terminais separados.
2. Acesse `http://localhost:3000`.
3. Crie uma nova tarefa pelo formulário.
4. Confirme que a tarefa aparece na listagem.
5. Edite título, descrição ou status da tarefa.
6. Exclua a tarefa e confirme a remoção na interface.
7. Acesse `http://localhost:8000/docs` e valide os mesmos dados via Swagger.

## Tecnologias

- FastAPI
- SQLAlchemy
- SQLite
- Next.js
- React
- Zustand
- TypeScript
