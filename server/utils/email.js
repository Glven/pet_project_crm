const nodemailer = require('nodemailer');

const sendMail = async(to, subject, text, html) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: "glvenrv@gmail.com",
            pass: "mtxl zdse rqam ncln"
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    await transporter.sendMail({
        from: '"Beauty CRM" <no-reply@app.com>',
        to,
        subject,
        text,
        html
    })
}

module.exports = {sendMail}