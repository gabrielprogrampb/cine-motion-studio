import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import { Mail, Phone, MapPin } from 'lucide-react';
import { addContactMessage } from '../lib/commentService';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('Sending...');
        try {
            await addContactMessage({
                author: formData.name,
                email: formData.email,
                content: formData.message,
            });
            setStatus('Thank you for your message! We will get back to you soon.');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Failed to send contact message:', error);
            setStatus('Sorry, an error occurred. Please try again later.');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setStatus(''), 5000);
        }
    };

    return (
        <AnimatedPage>
            <div className="container mx-auto px-6 py-24 md:py-32">
                <div className="text-center pt-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white">Get In Touch</h1>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Have a project in mind or just want to say hello? We'd love to hear from you.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-16 mt-16 items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-bold">Contact Information</h2>
                        <div className="flex items-start gap-4">
                            <Mail className="w-6 h-6 text-amber-400 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Email</h3>
                                <p className="text-gray-400">hello@cinemotion.studio</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="w-6 h-6 text-amber-400 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Phone</h3>
                                <p className="text-gray-400">(123) 456-7890</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <MapPin className="w-6 h-6 text-amber-400 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Studio</h3>
                                <p className="text-gray-400">123 Animation Ave, Creativity City</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition" />
                            </div>
                             <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition" />
                            </div>
                             <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                                <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleChange} required className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition"></textarea>
                            </div>
                            <div>
                                <button type="submit" disabled={isSubmitting} className="w-full bg-amber-400 text-black font-bold py-3 px-6 rounded-md hover:bg-amber-300 transition-colors transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                         {status && <p className={`mt-4 text-center ${status.includes('Sorry') ? 'text-red-400' : 'text-green-400'}`}>{status}</p>}
                    </motion.div>
                </div>
            </div>
        </AnimatedPage>
    );
};

export default Contact;