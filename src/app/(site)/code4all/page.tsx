import type { Metadata } from 'next'
import Image from 'next/image'
import { Download, MapPin, School } from 'lucide-react'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Code4AllGallery } from '@/components/site/Code4AllGallery'
import {
  CODE4ALL_ACTIVITIES,
  CODE4ALL_GALLERY,
  CODE4ALL_LINKS,
  CODE4ALL_PARTNERS,
  CODE4ALL_RESOURCES,
  CODE4ALL_STATS,
} from '@/content/code4all'

export const metadata: Metadata = {
  title: 'CODE4ALL: Herkes için Kapsayıcı Yapay Zekâ, Kodlama ve STEM',
  description:
    'Eğitim Teknoloji ve Oyun Derneği (ETODER) koordinasyonunda, EU Code Week kapsamında Avrupa Birliği desteğiyle yürütülen CODE4ALL projesi.',
}

const EU_DISCLAIMER =
  "Avrupa Birliği tarafından finanse edilmektedir. Ancak ifade edilen görüş ve düşünceler yalnızca yazar(lar)a aittir ve Avrupa Birliği'nin görüşlerini yansıtmayabilir. Avrupa Birliği bunlardan sorumlu tutulamaz."

// Logo dosyalarının gerçek en-boy oranları korunur (yalnızca yükseklik verilir).
function FundingLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
      <Image src="/images/code4all/logos/codeweek.png" alt="EU Code Week" width={900} height={212} className="h-10 w-auto sm:h-12" />
      <Image
        src="/images/code4all/logos/eu-finanse.png"
        alt="Avrupa Birliği tarafından finanse edilmektedir"
        width={1200}
        height={221}
        className="h-10 w-auto sm:h-12"
      />
    </div>
  )
}

export default function Code4AllPage() {
  return (
    <div>
      <div className="border-b border-neutral-200 bg-white px-6 py-5">
        <FundingLogos />
      </div>

      <section className="relative isolate overflow-hidden">
        <Image src="/images/code4all/hero.jpg" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-dark/80 via-secondary/60 to-primary-dark/40" />
        <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            CODE4ALL: Herkes için Kapsayıcı Yapay Zekâ, Kodlama ve STEM
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90">
            Eğitim Teknoloji ve Oyun Derneği (ETODER) koordinasyonunda, EU Code Week kapsamında Avrupa Birliği
            desteğiyle, 29 Ekim – 1 Aralık 2026, İzmir
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <SectionHeading title="Proje Hakkında" />
        <p className="text-lg leading-relaxed text-body-text">
          CODE4ALL, öğrenme profilleri birbirinden çok farklı öğrencileri kodlama, bilişimsel düşünme, yapay zekâ
          okuryazarlığı, robotik ve STEM ile aynı projede buluşturdu: Bilim ve Sanat Merkezlerindeki üstün yetenekli
          öğrenciler, kız okullarının öğrencileri, Anadolu ve meslek liselerinin öğrencileri ve özel gereksinimli
          öğrenciler. Öğretmen eğitimi, Anne–Kız Kodlama Günleri ve Ege Üniversitesi iş birliğiyle proje geniş bir
          topluluğa ulaştı. Amacımız, öğrencilerin teknolojiyi yalnızca kullanan değil; problem tanımlayan, çözüm
          üreten, sorgulayan ve dijital teknolojileri güvenli ve sorumlu biçimde kullanan bireyler olmalarını
          desteklemekti.
        </p>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading title="Rakamlarla CODE4ALL" />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
            {CODE4ALL_STATS.map((stat) => (
              <Card key={stat.label} className="text-center last:col-span-2 lg:last:col-span-1">
                <p className="font-display text-4xl font-bold text-primary sm:text-5xl">{stat.value}</p>
                <p className="mt-2 font-semibold text-dark">{stat.label}</p>
                {stat.note && <p className="mt-1 text-sm text-body-text">{stat.note}</p>}
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-body-text">
            Katılımcılar okul sınıf listelerine göre, her kişi bir kez sayılmıştır.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading title="Etkinlikler" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CODE4ALL_ACTIVITIES.map((activity) => (
            <article key={activity.title} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-dark">{activity.title}</h3>
                <p className="mt-2 text-sm text-body-text">{activity.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading
            title="CODE4ALL Dijital Sergi: Öğren, Üret, Paylaş"
            subtitle="Proje boyunca öğrencilerimizin geliştirdiği kodlama ürünleri, robotik modeller ve STEM prototipleri."
          />
          <figure className="mx-auto mb-12 max-w-sm">
            <video
              src="/videos/code4all-ikili-kod.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-2xl bg-black shadow-sm"
            />
            <figcaption className="mt-3 text-center font-display font-semibold text-dark">İkili Kodla CODE4ALL</figcaption>
          </figure>
          <Code4AllGallery items={CODE4ALL_GALLERY} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading title="Ortaklarımız" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CODE4ALL_PARTNERS.map((partner) => (
            <li key={partner.name}>
              <Card className="flex h-full items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center">
                  {partner.logo ? (
                    <Image src={partner.logo} alt="" width={64} height={64} className="h-16 w-16 object-contain" />
                  ) : (
                    <School className="h-9 w-9 text-primary" aria-hidden />
                  )}
                </span>
                <span className="font-medium text-dark">{partner.name}</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <SectionHeading
            title="Ücretsiz Kaynak Paketi"
            subtitle="Etkinliklerimizi kendi okulunuzda uygulayabilmeniz için hazırladığımız materyaller açık ve ücretsizdir."
          />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CODE4ALL_RESOURCES.map((resource) => (
              <li key={resource.label}>
                {resource.file ? (
                  <a
                    href={resource.file}
                    download
                    className="gradient-primary flex h-full items-center gap-3 rounded-2xl px-5 py-4 font-semibold text-white shadow-sm hover:opacity-95"
                  >
                    <Download className="h-5 w-5 shrink-0" aria-hidden />
                    {resource.label}
                  </a>
                ) : (
                  <span className="flex h-full cursor-not-allowed items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-5 py-4 text-neutral-500">
                    <Download className="h-5 w-5 shrink-0" aria-hidden />
                    <span>
                      {resource.label}
                      <span className="block text-xs">Yakında</span>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <a
          href={CODE4ALL_LINKS.codeWeekMap}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-primary inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold text-white shadow-sm hover:opacity-95"
        >
          <MapPin className="h-5 w-5" aria-hidden />
          Tüm etkinliklerimizi EU Code Week haritasında görün
        </a>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a href={CODE4ALL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaInstagram className="h-6 w-6" aria-hidden />
            @egitimtoder
          </a>
          <a href={CODE4ALL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaFacebook className="h-6 w-6" aria-hidden />
            Facebook
          </a>
          <a href={CODE4ALL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaLinkedin className="h-6 w-6" aria-hidden />
            LinkedIn
          </a>
        </div>
        <p className="mt-6 font-display text-lg font-semibold text-primary">#CODE4ALL #EUCodeWeek</p>
      </section>

      <section lang="en" className="bg-secondary text-white">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="font-display text-2xl font-bold">English Summary</h2>
          <p className="mt-4 leading-relaxed text-white/90">
            CODE4ALL: Inclusive AI, Coding and STEM for All was coordinated by Eğitim Teknoloji ve Oyun Derneği (ETODER)
            in İzmir, Türkiye, from 29 October to 1 December 2026, with funding from the European Union under EU Code
            Week. The project reached 1,340 young people (715 girls), 55 mothers and 37 teachers through 64 coding,
            robotics, STEM and AI literacy activities, bringing together gifted students, girls, vocational school
            students and students with special educational needs. All teaching materials are available free of charge
            on this page.
          </p>
        </div>
      </section>

      <div className="border-t border-neutral-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 lg:flex-row lg:gap-10">
          <div className="shrink-0">
            <FundingLogos />
          </div>
          <p className="text-center text-xs leading-relaxed text-body-text lg:text-left">{EU_DISCLAIMER}</p>
        </div>
      </div>
    </div>
  )
}
