import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "عبدالله المنصوري",
    country: "الإمارات العربية المتحدة",
    text: "تجربة رائعة بكل المقاييس! من استقبال المطار إلى الجولات السياحية، كل شيء كان منظماً بشكل احترافي. شكراً لفريق الملكي على هذه الرحلة المميزة.",
    rating: 5,
  },
  {
    name: "محمد العتيبي",
    country: "المملكة العربية السعودية",
    text: "زرنا موسكو وسانت بطرسبورغ مع العائلة وكانت تجربة لا تُنسى. المرشد السياحي العربي كان ممتازاً والفنادق اختيارات موفقة جداً. ننصح الجميع بالتعامل مع الملكي.",
    rating: 5,
  },
  {
    name: "فاطمة الكويتي",
    country: "دولة الكويت",
    text: "خدمة التأشيرة كانت سريعة وسهلة جداً. الفريق ساعدنا في كل الإجراءات وكان التواصل ممتازاً. الجولة في قازان كانت من أجمل التجارب التي مررنا بها.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-wider">آراء عملائنا</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary-foreground mb-4 text-balance">
            ماذا يقول عملاؤنا
          </h2>
          <p className="text-primary-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed">
            نفخر بثقة آلاف العملاء من دول الخليج العربي الذين اختاروا الملكي لتنظيم رحلاتهم إلى روسيا
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-8"
            >
              <Quote className="h-8 w-8 text-accent/40 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-primary-foreground/80 leading-relaxed mb-6 text-sm">
                {testimonial.text}
              </p>
              <div className="border-t border-primary-foreground/10 pt-4">
                <div className="font-semibold text-primary-foreground">{testimonial.name}</div>
                <div className="text-primary-foreground/50 text-sm">{testimonial.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
