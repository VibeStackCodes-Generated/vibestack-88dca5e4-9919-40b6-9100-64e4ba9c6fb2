import { useLang } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Star, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

const pointsOfInterest = [
  {
    id: 1,
    ga: 'Leabharlann Choláiste na Tríonóide',
    en: 'Trinity College Library',
    catGa: 'Stair',
    catEn: 'History',
    descGa: 'Leabharlann stairiúil le Leabhar Cheanannais, ceann de na lámhscríbhinní is cáiliúla ar domhan.',
    descEn: 'Historic library home to the Book of Kells, one of the world\'s most famous manuscripts.',
    hours: '09:30 – 17:00',
    rating: 4.8,
    top: '38%',
    left: '52%',
  },
  {
    id: 2,
    ga: 'Storehouse Guinness',
    en: 'Guinness Storehouse',
    catGa: 'Bia & Deoch',
    catEn: 'Food & Drink',
    descGa: 'Taithigh stair an Guinness agus bain taitneamh as pionta sa Gravity Bar le radharc panoramach.',
    descEn: 'Experience the history of Guinness and enjoy a pint in the Gravity Bar with panoramic views.',
    hours: '10:00 – 19:00',
    rating: 4.6,
    top: '52%',
    left: '28%',
  },
  {
    id: 3,
    ga: 'Ceathrú an Teampaill',
    en: 'Temple Bar',
    catGa: 'Ceol & Craic',
    catEn: 'Music & Craic',
    descGa: 'Ceathrú chultúrtha le tithe tábhairne, ceol beo, agus atmasféar iontach.',
    descEn: 'Cultural quarter with pubs, live music, and incredible atmosphere.',
    hours: 'Oscailte i gcónaí',
    rating: 4.5,
    top: '44%',
    left: '48%',
  },
  {
    id: 4,
    ga: 'Gaol Chill Mhaighneann',
    en: 'Kilmainham Gaol',
    catGa: 'Stair',
    catEn: 'History',
    descGa: 'Príosún stairiúil a bhfuil báint aige le stair neamhspleáchais na hÉireann.',
    descEn: 'Historic prison linked to Ireland\'s struggle for independence.',
    hours: '09:00 – 18:00',
    rating: 4.9,
    top: '50%',
    left: '18%',
  },
  {
    id: 5,
    ga: 'Páirc an Fhionnuisce',
    en: 'Phoenix Park',
    catGa: 'Nádúr',
    catEn: 'Nature',
    descGa: 'Ceann de na páirceanna cathrach is mó san Eoraip, le fia agus gáirdiní áille.',
    descEn: 'One of Europe\'s largest urban parks, with deer and beautiful gardens.',
    hours: '24 uair',
    rating: 4.7,
    top: '30%',
    left: '12%',
  },
  {
    id: 6,
    ga: 'Faiche Stiabhna',
    en: 'St. Stephen\'s Green',
    catGa: 'Nádúr',
    catEn: 'Nature',
    descGa: 'Páirc álainn i gcroílár na cathrach, foirfe le haghaidh siúlóide.',
    descEn: 'Beautiful park in the heart of the city, perfect for a stroll.',
    hours: '07:30 – dúl faoi na gréine',
    rating: 4.6,
    top: '50%',
    left: '55%',
  },
];

export default function MapSection() {
  const { t } = useLang();
  const [selected, setSelected] = useState<typeof pointsOfInterest[0] | null>(null);

  return (
    <section id="learscail" className="py-20 sm:py-28 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('Pointií Spéise', 'Points of Interest')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            {t('Léarscáil na Cathrach', 'City Map')}
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            {t(
              'Aimsigh na háiteanna is fearr le cuairt a thabhairt orthu i mBaile Átha Cliath.',
              'Find the best places to visit in Dublin.'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative bg-navy-700/50 rounded-2xl overflow-hidden border border-navy-600/30 min-h-[400px] sm:min-h-[500px]"
          >
            <img
              src="https://img.vibestack.site/s/dublin%20aerial%20city%20view/1000/600"
              alt={t('Radharc ón aer ar Bhaile Átha Cliath', 'Aerial view of Dublin')}
              className="w-full h-full object-cover absolute inset-0 opacity-30"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-navy-900/40" />

            {/* Map Pins */}
            {pointsOfInterest.map((poi) => (
              <motion.button
                key={poi.id}
                className={`absolute z-10 group ${
                  selected?.id === poi.id ? 'z-20' : ''
                }`}
                style={{ top: poi.top, left: poi.left }}
                onClick={() => setSelected(selected?.id === poi.id ? null : poi)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                  selected?.id === poi.id
                    ? 'bg-gold-500 shadow-lg shadow-gold-500/40'
                    : 'bg-gold-500/80 hover:bg-gold-500 shadow-md shadow-gold-500/20'
                }`}>
                  <MapPin className="w-5 h-5 text-navy-900" />
                  {selected?.id === poi.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-navy-900"
                    />
                  )}
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-foreground/70 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {t(poi.ga, poi.en)}
                </span>
              </motion.button>
            ))}

            {/* Map Legend */}
            <div className="absolute bottom-4 left-4 bg-navy-900/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-foreground/60">
              <MapPin className="w-3 h-3 text-gold-500 inline mr-1" />
              {t('Cliceáil ar phoinnte le tuilleadh eolais', 'Click pins for more info')}
            </div>
          </motion.div>

          {/* POI List / Detail */}
          <div className="space-y-3">
            {selected ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={selected.id}
              >
                <Card className="bg-navy-700/50 border-gold-500/20">
                  <CardContent className="p-6">
                    <Badge className="bg-gold-500/10 text-gold-400 border-gold-500/20 mb-3">
                      {t(selected.catGa, selected.catEn)}
                    </Badge>
                    <h3 className="text-xl font-bold text-gold-400 mb-2">
                      {t(selected.ga, selected.en)}
                    </h3>
                    <p className="text-foreground/60 mb-4 leading-relaxed">
                      {t(selected.descGa, selected.descEn)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-foreground/50">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {selected.hours}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-gold-500" />
                        {selected.rating}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : null}

            {pointsOfInterest.map((poi) => (
              <motion.button
                key={poi.id}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  selected?.id === poi.id
                    ? 'bg-gold-500/10 border border-gold-500/30'
                    : 'bg-navy-700/30 border border-navy-600/20 hover:bg-navy-700/50 hover:border-gold-500/10'
                }`}
                onClick={() => setSelected(poi)}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <MapPin className={`w-4 h-4 shrink-0 ${
                    selected?.id === poi.id ? 'text-gold-500' : 'text-foreground/40'
                  }`} />
                  <div>
                    <p className={`font-medium text-sm ${
                      selected?.id === poi.id ? 'text-gold-400' : 'text-foreground/80'
                    }`}>
                      {t(poi.ga, poi.en)}
                    </p>
                    <p className="text-xs text-foreground/40">
                      {t(poi.catGa, poi.catEn)}
                    </p>
                  </div>
                  <Star className="w-3 h-3 text-gold-500/60 ml-auto" />
                  <span className="text-xs text-foreground/40">{poi.rating}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
