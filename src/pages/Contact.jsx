// src/pages/Contact.jsx
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaTelegram, FaFacebook, FaInstagram } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="min-h-screen bg-primary text-white">
            {/* Contact Header */}
            <div className="bg-secondary py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-highlight">Contact Us</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Have questions or feedback? We'd love to hear from you!
                    </p>
                </div>
            </div>

            {/* Main Contact Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-secondary p-8 rounded-xl shadow-lg">
                        <h2 className="text-2xl font-bold mb-6 text-highlight">Send Us a Message</h2>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-gray-300 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full px-4 py-3 bg-primary border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 bg-primary border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-gray-300 mb-2">Your Message</label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    className="w-full px-4 py-3 bg-primary border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight"
                                    placeholder="Type your message here..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-highlight hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02]"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div className="bg-secondary p-8 rounded-xl shadow-lg">
                            <h2 className="text-2xl font-bold mb-6 text-highlight">Contact Information</h2>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="text-highlight mt-1">
                                        <FaPhone className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">Phone</h3>
                                        <p className="text-gray-300">+855 97 608 9891</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-highlight mt-1">
                                        <FaEnvelope className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">Email</h3>
                                        <p className="text-gray-300">contact@moviehub.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-highlight mt-1">
                                        <FaMapMarkerAlt className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">Location</h3>
                                        <p className="text-gray-300">Phnom Penh, Cambodia</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-secondary p-8 rounded-xl shadow-lg">
                            <h2 className="text-2xl font-bold mb-6 text-highlight">Connect With Us</h2>
                            <div className="flex space-x-6">
                                <a
                                    href="https://www.facebook.com/chhoun.soktharnak"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110"
                                >
                                    <FaFacebook className="text-2xl" />
                                </a>
                                <a
                                    href="https://t.me/+855976089891"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-blue-400 hover:bg-blue-500 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110"
                                >
                                    <FaTelegram className="text-2xl" />
                                </a>
                                <a
                                    href="https://www.instagram.com/at_ke_r/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110"
                                >
                                    <FaInstagram className="text-2xl" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="mt-12 bg-secondary p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold mb-6 text-highlight">Find Us</h2>
                    <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.0139082838576!2d104.8808949141225!3d11.550859791798469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951add5e2cd81%3A0x171e0b69c7c6f7ba!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1620000000000!5m2!1sen!2skh"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            className="rounded-lg"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;