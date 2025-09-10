# Stripe Webhook Tester

A minimal Node.js project for testing Stripe webhooks using the Stripe CLI with both default and custom data.

## 🚀 Features

- **Express server** with webhook endpoint
- **Stripe signature verification** for security
- **Comprehensive logging** of webhook events
- **Test scripts** for different webhook scenarios
- **Custom metadata** support for testing
- **Stripe CLI integration** for local development

## 📋 Prerequisites

- Node.js 16+ installed
- Stripe account (test mode)
- Stripe CLI installed and authenticated

## 🛠️ Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd stripe-webhook
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your Stripe credentials:
   ```env
   STRIPE_SECRET_KEY=sk_test_your_actual_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret
   PORT=3000
   
   # Test data IDs (optional, for specific test scenarios)
   TEST_SUBSCRIPTION_ID=sub_your_subscription_id
   TEST_CUSTOMER_ID=cus_your_customer_id
   TEST_PRODUCT_ID=prod_your_product_id
   TEST_PRICE_ID=price_your_price_id
   ```

## 🔧 Stripe CLI Setup

### Install Stripe CLI

**macOS (using Homebrew):**
```bash
brew install stripe/stripe-cli/stripe
```

**Windows (using Scoop):**
```bash
scoop install stripe
```

**Linux:**
```bash
# Download from https://github.com/stripe/stripe-cli/releases
# or use package managers like apt, yum, etc.
```

### Authenticate with Stripe

```bash
stripe login
```

This will open your browser to authenticate with your Stripe account.

### Forward Webhooks to Local Server

```bash
stripe listen --forward-to localhost:3000/webhook
```

The CLI will provide you with a webhook signing secret. Copy this to your `.env` file as `STRIPE_WEBHOOK_SECRET`.

## 🚀 Running the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` with the webhook endpoint at `/webhook`.

## 🧪 Test Cases

### 1. Subscription Cancellation Test

Tests the `customer.subscription.deleted` webhook by canceling a specific subscription.

**Prerequisites:**
- Set `TEST_SUBSCRIPTION_ID` in your `.env` file
- Subscription must exist in your Stripe test mode

**Run the test:**
```bash
npm run test:cancel-subscription
```

**What it does:**
- Cancels the specified subscription immediately
- Triggers `customer.subscription.deleted` webhook
- Logs the event payload with subscription details

### 2. Payment Failure Test

Tests the `invoice.payment_failed` webhook by simulating insufficient funds.

**Prerequisites:**
- Set `TEST_CUSTOMER_ID`, `TEST_PRODUCT_ID`, and `TEST_PRICE_ID` in your `.env` file
- These resources must exist in your Stripe test mode

**Run the test:**
```bash
npm run test:payment-failed
```

**What it does:**
- Creates an invoice for the customer
- Attempts payment with a card that has insufficient funds
- Triggers `invoice.payment_failed` webhook
- Logs the event payload with failure details

### 3. Custom Event Test

Tests the `invoice.payment_succeeded` webhook with custom metadata.

**Prerequisites:**
- Set `TEST_CUSTOMER_ID`, `TEST_PRODUCT_ID`, and `TEST_PRICE_ID` in your `.env` file
- These resources must exist in your Stripe test mode

**Run the test:**
```bash
npm run test:custom-event
```

**What it does:**
- Creates an invoice for the customer
- Processes payment with a successful test card
- Adds custom metadata (user_id, plan, test_type)
- Triggers `invoice.payment_succeeded` webhook
- Logs the event payload with custom metadata

## 📊 Expected Webhook Output

When you run the tests, you should see output like this in your server console:

```
📦 Webhook Event Received:
==================================================
Event Type: customer.subscription.deleted
Event ID: evt_test_event_id
Created: 2024-01-15T10:30:00.000Z

📋 Event Payload:
{
  "id": "sub_test_subscription_id",
  "object": "subscription",
  "status": "canceled",
  "canceled_at": 1705312200,
  "customer": "cus_test_customer_id",
  ...
}
==================================================
🔄 Processing subscription cancellation...
```

## 🔍 Finding Test Data IDs

### Subscription ID
1. Go to Stripe Dashboard > Subscriptions
2. Copy the ID of an active subscription (starts with `sub_`)

### Customer ID
1. Go to Stripe Dashboard > Customers
2. Copy the ID of a test customer (starts with `cus_`)

### Product ID
1. Go to Stripe Dashboard > Products
2. Copy the ID of a test product (starts with `prod_`)

### Price ID
1. Go to Stripe Dashboard > Products
2. Click on a product
3. Copy the ID of a price (starts with `price_`)

## 🚨 Troubleshooting

### Webhook Signature Verification Failed
- Ensure `STRIPE_WEBHOOK_SECRET` is set correctly
- Make sure you're using the webhook secret from `stripe listen`
- Check that the Stripe CLI is forwarding to the correct endpoint

### Resource Not Found Errors
- Verify all test IDs exist in your Stripe test mode
- Ensure you're using test mode credentials, not live mode
- Check that the resources haven't been deleted

### Server Won't Start
- Verify Node.js version is 16+
- Check that all dependencies are installed
- Ensure the port isn't already in use

## 📚 Additional Resources

- [Stripe Webhooks Documentation](https://stripe.com/docs/webhooks)
- [Stripe CLI Documentation](https://stripe.com/docs/stripe-cli)
- [Stripe Test Cards](https://stripe.com/docs/testing#cards)
- [Express.js Documentation](https://expressjs.com/)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - see LICENSE file for details. 