import { useLang } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-black text-gold-500 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {t('Leathanach Gan Aimsiú', 'Page Not Found')}
        </h2>
        <p className="text-foreground/60 mb-8 max-w-md mx-auto">
          {t(
            'Tá brón orainn, ní féidir linn an leathanach seo a aimsiú. Téigh ar ais go dtí an leathanach baile.',
            "Sorry, we can't find this page. Head back to the homepage."
          )}
        </p>
        <Button asChild className="bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold rounded-full px-6">
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            {t('Ar Ais Abhaile', 'Back Home')}
          </Link>
        </Button>
      </div>
    </div>
  );
}
