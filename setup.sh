#!/bin/bash

echo "🚀 Setting up Stripe Webhook Tester..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm -v)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo ""
    echo "🔧 Creating .env file from template..."
    cp env.example .env
    echo "✅ .env file created. Please edit it with your Stripe credentials."
else
    echo "✅ .env file already exists."
fi

# Check if Stripe CLI is installed
if ! command -v stripe &> /dev/null; then
    echo ""
    echo "⚠️  Stripe CLI is not installed."
    echo "   Install it to test webhooks locally:"
    echo "   macOS: brew install stripe/stripe-cli/stripe"
    echo "   Windows: scoop install stripe"
    echo "   Linux: Download from https://github.com/stripe/stripe-cli/releases"
else
    echo "✅ Stripe CLI is installed."
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Edit .env file with your Stripe credentials"
echo "2. Run 'stripe login' to authenticate"
echo "3. Start the server: npm run dev"
echo "4. In another terminal, run: stripe listen --forward-to localhost:3000/webhook"
echo "5. Run tests: npm run test:cancel-subscription"
echo ""
echo "📚 See README.md for detailed instructions." 