import { Phone, Mail, MapPin } from "lucide-react"

const footerLinks = {
  services: [
    "حجز الفنادق",
    "استقبال المطار",
    "جولات سياحية",
    "خدمات التأشيرة",
    "تأجير السيارات",
    "مطاعم حلال",
    "رحلات تسوق",
    "السياحة العلاجية",
  ],
  destinations: [
    "موسكو",
    "سانت بطرسبورغ",
    "قازان",
    "سوتشي",
    "نوفوسيبيرسك",
    "يكاترينبورغ",
  ],
  company: [
    "من نحن",
    "باقاتنا السياحية",
    "آراء العملاء",
    "الأسئلة الشائعة",
    "سياسة الخصوصية",
    "الشروط والأحكام",
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <span className="font-serif text-3xl font-bold text-primary-foreground">الملكي</span>
              <div className="text-xs tracking-[0.3em] text-accent font-semibold uppercase mt-1">ALMALAKY</div>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
              بوابتكم لاكتشاف روسيا. نقدم خدمات سياحية متكاملة وفاخرة
              لضيوفنا من دول الخليج العربي.
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:+79001234567" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" />
                <span dir="ltr">+7 900 123 4567</span>
              </a>
              <a href="mailto:info@almalaky.ru" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                <Mail className="h-4 w-4" />
                <span dir="ltr">info@almalaky.ru</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4" />
                <span>موسكو، روسيا</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-6">خدماتنا</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a href="#services" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-6">الوجهات</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.destinations.map((link) => (
                <li key={link}>
                  <a href="#destinations" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-6">الشركة</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#about" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/40">
            {'جميع الحقوق محفوظة'} &copy; {new Date().getFullYear()} {'شركة الملكي للسياحة'}
          </p>
          <p className="text-sm text-primary-foreground/40">
            {'صُنع بحب في موسكو'}
          </p>
        </div>
      </div>
    </footer>
  )
}
