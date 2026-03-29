import { useLang } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function ContactSection() {
  const { t } = useLang();
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(
        t('Go raibh maith agat! Gheobhaimid ar ais chugat go luath.', 'Thank you! We\'ll get back to you soon.')
      );
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="teagmhail" className="py-20 sm:py-28 bg-navy-900 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('Scríobh Chugainn', 'Get in Touch')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            {t('Déan Teagmháil Linn', 'Contact Us')}
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            {t(
              'An bhfuil ceist agat? Táimid anseo chun cabhrú leat do thuras go Baile Átha Cliath a phleanáil.',
              'Have a question? We\'re here to help you plan your trip to Dublin.'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="relative rounded-2xl overflow-hidden mb-8">
              <img
                src="https://img.vibestack.site/s/dublin%20oconnell%20bridge%20sunset/600/300"
                alt={t('Droichead Uí Chonaill', "O'Connell Bridge")}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 rounded-full p-2.5 shrink-0">
                  <MapPin className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {t('Seoladh', 'Address')}
                  </h4>
                  <p className="text-foreground/60 text-sm">
                    {t(
                      'Oifig Turasóireachta Bhaile Átha Cliath\n25 Sráid Suffolk, Baile Átha Cliath 2',
                      'Dublin Tourism Office\n25 Suffolk Street, Dublin 2'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 rounded-full p-2.5 shrink-0">
                  <Phone className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {t('Guthán', 'Phone')}
                  </h4>
                  <p className="text-foreground/60 text-sm">+353 1 605 7700</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 rounded-full p-2.5 shrink-0">
                  <Mail className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {t('Ríomhphost', 'Email')}
                  </h4>
                  <p className="text-foreground/60 text-sm">failte@visitdublin.ie</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 rounded-full p-2.5 shrink-0">
                  <Clock className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {t('Uaireanta Oscailte', 'Opening Hours')}
                  </h4>
                  <p className="text-foreground/60 text-sm">
                    {t('Luan – Satharn: 09:00 – 17:30\nDomhnach: 10:30 – 15:00', 'Mon – Sat: 09:00 – 17:30\nSunday: 10:30 – 15:00')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card className="bg-navy-800/50 border-navy-600/30">
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground/80">
                        {t('Ainm', 'Name')}
                      </Label>
                      <Input
                        id="name"
                        required
                        placeholder={t('D\'ainm iomlán', 'Your full name')}
                        className="bg-navy-700/50 border-navy-600/30 focus:border-gold-500/50 text-foreground placeholder:text-foreground/30"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground/80">
                        {t('Ríomhphost', 'Email')}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder={t('do@ríomhphost.ie', 'your@email.com')}
                        className="bg-navy-700/50 border-navy-600/30 focus:border-gold-500/50 text-foreground placeholder:text-foreground/30"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-foreground/80">
                      {t('Ábhar', 'Subject')}
                    </Label>
                    <Input
                      id="subject"
                      required
                      placeholder={t('Cén ábhar atá i gceist?', 'What is your query about?')}
                      className="bg-navy-700/50 border-navy-600/30 focus:border-gold-500/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground/80">
                      {t('Teachtaireacht', 'Message')}
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      placeholder={t('Scríobh do theachtaireacht anseo...', 'Write your message here...')}
                      className="bg-navy-700/50 border-navy-600/30 focus:border-gold-500/50 text-foreground placeholder:text-foreground/30 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold py-6 rounded-xl text-base"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full"
                        />
                        {t('Á Sheoladh...', 'Sending...')}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        {t('Seol Teachtaireacht', 'Send Message')}
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
