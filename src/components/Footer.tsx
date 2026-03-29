import { useLang } from '@/contexts/LanguageContext';
import { Heart } from 'lucide-react';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-navy-900 border-t border-navy-700/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-gold-500 font-bold text-2xl mb-2">BÁC</h3>
            <p className="text-foreground/50 text-sm leading-relaxed">
              {t(
                'Fáilte go Baile Átha Cliath — do threoir dhátheangach chuig príomhchathair na hÉireann.',
                'Welcome to Dublin — your bilingual guide to Ireland\'s capital city.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-3">
              {t('Naisc Thapa', 'Quick Links')}
            </h4>
            <ul className="space-y-2">
              {[
                { ga: 'Rudaí le Déanamh', en: 'Things to Do', href: '#rudai' },
                { ga: 'Faigh Amach', en: 'Discover', href: '#faigh-amach' },
                { ga: 'Gailearaí', en: 'Gallery', href: '#gailearai' },
                { ga: 'Léarscáil', en: 'Map', href: '#learscail' },
                { ga: 'Teagmháil', en: 'Contact', href: '#teagmhail' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-foreground/40 hover:text-gold-500 text-sm transition-colors"
                  >
                    {t(link.ga, link.en)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Irish Proverb */}
          <div>
            <h4 className="text-foreground font-semibold mb-3">
              {t('Seanfhocal', 'Proverb')}
            </h4>
            <blockquote className="text-gold-400/80 italic text-sm leading-relaxed border-l-2 border-gold-500/30 pl-4">
              {t(
                '"Ní neart go cur le chéile."',
                '"There is no strength without unity."'
              )}
            </blockquote>
            <p className="text-foreground/30 text-xs mt-2">
              {t('— Seanfhocal Gaeilge', '— Irish Proverb')}
            </p>
          </div>
        </div>

        <div className="border-t border-navy-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-foreground/30 text-sm">
            © 2026 {t('Turasóireacht Bhaile Átha Cliath', 'Dublin Tourism')}. {t('Gach ceart ar cosaint.', 'All rights reserved.')}
          </p>
          <p className="text-foreground/30 text-sm flex items-center gap-1">
            {t('Déanta le', 'Made with')}
            <Heart className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
            {t('in Éirinn', 'in Ireland')}
          </p>
        </div>
      </div>
    </footer>
  );
}
