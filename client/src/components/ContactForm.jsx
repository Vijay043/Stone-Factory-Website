import React, { useEffect, useState } from 'react';
import { submitContact } from '../api/contact';

export default function ContactForm({ formLabels = {}, submitText = 'Submit', onSubmitted }) {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', company: '',
        product: '', quantity: '', details: ''
    });
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(''), 3000);
        return () => clearTimeout(timer);
    }, [message]);

    const handleChange = e => {
        const { name, value, files, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'file' ? (files?.[0]?.name || '') : value
        }));
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.name.trim()) errors.name = 'Name is required.';
        if (!formData.email.trim()) {
            errors.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Invalid email format.';
        }
        if (!formData.phone.trim()) errors.phone = 'Phone is required.';
        if (!formData.product.trim()) errors.product = 'Product is required.';
        if (!formData.quantity.trim()) errors.quantity = 'Quantity is required.';
        return errors;
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        try {
            await submitContact(formData);
            setMessage('Submitted successfully!');
            setFormData({
                name: '', email: '', phone: '', company: '',
                product: '', quantity: '', details: ''
            });
            onSubmitted?.();
        } catch (err) {
            console.error(err);
            setMessage('Failed to send contact data.');
        }
    };

    return (
        <form className="md:w-1/2 space-y-4" onSubmit={handleSubmit}>
            <h3 className="text-2xl font-semibold">
                {formLabels.formHeading || 'Request A Quote'}
            </h3>

            {Object.entries(formLabels.form || {}).map(([key, lbl]) => {
                const isTextarea = key === 'details';
                const isFile = key === 'specs';
                const inputType = isFile ? 'file' : key === 'email' ? 'email' : 'text';

                return (
                    <div key={key}>
                        <label className="block mb-1">{lbl}</label>
                        {isTextarea ? (
                            <textarea
                                className={`w-full px-4 py-2 border rounded ${errors[key] ? 'border-red-500' : ''}`}
                                name={key}
                                value={formData[key]}
                                onChange={handleChange}
                            />
                        ) : (
                            <input
                                type={inputType}
                                className={`w-full px-4 py-2 border rounded ${errors[key] ? 'border-red-500' : ''}`}
                                name={key}
                                value={formData[key]}
                                onChange={handleChange}
                            />
                        )}
                        {errors[key] && <p className="text-red-500 text-sm mt-1">{errors[key]}</p>}
                    </div>
                );
            })}

            <button type="submit" className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
                {(formLabels.form && formLabels.form.submit) || submitText}
            </button>

            {message && <p className="mt-4 text-green-600">{message}</p>}
        </form>
    );
}
