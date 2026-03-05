import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const packages = [
  {
    name: "الباقة الفضية",
    duration: "5 أيام / 4 ليالي",
    city: "موسكو",
    price: "3,500",
    features: [
      "إقامة في فندق 4 نجوم",
      "استقبال وتوديع من المطار",
      "جولة سياحية يومية مع مرشد عربي",
      "وجبة إفطار يومية",
      "بطاقة مواصلات",
      "شريحة اتصال محلية",
    ],
    featured: false,
  },
  {
    name: "الباقة الذهبية",
    duration: "7 أيام / 6 ليالي",
    city: "موسكو + سانت بطرسبورغ",
    price: "6,200",
    features: [
      "إقامة في فنادق 5 نجوم",
      "استقبال وتوديع VIP من المطار",
      "جولات سياحية خاصة مع مرشد عربي",
      "وجبتي إفطار وعشاء يومياً",
      "قطار سريع بين المدينتين",
      "تذاكر دخول جميع المعالم",
      "سيارة خاصة مع سائق",
      "شريحة اتصال محلية",
    ],
    featured: true,
  },
  {
    name: "الباقة البلاتينية",
    duration: "10 أيام / 9 ليالي",
    city: "موسكو + سانت بطرسبورغ + قازان",
    price: "9,800",
    features: [
      "إقامة في أجنحة فنادق 5 نجوم",
      "استقبال وتوديع VIP مع ليموزين",
      "جولات سياحية خاصة وحصرية",
      "جميع الوجبات في مطاعم حلال راقية",
      "رحلات داخلية بين المدن",
      "تذاكر دخول جميع المعالم والعروض",
      "سيارة فاخرة مع سائق خاص",
      "مساعد شخصي طوال الرحلة",
    ],
    featured: false,
  },
]

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-wider">باقاتنا السياحية</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4 text-balance">
            اختر باقتك المثالية
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            باقات سياحية مصممة بعناية لتناسب جميع الأذواق والميزانيات
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl p-8 ${
                pkg.featured
                  ? "bg-primary text-primary-foreground shadow-2xl scale-[1.02] border-2 border-accent"
                  : "bg-card border border-border"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full">
                  الأكثر طلباً
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold mb-1">{pkg.name}</h3>
                <p className={`text-sm ${pkg.featured ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                  {pkg.duration} - {pkg.city}
                </p>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-serif text-accent">{pkg.price}</span>
                  <span className={`text-sm ${pkg.featured ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                    ر.س / للشخص
                  </span>
                </div>
              </div>
              <ul className="flex flex-col gap-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`h-5 w-5 shrink-0 mt-0.5 ${pkg.featured ? "text-accent" : "text-accent"}`} />
                    <span className={`text-sm ${pkg.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full font-semibold ${
                  pkg.featured
                    ? "bg-accent text-accent-foreground hover:bg-gold-light"
                    : "bg-primary text-primary-foreground hover:bg-navy-light"
                }`}
                size="lg"
              >
                احجز الآن
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
