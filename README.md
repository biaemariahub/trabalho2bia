# 📄 Sistema de Gestão de Currículos

Projeto desenvolvido utilizando o ecossistema do Next.js com foco em experiência do usuário (UX), componentização, responsividade e boas práticas de desenvolvimento front-end.

---

# 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

- Next.js (App Router)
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

# 🎯 Objetivo do Projeto

O objetivo da aplicação é permitir o gerenciamento de currículos de forma moderna e intuitiva, oferecendo funcionalidades de:

- Cadastro de currículos
- Listagem de candidatos
- Visualização detalhada
- Busca e filtro em tempo real
- Validação completa de formulários
- Interface responsiva e acessível

---

# 📁 Estrutura do Projeto

```bash
app/
 ├── layout.tsx
 ├── page.tsx

 └── sistema/
      └── paginas/
           └── curriculos/
                ├── page.tsx
                ├── novo/
                │    └── page.tsx
                └── [id]/
                     └── page.tsx

components/
 ├── Header.tsx
 ├── Footer.tsx
 ├── Nav.tsx
 ├── CardCurriculo.tsx

lib/
 ├── storage.ts
 ├── utils.ts

schemas/
 └── curriculoSchema.ts