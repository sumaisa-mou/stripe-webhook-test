const stripe = require('stripe');
require('dotenv').config();

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

async function testCustomEvent() {
  try {
    console.log('🎯 Testing custom event webhook...');
    
    // You need to replace these with actual IDs from your Stripe test mode
    const customerId = process.env.TEST_CUSTOMER_ID || 'cus_T107sT6lrMqcqx';
    const productId = process.env.TEST_PRODUCT_ID || 'prod_Qv0lB4E1Izl7WL';
    const priceId = process.env.TEST_PRICE_ID || 'price_1Q542VDN1xns1FQ3EKUcSu4T';
    
    if (customerId === 'cus_test_customer_id_here' || 
        productId === 'prod_test_product_id_here' || 
        priceId === 'price_test_price_id_here') {
      console.log('❌ Please set the following in your .env file:');
      console.log('   - TEST_CUSTOMER_ID');
      console.log('   - TEST_PRODUCT_ID');
      console.log('   - TEST_PRICE_ID');
      console.log('💡 You can find these IDs in your Stripe Dashboard');
      return;
    }

    console.log(`📋 Creating invoice for customer: ${customerId}`);
    
    // Create an invoice
    const invoice = await stripeClient.invoices.create({
      customer: customerId,
      collection_method: 'charge_automatically',
      auto_advance: false, // Don't automatically finalize
    });

    console.log(`📄 Invoice created: ${invoice.id}`);
    
    // Add invoice item
    await stripeClient.invoiceItems.create({
      customer: customerId,
      price: priceId,
      invoice: invoice.id,
    });

    console.log('📝 Invoice item added');
    
    // Finalize the invoice
    const finalizedInvoice = await stripeClient.invoices.finalizeInvoice(invoice.id);
    console.log('✅ Invoice finalized');
    
    // Pay with a successful test card
    const paymentIntent = await stripeClient.paymentIntents.create({
      amount: finalizedInvoice.amount_due,
      currency: finalizedInvoice.currency,
      customer: customerId,
      payment_method_types: ['card'],
      confirm: true,
      payment_method_data: {
        type: 'card',
        card: {
          token: 'tok_visa', // Stripe test token for successful payment
        },
      },
      metadata: {
        user_id: 'test_user_123',
        plan: 'premium_monthly',
        test_type: 'custom_event_success',
        custom_field: 'This is a custom test event'
      }
    });

    console.log('💳 Payment made with successful test card');
    console.log(`📊 Payment Intent status: ${paymentIntent.status}`);
    
    // Add metadata to the invoice as well
    await stripeClient.invoices.update(invoice.id, {
      metadata: {
        user_id: 'test_user_123',
        plan: 'premium_monthly',
        test_type: 'custom_event_success',
        custom_field: 'This is a custom test event'
      }
    });

    console.log('🏷️ Custom metadata added to invoice');
    
    console.log('\n📡 This should trigger an invoice.payment_succeeded webhook');
    console.log('💡 Check your server console for the webhook event with custom metadata');
    
  } catch (error) {
    console.error('❌ Error testing custom event:', error.message);
    
    if (error.code === 'resource_missing') {
      console.log('💡 Make sure the customer, product, and price IDs exist in your Stripe test mode');
    }
  }
}

// Run the test
testCustomEvent(); 