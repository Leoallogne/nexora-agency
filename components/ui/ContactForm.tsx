'use client';

import React, { useState } from 'react';
import { Button } from './Button';

export const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                company: '',
                projectType: '',
                budget: '',
                message: '',
            });

            setTimeout(() => setSubmitStatus('idle'), 5000);
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-light-soft/80 mb-2">
                        Your Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white placeholder:text-light-soft/30"
                        placeholder="John Doe"
                    />
                </div>

                {/* Email */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-light-soft/80 mb-2">
                        Email Address *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white placeholder:text-light-soft/30"
                        placeholder="john@company.com"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Company */}
                <div>
                    <label htmlFor="company" className="block text-sm font-medium text-light-soft/80 mb-2">
                        Company Name
                    </label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white placeholder:text-light-soft/30"
                        placeholder="Your Company Inc."
                    />
                </div>

                {/* Project Type */}
                <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-light-soft/80 mb-2">
                        Project Type *
                    </label>
                    <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white"
                    >
                        <option value="">Select a project type</option>
                        <option value="corporate">Corporate Website</option>
                        <option value="saas">SaaS / Startup Landing</option>
                        <option value="ecommerce">E-Commerce</option>
                        <option value="revamp">Website Revamp</option>
                        <option value="optimization">Performance Optimization</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>

            {/* Budget */}
            <div>
                <label htmlFor="budget" className="block text-sm font-medium text-light-soft/80 mb-2">
                    Budget Range
                </label>
                <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white"
                >
                    <option value="">Select budget range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                </select>
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-light-soft/80 mb-2">
                    Project Details *
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-light-soft/10 rounded-lg focus:outline-none focus:border-primary-purple transition-colors text-white placeholder:text-light-soft/30 resize-none"
                    placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                />
            </div>

            {/* Submit Button */}
            <div>
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full"
                >
                    {isSubmitting ? 'Sending...' : 'Send Proposal Request'}
                </Button>

                {submitStatus === 'success' && (
                    <p className="mt-4 text-center text-primary-cyan">
                        ✓ Thank you! We'll get back to you within 24 hours.
                    </p>
                )}

                {submitStatus === 'error' && (
                    <p className="mt-4 text-center text-red-400">
                        Something went wrong. Please try again or email us directly.
                    </p>
                )}
            </div>

            <p className="text-sm text-light-soft/50 text-center">
                We typically respond within 24 hours on business days
            </p>
        </form>
    );
};
