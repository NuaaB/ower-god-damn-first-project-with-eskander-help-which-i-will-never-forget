import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="py-20 bg-accent relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-80 h-80 border border-accent-foreground rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 border border-accent-foreground rounded-full" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-accent-foreground mb-4 text-balance">
          هل أنت مستعد لاكتشاف روسيا؟
        </h2>
        <p className="text-accent-foreground/70 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          دعنا نخطط لرحلتك المثالية. تواصل معنا اليوم واحصل على عرض سعر مخصص لك
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 font-semibold text-base px-8 py-6"
          >
            احجز رحلتك الآن
            <ChevronLeft className="h-5 w-5 mr-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10 font-semibold text-base px-8 py-6"
          >
            تحدث مع مستشار سياحي
          </Button>
        </div>
      </div>
    </section>
  )
}
