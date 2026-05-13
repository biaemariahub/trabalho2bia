#  Sistema de Gestão de Currículos

Projeto desenvolvido utilizando Next.js com foco em experiência do usuário, componentização e responsividade.

---

#  Tecnologias Utilizadas...

- Next.js
- React
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Yup
- React Input Mask
- Sonner
- React Icons
- TypeScript

---

#  Estrutura do Projeto...

```bash
TRABALHO2BIA/
│
├── components/
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── sonner.tsx
│       └── textarea.tsx
│
├── lib/
│   ├── mockData.ts
│   ├── storage.ts
│   └── utils.ts
│
├── public/
│
├── types/
│
├── README.md
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

#  Objetivo do Projeto...

O sistema tem como objetivo realizar o gerenciamento de currículos de forma moderna e intuitiva, permitindo:

- Cadastro de candidatos
- Visualização de currículos
- Busca em tempo real
- Interface responsiva
- Validação de formulários

---

#  Funcionalidades...

# Landing Page
Página inicial apresentando o sistema utilizando componentes do shadcn/ui.

---

#  Cadastro de Currículos...

O formulário possui:

- Nome
- Cargo desejado
- E-mail
- Telefone
- CPF
- Resumo profissional
- Experiências profissionais
- Formação acadêmica
- Habilidades

---

#  Lista de Currículos...

Exibição de currículos em formato de cards contendo:

- Nome
- Cargo
- Resumo profissional

Além de:
- Busca em tempo real
- Filtro automático

---

#  Detalhes do Currículo...

Página dinâmica contendo todas as informações do candidato.

---

#  Funcionalidades Técnicas...

#  Persistência de Dados...

Os dados são armazenados utilizando:

- localStorage
- dados mockados

---

# Validação de Formulários...

As validações foram implementadas utilizando Yup e React Hook Form:

- Campos obrigatórios
- Validação de e-mail
- Tamanho mínimo de texto

---

##  Máscaras de Entrada...

Máscaras aplicadas em:

- CPF
- Telefone

---

# Feedback Visual...

O sistema utiliza Sonner para exibir notificações de:

- Sucesso
- Erro
- Validação

---

# Desafios Técnicos...

# Campos Dinâmicos...

Foi utilizado `useFieldArray` do React Hook Form para:

- Adicionar experiências profissionais dinamicamente
- Remover experiências
- Adicionar formações acadêmicas
- Remover formações

---

# Busca em Tempo Real...

A listagem é filtrada automaticamente conforme o usuário digita.

---

#  Parte visual...

O layout foi desenvolvido seguindo uma estética clean com foco em:

- Responsividade
- Contraste
- Legibilidade
- Experiência do usuário

Também foram aplicados:

- Hover states
- Focus-visible
- Disabled states
- Navegação interativa
- Ícones visuais

---

#  Como Executar o Projeto...

Clone o repositório:

```bash
git clone "URL_DO_REPOSITORIO"
```

Acesse a pasta:

```bash
cd TRABALHO2BIA
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Abra no navegador:

```bash
http://localhost:3000
```

---

#  Projeto...

Projeto desenvolvido para a disciplina de Desenvolvimento Web utilizando Next.js e React.