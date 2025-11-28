import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Configure nodemailer to use real SMTP server
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
  port: parseInt(process.env.SMTP_PORT || '2525'),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post('/api/send-order', async (req, res) => {
  try {
    const { orderData, customerEmail } = req.body;
    
    const orderDate = new Date().toLocaleString();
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

    const fromEmail = `"${process.env.FROM_NAME || 'Envisions'}" <${process.env.FROM_EMAIL || 'noreply@envisions.app'}>`;
    const adminEmail = process.env.ADMIN_EMAIL || 'darkiplier31@gmail.com';

    // Send to customer's email
    await transporter.sendMail({
      from: fromEmail,
      to: customerEmail,
      subject: subject,
      html: emailBody,
    });

    // Send to admin email
    await transporter.sendMail({
      from: fromEmail,
      to: adminEmail,
      subject: subject,
      html: emailBody,
    });

    console.log(`Order email sent to ${customerEmail} and ${adminEmail}`);
    res.json({ success: true, message: 'Order emails sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Email server running on http://localhost:${PORT}`);
  console.log('Make sure MailHog is running on localhost:1025');
});
