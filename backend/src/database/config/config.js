module.exports = {
  development: {
    "username": "postgres",
    "password": "admin",
    "database": "hrms_db",
    "host": "localhost",
    "dialect": "postgres",
    "seederStorage":"sequelize"
  },
  "test": {
    "username": "postgres",
    "password": "admin",
    "database": "hrms_test",
    "host": "localhost",
    "dialect": "postgres",
    "seederStorage":"sequelize"

  },
  "production": {
    "username": "postgres",
    "password": "admin",
    "database": "hrms_production",
    "host": "localhost",
    "dialect": "postgres",
    "seederStorage":"sequelize"
  }
}
