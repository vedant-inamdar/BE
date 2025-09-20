# Backend Project (Node.js + TypeScript + Sequelize)

This is a backend server setup using **Node.js**, **Express**, **Sequelize (with Sequelize CLI)**, and **TypeScript**.

## 📦 Installation

```bash
npm install
```

## 🌐 Environment Setup
### Create an .env.development file in the project root:

#### For MySql
```bash
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_DIALECT=mysql
DATABASE_NAME=your_database_name
DATABASE_USER=root
DATABASE_PASSWORD=your_password
NODE_ENV=development
FILE_UPLOAD_DESTINATION_PATH=uploads
```
#### For Postgres
```bash
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_DIALECT=postgres
DATABASE_NAME=your_database_name
DATABASE_USER=your_username
DATABASE_PASSWORD=your_password
NODE_ENV=development
FILE_UPLOAD_DESTINATION_PATH=uploads
```

## ⚙️ Sequelize Setup & 🚀 Scripts

### Development & Build
```bash
npm run tsc             # Compile TS
```
```bash
npm run tsc-watch       # Compile TS in watch mode
```
```bash
npm run dev             # Start dev server with nodemon (Compile and run)
```

### Generate a new migration & seeder file

```bash
npx sequelize-cli migration:generate --name <migration_name>  # Generate a new migration
```
```bash
npx sequelize-cli seed:generate --name <seeder_name>          # Generate a new migration
```

### 🟢 Up (Apply Migrations & Seeders)
```bash
npm run dev-migrate-up       # Run all pending migrations
```
```bash
npm run dev-seed-up          # Run all seeders
```

### 🟢 Down (Apply Migrations & Seeders)
```bash
npm run dev-migrate-down     # Undo last migration
```
```bash
npm run dev-migrate-down-all # Undo all
```
```bash
npm run dev-seed-down        # Undo last seeder
```
```bash
npm run dev-seed-down-all    # Undo all seeders
```