# Cabuyao City Monitoring System - Local Setup Guide (MySQL)

This guide will help you set up and run the Cabuyao City Monitoring System on your local device using MySQL.

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

### 1. **Node.js and npm/pnpm**
   - Download and install Node.js from [https://nodejs.org/](https://nodejs.org/)
   - Choose the LTS (Long Term Support) version
   - This will automatically install npm
   - Optionally install pnpm (recommended): `npm install -g pnpm`

### 2. **MySQL Database**
   - Download and install MySQL from [https://www.mysql.com/downloads/](https://www.mysql.com/downloads/)
   - Choose your operating system and follow the installation instructions
   - Remember the password you set for the `root` user
   - MySQL will run on `localhost:3306` by default
   - Optionally install MySQL Workbench for GUI management

### 3. **Git** (Optional but recommended)
   - Download from [https://git-scm.com/](https://git-scm.com/)
   - Helps with version control

### 4. **Text Editor or IDE**
   - VS Code: [https://code.visualstudio.com/](https://code.visualstudio.com/)
   - WebStorm: [https://www.jetbrains.com/webstorm/](https://www.jetbrains.com/webstorm/)
   - Or any code editor of your choice

---

## Step-by-Step Setup

### Step 1: Extract the Project Files

1. Extract the `cabuyao-monitoring-system-updated.zip` file to a folder on your computer
2. Navigate to the extracted folder in your terminal/command prompt

```bash
cd path/to/cabuyao-monitoring-system
```

### Step 2: Install Dependencies

Install all required Node.js packages using pnpm (or npm):

```bash
pnpm install
```

Or if you prefer npm:

```bash
npm install
```

**Note:** This will take a few minutes as it downloads all dependencies.

### Step 3: Set Up MySQL Database

#### Option A: Using MySQL Workbench (GUI)

1. Open MySQL Workbench
2. Click on "+" next to "MySQL Connections" to create a new connection
3. Or right-click on "Local instance MySQL" and select "Create Database"
4. Database name: `cabuyao_monitoring`
5. Click "Apply"

#### Option B: Using Command Line

1. Open your terminal/command prompt
2. Connect to MySQL:
   ```bash
   mysql -u root -p
   ```
3. Enter your MySQL root password when prompted
4. Create the database:
   ```sql
   CREATE DATABASE cabuyao_monitoring;
   EXIT;
   ```

### Step 4: Configure Environment Variables

1. In the project root directory, create a `.env.local` file
2. Add the following configuration:

```env
# Database Configuration
DATABASE_URL=mysql://root:your_password@localhost:3306/cabuyao_monitoring

# OAuth Configuration (for Manus authentication)
VITE_APP_ID=dev
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://auth.manus.im

# JWT Secret (for session management)
JWT_SECRET=your_secret_key_here_change_this_to_something_secure

# Owner Information
OWNER_NAME=Admin
OWNER_OPEN_ID=admin_open_id

# API Keys (optional, for advanced features)
VITE_FRONTEND_FORGE_API_KEY=your_key
BUILT_IN_FORGE_API_KEY=your_key
```

**Important:** 
- Replace `your_password` with your MySQL root password
- Replace `your_secret_key_here_change_this_to_something_secure` with a random string
- Keep these values secure and never commit `.env.local` to version control
- The `DATABASE_URL` format is: `mysql://username:password@host:port/database`

### Step 5: Initialize the Database

Run the database migration to create tables:

```bash
pnpm db:push
```

This command will:
- Generate migration files
- Create the `users` table in your MySQL database
- Set up the database schema

### Step 6: Start the Development Server

Start the application:

```bash
pnpm dev
```

You should see output like:
```
Server running on http://localhost:3000/
```

### Step 7: Access the Application

Open your web browser and go to:

```
http://localhost:3000
```

You should see the Cabuyao City Monitoring System login page with the city seal design.

---

## Using the System

### Login

1. Click "Login with Manus" button (or use the login form)
2. Enter your credentials
3. You'll be redirected to the dashboard after successful login

### Admin Features

If your account has admin privileges:

1. You'll see an "Admin Panel" option in the navigation
2. Access the admin dashboard to manage:
   - Users (view, edit, delete)
   - Monitoring data
   - System settings
   - Database records

### Regular User Features

Regular users can:
- View their profile
- Access monitoring information
- Log out

---

## Troubleshooting

### Issue: "Port 3000 already in use"

**Solution:** Change the port in `vite.config.ts` or kill the process using port 3000:

```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: "Access denied for user 'root'@'localhost'"

**Solution:** Check your `.env.local` file:
- Verify the password is correct
- Ensure MySQL is running
- Try connecting manually: `mysql -u root -p`

### Issue: "Database connection failed" or "Unknown database"

**Solution:**
1. Verify MySQL is running
2. Check the DATABASE_URL in `.env.local` is correct
3. Verify the database exists: `mysql -u root -p -e "SHOW DATABASES;"`
4. If database doesn't exist, create it manually

### Issue: "Cannot find module" errors

**Solution:** Reinstall dependencies:

```bash
pnpm install
# or
npm install
```

### Issue: TypeScript errors

**Solution:** Rebuild the project:

```bash
pnpm check
```

### Issue: OAuth not working

**Solution:** 
- Make sure you have valid OAuth credentials
- Check that `VITE_OAUTH_PORTAL_URL` is correct
- Verify your app is registered with Manus

### Issue: MySQL server is not running

**Solution:**
- **Windows:** Open Services and start "MySQL80" (or your version)
- **Mac:** Use System Preferences → MySQL or run `mysql.server start`
- **Linux:** Run `sudo systemctl start mysql` or `sudo service mysql start`

---

## Development Commands

Here are useful commands for development:

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test

# Format code
pnpm format

# Check TypeScript
pnpm check

# Push database changes
pnpm db:push

# Start production server
pnpm start
```

---

## Project Structure

```
cabuyao-monitoring-system/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── lib/              # Utilities and helpers
│   │   └── index.css         # Global styles
│   └── index.html            # HTML entry point
├── server/                    # Backend Express server
│   ├── routers.ts            # tRPC API routes
│   ├── db.ts                 # Database helpers
│   └── _core/                # Core server logic
├── drizzle/                  # Database schema and migrations
│   ├── schema.ts             # Database tables definition (MySQL)
│   └── migrations/           # Database migrations
├── shared/                   # Shared types and constants
├── package.json              # Project dependencies
├── vite.config.ts            # Vite configuration
└── tsconfig.json             # TypeScript configuration
```

---

## MySQL Connection Details

- **Host:** localhost
- **Port:** 3306
- **Username:** root
- **Password:** (your MySQL password)
- **Database:** cabuyao_monitoring

---

## Next Steps

After successful setup:

1. **Add Monitoring Data Tables** - Extend the database schema to store monitoring records
2. **Build Admin Dashboard** - Create admin interface for data management
3. **Add Real-time Features** - Implement WebSocket for live monitoring updates
4. **Deploy to Production** - Use services like Railway, Render, or AWS

---

## Support and Documentation

- **Drizzle ORM Docs:** https://orm.drizzle.team/
- **tRPC Docs:** https://trpc.io/
- **React Docs:** https://react.dev/
- **Express Docs:** https://expressjs.com/
- **MySQL Docs:** https://dev.mysql.com/doc/

---

## Security Notes

- Never commit `.env.local` to version control
- Keep your JWT_SECRET secure and unique
- Use strong passwords for MySQL root user
- Regularly update dependencies: `pnpm update`
- Enable HTTPS in production
- Validate all user inputs on the backend
- Use environment variables for all sensitive data

---

## Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review the project logs in `.manus-logs/` directory
3. Check browser console for frontend errors (F12)
4. Check terminal for backend errors
5. Verify all environment variables are set correctly
6. Ensure MySQL is running and accessible

Good luck with your Cabuyao City Monitoring System! 🚀
