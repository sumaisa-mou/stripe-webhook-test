@echo off
echo 🚀 Setting up Stripe Webhook Tester...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    echo    Visit: https://nodejs.org/
    pause
    exit /b 1
)

REM Check Node.js version
for /f "tokens=1,2,3 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
if %NODE_VERSION% lss 16 (
    echo ❌ Node.js version 16+ is required. Current version: 
    node --version
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ npm version: 
npm --version

REM Install dependencies
echo.
echo 📦 Installing dependencies...
npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo.
    echo 🔧 Creating .env file from template...
    copy env.example .env
    echo ✅ .env file created. Please edit it with your Stripe credentials.
) else (
    echo ✅ .env file already exists.
)

REM Check if Stripe CLI is installed
stripe --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ⚠️  Stripe CLI is not installed.
    echo    Install it to test webhooks locally:
    echo    Windows: scoop install stripe
    echo    Or download from: https://github.com/stripe/stripe-cli/releases
) else (
    echo ✅ Stripe CLI is installed.
)

echo.
echo 🎉 Setup complete!
echo.
echo 📋 Next steps:
echo 1. Edit .env file with your Stripe credentials
echo 2. Run 'stripe login' to authenticate
echo 3. Start the server: npm run dev
echo 4. In another terminal, run: stripe listen --forward-to localhost:3000/webhook
echo 5. Run tests: npm run test:cancel-subscription
echo.
echo 📚 See README.md for detailed instructions.
pause 