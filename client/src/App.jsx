import React, { useEffect, useRef, useState } from 'react';
import { fetchNav } from './api/nav';
import { fetchUI } from './api/ui';
import { fetchTrust } from './api/trust';
import { fetchProcess } from './api/process';
import Header from './components/Header';
import PromptBanner from './components/PromptBanner';
import Hero from './components/Hero';
import Trust from './components/Trust';
import About from './components/About';
import Process from './components/Process';
import VideoSection from './components/VideoSection';
import ProductsSection from './components/ProductsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ThankYouModal from './components/ThankYouModal';

export default function App() {
    const [lang, setLang] = useState('en');

    // Header/nav + prompts/ui
    const [nav, setNav] = useState(['Home', 'About', 'Process', 'Products', 'Contact']);
    const [tUIPrompts, setTUIPrompts] = useState({ contactLink: '', about: '', process: '', products: '' });
    const [ui, setUI] = useState({ quote: 'Get Quote', contactNav: 'Contact', langToggle: 'हिं' });

    // Sections
    const [hero, setHero] = useState({ title: '', copy: '' });
    const [about, setAbout] = useState({ title: '', subtitle: '', copy: '', expanded: '', why: '', list: [] });
    const [testimonialsTitle, setTestimonialsTitle] = useState('What Our Clients Say');
    const [trust, setTrust] = useState({ trustNumbers: [], trustLabels: [] });
    const [proc, setProc] = useState({ processTitle: '', processCopy: '', processSteps: [] });

    // UI states
    const [mobileOpen, setMobileOpen] = useState(false);
    const [showScroll, setShowScroll] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const promptTimeoutRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setShowScroll(window.scrollY > 300);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Load nav + ui (hero/about/prompts) whenever lang changes
    useEffect(() => {
        let alive = true;
        (async () => {
            const [{ nav: navItems }, uiBundle] = await Promise.all([fetchNav(lang), fetchUI(lang)]);
            if (!alive) return;

            setNav(navItems || []);
            setUI(uiBundle?.ui || {});
            setHero(uiBundle?.hero || {});
            setAbout(uiBundle?.about || {});
            setTUIPrompts(uiBundle?.prompts || {});
            setTestimonialsTitle(uiBundle?.testimonialsTitle || 'What Our Clients Say');
        })();
        return () => { alive = false; };
    }, [lang]);

    // Load trust & process
    useEffect(() => {
        let alive = true;
        (async () => {
            const [t, p] = await Promise.all([fetchTrust(lang), fetchProcess(lang)]);
            if (!alive) return;
            setTrust(t);
            setProc(p);
        })();
        return () => { alive = false; };
    }, [lang]);

    useEffect(() => {
        if (modalOpen) {
            const timer = setTimeout(() => setModalOpen(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [modalOpen]);

    const scrollTo = (id, promptText = '') => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (promptText) {
                setPrompt(promptText);
                if (promptTimeoutRef.current) clearTimeout(promptTimeoutRef.current);
                promptTimeoutRef.current = setTimeout(() => {
                    setPrompt('');
                    promptTimeoutRef.current = null;
                }, 3500);
            }
        }
    };

    return (
        <>
            <Header
                nav={nav}
                tUIPrompts={tUIPrompts}
                quoteText={ui.quote}
                langToggle={ui.langToggle}
                onLangToggle={() => setLang(l => (l === 'en' ? 'hi' : 'en'))}
                onNavClick={scrollTo}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            <PromptBanner prompt={prompt} />

            <main>
                <Hero title={hero.title} copy={hero.copy} />
                <Trust trustNumbers={trust.trustNumbers} trustLabels={trust.trustLabels} />
                <About
                    title={about.title}
                    subtitle={about.subtitle}
                    copy={about.copy}
                    expanded={about.expanded}
                    why={about.why}
                    list={about.list}
                />
                <Process title={proc.processTitle} copy={proc.processCopy} steps={proc.processSteps} />
                <VideoSection />
                <ProductsSection lang={lang} />
                <TestimonialsSection lang={lang} title={testimonialsTitle} />
                <ContactSection lang={lang} onSubmitted={() => setModalOpen(true)} />
            </main>

            <ThankYouModal open={modalOpen} onClose={() => setModalOpen(false)} />
            <Footer lang={lang} />
            <ScrollToTop visible={showScroll} />
        </>
    );
}
