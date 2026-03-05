"use client"

import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const destinations = [
  {
    name: "موسكو",
    nameEn: "Moscow",
    image: "/images/hero-moscow.jpg",
    description: "العاصمة الساحرة - الساحة الحمراء، الكرملين، مسرح البولشوي",
    highlights: ["الساحة الحمراء", "الكرملين", "مترو موسكو"],
  },
  {
    name: "سانت بطرسبورغ",
    nameEn: "St. Petersburg",
    image: "/images/st-petersburg.jpg",
    description: "مدينة القصور والمتاحف - الهيرميتاج، قصر بيترهوف، الليالي البيضاء",
    highlights: ["متحف الهيرميتاج", "قصر بيترهوف", "نهر نيفا"],
  },
  {
    name: "قازان",
    nameEn: "Kazan",
    image: "/images/kazan.jpg",
    description: "عاصمة تتارستان - مسجد قول شريف، كرملين قازان، ثقافة إسلامية غنية",
    highlights: ["مسجد قول شريف", "كرملين قازان", "المطبخ التتري"],
  },
  {
    name: "سوتشي",
    nameEn: "Sochi",
    image: "/images/sochi.jpg",
    description: "لؤلؤة البحر الأسود - شواطئ ساحرة، جبال القوقاز، منتجعات فاخرة",
    highlights: ["البحر الأسود", "جبال القوقاز", "الحديقة الأولمبية"],
  },
]

export function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-wider">وجهاتنا المميزة</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4 text-balance">
            أجمل المدن الروسية
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            اكتشفوا روعة المدن الروسية المتنوعة، من العاصمة موسكو إلى شواطئ سوتشي الساحرة
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.nameEn}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/90 via-[#1a1a2e]/30 to-transparent" />
              
              <div className="absolute bottom-0 right-0 left-0 p-6 md:p-8">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span className="text-accent text-sm font-medium">{dest.nameEn}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-2">{dest.name}</h3>
                <p className="text-cream/70 text-sm mb-4 max-w-md">{dest.description}</p>
                <div className="flex flex-wrap gap-2">
                  {dest.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs bg-cream/10 backdrop-blur-sm text-cream/90 px-3 py-1 rounded-full border border-cream/20"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-navy-light font-semibold px-8">
            عرض جميع الوجهات
          </Button>
        </div>
      </div>
    </section>
  )
}
