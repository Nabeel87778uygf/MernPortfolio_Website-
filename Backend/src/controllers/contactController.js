import { createTransporter } from "../emails/emailConfig.js";
import Message from "../models/Message.js";

export const sendMessage = async (req, res) => {
    const { name, email, message } = req.body;

    try {
        // Save in DB
        const newMessage = new Message({ name, email, message });
        await newMessage.save();

        const transporter = createTransporter();

        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER,
            subject: `📩 New Portfolio Message from ${name}`,

            // 🌟 MODERN HTML EMAIL TEMPLATE
            html: `
            <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
                <div style="max-width:600px; margin:auto; background:white; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

                    <div style="background:#111; color:#fff; padding:20px; text-align:center;">
                        <h2>🚀 New Contact Message</h2>
                    </div>

                    <div style="padding:20px;">
                        <p style="font-size:16px;"><strong>Name:</strong> ${name}</p>
                        <p style="font-size:16px;"><strong>Email:</strong> ${email}</p>

                        <hr style="margin:15px 0;" />

                        <p style="font-size:16px;"><strong>Message:</strong></p>
                        <p style="background:#f9f9f9; padding:10px; border-radius:5px;">
                            ${message}
                        </p>
                    </div>

                    <div style="background:#111; color:#fff; text-align:center; padding:10px; font-size:12px;">
                        Sent from your Portfolio Contact Form
                    </div>

                </div>
            </div>
            `
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({
            message: "Message Successfully Sent to MR Nabeel Ahmad..."
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};