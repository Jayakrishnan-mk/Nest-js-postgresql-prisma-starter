# Nest Prisma PostgreSQL Application

This project is a boilerplate for a NestJS application using Prisma as an ORM to interact with a PostgreSQL database. 

## Features

- Modular architecture
- Prisma for database interactions
- Example module demonstrating basic CRUD operations

## Project Structure

```
nest-prisma-postgres-app
├── src
│   ├── app.module.ts          # Root module of the application
│   ├── main.ts                # Entry point of the application
│   ├── prisma
│   │   └── prisma.service.ts  # Service for interacting with the database
│   ├── modules
│   │   └── example
│   │       ├── example.module.ts     # Example feature module
│   │       ├── example.service.ts     # Business logic for the example feature
│   │       └── example.controller.ts  # Handles incoming requests for the example feature
├── prisma
│   └── schema.prisma          # Database schema definition
├── package.json                # NPM configuration file
├── tsconfig.json              # TypeScript configuration file
└── README.md                  # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd nest-prisma-postgres-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up your PostgreSQL database and update the `DATABASE_URL` in the `.env` file.

4. Run the Prisma migration to set up the database schema:
   ```
   npx prisma migrate dev --name init
   ```

## Usage

To start the application, run:
```
npm run start
```

The application will be running on `http://localhost:3000`.

## License

This project is licensed under the MIT License.