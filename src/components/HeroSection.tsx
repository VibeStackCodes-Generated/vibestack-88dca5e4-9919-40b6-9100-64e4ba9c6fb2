import { useLang } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section id="baile" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://img.vibestack.site/s/dublin%20ha%20penny%20bridge%20evening/1600/900"
          alt={t('Droichead an Phingin, Baile Átha Cliath', "Ha'penny Bridge, Dublin")}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/50 to-navy-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-6">
            <MapPin className="w-4 h-4 text-gold-500" />
            <span className="text-gold-400 text-sm font-medium tracking-wide">
              {t('Éire • Príomhchathair', 'Ireland • Capital City')}
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
        >
          <span className="text-gold-gradient">
            {t('Fáilte go', 'Welcome to')}
          </span>
          <br />
          <span className="text-foreground">
            {t('Baile Átha Cliath', 'Dublin')}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto mb-8 font-light leading-relaxed"
        >
          {t(
            'Cathair bheo, bríomhar lán le stair, cultúr, ceol agus fáilte ó chroí. Tar agus bain taitneamh as.',
            'A vibrant, living city rich in history, culture, music, and heartfelt welcome. Come and enjoy it all.'
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold text-base px-8 py-6 rounded-full shadow-lg shadow-gold-500/20"
            asChild
          >
            <a href="#rudai">
              {t('Tosaigh ag Fiosrú', 'Start Exploring')}
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-foreground/20 text-foreground hover:bg-foreground/5 font-medium text-base px-8 py-6 rounded-full"
            asChild
          >
            <a href="#faigh-amach">
              {t('Faigh Amach Tuilleadh', 'Learn More')}
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-gold-500/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
