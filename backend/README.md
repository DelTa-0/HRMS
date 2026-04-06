# HRMS (Human Resource Management System)

A comprehensive Human Resource Management System built with TypeScript, Express.js, and PostgreSQL. This system provides essential HR functionalities including user management, authentication, attendance tracking, holiday management, and calendar features.

## 🚀 Features

- **User Authentication & Authorization**: Secure JWT-based authentication system
- **User Management**: Complete CRUD operations for user profiles
- **Attendance Tracking**: Monitor and manage employee attendance
- **Holiday Management**: Track and manage company holidays
- **Calendar System**: Integrated calendar for scheduling and planning
- **Email Notifications**: Automated email system using Nodemailer
- **Message Queue**: RabbitMQ integration for asynchronous task processing
- **File Upload**: Support for file uploads (profile pictures, documents, etc.)
- **PDF Generation**: Generate PDF reports and documents
- **Logging**: Comprehensive logging system using Winston

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js (v5.1.0)
- **Database**: PostgreSQL
- **ORM**: Sequelize (v6.37.7) with @sequelize/core (v7.0.0-alpha.47) and Sequelize-TypeScript (v2.1.6)

### Key Libraries
- **Authentication**: JWT (jsonwebtoken), bcrypt
- **Validation**: Zod (v4.1.13)
- **Email**: Nodemailer (v7.0.11)
- **Message Queue**: RabbitMQ (amqplib v0.10.9)
- **File Upload**: Multer (v2.0.2)
- **PDF Generation**: PDFKit, PDFMake
- **Logging**: Winston (v3.18.3)
- **HTTP Logger**: Morgan (v1.10.1)
- **CORS**: Enabled for cross-origin requests

### Development Tools
- **TypeScript**: v4.9.5
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **tsx**: TypeScript execution with watch mode
- **Nodemon**: Development server auto-restart

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: v16.x or higher
- **npm**: v8.x or higher
- **PostgreSQL**: v12.x or higher
- **RabbitMQ**: v3.x or higher (optional, for message queue features)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DelTa-0/hrms_learn.git
   cd hrms_learn
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file and configure it:
   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your configuration:
   ```env
   PORT=3000
   JWT_SECRET=your_jwt_secret_key_here
   MAIL_HOST=smtp.example.com
   MAIL_PORT=587
   MAIL_USER=your_email@example.com
   MAIL_PASS=your_email_password
   RABBITMQ_URL=amqp://localhost
   EXCHANGE_NAME=hrms_exchange
   ROUTING_KEY=hrms_routing_key
   ```

## 🗄️ Database Setup

1. **Create a PostgreSQL database**
   ```bash
   createdb hrms_db
   ```

2. **Configure database connection**
   
   Update your database configuration in the appropriate config file located in `src/database/config/` directory

3. **Run migrations**
   ```bash
   npm run db:migrate
   ```

4. **Undo migrations (if needed)**
   ```bash
   # Undo last migration
   npm run db:migrate:undo

   # Undo all migrations
   npm run db:migrate:undo:all
   ```

## 🚀 Running the Application

### Development Mode
Run the application with hot-reload enabled:
```bash
npm run dev
```

### Production Mode
1. Build the TypeScript code:
   ```bash
   npm run build
   ```

2. Start the application:
   ```bash
   npm start
   ```

The server will start on the port specified in your `.env` file (default: 3000).

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run db:migrate` | Run database migrations |
| `npm run db:migrate:undo` | Undo last migration |
| `npm run db:migrate:undo:all` | Undo all migrations |
| `npm test` | Run tests (to be configured) |

## 📁 Project Structure

```
hrms_learn/
├── src/
│   ├── config/           # Configuration files (app, JWT, mail, multer)
│   ├── database/         # Database related files
│   │   ├── config/       # Database connection config
│   │   ├── migrations/   # Database migrations
│   │   ├── models/       # Sequelize models
│   │   └── seeders/      # Database seeders
│   ├── errors/           # Custom error classes
│   ├── helpers/          # Helper utilities
│   ├── lib/              # Libraries (logger, etc.)
│   ├── middleware/       # Express middlewares
│   ├── modules/          # Feature modules
│   │   ├── attendence/   # Attendance management
│   │   ├── auth/         # Authentication
│   │   ├── base/         # Base controllers/services
│   │   ├── calander/     # Calendar features
│   │   ├── holiday/      # Holiday management
│   │   └── users/        # User management
│   ├── service/          # Business services (mail, etc.)
│   ├── setup/            # Application setup (database, express, routes)
│   ├── types/            # TypeScript type definitions
│   ├── uploads/          # Upload handlers
│   ├── utils/            # Utility functions
│   └── index.ts          # Application entry point
├── dist/                 # Compiled JavaScript output
├── logs/                 # Application logs
├── reports/              # Generated reports
├── seeders/              # Additional seeders
├── uploads/              # Uploaded files storage
├── .env.example          # Example environment variables
├── .gitignore           # Git ignore file
├── .sequelizerc         # Sequelize CLI configuration
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md            # Project documentation
```

## 🔐 API Endpoints

The application provides RESTful API endpoints for various features:

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Attendance
- Attendance tracking endpoints

### Holidays
- Holiday management endpoints

### Calendar
- Calendar and scheduling endpoints

> **Note**: For detailed API documentation, please refer to the API documentation or explore the router files in each module.

## 🔨 Development

### Code Style
- The project uses ESLint and Prettier for code formatting
- TypeScript strict mode is enabled
- Follow existing code patterns and conventions

### Adding New Modules
1. Create a new directory under `src/modules/`
2. Implement the following files:
   - `*.controller.ts` - Request handlers
   - `*.service.ts` - Business logic
   - `*.router.ts` - Route definitions
   - `*.type.ts` - TypeScript types
   - `*.validation.ts` - Input validation (optional)
   - `*.model.ts` - Database model (optional)
   - `index.ts` - Module exports

### Database Migrations
Create a new migration:
```bash
npx sequelize-cli migration:generate --name your-migration-name
```

## 🐛 Troubleshooting

### Common Issues

1. **Database connection fails**
   - Check PostgreSQL is running
   - Verify database credentials in `.env`
   - Ensure database exists

2. **Port already in use**
   - Change the PORT in `.env` file
   - Kill the process using the port

3. **Dependencies installation fails**
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

## 📝 License

This project is created for learning purposes.

## 👥 Contributing

This is a learning project. Feel free to fork and experiment with it!

## 📧 Contact

For questions or feedback, please open an issue in the repository.

---

**Happy Coding! 🎉**
