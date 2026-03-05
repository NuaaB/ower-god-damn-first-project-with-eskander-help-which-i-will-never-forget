import {
  Hotel,
  Plane,
  Car,
  Map,
  FileCheck,
  Utensils,
  ShoppingBag,
  HeartPulse,
} from "lucide-react"

const services = [
  {
    icon: Hotel,
    title: "حجز الفنادق",
    description: "نوفر لكم أفضل الفنادق بمختلف الفئات، من فنادق 3 نجوم إلى فنادق 5 نجوم الفاخرة في جميع المدن الروسية.",
  },
  {
    icon: Plane,
    title: "استقبال المطار",
    description: "خدمة استقبال وتوصيل VIP من وإلى المطار بسيارات فاخرة مع سائقين يتحدثون العربية.",
  },
  {
    icon: Map,
    title: "جولات سياحية",
    description: "جولات مصممة خصيصاً لاكتشاف أبرز المعالم السياحية مع مرشدين سياحيين يتحدثون العربية.",
  },
  {
    icon: FileCheck,
    title: "خدمات التأشيرة",
    description: "نساعدكم في إجراءات الحصول على التأشيرة الروسية بسهولة وسرعة مع متابعة كاملة للطلب.",
  },
  {
    icon: Car,
    title: "تأجير السيارات",
    description: "أسطول من السيارات الفاخرة والعائلية مع أو بدون سائق لتنقلاتكم داخل المدن الروسية.",
  },
  {
    icon: Utensils,
    title: "مطاعم حلال",
    description: "دليل شامل لأفضل المطاعم الحلال والعربية في روسيا مع حجوزات مسبقة في أرقى المطاعم.",
  },
  {
    icon: ShoppingBag,
    title: "رحلات تسوق",
    description: "جولات تسوق منظمة في أشهر مراكز التسوق والأسواق التقليدية الروسية مع مرافق خاص.",
  },
  {
    icon: HeartPulse,
    title: "السياحة العلاجية",
    description: "برامج سياحة علاجية متكاملة تشمل الفحوصات الطبية والعلاج في أفضل المستشفيات الروسية.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-wider">ماذا نقدم لكم</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4 text-balance">
            خدماتنا المتكاملة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            نوفر لكم مجموعة شاملة من الخدمات السياحية لضمان رحلة مريحة وممتعة في روسيا
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-6 bg-card rounded-xl border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <service.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
