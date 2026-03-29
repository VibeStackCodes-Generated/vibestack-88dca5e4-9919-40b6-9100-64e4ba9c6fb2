import { useState, useEffect } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { ga: 'Baile', en: 'Home', href: '#baile' },
  { ga: 'Rudaí le Déanamh', en: 'Things to Do', href: '#rudai' },
  { ga: 'Faigh Amach', en: 'Discover', href: '#faigh-amach' },
  { ga: 'Gailearaí', en: 'Gallery', href: '#gailearai' },
  { ga: 'Léarscáil', en: 'Map', href: '#learscail' },
  { ga: 'Teagmháil', en: 'Contact', href: '#teagmhail' },
];

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-gold-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#baile" className="flex items-center gap-2 group">
            <span className="text-gold-500 font-bold text-xl sm:text-2xl tracking-tight group-hover:text-gold-400 transition-colors">
              BÁC
            </span>
            <span className="hidden sm:block text-foreground/60 text-sm font-light">
              {t('Baile Átha Cliath', 'Dublin')}
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-foreground/70 hover:text-gold-500 transition-colors duration-300 relative group"
              >
                {t(link.ga, link.en)}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold-500 group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Language Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLang}
              className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10 hover:text-gold-400 gap-1.5 text-xs sm:text-sm"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'ga' ? 'English' : 'Gaeilge'}
            </Button>

            <button
              className="lg:hidden text-foreground/80 hover:text-gold-500 transition-colors p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-900/98 backdrop-blur-lg border-t border-gold-500/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-foreground/80 hover:text-gold-500 hover:bg-navy-700/50 rounded-lg transition-all"
                >
                  {t(link.ga, link.en)}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
