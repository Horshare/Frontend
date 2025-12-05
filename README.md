# Horshare Frontend

Interface web do Horshare para tokenização de cavalos, emissão de cotas digitais e gestão de investimentos de forma segura.

## Pré-requisitos

- Node.js 18+ e npm instalados

## Como rodar localmente

```sh
git clone <URL_DO_REPOSITORIO>
cd <PASTA_DO_PROJETO>
npm install
npm run dev
```

O servidor de desenvolvimento roda por padrão em `http://localhost:8080`.

## Scripts úteis

- `npm run dev` — inicia o ambiente de desenvolvimento
- `npm run build` — gera o bundle de produção
- `npm run preview` — serve o build gerado para inspeção local
- `npm run lint` — executa o linting do código

## Tecnologias

- Vite + React + TypeScript
- shadcn-ui e Radix UI
- Tailwind CSS
- React Query (TanStack Query)

## Deploy

Execute `npm run build` e publique o conteúdo da pasta `dist` no provedor de hospedagem de sua preferência (por exemplo, um serviço de edge/CDN ou servidor web estático).
