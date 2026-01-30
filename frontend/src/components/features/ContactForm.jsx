import { useState } from 'react';
import Button from '../ui/Button';
import axios from 'axios';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            // In production, use env var for API URL
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            await axios.post(`${API_URL}/api/v1/contact`, formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <section className="bg-card border rounded-2xl p-8 shadow-sm">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Get In Touch</h2>
                <p className="text-muted-foreground">Have a project in mind or want to say hi?</p>
            </div>

            {status === 'success' ? (
                <div className="text-center py-10 bg-green-500/10 rounded-xl border border-green-500/20 text-green-600 dark:text-green-400">
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p>Thanks for reaching out. I'll get back to you soon.</p>
                    <Button variant="ghost" className="mt-4" onClick={() => setStatus('idle')}>Send another</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full h-10 px-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full h-10 px-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full p-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                            placeholder="Tell me about your project..."
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 text-base"
                        disabled={status === 'loading'}
                    >
                        {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </Button>

                    {status === 'error' && (
                        <p className="text-center text-red-500 text-sm mt-2">
                            Something went wrong. Please try again.
                        </p>
                    )}
                </form>
            )}
        </section>
    );
};

export default ContactForm;
