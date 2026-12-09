# tamarasalinas

Portafolio personal de Tamara Salinas. Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

Todo el contenido está en `src/data/profile.ts`.

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com) (gratis): ingresa tu correo, te llega una *access key*.

1. Copia `.env.example` como `.env.local` y pega la clave en `NEXT_PUBLIC_WEB3FORMS_KEY`.
2. En Vercel: **Settings → Environment Variables** → agrega la misma variable.

Sin clave, el formulario abre el cliente de correo como respaldo.

## Deploy en Vercel

1. Sube el repo a GitHub como `gatamara/tamarasalinas`.
2. En vercel.com → **Add New → Project** → importa el repo (Vercel detecta Next.js solo).
3. El nombre del proyecto define la URL: `tamarasalinas` → `tamarasalinas.vercel.app`.

Cada push a `main` se despliega automáticamente.
