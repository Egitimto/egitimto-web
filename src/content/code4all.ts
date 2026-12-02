const IMG = '/images/code4all'

export const CODE4ALL_STATS = [
  { value: '64', label: 'etkinlik', note: 'EU Code Week haritasında kayıtlı' },
  { value: '1.340', label: 'genç katılımcı', note: "715'i kız" },
  { value: '55', label: 'anne–kız çifti' },
  { value: '37', label: 'öncü öğretmen' },
  { value: '7', label: 'ortak okul' },
]

export const CODE4ALL_ACTIVITIES = [
  { title: 'Dijital Dünyaya İlk Adım', text: 'Bilgisayarsız kodlama ve ilk algoritmalar', image: `${IMG}/kart-ilk-adim.jpg` },
  { title: 'Algoritma Maceraları', text: 'Scratch ile oyun ve animasyon tasarımı', image: `${IMG}/kart-algoritma.jpg` },
  { title: 'Girls in STEM', text: 'Robotik prototipler ve kadın rol modellerle söyleşiler', image: `${IMG}/kart-girls-in-stem.jpg` },
  {
    title: 'Yapay Zekâ Dedektifleri',
    text: 'Yapay zekâ okuryazarlığı, doğrulama ve dijital güvenlik; micro:bit ile fiziksel kodlama',
    image: `${IMG}/kart-yapay-zeka.jpg`,
  },
  {
    title: 'Kapsayıcı Kodlama Laboratuvarı',
    text: 'Özel gereksinimli öğrencilerle Bee-Bot yer robotlarıyla adım adım kodlama',
    image: `${IMG}/kart-kapsayici.jpg`,
  },
  { title: 'STEM Kariyer Keşfi', text: 'Ege Üniversitesi EdTech gezisi ve STEM uzmanlarıyla panel', image: `${IMG}/kart-kariyer.jpg` },
  {
    title: 'Anne–Kız Kodlama Günleri',
    text: 'Anneler ve kızlarının birlikte bilgisayarsız kodlama ve micro:bit atölyeleri',
    image: `${IMG}/kart-anne-kiz.jpg`,
  },
  {
    title: 'Öncü Öğretmenler',
    text: 'Öğretmen eğitimi ve öğretmenlerin kendi sınıflarında yaptığı Code Week etkinlikleri',
    image: `${IMG}/kart-ogretmen.jpg`,
  },
]

// Açıklamalar taslaktır; fotoğraf sahibi kesin metni verdiğinde güncellenecek.
export const CODE4ALL_GALLERY = [
  { src: `${IMG}/g01.jpg`, caption: 'Robotik prototip ile kodlama çalışması' },
  { src: `${IMG}/g02.jpg`, caption: 'Robotik modelin sınıfta test edilmesi' },
  { src: `${IMG}/g03.jpg`, caption: 'micro:bit ile “Yanıp Sönen Kalp” etkinliği' },
  { src: `${IMG}/g04.jpg`, caption: 'micro:bit ile fiziksel kodlama' },
  { src: `${IMG}/g05.jpg`, caption: 'Anne–Kız Kodlama Günleri: micro:bit atölyesi' },
  { src: `${IMG}/g06.jpg`, caption: 'Scratch ile oyun ve animasyon tasarımı' },
  { src: `${IMG}/g07.jpg`, caption: 'Tablet üzerinde kodlama çalışması' },
  { src: `${IMG}/g08.jpg`, caption: 'STEM Kariyer Keşfi: metal 3B yazıcı' },
  { src: `${IMG}/g09.jpg`, caption: 'STEM Kariyer Keşfi: Ege Üniversitesi EdTech gezisi' },
  { src: `${IMG}/g10.jpg`, caption: 'STEM Kariyer Keşfi: laboratuvar ziyareti' },
  { src: `${IMG}/g24.jpg`, caption: 'STEM Kariyer Keşfi: araştırma laboratuvarı' },
  { src: `${IMG}/g11.jpg`, caption: 'Bilim ve Sanat Merkezi atölyesi' },
  { src: `${IMG}/g12.jpg`, caption: 'Bilim ve Sanat Merkezi atölyesi' },
  { src: `${IMG}/g13.jpg`, caption: 'Kapsayıcı Kodlama Laboratuvarı' },
  { src: `${IMG}/g14.jpg`, caption: 'Kapsayıcı Kodlama Laboratuvarı' },
  { src: `${IMG}/g15.jpg`, caption: 'Özel gereksinimli öğrencilerle kodlama' },
  { src: `${IMG}/g16.jpg`, caption: 'Özel gereksinimli öğrencilerle kodlama' },
  { src: `${IMG}/g17.jpg`, caption: 'Girls in STEM atölyesi' },
  { src: `${IMG}/g18.jpg`, caption: 'Girls in STEM atölyesi' },
  { src: `${IMG}/g19.jpg`, caption: 'Lise öğrencileriyle kodlama atölyesi' },
  { src: `${IMG}/g20.jpg`, caption: 'Lise öğrencileriyle kodlama atölyesi' },
  { src: `${IMG}/g21.jpg`, caption: 'Anne–Kız Kodlama Günleri' },
  { src: `${IMG}/g22.jpg`, caption: 'Anne–Kız Kodlama Günleri' },
  { src: `${IMG}/g23.jpg`, caption: 'Sınıf içi Code Week etkinliği' },
]

// Logo yalnızca kurumun kendi yüklediği dosya varsa gösterilir.
export const CODE4ALL_PARTNERS: { name: string; logo?: string }[] = [
  { name: 'Şehit Ömer Halisdemir Kız Anadolu İmam Hatip Lisesi', logo: `${IMG}/logos/okul-omer-halisdemir.png` },
  { name: 'Şehit Ömer Halisdemir Kız Anadolu İmam Hatip Ortaokulu', logo: `${IMG}/logos/okul-omer-halisdemir.png` },
  { name: 'Buca 85. Yıl Anadolu Lisesi', logo: `${IMG}/logos/okul-buca-85-yil.png` },
  { name: 'Şehit Furkan Yavaş Anadolu Lisesi', logo: `${IMG}/logos/okul-furkan-yavas.png` },
  {
    name: 'Balçova Ahmet Hakkı Balcıoğlu Mesleki ve Teknik Anadolu Lisesi',
    logo: `${IMG}/logos/okul-ahmet-hakki-balcioglu.png`,
  },
  { name: 'Konak Özel Eğitim Meslek Okulu', logo: `${IMG}/logos/okul-konak-ozel-egitim.png` },
  { name: 'Narlıdere Rasim Önel Ticaret Mesleki ve Teknik Anadolu Lisesi', logo: `${IMG}/logos/okul-rasim-onel.png` },
  { name: 'İzmir Bilim ve Sanat Merkezleri' },
  { name: 'Ege Üniversitesi', logo: `${IMG}/logos/ege-universitesi.png` },
]

// file: PDF yüklendiğinde public/files/code4all/ altındaki yol yazılır; null iken düğme "Yakında" görünür.
export const CODE4ALL_RESOURCES: { label: string; file: string | null }[] = [
  { label: 'Proje Tanıtımı, Etkinlik Planları ve Ölçme Araçları', file: null },
  { label: 'İlkokul Bilgisayarsız Kodlama Etkinliği', file: null },
  { label: 'Ortaokul Bilgisayarsız Kodlama Etkinliği', file: null },
  { label: 'Lise Bilgisayarsız Yapay Zekâ Etkinliği', file: null },
  { label: 'VinciBot Öğretmen Rehberi ve Çalışma Sayfaları', file: null },
  { label: 'Bee-Bot Öğretmen Kılavuzu', file: null },
  { label: 'Resource Pack – English Summary', file: null },
]

export const CODE4ALL_LINKS = {
  codeWeekMap: 'https://codeweek.eu/events?page=1&year=2026&query=cw26-3980E',
  instagram: 'https://www.instagram.com/egitimtoder/',
  facebook: 'https://www.facebook.com/profile.php?id=61596237392085',
  linkedin: 'https://www.linkedin.com/company/etoder',
}
