require('dotenv').config();

module.exports = {
    schema: "prisma/schema.prisma",
    migrations: {
        seed: 'ts-node-dev prisma/seed.ts',
    },
    datasource: {
        url: process.env.DATABASE_URL || "postgresql://pokerface:pokerface_pass@localhost:5432/pokerface_db",
    },
};
