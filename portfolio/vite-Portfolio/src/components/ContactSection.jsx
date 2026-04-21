// Contact.jsx
import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/api/contact",
                formData
            );

            alert(res.data.message);

            setFormData({
                name: "",
                email: "",
                message: ""
            });

        } catch (error) {
            alert("Message not sent!");
        }
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-container">
                <h2>Contact Me</h2>
                <p>If you’d like to collaborate or just say hi, feel free to reach out!</p>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <button type="submit">Send Message</button>
                </form>

                <div className="social-links">
                    <a href="https://github.com/Nabeel87778uygf" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="mailto:nabeelahmad.orkz@gmail.com">Email</a>
                </div>
            </div>
        </section>
    );
};

export default Contact;