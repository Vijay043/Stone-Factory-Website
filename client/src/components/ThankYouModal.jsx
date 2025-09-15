import React from 'react';

export default function ThankYouModal({ open, onClose }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded shadow text-center">
                <h2 className="text-2xl font-bold">Thank You!</h2>
                <p>Your request has been received. We will contact you soon.</p>
                <button className="mt-4 bg-red-500 text-white px-6 py-2 rounded" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}
