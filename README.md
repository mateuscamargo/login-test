# Login-Test

Projeto de Login para teste, utilizando **NestJs**, **Vite**, **React**, **TypeScript**, **Tailwind CSS** e **Material UI** .

---

## 🚀 Tecnologias Utilizadas
- https://vitejs.dev/ - Build rápido para projetos front-end
- https://react.dev/ - Biblioteca para interfaces
- https://www.typescriptlang.org/ - Tipagem estática
- https://tailwindcss.com/ - Estilização utilitária
- https://mui.com/ - Componentes prontos e acessíveis

---

## 📂 Estrutura do Projeto
```
LOGIN-TEST/
├── public/
│   └── logo.svg
├── src/
│   ├── components/
│   │   └── Marks.tsx
│   ├── login/
│   │   └── Login.tsx
│   ├── register/
│   │   └── Register.tsx
│   ├── services/
│   │   └── randomUserService.ts
│   ├── utils/
│   │   └── Masks.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## ⚙️ Pré-requisitos
- https://nodejs.org/ (versão 16 ou superior)
- Gerenciador de pacotes: **npm** ou **yarn**

---

## 🔧 Instalação
Clone o repositório e instale as dependências:

```bash
git clone https://github.com/mateuscamargolima/login-test.git
cd login-test
npm install
# ou
yarn install
```

---

## ▶️ Executando o Projeto
Para rodar o projeto em modo de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```

Acesse no navegador:  
```
http://localhost:5173
```

## ✅ Funcionalidades
- Tela de login com validação de e-mail e senha.
- A opção esqueci minha senha aparece apenas quando o e-mail válido é informado.
- Integração com API para preencher dados de cadastro e login.
- Estilização responsiva com Tailwind CSS.

---