# Protocolo HTTP e Fundamentos de APIs

## 1. Estrutura de uma Requisição HTTP
- **URL:** `https://pokeapi.co/api/v2/pokemon?offset=0&limit=10`
  - **Path:** `/api/v2/pokemon`
  - **Path Params:** parte fixa do caminho que identifica um recurso específico (ex.: `/pokemon/25`).
  - **Query String:** pares `chave=valor` após `?` separados por `&` (ex.: `offset=0&limit=10`).
- **Métodos (Verbos HTTP):**
  - `GET`: buscar dados.
  - `POST`: criar recurso.
  - `PUT` / `PATCH`: atualizar recurso (total / parcial).
  - `DELETE`: remover recurso.
- **Headers:** metadados da requisição/resposta (ex.: `Content-Type: application/json`, `Authorization`).
- **Body:** payload enviado (comum em `POST`/`PUT`/`PATCH`, geralmente JSON).

## 2. Status Codes Principais
| Faixa | Significado | Exemplos |
| :--- | :--- | :--- |
| `2xx` | Sucesso | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | Redirecionamento | `301 Moved Permanently`, `304 Not Modified` |
| `4xx` | Erro do cliente | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` |
| `5xx` | Erro do servidor | `500 Internal Server Error`, `503 Service Unavailable` |
