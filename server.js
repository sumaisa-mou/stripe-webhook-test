const express = require('express');
const stripe = require('stripe');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Initialize Stripe with secret key
const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

// Middleware to parse raw body for webhook signature verification
app.use('/webhook', express.raw({ type: 'application/json' }));

// Parse JSON for other routes
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Stripe Webhook Tester Server',
    status: 'running',
    webhook_endpoint: '/webhook',
    timestamp: new Date().toISOString()
  });
});

// Webhook endpoint
app.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('❌ STRIPE_WEBHOOK_SECRET not configured');
    return res.status(500).json({ error: 'Webhook secret not configured' });
  }

  let event;

  try {
    // Verify webhook signature
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    console.log('✅ Webhook signature verified');
  } catch (err) {
    console.error('❌ Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Log the event details
  console.log('\n📦 Webhook Event Received:');
  console.log('=' .repeat(50));
  console.log(`Event Type: ${event.type}`);
  console.log(`Event ID: ${event.id}`);
  console.log(`Created: ${new Date(event.created * 1000).toISOString()}`);
  console.log('\n📋 Event Payload:');
  console.log(JSON.stringify(event.data.object, null, 2));
  console.log('=' .repeat(50));

  // Handle specific event types
  switch (event.type) {
    case 'customer.subscription.deleted':
      console.log('🔄 Processing subscription cancellation...');
      break;
    
    case 'invoice.payment_failed':
      console.log('💸 Processing payment failure...');
      break;
    
    case 'invoice.payment_succeeded':
      console.log('✅ Processing successful payment...');
      break;
    
    default:
      console.log(`📝 Unhandled event type: ${event.type}`);
  }

  // Return success response
  res.json({ received: true, event_type: event.type });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📡 Webhook endpoint: http://localhost:${port}/webhook`);
  console.log('💡 Use "stripe listen --forward-to localhost:3000/webhook" to forward webhooks');
}); 