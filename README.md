# CBSP SYSTEM
**Domínio:** Gestão interna da CBSP
**Tempo estimado para a conclusão do projecto:** 55 horas, aproximadamene 2 dias

## Objectivo

Criar um sistema que integre todas as áreas da empresa em módulos e permita gerenciar cada um deles de forma dinâmica e eficiente.

## Usuários
- Administradores
- Técnicos
- Financeiro
- Administrativo
- Comercial
- Marketing

## Requisitos Funcionais
- RF01: Convite de usuários
- RF02: Login
- RF03: Autenticação
- RF04: Lixeira
- RF05: Logout

## Requisitos Não Funcionais
- RNF01: Responsividade
- RNF02: Segurança
- RNF03: Escalabilidade
- RNF04: Interface simples e intuitiva
- RNF05: O sistema deve apresentar uma boa performance

## Regras de Negócio
- RN01: Usuários só criam contas se forem convidados
- RN02: Só podem existir dois admins com permissões superiores
- RN03: Admins possuem acesso total do sistema
- RN04: Usuários normais precisam de permissão para interagir com diferentes módulos
- RN05: Passwords devem conter no mínimo 8 caracteres (no mínimo uma letra maiúscula, dois números, um caractere especial e sem espaços)
- RN06: Apenas admins superiores convidam outros usuários

## Escopo do Projecto
**O que o sistema fará:**
- Gerenciar projectos
- Permitir acesso aos usuários

**O que o sistema não fará:**
- Gestão de usuários
- Acesso a diferentes módulos
- Recuperação de password
- Convite de usuários
- Criação de quadros individuais para os projectos
- Gestão de documentos
- CRM
- Finanças/Contabilidade
- Gestão fiscal

## Arquitectura do Sistema

**Arquitectura em Camadas**

### Estrutura de pastas
```text
    cbsp-system/
    ├── back-end/
    │   ├── node_modules/
    │   ├── src/
    │   │   ├── config/
    │   │   ├── controllers/
    │   │   ├── data/
    │   │   ├── database/
    │   │   ├── dtos/
    │   │   ├── errors/
    │   │   ├── middlewares/
    │   │   ├── repositories/
    │   │   ├── routes/
    │   │   ├── services/
    │   │   ├── utils/
    │   │   ├── validations/ 
    │   │   ├── app.js
    │   │   └── server.js
    │   │
    │   ├── .env
    │   ├── .gitignore
    │   ├── package-lock.json
    │   └── package.json
    │
    ├── docs/
    ├── front-end/
    │   ├── node_modules/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   │   └── ui/
    │   │   │
    │   │   ├── hooks/
    │   │   ├── services/
    │   │   ├── pages/
    │   │   ├── App.jsx
    │   │   ├── main.jsx
    │   │   └── index.css
    │   │
    │   ├── .gitignore
    │   ├── eslint.config.js
    │   ├── index.html
    │   ├── package-lock.json
    │   ├── package.json
    │   ├── README.md
    │   └── vite.config.js
    │
    ├── .gitatributes
    ├── .gitignore
    ├── .LICENSE
    └── README.md
```

### Comunicação

1. Protocolo: **HTTP/HTTPS**
2. Arquitectura da API: **REST**
3. Formato dos dados: **JASON**
4. Padrão de rotas: **Método /api/entidade/identificacao**
5. Padrão de respostas: **RESTful: { "success": true, "message": "...", "data": {...}}**
6. Padrão de erros: **{ "success": false, "message": "...", "status": ...}**
7. Autenticação: **JWT**