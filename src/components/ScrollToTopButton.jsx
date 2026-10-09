import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 60);
        };

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all hover:brightness-110"
                    style={{ background: "linear-gradient(135deg,#2563eb,#38bdf8)", color: "#fff", minHeight: 48, minWidth: 48 }}
                    aria-label="Scroll ke atas"
                >
                    <ChevronUp size={20} />
                </button>
            )}
        </>
    );
}
