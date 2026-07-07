
import { useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../component/PageHeader";

const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Message sent! We will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <>
            <PageHeader title="Contact" bgImage="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" />

            <section className="py-20 bg-white min-h-screen flex items-center justify-center">
                <div className="max-w-7xl w-full px-4">
                    {/* <h1 className="text-4xl font-bold mb-10 text-center">Contact Us</h1> */}

                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Contact Form */}
                        <div className="bg-gray-50 p-8 rounded-lg shadow-sm border">
                            <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="5"
                                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-800 transition">Send Message</button>
                            </form>
                        </div>

                        {/* Google Map */}
                        <div className="h-full min-h-[400px] bg-gray-100 rounded-lg overflow-hidden shadow-sm border">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.067302484391!2d80.20901131482195!3d12.967520990858715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526715f33f9f9b%3A0x6b8a8b8b8b8b8b8b!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1625634567890!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: "450px" }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
