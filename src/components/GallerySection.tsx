import { useLang } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const photos = [
  { query: 'dublin%20spire%20oconnell%20street', ga: 'An Bior, Sráid Uí Chonaill', en: 'The Spire, O\'Connell Street', wide: true },
  { query: 'dublin%20st%20stephens%20green', ga: 'Faiche Stiabhn', en: 'St. Stephen\'s Green', wide: false },
  { query: 'dublin%20samuel%20beckett%20bridge', ga: 'Droichead Samuel Beckett', en: 'Samuel Beckett Bridge', wide: false },
  { query: 'dublin%20grafton%20street%20shopping', ga: 'Sráid Grafton', en: 'Grafton Street', wide: false },
  { query: 'dublin%20custom%20house%20liffey', ga: 'Teach an Chustaim', en: 'The Custom House', wide: true },
  { query: 'howth%20cliff%20walk%20dublin', ga: 'Siúlóid Aille Binn Éadair', en: 'Howth Cliff Walk', wide: false },
  { query: 'dublin%20phoenix%20park%20deer', ga: 'Fia i bPáirc an Fhionnuisce', en: 'Deer in Phoenix Park', wide: false },
  { query: 'dublin%20christ%20church%20cathedral', ga: 'Ardeaglais Chríost', en: 'Christ Church Cathedral', wide: true },
];

export default function GallerySection() {
  const { t } = useLang();
  const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null);

  return (
    <section id="gailearai" className="py-20 sm:py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('Grianghraif', 'Photos')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            {t('Gailearaí Grianghraf', 'Photo Gallery')}
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            {t(
              'Radharcí áille ó gach cearn den chathair.',
              'Beautiful views from every corner of the city.'
            )}
          </p>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.query}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                photo.wide ? 'sm:col-span-2' : ''
              }`}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={`https://img.vibestack.site/s/${photo.query}/${photo.wide ? '800' : '600'}/400`}
                alt={t(photo.ga, photo.en)}
                className="w-full h-64 sm:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-foreground font-semibold text-lg">
                  {t(photo.ga, photo.en)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl bg-navy-900/95 border-navy-600/30 p-2">
          {selectedPhoto && (
            <div className="relative">
              <img
                src={`https://img.vibestack.site/s/${selectedPhoto.query}/1200/800`}
                alt={t(selectedPhoto.ga, selectedPhoto.en)}
                className="w-full rounded-lg"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy-900/90 to-transparent rounded-b-lg">
                <p className="text-foreground font-semibold text-xl">
                  {t(selectedPhoto.ga, selectedPhoto.en)}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
