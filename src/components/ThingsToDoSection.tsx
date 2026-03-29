import { useLang } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Landmark, UtensilsCrossed, Music, Footprints } from 'lucide-react';

const categories = [
  {
    icon: Landmark,
    ga: 'Stair & Cultúr',
    en: 'History & Culture',
    descGa: 'Ó Chaisleán Bhaile Átha Cliath go Cill Mhaighneann, tá scéalta na gcéadta bliain le fáil ar gach sráid.',
    descEn: 'From Dublin Castle to Kilmainham, centuries of stories await on every street.',
    image: 'dublin%20trinity%20college%20library/600/400',
    items: [
      { ga: 'Caisleán Bhaile Átha Cliath', en: 'Dublin Castle' },
      { ga: 'Leabharlann Choláiste na Tríonóide', en: 'Trinity College Library' },
      { ga: 'Gaol Chill Mhaighneann', en: 'Kilmainham Gaol' },
      { ga: 'Músaem Náisiúnta na hÉireann', en: 'National Museum of Ireland' },
    ],
  },
  {
    icon: UtensilsCrossed,
    ga: 'Bia & Deoch',
    en: 'Food & Drink',
    descGa: 'Blaiseadh den chuid is fearr — ó Storehouse Guinness go margaí bia áitiúla agus bialanna den scoth.',
    descEn: 'Taste the best — from the Guinness Storehouse to local food markets and world-class restaurants.',
    image: 'guinness%20storehouse%20dublin/600/400',
    items: [
      { ga: 'Storehouse Guinness', en: 'Guinness Storehouse' },
      { ga: 'Ceathrú an Teampaill', en: 'Temple Bar Quarter' },
      { ga: 'Margadh Bia Bhaile Átha Cliath', en: 'Dublin Food Market' },
      { ga: 'Seimléar Jameson', en: 'Jameson Distillery' },
    ],
  },
  {
    icon: Music,
    ga: 'Ceol & Craic',
    en: 'Music & Craic',
    descGa: 'Ceol traidisiúnta beo, tithe tábhairne le hatmasféar iontach, agus craic nach ndéanfaidh tú dearmad air.',
    descEn: 'Live traditional music, pubs with incredible atmosphere, and craic you\'ll never forget.',
    image: 'irish%20pub%20traditional%20music/600/400',
    items: [
      { ga: 'Seisiúin Cheoil Thraidisiúnta', en: 'Traditional Music Sessions' },
      { ga: 'Tithe Tábhairne Stairiúla', en: 'Historic Pubs' },
      { ga: 'Amharclann na Mainistreach', en: 'Abbey Theatre' },
      { ga: 'Ceolárais Náisiúnta', en: 'National Concert Hall' },
    ],
  },
  {
    icon: Footprints,
    ga: 'Siúlóidí & Taisteal',
    en: 'Walks & Travel',
    descGa: 'Siúil cois na Life, faigh amach faoi Bhá Bhaile Átha Cliath, nó téigh ar thuras treoraithe tríd an gcathair.',
    descEn: 'Walk along the Liffey, explore Dublin Bay, or take a guided tour through the city.',
    image: 'dublin%20liffey%20river%20walk/600/400',
    items: [
      { ga: 'Siúlóid na Life', en: 'Liffey Walk' },
      { ga: 'Bá Bhaile Átha Cliath', en: 'Dublin Bay' },
      { ga: 'Páirc an Fhionnuisce', en: 'Phoenix Park' },
      { ga: 'Cé Dhún Laoghaire', en: 'Dún Laoghaire Pier' },
    ],
  },
];

export default function ThingsToDoSection() {
  const { t } = useLang();

  return (
    <section id="rudai" className="py-20 sm:py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('Fiosraigh', 'Explore')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            {t('Rudaí le Déanamh', 'Things to Do')}
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            {t(
              'Tá rud éigin do gach duine i mBaile Átha Cliath — stair, bia, ceol nó eachtraíocht.',
              'Dublin has something for everyone — history, food, music, or adventure.'
            )}
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.en}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-navy-800 border-navy-600/30 overflow-hidden group hover:border-gold-500/30 transition-all duration-500 h-full">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={`https://img.vibestack.site/s/${cat.image}`}
                    alt={t(cat.ga, cat.en)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-800/30 to-transparent" />
                  <div className="absolute top-4 left-4 bg-gold-500/10 backdrop-blur-sm border border-gold-500/20 rounded-full p-2.5">
                    <cat.icon className="w-5 h-5 text-gold-500" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gold-400 mb-2">
                    {t(cat.ga, cat.en)}
                  </h3>
                  <p className="text-foreground/60 mb-4 leading-relaxed">
                    {t(cat.descGa, cat.descEn)}
                  </p>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item.en} className="flex items-center gap-2 text-foreground/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                        {t(item.ga, item.en)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
