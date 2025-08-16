const nodemailer = require('nodemailer');

async function sendEmail() {
    // Create a transporter object using SMTP transport
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true, // true for 465, false for other ports
        auth: {
            user: 'rohit.nargund@funstay.in',
            pass: 'Rohit@123'
        }
    });

    // Email content
    const mailOptions = {
        from: '"Aakash Mishra" <aakash.mishra@funstay.in>',
        to: 'recipient@example.com', // Replace with actual recipient
        subject: 'Test Email from Node.js',
        text: 'This is a test email sent from Node.js using Google Workspace SMTP',
        html: '<b>This is a test email sent from Node.js using Google Workspace SMTP</b>'
    };

    try {
        // Send email
        const info = await transporter.sendMail(mailOptions);
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

sendEmail();