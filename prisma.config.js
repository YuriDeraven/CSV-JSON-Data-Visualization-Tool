// prisma.config.js

const config = {
  datasource: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  migrations: {
    seed: 'tsx seed-demo.js', 
  },
};

module.exports = config;