import { useLang } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Users, Calendar, MapPin, Heart } from 'lucide-react';

const stats = [
  { icon: Calendar, ga: '1,000+ Bliain', en: '1,000+ Years', labelGa: 'de Stair', labelEn: 'of History' },
  { icon: Users, ga: '1.4 Milliún', en: '1.4 Million', labelGa: 'Daonra', labelEn: 'Population' },
  { icon: MapPin, ga: '700+', en: '700+', labelGa: 'Tithe Tábhairne', labelEn: 'Pubs' },
  { icon: Heart, ga: '#1', en: '#1', labelGa: 'Fáilteachas', labelEn: 'Friendliest City' },
];

export default function DiscoverSection() {
  const { t } = useLang();

  return (
    <section id="faigh-amach" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-800" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('Eolas', 'Discover')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            {t('Faigh Amach faoi Bhaile Átha Cliath', 'Discover Dublin')}
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://img.vibestack.site/s/dublin%20colorful%20georgian%20doors/600/400"
                alt={t('Doirse Seoirseacha Bhaile Átha Cliath', 'Georgian Doors of Dublin')}
                className="w-full h-80 sm:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gold-400">
              {t('Cathair le Scéal', 'A City with a Story')}
            </h3>
            <p className="text-foreground/70 text-lg leading-relaxed">
              {t(
                'Bunaíodh Baile Átha Cliath ag na Lochlannaigh sa 9ú haois, agus ó shin i leith tá sé ina lárionad cultúir, litríochta agus ceoil. Is cathair í atá lán le fuinneamh, le stair bheo, agus le daoine cairdiúla a chuireann fáilte romhat i gcónaí.',
                'Founded by the Vikings in the 9th century, Dublin has since become a centre of culture, literature, and music. It\'s a city brimming with energy, living history, and friendly people who always welcome you with open arms.'
              )}
            </p>
            <p className="text-foreground/70 text-lg leading-relaxed">
              {t(
                'Tá ceithre buaiteoirí Dhuais Nobel na Litríochta ag an gcathair seo — Yeats, Shaw, Beckett agus Heaney. Siúil trí shráideanna a spreag Joyce, Wilde agus Behan, agus bain taitneamh as cathair atá fós ag fás agus ag athrú.',
                'This city boasts four Nobel Prize winners in Literature — Yeats, Shaw, Beckett, and Heaney. Walk through streets that inspired Joyce, Wilde, and Behan, and enjoy a city that continues to grow and evolve.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['UNESCO', t('Litríocht', 'Literature'), t('Ceol Traidisiúnta', 'Traditional Music'), 'Viking Heritage'].map((tag) => (
                <span
                  key={tag}
                  className="bg-gold-500/10 border border-gold-500/20 text-gold-400 text-sm px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Second Content Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h3 className="text-3xl font-bold text-gold-400">
              {t('Cultúr Beo Beathach', 'A Living, Breathing Culture')}
            </h3>
            <p className="text-foreground/70 text-lg leading-relaxed">
              {t(
                'Is cathair dhátheangach í Baile Átha Cliath, áit a bhfuil an Ghaeilge agus an Béarla le cloisteáil ar na sráideanna. Tá an teanga Ghaeilge mar chuid lárnach d\'fhéiniúlacht na cathrach, ó ainmneacha na sráideanna go dtí na hamhráin sna tithe tábhairne.',
                'Dublin is a bilingual city where both Irish and English can be heard on the streets. The Irish language is a central part of the city\'s identity, from street names to songs in the pubs.'
              )}
            </p>
            <p className="text-foreground/70 text-lg leading-relaxed">
              {t(
                'Gach oíche, tá ceol traidisiúnta beo le cloisteáil i dtithe tábhairne ar fud na cathrach. Tá an craic — an comhrá, an gáire, an ceol — mar chuid de DNA na háite seo.',
                'Every night, live traditional music fills pubs across the city. The craic — the conversation, the laughter, the music — is part of this place\'s DNA.'
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://img.vibestack.site/s/dublin%20temple%20bar%20street/600/400"
                alt={t('Ceathrú an Teampaill', 'Temple Bar Quarter')}
                className="w-full h-80 sm:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.en}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center bg-navy-700/30 border border-navy-600/30 rounded-2xl p-6 hover:border-gold-500/20 transition-colors"
            >
              <stat.icon className="w-8 h-8 text-gold-500 mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-bold text-gold-400 mb-1">
                {t(stat.ga, stat.en)}
              </div>
              <div className="text-foreground/50 text-sm">
                {t(stat.labelGa, stat.labelEn)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
