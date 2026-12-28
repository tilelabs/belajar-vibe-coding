# belajar-vibe-coding

Fondasi backend API menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat

- [Bun](https://bun.sh/) (`>= 1.x`)
- Server **MySQL** aktif

## Instalasi & Setup

1. Install dependensi:
   ```bash
   bun install
   ```

2. Salin file contoh environment dan sesuaikan konfigurasi MySQL:
   ```bash
   cp .env.example .env
   ```
   Isi `.env`:
   ```env
   PORT=3000
   DATABASE_URL=mysql://root:password@localhost:3306/belajar_vibe_coding
   ```

## Menjalankan Server

- **Development (watch mode):**
  ```bash
  bun run dev
  ```
- **Production / Normal:**
  ```bash
  bun run start
  ```

Endpoint default:
- `GET /` — cek status dasar server
- `GET /health` — cek status server dan koneksi database MySQL

## Perintah Database (Drizzle Kit)

- Generate file migrasi dari `src/db/schema.ts`:
  ```bash
  bun run db:generate
  ```
- Terapkan migrasi ke database:
  ```bash
  bun run db:migrate
  ```
- Push schema langsung ke database (untuk development):
  ```bash
  bun run db:push
  ```
- Buka Drizzle Studio:
  ```bash
  bun run db:studio
  ```

## Type Check

```bash
bun run typecheck
```
