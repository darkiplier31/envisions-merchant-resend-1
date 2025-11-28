# Email Server Setup for Real SMTP

## Prerequisites

### Option 1: Mailtrap (Recommended for Development/Testing)
1. Sign up at https://mailtrap.io (free tier available)
2. Create a new inbox
3. Get your SMTP credentials from the inbox settings

### Option 2: SendGrid (For Production)
1. Sign up at https://sendgrid.com
2. Create an API key
3. Use these settings:
   - Host: smtp.sendgrid.net
   - Port: 587
   - Username: apikey
   - Password: your_sendgrid_api_key

### Option 3: Gmail (For Testing Only)
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use these settings:
   - Host: smtp.gmail.com
   - Port: 587
   - Username: your_gmail_address
   - Password: your_app_password

## Installation

```bash
cd server
npm install
```

## Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your SMTP credentials:
```env
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_username
SMTP_PASS=your_password

FROM_EMAIL=noreply@envisions.app
FROM_NAME=Envisions
ADMIN_EMAIL=darkiplier31@gmail.com
```

## Running the Server

```bash
npm start
```

The server will run on http://localhost:3001

## Testing

1. Start the email server: `npm start` (in the server folder)
2. Start your main app: `npm run dev` (in the root folder)
3. Place an order through the checkout page
4. Check your email inbox (or Mailtrap inbox if using Mailtrap)

## How It Works

- Listens for order requests from the frontend at `/api/send-order`
- Sends emails via your configured SMTP server
- Sends two copies:
  1. One to the customer's email address (from the form)
  2. One to the admin email (darkiplier31@gmail.com by default)
- Email subject: "Purchase Receipt [date]"
- Email body contains all form data and order details in HTML format

## Troubleshooting

- **Connection refused**: Make sure your SMTP credentials are correct
- **Authentication failed**: Check your username and password
- **Emails not arriving**: 
  - For Gmail: Make sure you're using an App Password, not your regular password
  - For Mailtrap: Emails will appear in your Mailtrap inbox, not real inboxes
  - For SendGrid: Check your sender authentication settings
