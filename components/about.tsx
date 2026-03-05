import { Shield, Award, Users, Clock } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "موثوقية تامة",
    description: "شركة مرخصة ومعتمدة رسمياً في روسيا مع سجل حافل بالتميز.",
  },
  {
    icon: Users,
    title: "فريق عربي",
    description: "فريق متكامل يتحدث العربية لخدمتكم في جميع مراحل الرحلة.",
  },
  {
    icon: Award,
    title: "خبرة واسعة",
    description: "أكثر من 8 سنوات من الخبرة في خدمة السياح من دول الخليج العربي.",
  },
  {
    icon: Clock,
    title: "دعم متواصل",
    description: "خدمة عملاء متاحة على مدار الساعة طوال فترة إقامتكم في روسيا.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent text-sm font-semibold tracking-wider">من نحن</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              شريككم الموثوق
              <br />
              <span className="text-accent">في رحلتكم إلى روسيا</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              شركة الملكي للسياحة تأسست بهدف تقديم تجربة سياحية فريدة واستثنائية
              للزوار القادمين من دول الخليج العربي إلى روسيا. نحن نفهم احتياجاتكم
              ونحرص على توفير أعلى معايير الراحة والضيافة.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              من لحظة وصولكم إلى المطار وحتى مغادرتكم، نهتم بكل تفصيلة لنضمن لكم
              رحلة لا تُنسى. فريقنا المحترف يتحدث العربية ويعمل على مدار الساعة
              لتلبية جميع احتياجاتكم.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Composition */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
              <img
                src="/images/st-petersburg.jpg"
                alt="سانت بطرسبورغ - متحف الهيرميتاج"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f3460]/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-xl p-6 border border-border max-w-[240px]">
              <div className="text-4xl font-bold text-accent font-serif mb-1">+5000</div>
              <div className="text-sm text-muted-foreground">عميل من دول الخليج العربي وثقوا بنا</div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-accent/30 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
