# Backend Project (Node.js + TypeScript + Sequelize)

This is a backend server setup using **Node.js**, **Express**, **Sequelize (with Sequelize CLI)**, and **TypeScript**.

## 📦 Installation

```bash
npm install
```

## 🌐 Environment Setup
#### Create an .env.development file in the project root:

```bash
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_DIALECT=mysql
DATABASE_NAME=
DATABASE_USER=root
DATABASE_PASSWORD=
NODE_ENV=development
FILE_UPLOAD_DESTINATION_PATH=uploads
```

## ⚙️ Sequelize Setup & 🚀 Scripts

### Development & Build
```bash
npm run dev             # Start dev server with nodemon
npm run tsc             # Compile TS
npm run tsc-watch       # Compile TS in watch mode
```

### Generate a new migration & seeder file

```bash
npx sequelize-cli migration:generate --name <migration_name>  # Generate a new migration
```

```bash
npx sequelize-cli seed:generate --name <seeder_name>  # Generate a new migration
```

### 🟢 Up (Apply Migrations & Seeders)
```bash
npm run dev-migrate-up       # Run all pending migrations
npm run dev-seed-up          # Run all seeders
```

### 🟢 Down (Apply Migrations & Seeders)
```bash
npm run dev-migrate-down     # Undo last migration
npm run dev-migrate-down-all # Undo all

npm run dev-seed-down        # Undo last seeder
npm run dev-seed-down-all    # Undo all seeders
```