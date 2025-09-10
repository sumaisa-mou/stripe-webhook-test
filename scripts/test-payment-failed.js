const stripe = require('stripe');
require('dotenv').config();

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

async function testPaymentFailed() {
  try {
    console.log('💸 Testing payment failure webhook for specific subscription...');
    
    // Use a specific subscription ID
    const subscriptionId = process.env.TEST_SUBSCRIPTION_ID || 'sub_your_subscription_id_here';
    
    if (subscriptionId === 'sub_your_subscription_id_here') {
      console.log('❌ Please set TEST_SUBSCRIPTION_ID in your .env file');
      console.log('💡 You can find subscription IDs in your Stripe Dashboard > Subscriptions');
      return;
    }

    console.log(`📋 Working with subscription: ${subscriptionId}`);
    
    // Get the subscription details
    const subscription = await stripeClient.subscriptions.retrieve(subscriptionId);
    console.log(`👤 Customer: ${subscription.customer}`);
    console.log(`📊 Status: ${subscription.status}`);
    
    // Create an invoice for this specific subscription
    const invoice = await stripeClient.invoices.create({
      customer: subscription.customer,
      subscription: subscriptionId,
      collection_method: 'charge_automatically',
      auto_advance: false, // Don't automatically finalize
    });

    console.log(`📄 Invoice created: ${invoice.id}`);
    
    // Finalize the invoice
    const finalizedInvoice = await stripeClient.invoices.finalizeInvoice(invoice.id);
    console.log('✅ Invoice finalized');
    
    // Attempt to pay with a card that will fail (insufficient funds)
    const paymentIntent = await stripeClient.paymentIntents.create({
      amount: finalizedInvoice.amount_due,
      currency: finalizedInvoice.currency,
      customer: subscription.customer,
      payment_method_types: ['card'],
      confirm: true,
      payment_method_data: {
        type: 'card',
        card: {
          token: 'tok_chargeDeclinedInsufficientFunds', // Stripe test token for insufficient funds
        },
      },
      metadata: {
        subscription_id: subscriptionId,
        invoice_id: invoice.id,
        test_type: 'payment_failure_insufficient_funds'
      }
    });

    console.log('💳 Payment attempt made with insufficient funds card');
    console.log(`📊 Payment Intent status: ${paymentIntent.status}`);
    
    console.log('\n📡 This should trigger an invoice.payment_failed webhook');
    console.log('💡 Check your server console for the webhook event');
    
  } catch (error) {
    console.error('❌ Error testing payment failure:', error.message);
    
    if (error.code === 'resource_missing') {
      console.log('💡 Make sure the subscription ID exists in your Stripe test mode');
    }
  }
}

// Run the test
testPaymentFailed(); 