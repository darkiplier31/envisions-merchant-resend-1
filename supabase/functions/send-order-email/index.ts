import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface OrderData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  notes?: string;
  items: OrderItem[];
  totalPrice: number;
  orderDate: string;
}

interface OrderEmailRequest {
  customerEmail: string;
  orderData: OrderData;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { customerEmail, orderData }: OrderEmailRequest = await req.json();

    console.log("Processing order email for:", customerEmail);

    const orderDate = new Date(orderData.orderDate).toLocaleString();
    const subject = `Purchase Receipt ${orderDate}`;

    // Create email body with all form data
    const emailBody = `
      <h2>Order Confirmation</h2>
      <p>Thank you for your purchase!</p>
      
      <h3>Customer Information:</h3>
      <ul>
        <li><strong>Name:</strong> ${orderData.name}</li>
        <li><strong>Email:</strong> ${orderData.email}</li>
        <li><strong>Phone:</strong> ${orderData.phone}</li>
      </ul>
      
      <h3>Shipping Address:</h3>
      <ul>
        <li><strong>Street Address:</strong> ${orderData.address}</li>
        <li><strong>City:</strong> ${orderData.city}</li>
        <li><strong>ZIP Code:</strong> ${orderData.zipCode}</li>
      </ul>
      
      ${orderData.notes ? `<h3>Order Notes:</h3><p>${orderData.notes}</p>` : ''}
      
      <h3>Order Items:</h3>
      <table border="1" cellpadding="10" style="border-collapse: collapse;">
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${orderData.items.map(item => `
            <tr>
              <td>${item.name}</td>
              <td>${item.quantity}</td>
              <td>$${item.price.toLocaleString()}</td>
              <td>$${item.total.toLocaleString()}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      
      <h3>Order Total: $${orderData.totalPrice.toLocaleString()}</h3>
      <p><strong>Order Date:</strong> ${orderDate}</p>
    `;

    const adminEmail = "darkiplier31@gmail.com";
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!resendApiKey) {
      throw new Error("RESEND_API_KEY not configured");
    }

    // Send to customer's email
    const customerEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Envisions <onboarding@resend.dev>",
        to: [customerEmail],
        subject: subject,
        html: emailBody,
      }),
    });

    const customerEmailData = await customerEmailResponse.json();
    console.log("Customer email sent:", customerEmailData);

    // Send to admin email
    const adminEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Envisions <onboarding@resend.dev>",
        to: [adminEmail],
        subject: subject,
        html: emailBody,
      }),
    });

    const adminEmailData = await adminEmailResponse.json();
    console.log("Admin email sent:", adminEmailData);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Order emails sent successfully',
        customerEmailId: customerEmailData.id,
        adminEmailId: adminEmailData.id
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-order-email function:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Failed to send order confirmation'
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
