# Projeto universitario - Web BackEnd

## DSantos Consultoria – Cadastro de Empresas Parceiras

Aplicação web para divulgar e gerenciar empresas parceiras da DSantos Consultoria. O site tem uma página inicial (hero), uma lista de empresas em cards e um formulário de cadastro, com consulta automática de CNPJ.

## Funcionalidades

- Página inicial com botões que alternam entre a lista de parcerias e o formulário de cadastro, com scroll suave
- Cards de empresas com ícone e cor por setor de atuação
- Modal de detalhes com edição dos dados e exclusão (com confirmação)
- Cadastro de empresas com validação de CNPJ duplicado
- Consulta de CNPJ via BrasilAPI (preenche nome, e-mail e telefone)
- Rodapé e menu superior com links para redes sociais

## Tecnologias

| Camada   | Tecnologia                         |
|----------|------------------------------------|
| Frontend | React, Axios, react-icons          |
| Backend  | Python, Flask, Flask-CORS, requests|
| Banco    | MongoDB 5.0                        |
| Infra    | Docker e Docker Compose            |

## Estrutura do projeto

```
.
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app.py
└── frontend/
    ├── Dockerfile
    ├── package.json
    └── src/
        ├── App.js
        └── style.css
```

## Como executar

Pré-requisito: Docker e Docker Compose instalados.

Na raiz do projeto, rode:

```
docker compose up --build
```

| Serviço  | Endereço                |
|----------|-------------------------|
| Frontend | http://localhost:3000   |
| Backend  | http://localhost:5000   |
| MongoDB  | localhost:27017         |

O código das pastas `frontend` e `backend` é espelhado nos containers por volumes, então as alterações são recarregadas automaticamente em desenvolvimento.

Para parar:

```
docker compose down
```

> Evite `docker compose down -v`, pois remove o volume `mongo-data` e apaga os dados cadastrados.

## API (backend)

| Método | Rota                | Descrição                                   |
|--------|---------------------|---------------------------------------------|
| GET    | `/projects`         | Lista todas as empresas                     |
| POST   | `/projects`         | Cadastra uma empresa                        |
| GET    | `/projects/<id>`    | Detalhes de uma empresa                     |
| PUT    | `/projects/<id>`    | Atualiza uma empresa                        |
| DELETE | `/projects/<id>`    | Remove uma empresa                          |
| GET    | `/cnpj/<numero>`    | Consulta um CNPJ na BrasilAPI               |

Exemplo de empresa:

```json
{
  "name": "Nome da Empresa",
  "cnpj": "00.000.000/0001-00",
  "email": "contato@empresa.com.br",
  "telefone": "(21) 99999-9999",
  "setor": "Tecnologia",
  "description": "Descrição da empresa."
}
```

## Observações

- A consulta de CNPJ usa a BrasilAPI, que limita o número de requisições (erro 429). Se acontecer, aguarde alguns minutos e tente novamente.
- Ao alterar dependências, rode `docker compose up --build`.
- Setores disponíveis: Tecnologia, Agronegócio, Energia, Indústria, Serviços, Logística, Finanças, Saúde e Outros.

## Autor

Rubem Júnior
