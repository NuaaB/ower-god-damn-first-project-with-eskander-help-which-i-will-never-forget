"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-moscow.jpg"
          alt="الساحة الحمراء في موسكو"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/90 via-[#1a1a2e]/50 to-[#1a1a2e]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center pt-20">
        {/* Decorative Line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-accent" />
          <span className="text-accent text-sm font-semibold tracking-wider">بوابتك لاكتشاف روسيا</span>
          <div className="h-px w-16 bg-accent" />
        </div>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6 text-balance">
          اكتشف سحر روسيا
          <br />
          <span className="text-accent">مع الملكي</span>
        </h1>

        <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          نقدم لكم تجربة سياحية فاخرة ومتكاملة في أجمل المدن الروسية.
          من حجز الفنادق إلى الجولات الخاصة، نحن نهتم بكل التفاصيل.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-gold-light font-semibold text-base px-8 py-6"
          >
            استكشف خدماتنا
            <ChevronLeft className="h-5 w-5 mr-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-cream/30 text-cream hover:bg-cream/10 font-semibold text-base px-8 py-6"
          >
            تواصل معنا
          </Button>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent font-serif">+5000</div>
            <div className="text-cream/60 text-sm mt-1">عميل سعيد</div>
          </div>
          <div className="text-center border-x border-cream/20 px-4">
            <div className="text-3xl md:text-4xl font-bold text-accent font-serif">+15</div>
            <div className="text-cream/60 text-sm mt-1">مدينة روسية</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent font-serif">+8</div>
            <div className="text-cream/60 text-sm mt-1">سنوات خبرة</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-cream/50 text-xs">اكتشف المزيد</span>
        <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-accent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
