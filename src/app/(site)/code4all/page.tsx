import type { Metadata } from 'next'
import Image from 'next/image'
import { Download, MapPin, School } from 'lucide-react'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import type { Locale } from '@/lib/supabase/types'
import { getLocale } from '@/lib/i18n/locale'
import { localize } from '@/lib/i18n/localize'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Code4AllGallery } from '@/components/site/Code4AllGallery'
import { CONTACT_INFO } from '@/content/contact-info'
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

const EU_DISCLAIMER_TR =
  "Avrupa Birliği tarafından finanse edilmektedir. Ancak ifade edilen görüş ve düşünceler yalnızca yazar(lar)a aittir ve Avrupa Birliği'nin görüşlerini yansıtmayabilir. Avrupa Birliği bunlardan sorumlu tutulamaz."
const EU_DISCLAIMER_EN =
  'Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. The European Union cannot be held responsible for them.'

// Logo dosyalarının gerçek en-boy oranları korunur (yalnızca yükseklik verilir).
// ponytail: İngilizce resmî AB logosu dosyası yok; EN'de de Türkçe logo gösterilir, dosya gelince src dile göre seçilir.
function FundingLogos({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
      <Image src="/images/code4all/logos/codeweek.png" alt="EU Code Week" width={900} height={212} className="h-10 w-auto sm:h-12" />
      <Image
        src="/images/code4all/logos/eu-finanse.png"
        alt={localize('Avrupa Birliği tarafından finanse edilmektedir', 'Funded by the European Union', locale)}
        width={1200}
        height={221}
        className="h-10 w-auto sm:h-12"
      />
    </div>
  )
}

export default async function Code4AllPage() {
  const locale = await getLocale()
  const t = (tr: string, en: string) => localize(tr, en, locale)
  const numberLocale = locale === 'en' ? 'en-US' : 'tr-TR'

  return (
    <div>
      <div className="border-b border-neutral-200 bg-white px-6 py-5">
        <FundingLogos locale={locale} />
      </div>

      <section className="relative isolate overflow-hidden">
        <Image src="/images/code4all/hero.jpg" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-dark/80 via-secondary/60 to-primary-dark/40" />
        <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            {t(
              'CODE4ALL: Herkes için Kapsayıcı Yapay Zekâ, Kodlama ve STEM',
              'CODE4ALL: Inclusive AI, Coding and STEM for All',
            )}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90">
            {t(
              'Eğitim Teknoloji ve Oyun Derneği (ETODER) koordinasyonunda, EU Code Week kapsamında Avrupa Birliği desteğiyle, 29 Ekim – 1 Aralık 2026, İzmir',
              'Coordinated by Eğitim Teknoloji ve Oyun Derneği (ETODER) as part of EU Code Week, with the support of the European Union, 29 October – 1 December 2026, İzmir',
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <SectionHeading title={t('Proje Hakkında', 'About the Project')} />
        <p className="text-lg leading-relaxed text-body-text">
          {t(
            'CODE4ALL, öğrenme profilleri birbirinden çok farklı öğrencileri kodlama, bilişimsel düşünme, yapay zekâ okuryazarlığı, robotik ve STEM ile aynı projede buluşturdu: Bilim ve Sanat Merkezlerindeki üstün yetenekli öğrenciler, kız okullarının öğrencileri, Anadolu ve meslek liselerinin öğrencileri ve özel gereksinimli öğrenciler. Öğretmen eğitimi, Anne–Kız Kodlama Günleri ve Ege Üniversitesi iş birliğiyle proje geniş bir topluluğa ulaştı. Amacımız, öğrencilerin teknolojiyi yalnızca kullanan değil; problem tanımlayan, çözüm üreten, sorgulayan ve dijital teknolojileri güvenli ve sorumlu biçimde kullanan bireyler olmalarını desteklemekti.',
            'CODE4ALL brought students with very different learning profiles together in a single project on coding, computational thinking, AI literacy, robotics and STEM: gifted students at Science and Art Centres, students from girls’ schools, students from Anatolian and vocational high schools, and students with special educational needs. Through teacher training, Mother–Daughter Coding Days and a partnership with Ege University, the project reached a wide community. Our aim was to help students become not only users of technology, but people who define problems, create solutions, ask questions and use digital technologies safely and responsibly.',
          )}
        </p>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading title={t('Rakamlarla CODE4ALL', 'CODE4ALL in Numbers')} />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
            {CODE4ALL_STATS.map((stat) => (
              <Card key={stat.label_tr} className="text-center last:col-span-2 lg:last:col-span-1">
                <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                  {stat.value.toLocaleString(numberLocale)}
                </p>
                <p className="mt-2 font-semibold text-dark">{t(stat.label_tr, stat.label_en)}</p>
                {stat.note_tr && <p className="mt-1 text-sm text-body-text">{t(stat.note_tr, stat.note_en ?? '')}</p>}
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-body-text">
            {t(
              'Katılımcılar okul sınıf listelerine göre, her kişi bir kez sayılmıştır.',
              'Participants were counted from school class lists, each person counted once.',
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading title={t('Etkinlikler', 'Activities')} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CODE4ALL_ACTIVITIES.map((activity) => (
            <article key={activity.title_tr} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={activity.image}
                  alt={t(activity.title_tr, activity.title_en)}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-dark">{t(activity.title_tr, activity.title_en)}</h3>
                <p className="mt-2 text-sm text-body-text">{t(activity.text_tr, activity.text_en)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading
            title={t('CODE4ALL Dijital Sergi: Öğren, Üret, Paylaş', 'CODE4ALL Digital Exhibition: Learn, Create, Share')}
            subtitle={t(
              'Proje boyunca öğrencilerimizin geliştirdiği kodlama ürünleri, robotik modeller ve STEM prototipleri.',
              'Coding products, robotics models and STEM prototypes developed by our students throughout the project.',
            )}
          />
          <figure className="mx-auto mb-12 max-w-sm">
            <video
              src="/videos/code4all-ikili-kod.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-2xl bg-black shadow-sm"
            />
            <figcaption className="mt-3 text-center font-display font-semibold text-dark">
              {t('İkili Kodla CODE4ALL', 'CODE4ALL in Binary Code')}
            </figcaption>
          </figure>
          <Code4AllGallery
            locale={locale}
            items={CODE4ALL_GALLERY.map((g) => ({ src: g.src, caption: t(g.caption_tr, g.caption_en) }))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading title={t('Ortaklarımız', 'Our Partners')} />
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
                <span className="font-medium text-dark">{t(partner.name, partner.name_en ?? '')}</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="gradient-cream">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <SectionHeading
            title={t('Ücretsiz Kaynak Paketi', 'Free Resource Pack')}
            subtitle={t(
              'Etkinliklerimizi kendi okulunuzda uygulayabilmeniz için hazırladığımız materyaller açık ve ücretsizdir.',
              'The materials we prepared so you can run our activities in your own school are open and free of charge.',
            )}
          />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CODE4ALL_RESOURCES.map((resource) => {
              const file = locale === 'en' ? resource.file_en : resource.file_tr
              return (
                <li key={resource.label_tr}>
                  {file ? (
                    <a
                      href={file}
                      download
                      className="gradient-primary flex h-full items-center gap-3 rounded-2xl px-5 py-4 font-semibold text-white shadow-sm hover:opacity-95"
                    >
                      <Download className="h-5 w-5 shrink-0" aria-hidden />
                      <span>
                        {t(resource.label_tr, resource.label_en)}
                        {resource.note_tr && (
                          <span className="block text-xs font-normal opacity-90">
                            {t(resource.note_tr, resource.note_en ?? '')}
                          </span>
                        )}
                      </span>
                    </a>
                  ) : (
                    <span className="flex h-full cursor-not-allowed items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-5 py-4 text-neutral-500">
                      <Download className="h-5 w-5 shrink-0" aria-hidden />
                      <span>
                        {t(resource.label_tr, resource.label_en)}
                        <span className="block text-xs">{t('Yakında', 'Coming soon')}</span>
                      </span>
                    </span>
                  )}
                </li>
              )
            })}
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
          {t('Tüm etkinliklerimizi EU Code Week haritasında görün', 'See all our activities on the EU Code Week map')}
        </a>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a href={CONTACT_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaInstagram className="h-6 w-6" aria-hidden />
            @egitimtoder
          </a>
          <a href={CONTACT_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaFacebook className="h-6 w-6" aria-hidden />
            Facebook
          </a>
          <a href={CONTACT_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dark hover:text-primary">
            <FaLinkedin className="h-6 w-6" aria-hidden />
            LinkedIn
          </a>
        </div>
        <p className="mt-6 font-display text-lg font-semibold text-primary">#CODE4ALL #EUCodeWeek</p>
      </section>

      {/* İngilizce sürümde sayfanın tamamı zaten İngilizce olduğundan özet yalnızca Türkçede gösterilir. */}
      {locale === 'tr' && (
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
      )}

      <div className="border-t border-neutral-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 lg:flex-row lg:gap-10">
          <div className="shrink-0">
            <FundingLogos locale={locale} />
          </div>
          <p className="text-center text-xs leading-relaxed text-body-text lg:text-left">
            {t(EU_DISCLAIMER_TR, EU_DISCLAIMER_EN)}
          </p>
        </div>
      </div>
    </div>
  )
}
