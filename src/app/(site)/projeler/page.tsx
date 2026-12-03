import Image from 'next/image'
import { getLocale } from '@/lib/i18n/locale'
import { localize } from '@/lib/i18n/localize'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BentoGrid, BentoCard } from '@/components/ui/bento-grid'

// Projeler statik içeriktir (spec: veritabanı yok); her proje kendi sayfasına bağlanır.
export default async function ProjelerPage() {
  const locale = await getLocale()

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeading title={localize('Projeler', 'Projects', locale)} />
      <BentoGrid className="sm:grid-cols-1">
        <BentoCard
          className="col-span-1 row-span-2"
          name={localize(
            'CODE4ALL: Herkes için Kapsayıcı Yapay Zekâ, Kodlama ve STEM',
            'CODE4ALL: Inclusive AI, Coding and STEM for All',
            locale
          )}
          description={localize(
            'Kodlama, yapay zekâ okuryazarlığı, robotik ve STEM’i 1.340 genç katılımcıyla buluşturan kapsayıcı eğitim projemiz. EU Code Week kapsamında Avrupa Birliği desteğiyle, 29 Ekim – 1 Aralık 2026, İzmir.',
            'Our inclusive education project that brought coding, AI literacy, robotics and STEM to 1,340 young participants. Part of EU Code Week, with the support of the European Union, 29 October – 1 December 2026, İzmir.',
            locale
          )}
          href="/code4all"
          cta={localize('Projeyi İncele', 'View Project', locale)}
          background={
            <Image
              src="/images/code4all/hero.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          }
        />
      </BentoGrid>
    </div>
  )
}
