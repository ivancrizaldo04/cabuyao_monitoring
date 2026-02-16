# Quick Start - 5 Minutes Setup (MySQL)

## Prerequisites (Install First)

1. **Node.js** - Download from https://nodejs.org/ (LTS version)
2. **MySQL** - Download from https://www.mysql.com/downloads/
3. **pnpm** - Run: `npm install -g pnpm`

---

## Setup Commands

### 1. Extract and Navigate
```bash
# Extract the zip file and open terminal in the folder
cd cabuyao-monitoring-system
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Create MySQL Database
```bash
# Open MySQL command line
mysql -u root -p

# Enter your MySQL password when prompted
# In the MySQL prompt, run:
CREATE DATABASE cabuyao_monitoring;
EXIT;
```

### 4. Configure Environment
Create `.env.local` file in the project root:
```env
DATABASE_URL=mysql://root:your_password@localhost:3306/cabuyao_monitoring
JWT_SECRET=your_secret_key_12345
VITE_APP_ID=dev
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OWNER_NAME=Admin
OWNER_OPEN_ID=admin
```

**Replace `your_password` with your MySQL root password**

### 5. Initialize Database
```bash
pnpm db:push
```

### 6. Start the Server
```bash
pnpm dev
```

### 7. Open Browser
Go to: **http://localhost:3000**

---

## Done! 🎉

You should now see the Cabuyao City Monitoring System login page.

---

## Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change port in `vite.config.ts` or kill process on port 3000 |
| Database connection failed | Check `.env.local` DATABASE_URL and ensure MySQL is running |
| "Access denied for user 'root'" | Verify your MySQL password in `.env.local` |
| Module not found | Run `pnpm install` again |
| TypeScript errors | Run `pnpm check` |

---

## Useful Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm test         # Run tests
pnpm format       # Format code
pnpm db:push      # Update database schema
```

For detailed setup instructions, see `SETUP_GUIDE.md`
