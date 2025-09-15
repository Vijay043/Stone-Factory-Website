import React, { useEffect, useState } from 'react';
import { fetchProductsSection, fetchProducts } from '../api/products';

export default function ProductsSection({ lang = 'en' }) {
    const [filter, setFilter] = useState('All Products');
    const [section, setSection] = useState({
        productsTitle: '',
        productsCopy: '',
        viewAll: '',
        productFilters: []
    });
    const [items, setItems] = useState([]);

    useEffect(() => {
        let alive = true;
        (async () => {
            const sec = await fetchProductsSection(lang);
            const list = await fetchProducts(lang);
            if (!alive) return;
            setSection(sec);
            setItems(Array.isArray(list) ? list : []);
            // ensure default filter is "All Products" (first filter returned)
            if (sec?.productFilters?.length) setFilter(sec.productFilters[0]);
        })();
        return () => { alive = false; };
    }, [lang]);

    const filtered = filter === (section.productFilters[0] || 'All Products')
        ? items
        : items.filter(p => p.category === filter);

    return (
        <section id="products" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 space-y-8">
                <h2 className="text-3xl font-bold text-center">{section.productsTitle}</h2>
                <p className="text-center text-gray-600">{section.productsCopy}</p>
                <div className="flex flex-wrap justify-center gap-4">
                    {section.productFilters.map(f => (
                        <button
                            key={f}
                            className={`px-4 py-2 rounded ${filter === f
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-200 hover:bg-gray-300'}`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map(p => (
                        <div key={p.id} className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
                            <img src={p.img} alt="" className="w-full h-64 object-cover" />
                            <div className="p-4">
                                <h3 className="font-semibold">{p.title}</h3>
                                <div className="flex flex-wrap gap-2 my-2">
                                    {p.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-gray-200 px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-gray-600">{p.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                {filter !== (section.productFilters[0] || 'All Products') && (
                    <div className="text-center">
                        <button
                            className="bg-gray-800 text-white px-8 py-3 rounded"
                            onClick={() => setFilter(section.productFilters[0] || 'All Products')}
                        >
                            {section.viewAll}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
