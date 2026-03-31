import nodemailer from "nodemailer"
import createTransport from "nodemailer"


// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    // host: "smtp.example.com",
    service: "Gmail",
    //    port: 587,
    port: 465, // aa gmail no port 6e 
    // secure: false, 
    secure: true,  // true  for 465(gmail) , false for other ports 
    auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASSWORD,
    },
});

const sendMail = async (to, otp) => {
    try {
        const info = await transporter.sendMail({
            from: 'process.env.USER_EMAIL', // sender address
            to: to, // list of recipients
            subject: "Reset Your Password", // subject line
            html: `<p>Your Otp for password Reset is <b>${otp}</b>. in expires  in 5 minutes </p>`, // HTML body
        });

        console.log("Message sent: %s", info.messageId);
        // Preview URL is only available when using an Ethereal test account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}

export default sendMail