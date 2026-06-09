# API de Biblioteca

## Funcionalidades
- CRUD de livros
- SQLite
- Docker
- Testes com Pytest

## Executar localmente
pip install -r requirements.txt
python app.py

## Docker
docker build -t biblioteca-api .
docker run -p 5000:5000 biblioteca-api

## Docker Hub
docker tag biblioteca-api SEU_USUARIO/biblioteca-api:latest
docker push SEU_USUARIO/biblioteca-api:latest

## Rotas
POST /livros
GET /livros
GET /livros/{id}
PUT /livros/{id}
DELETE /livros/{id}
