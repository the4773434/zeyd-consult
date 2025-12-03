import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  Shield,
  Users,
  FileText,
  TrendingUp,
  Calculator,
  RefreshCw,
  BarChart3,
  MessageSquare,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Menu,
  X,
} from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const services = [
    {
      icon: Calculator,
      title: "To'liq buxgalteriya outsourcing",
      items: [
        'Kundalik hisobotlar',
        'Bank va kassalar',
        'Hisob-fakturalar',
        'Soliq hisobotlari',
        'Xodimlar oyligi',
      ],
    },
    {
      icon: RefreshCw,
      title: 'Buxgalteriyani tiklash',
      items: [
        'Eski hujjatlarni qayta tiklash',
        "Noto'g'ri yuritilgan hisobotlarni to'g'rilash",
        'Soliq organlari bilan muammolarni hal qilish',
        'Jarimalarni aniqlash va optimallashtirish',
      ],
    },
    {
      icon: BarChart3,
      title: 'Soliq hisoboti va optimizatsiya',
      items: [
        'Oylik va chorak hisobotlar',
        'Soliq tekshiruvlariga tayyorlash',
        'Qonuniy soliq kamaytirish',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Konsalting',
      items: [
        'Biznesni moliyaviy tahlil qilish',
        "Noto'g'ri xarajatlarni aniqlash",
        "Rentabellikni oshirish bo'yicha strategiya",
      ],
    },
  ];

  const benefits = [
    { icon: Users, text: 'Tajribali buxgalterlar' },
    { icon: Shield, text: "To'liq tashqi outsourcing" },
    { icon: CheckCircle2, text: 'Maxfiylik kafolati' },
    { icon: FileText, text: "Qonunchilikka to'liq mos ish yuritish" },
    { icon: TrendingUp, text: 'Javobgarlik shartnoma asosida' },
  ];

  const pricingPlans = [
    {
      name: 'Yakka tartibdagi Tadbirkor',
      price: '500 000',
      features: [
        'Oylik hisobotlar',
        'Soliq hisoboti',
        'Konsultatsiya',
        "Telegram orqali qo'llab-quvvatlash",
      ],
    },
    {
      name: 'Kichik biznes',
      price: '1 000 000',
      features: [
        "To'liq buxgalteriya yuritish",
        'Bank va kassa operatsiyalari',
        'Xodimlar oyligi',
        'Chorak hisobotlar',
        "24/7 qo'llab-quvvatlash",
      ],
      featured: true,
    },
    {
      name: "O'rta biznes",
      price: 'Kelishilgan narxda',
      features: [
        'Individual yondashuv',
        'Maxsus buxgalter tayinlash',
        'Moliyaviy tahlil',
        'Strategik maslahat',
      ],
    },
  ];

  const testimonials = [
    {
      name: 'Aziz Rahimov',
      role: 'Restoran egasi',
      text: "Zeyd Consult bilan ishlashni boshlaganimdan keyin biznesga ko'proq e'tibor qaratish imkoniyati tug'ildi. Buxgalteriya masalalari endi meni bezovta qilmaydi.",
    },
    {
      name: 'Madina Karimova',
      role: 'Onlayn magazin asoschisi',
      text: "Oldingi buxgalterim tartibsiz hujjatlar qoldirib ketgan edi. Zeyd Consult hammasini tikladi va tartibga soldi. Ajoyib jamoa!",
    },
    {
      name: 'Sardor Aliyev',
      role: 'IT kompaniya direktori',
      text: "Professional yondashuv, tez javoblar va ishonchli xizmat. Zeyd Consult bilan ishlaganimizdan mamnunmiz.",
    },
  ];

  const faqs = [
    {
      question: 'Outsourcing xizmati qanday ishlaydi?',
      answer:
        "Siz biz bilan shartnoma tuzsangiz, bizning buxgalterlarimiz sizning kompaniyangizning to'liq buxgalteriya hisobini yuritadi. Siz faqat kerakli hujjatlarni bizga taqdim etasiz, qolgan ishlarni biz bajaramiz.",
    },
    {
      question: "Narxlar qanday hisoblanadi?",
      answer:
        "Narxlar biznesingiz hajmi, operatsiyalar soni va talab qilinadigan xizmatlar turiga qarab belgilanadi. Har bir mijoz uchun individual taklif tayyorlaymiz.",
    },
    {
      question: 'Buxgalteriyani tiklash qancha vaqt oladi?',
      answer:
        "Bu sizning hujjatlaringiz holatiga bog'liq. O'rtacha 2-4 hafta ichida buxgalteriyani to'liq tiklash va tartibga solish mumkin.",
    },
    {
      question: 'Maxfiylik kafolati bormi?',
      answer:
        "Ha, biz barcha mijozlarimiz bilan maxfiylik shartnomasi imzolaymiz va sizning moliyaviy ma'lumotlaringiz to'liq himoyalangan bo'ladi.",
    },
    {
      question: "Qanday qilib boshlash mumkin?",
      answer:
        "Bepul konsultatsiya uchun biz bilan bog'laning. Biz sizning biznesingizni tahlil qilamiz va eng yaxshi yechimni taklif etamiz.",
    },
  ];

  const navItems = [
    { label: 'Bosh sahifa', id: 'hero' },
    { label: 'Kompaniya haqida', id: 'about' },
    { label: 'Xizmatlar', id: 'services' },
    { label: 'Buxgalteriyani tiklash', id: 'restoration' },
    { label: 'Narxlar', id: 'pricing' },
    { label: 'Mijozlar fikri', id: 'testimonials' },
    { label: 'Savol-javob', id: 'faq' },
    { label: 'Aloqa', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">Zeyd Consult</span>
            </div>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button onClick={() => scrollToSection('contact')}>Bepul konsultatsiya</Button>
            </div>
          </div>

          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4 space-y-2"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button onClick={() => scrollToSection('contact')} className="w-full">
                Bepul konsultatsiya
              </Button>
            </motion.div>
          )}
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
                Professional xizmat
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                Zeyd Consult — biznesingiz uchun ishonchli buxgalteriya outsourcing hamkori
              </h1>
              <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
                Biz buxgalteriyani tiklaymiz, tartibga solamiz va doimiy yuritamiz
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Zeyd Consult — buxgalteriya hisobi, soliq hisobotlari, moliyaviy maslahat va
                hujjatlarni tiklash bo'yicha professional outsourcing xizmati. Siz biznesga
                e'tibor qarating, hisob-kitobni bizga ishonib topshiring.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => scrollToSection('contact')} className="text-lg">
                  Bepul konsultatsiya
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection('services')}
                  className="text-lg"
                >
                  Xizmatlar bilan tanishish
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/hero.png"
                alt="Zeyd Consult - Professional accounting services"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <img
                src="/team.png"
                alt="Zeyd Consult team"
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>

            <AnimatedSection>
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
                Kompaniya haqida
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
                Zeyd Consult — bu ishonch, aniqlik va tartib
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Biz buxgalteriya outsourcing xizmatlariga ixtisoslashgan professional konsalting
                kompaniyamiz. Biz tadbirkorlar, kichik va o'rta biznes uchun moliyaviy tartib,
                soliq xavfsizligi va to'liq hujjatlar yuritilishini ta'minlaymiz.
              </p>

              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border"
                  >
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="text-lg font-medium text-foreground">{benefit.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">Xizmatlar</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
              Bizning xizmatlarimiz
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Professional buxgalteriya xizmatlarining to'liq spektri sizning biznesingiz uchun
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <AnimatedSection key={index}>
                <Card className="h-full hover:shadow-xl transition-shadow border-2 hover:border-primary">
                  <CardHeader>
                    <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
                      <service.icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="relative">
            <img
              src="/services.png"
              alt="Zeyd Consult services"
              className="rounded-2xl shadow-xl w-full max-w-4xl mx-auto"
            />
          </AnimatedSection>
        </div>
      </section>

      <section id="restoration" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <Badge className="mb-4 bg-orange-100 text-orange-700 hover:bg-orange-200">
                Buxgalteriyani tiklash
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
                Agar sizning:
              </h2>

              <div className="space-y-4 mb-8">
                {[
                  "Hisobotlaringiz noto'g'ri topshirilgan bo'lsa",
                  'Soliqdan qarzdorlik chiqib ketsa',
                  "Oldingi buxgalteringiz tartibsiz ish qoldirib ketgan bo'lsa",
                ].map((problem, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-background rounded-lg border border-border">
                    <X className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-muted-foreground">{problem}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-blue-50 rounded-xl border-2 border-blue-200 mb-8">
                <p className="text-xl font-bold text-blue-900 mb-4">
                  Zeyd Consult sizning buxgalteriyangizni NOL dan tiklab beradi.
                </p>
                <p className="text-blue-800">
                  Bizning mutaxassislarimiz eng murakkab vaziyatlarni ham hal qilishadi
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground mb-4">Biz nima qilamiz:</h3>
                {[
                  "Arxiv hujjatlarni qayta ko'rib chiqamiz",
                  "Elektron hisobotlarni to'g'rilaymiz",
                  'Soliq jarimalarini qonuniy kamaytiramiz',
                  "To'liq tartibli balans yaratamiz",
                ].map((action, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-muted-foreground">{action}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <img
                src="/consultation.png"
                alt="Buxgalteriyani tiklash"
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">Narxlar</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
              Shaffof narxlar
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Sizning biznesingiz uchun qulay tarifni tanlang
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <AnimatedSection key={index}>
                <Card
                  className={`h-full ${
                    plan.featured
                      ? 'border-2 border-primary shadow-xl scale-105'
                      : 'border border-border'
                  }`}
                >
                  <CardHeader>
                    {plan.featured && (
                      <Badge className="mb-2 w-fit bg-blue-600 text-white">
                        Eng ommabop
                      </Badge>
                    )}
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-3xl font-bold text-foreground mt-4">
                      {plan.price}
                      {plan.price !== 'Kelishilgan narxda' && (
                        <span className="text-lg font-normal text-muted-foreground"> so'm/oy</span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.featured ? 'default' : 'outline'}
                      onClick={() => scrollToSection('contact')}
                    >
                      Tanlash
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-blue-50 border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">
                  Buxgalteriyani tiklash
                </CardTitle>
                <CardDescription className="text-blue-700 text-lg">
                  Individual baholanadi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-blue-800 mb-4">
                  Har bir holat noyob. Biz sizning vaziyatingizni bepul tahlil qilamiz va aniq
                  narxni taqdim etamiz.
                </p>
                <Button onClick={() => scrollToSection('contact')} variant="default">
                  Bepul baholash uchun murojaat qiling
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
              Mijozlar fikri
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
              Mijozlarimiz biz haqida
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Bizning ishimizni yuqori baholaydigan mijozlar
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={index}>
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">&ldquo;{testimonial.text}&rdquo;</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <AnimatedSection className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
              Savol-javob
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
              Tez-tez beriladigan savollar
            </h2>
            <p className="text-lg text-muted-foreground">
              Sizni qiziqtirishi mumkin bo'lgan savollar
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <AnimatedSection key={index}>
                <Card className="overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full text-left p-6 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                      <ChevronDown
                        className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform ${
                          openFaq === index ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="py-20 px-4 bg-blue-600">
        <div className="container mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-white">
              Bugunoq bepul maslahat oling va buxgalteriyangizni ishonchli qo'llarga topshiring
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Bizning mutaxassislarimiz sizning biznesingiz uchun eng yaxshi yechimni topishga
              yordam beradi
            </p>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => scrollToSection('contact')}
              className="text-lg"
            >
              Hoziroq bog'laning
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">Aloqa</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
              Biz bilan bog'laning
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Savollaringiz bormi? Bepul konsultatsiya uchun murojaat qiling
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <AnimatedSection>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Xabar qoldiring</CardTitle>
                  <CardDescription>
                    Biz tez orada siz bilan bog'lanamiz
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Ismingiz"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="Telefon raqamingiz"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Email manzilingiz"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Xabaringiz"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      <Send className="h-4 w-4 mr-2" />
                      Xabar yuborish
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Aloqa ma'lumotlari</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Telefon</p>
                        <p className="text-muted-foreground">+998 XX XXX XX XX</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Telegram</p>
                        <p className="text-muted-foreground">@zeydconsult</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Email</p>
                        <p className="text-muted-foreground">info@zeydconsult.uz</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Manzil</p>
                        <p className="text-muted-foreground">Toshkent, O'zbekiston</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Ish vaqti</p>
                        <p className="text-muted-foreground">Dushanba–Shanba 09:00–18:00</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 bg-muted/30 border-t border-border">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">Zeyd Consult</span>
              </div>
              <p className="text-muted-foreground">
                Professional buxgalteriya outsourcing xizmati
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Xizmatlar</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Buxgalteriya outsourcing</li>
                <li>Buxgalteriyani tiklash</li>
                <li>Soliq hisoboti</li>
                <li>Konsalting</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Kompaniya</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <button onClick={() => scrollToSection('about')}>Biz haqimizda</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('pricing')}>Narxlar</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('testimonials')}>Mijozlar</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')}>Aloqa</button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Aloqa</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>+998 XX XXX XX XX</li>
                <li>info@zeydconsult.uz</li>
                <li>@zeydconsult</li>
                <li>Toshkent, O'zbekiston</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-muted-foreground">
            <p>&copy; 2024 Zeyd Consult. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
