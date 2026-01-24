import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create Transporter (Mock for now, or real if env vars exist)
// For development without real credentials, we can use Ethereal or just log it.
// Here I'll set up a standard transporter but wrap it in a try-catch or use a flag.

const transporter = nodemailer.createTransport({
    service: 'gmail', // or your preferred service
    auth: {
        user: process.env.EMAIL_USER || 'test@example.com',
        pass: process.env.EMAIL_PASS || 'password'
    }
});

export const sendOrderEmail = async (order) => {
    try {
        if (!order.customerEmail) {
            console.log('No customer email provided. Skipping email.');
            return;
        }

        const mailOptions = {
            from: '"Siba Food" <no-reply@sibafood.com>',
            to: order.customerEmail, // We need to ensure Order model has this or customer has it
            subject: `Xác nhận đơn hàng #${order.orderNumber}`,
            html: `
        <h1>Cảm ơn bạn đã đặt hàng tại Siba Food!</h1>
        <p>Mã đơn hàng: <strong>${order.orderNumber}</strong></p>
        <p>Tổng tiền: <strong>${order.totalAmount.toLocaleString()}₫</strong></p>
        <p>Trạng thái: ${order.status}</p>
        <h3>Chi tiết đơn hàng:</h3>
        <ul>
            ${order.items.map(item => `<li>${item.quantity} x ${item.price.toLocaleString()}₫</li>`).join('')}
        </ul>
        <p>Chúng tôi sẽ sớm liên hệ để giao hàng.</p>
      `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
    } catch (error) {
        console.error('Error sending email:', error);
        // In dev, usually auth fails, so we just log what would have been sent
        console.log('--- EMAIL MOCK ---');
        console.log(`To: ${order.customerEmail}`);
        console.log(`Subject: Xác nhận đơn hàng #${order.orderNumber}`);
        console.log('------------------');
    }
};
