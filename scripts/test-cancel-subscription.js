const stripe = require('stripe');
require('dotenv').config();

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

async function testCancelSubscription() {
  try {
    console.log('🔄 Testing subscription cancellation webhook...');
    
    // You need to replace this with an actual subscription ID from your Stripe test mode
    const subscriptionId = process.env.TEST_SUBSCRIPTION_ID || 'sub_test_subscription_id_here';
    
    if (subscriptionId === 'sub_test_subscription_id_here') {
      console.log('❌ Please set TEST_SUBSCRIPTION_ID in your .env file');
      console.log('💡 You can find subscription IDs in your Stripe Dashboard > Subscriptions');
      return;
    }

    console.log(`📋 Canceling subscription: ${subscriptionId}`);
    
    // Cancel the subscription immediately
    const canceledSubscription = await stripeClient.subscriptions.cancel(subscriptionId, {
      cancel_at_period_end: false // Cancel immediately instead of at period end
    });

    console.log('✅ Subscription canceled successfully!');
    console.log(`📊 Subscription status: ${canceledSubscription.status}`);
    console.log(`🕐 Canceled at: ${new Date(canceledSubscription.canceled_at * 1000).toISOString()}`);
    
    console.log('\n📡 This should trigger a customer.subscription.deleted webhook');
    console.log('💡 Check your server console for the webhook event');
    
  } catch (error) {
    console.error('❌ Error testing subscription cancellation:', error.message);
    
    if (error.code === 'resource_missing') {
      console.log('💡 Make sure the subscription ID exists in your Stripe test mode');
    }
  }
}

// Run the test
testCancelSubscription(); 