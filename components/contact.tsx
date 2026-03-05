"use client"

import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: Phone,
    label: "اتصل بنا",
    value: "+7 900 123 4567",
    subValue: "+966 50 123 4567",
    dir: "ltr" as const,
  },
  {
    icon: MessageCircle,
    label: "واتساب",
    value: "+7 900 123 4567",
    subValue: "متاح 24/7",
    dir: "ltr" as const,
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@almalaky.ru",
    subValue: "نرد خلال ساعة",
    dir: "ltr" as const,
  },
  {
    icon: MapPin,
    label: "العنوان",
    value: "موسكو، روسيا",
    subValue: "شارع تفيرسكايا 15",
    dir: "rtl" as const,
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-wider">تواصل معنا</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4 text-balance">
            نحن هنا لمساعدتك
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            تواصل معنا اليوم وسنساعدك في تخطيط رحلتك المثالية إلى روسيا
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex gap-4 p-5 bg-card rounded-xl border border-border hover:border-accent/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <info.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{info.label}</div>
                  <div className="font-semibold text-foreground" dir={info.dir}>{info.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5" dir={info.dir}>{info.subValue}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              className="bg-card rounded-2xl border border-border p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="font-serif text-xl font-bold text-foreground mb-6">أرسل لنا رسالة</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">الاسم الكامل</label>
                  <Input placeholder="أدخل اسمك الكامل" className="bg-background" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">البريد الإلكتروني</label>
                  <Input type="email" placeholder="example@email.com" dir="ltr" className="bg-background text-left" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">رقم الهاتف</label>
                  <Input type="tel" placeholder="+966 5X XXX XXXX" dir="ltr" className="bg-background text-left" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">الوجهة المطلوبة</label>
                  <Input placeholder="مثال: موسكو، سانت بطرسبورغ" className="bg-background" />
                </div>
              </div>
              <div className="mb-6">
                <label className="text-sm text-muted-foreground mb-2 block">رسالتك</label>
                <Textarea
                  placeholder="أخبرنا عن رحلتك المطلوبة، عدد الأشخاص، التاريخ المفضل..."
                  rows={4}
                  className="bg-background resize-none"
                />
              </div>
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-gold-light font-semibold">
                <Send className="h-4 w-4 ml-2" />
                إرسال الرسالة
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
