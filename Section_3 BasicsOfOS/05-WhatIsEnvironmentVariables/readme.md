# Environment Variables

## 1. What Is an Environment Variable?

An environment variable is a **key-value pair stored as a string** that provides configuration or information to a running process.

**Example:**

```bash
Omkar=59
```

Here:
- `Omkar` → Key (Variable name)
- `59` → Value (String)

Environment variables are commonly used to store:
- Database credentials
- API keys
- Application configuration
- Server ports
- File paths
- Authentication secrets

## 2. Why Do We Need to Learn Environment Variables?

Environment variables help developers manage application configurations without directly writing them into source code.

Imagine you are developing a backend application that connects to MongoDB.

### Without Environment Variables

```javascript
const DATABASE_URL = "mongodb://localhost:27017/myapp";
```

**Problems:**
- Configuration is hardcoded in the source code.
- Changing configurations requires modifying the code.
- Sensitive information can accidentally be exposed.
- Managing development and production environments becomes difficult.

### With Environment Variables

```env
DATABASE_URL=mongodb://localhost:27017/myapp
PORT=5000
```

Now, the application can access these values without hardcoding them.

## 3. Why Are Environment Variables Important in Backend Development?

Backend applications interact with databases, APIs, authentication systems, and servers. Environment variables help manage their configurations.

### 3.1 Security

Backend applications often require sensitive information, such as:
- Database passwords
- API keys
- JWT secrets
- Third-party service credentials

Instead of hardcoding sensitive information:

```javascript
const JWT_SECRET = "mySecretPassword123";
```

Use:

```javascript
const JWT_SECRET = process.env.JWT_SECRET;
```

This helps keep sensitive information separate from application source code.

**Note:** Environment variables do not automatically guarantee security. Never commit secret-containing `.env` files to GitHub.

### 3.2 Development vs Production

Backend applications usually run in different environments.

| Environment | Purpose |
|---|---|
| Development | Used while building and testing applications |
| Testing | Used for automated testing |
| Production | Used by real users |

**Development:**

```env
PORT=5000
DATABASE_URL=mongodb://localhost:27017/myapp
```

**Production:**

```env
PORT=8080
DATABASE_URL=mongodb+srv://production-database-url
```

The same application code can work with different configurations.

### 3.3 Database Connection

Backend applications communicate with databases such as:
- MongoDB
- MySQL
- PostgreSQL
- Redis

Database connection details are commonly stored in environment variables.

```env
DATABASE_URL=mongodb://localhost:27017/myapp
```

Access it in Node.js:

```javascript
const databaseURL = process.env.DATABASE_URL;
```

### 3.4 API Keys and Third-Party Services

Backend applications often integrate with external services, such as:
- Payment gateways
- Email services
- Cloud storage
- Weather APIs
- Authentication providers

These services may provide API keys.

Instead of hardcoding:

```javascript
const API_KEY = "123456789";
```

Use:

```javascript
const API_KEY = process.env.API_KEY;
```

### 3.5 Server Configuration

Environment variables can store:
- Server port
- Application URL
- Environment mode
- Logging settings

Example:

```env
PORT=5000
NODE_ENV=development
```

Node.js:

```javascript
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

## 4. Types of Environment Variables

There are three common scopes of environment variables:

### 4.1 User Environment Variables

Available to applications running under a particular user account.

### 4.2 System Environment Variables

Available system-wide to processes.

### 4.3 Process Environment Variables

Available to a specific running process and its child processes.

A process receives its environment when it starts. It typically inherits a copy from its parent process.

## 5. PATH Environment Variable

`PATH` is one of the most important environment variables.

It contains directories where the operating system searches for executable programs.

For example:

```bash
node -v
```

When we execute this command, the operating system uses the `PATH` variable to locate the Node.js executable.

### PATH Separators

| Operating System | Separator |
|---|---|
| Windows | `;` |
| Linux | `:` |
| macOS | `:` |
| Git Bash | `:` |

## 6. Creating Environment Variables in Bash

We use the `export` keyword to create an environment variable.

**Example:**

```bash
export Omkar=59
```

Access it using:

```bash
echo $Omkar
```

**Output:**

```text
59
```

Without `export`, a normal shell variable is not automatically passed to child processes.

## 7. Temporary vs Permanent Environment Variables

### 7.1 Temporary Environment Variable

When we create a variable directly in the terminal:

```bash
export Omkar=59
```

It remains available in the current shell session and its child processes.

After closing the shell, it will not automatically be available in a new session.

### 7.2 Permanent Environment Variable

To make a variable available in future Bash sessions, add it to the `.bashrc` file.

**Step 1: Open the file**

```bash
nano ~/.bashrc
```

**Step 2: Add the variable**

```bash
export Omkar=59
```

**Step 3: Reload the file**

```bash
source ~/.bashrc
```

Now the variable will be available in future Bash sessions that load this file.

## 8. Environment Variables in Node.js

Node.js provides access to environment variables through:

```javascript
process.env
```

**Example:**

```javascript
console.log(process.env.Omkar);
```

**Output:**

```text
59
```

`process.env` allows Node.js applications to access environment variables.

### 8.1 Environment Variables Are Strings

Environment variable values are generally stored as strings.

Example:

```javascript
console.log(typeof process.env.PORT);
```

**Output:**

```text
string
```

If you need a number, convert it:

```javascript
const PORT = Number(process.env.PORT);
```

## 9. Parent and Child Processes

When a process creates a child process, the child generally inherits a copy of the parent's environment variables.

```text
Parent Process
      |
      | Creates
      |
Child Process
      |
      | Inherits environment variables
      |
Can access inherited variables
```

**Important points:**
- Child processes can access inherited environment variables.
- Changes made to the child's environment do not automatically modify the parent's environment.
- Each process has its own environment.

## 10. Environment Variable Priority

Environment variables can exist at different scopes:

1. User
2. System
3. Process

A process has its own environment block, which is typically inherited from its parent.

The process environment can contain values that differ from the user or system settings.

For example, a process can override a variable's value without permanently changing the system configuration.

## 11. Updating the PATH Variable

When updating `PATH`, we often append a new directory instead of replacing the existing PATH.

**Example in Bash:**

```bash
export PATH="$PATH:/new/directory"
```

This keeps the existing