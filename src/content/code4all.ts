const IMG = '/images/code4all'

// value sayı olarak tutulur; sayfada dile göre biçimlenir (tr: 1.340, en: 1,340).
export const CODE4ALL_STATS = [
  {
    value: 64,
    label_tr: 'etkinlik',
    label_en: 'activities',
    note_tr: 'EU Code Week haritasında kayıtlı',
    note_en: 'registered on the EU Code Week map',
  },
  { value: 1340, label_tr: 'genç katılımcı', label_en: 'young participants', note_tr: "715'i kız", note_en: '715 girls' },
  { value: 55, label_tr: 'anne–kız çifti', label_en: 'mother–daughter pairs' },
  { value: 37, label_tr: 'öncü öğretmen', label_en: 'pioneer teachers' },
  { value: 7, label_tr: 'ortak okul', label_en: 'partner schools' },
]

export const CODE4ALL_ACTIVITIES = [
  {
    title_tr: 'Dijital Dünyaya İlk Adım',
    title_en: 'First Step into the Digital World',
    text_tr: 'Bilgisayarsız kodlama ve ilk algoritmalar',
    text_en: 'Unplugged coding and first algorithms',
    image: `${IMG}/kart-ilk-adim.jpg`,
  },
  {
    title_tr: 'Algoritma Maceraları',
    title_en: 'Algorithm Adventures',
    text_tr: 'Scratch ile oyun ve animasyon tasarımı',
    text_en: 'Game and animation design with Scratch',
    image: `${IMG}/kart-algoritma.jpg`,
  },
  {
    title_tr: 'Girls in STEM',
    title_en: 'Girls in STEM',
    text_tr: 'Robotik prototipler ve kadın rol modellerle söyleşiler',
    text_en: 'Robotics prototypes and talks with female role models',
    image: `${IMG}/kart-girls-in-stem.jpg`,
  },
  {
    title_tr: 'Yapay Zekâ Dedektifleri',
    title_en: 'AI Detectives',
    text_tr: 'Yapay zekâ okuryazarlığı, doğrulama ve dijital güvenlik; micro:bit ile fiziksel kodlama',
    text_en: 'AI literacy, fact-checking and digital safety; physical coding with micro:bit',
    image: `${IMG}/kart-yapay-zeka.jpg`,
  },
  {
    title_tr: 'Kapsayıcı Kodlama Laboratuvarı',
    title_en: 'Inclusive Coding Lab',
    text_tr: 'Özel gereksinimli öğrencilerle Bee-Bot yer robotlarıyla adım adım kodlama',
    text_en: 'Step-by-step coding with Bee-Bot floor robots for students with special educational needs',
    image: `${IMG}/kart-kapsayici.jpg`,
  },
  {
    title_tr: 'STEM Kariyer Keşfi',
    title_en: 'STEM Career Discovery',
    text_tr: 'Ege Üniversitesi EdTech gezisi ve STEM uzmanlarıyla panel',
    text_en: 'Ege University EdTech visit and a panel with STEM experts',
    image: `${IMG}/kart-kariyer.jpg`,
  },
  {
    title_tr: 'Anne–Kız Kodlama Günleri',
    title_en: 'Mother–Daughter Coding Days',
    text_tr: 'Anneler ve kızlarının birlikte bilgisayarsız kodlama ve micro:bit atölyeleri',
    text_en: 'Unplugged coding and micro:bit workshops for mothers and daughters together',
    image: `${IMG}/kart-anne-kiz.jpg`,
  },
  {
    title_tr: 'Öncü Öğretmenler',
    title_en: 'Pioneer Teachers',
    text_tr: 'Öğretmen eğitimi ve öğretmenlerin kendi sınıflarında yaptığı Code Week etkinlikleri',
    text_en: 'Teacher training and Code Week activities run by teachers in their own classrooms',
    image: `${IMG}/kart-ogretmen.jpg`,
  },
]

// Açıklamalar taslaktır; fotoğraf sahibi kesin metni verdiğinde güncellenecek.
export const CODE4ALL_GALLERY = [
  { src: `${IMG}/g01.jpg`, caption_tr: 'Robotik prototip ile kodlama çalışması', caption_en: 'Coding with a robotics prototype' },
  { src: `${IMG}/g02.jpg`, caption_tr: 'Robotik modelin sınıfta test edilmesi', caption_en: 'Testing a robotics model in class' },
  { src: `${IMG}/g03.jpg`, caption_tr: 'micro:bit ile “Yanıp Sönen Kalp” etkinliği', caption_en: '“Blinking Heart” activity with micro:bit' },
  { src: `${IMG}/g04.jpg`, caption_tr: 'micro:bit ile fiziksel kodlama', caption_en: 'Physical coding with micro:bit' },
  {
    src: `${IMG}/g05.jpg`,
    caption_tr: 'Anne–Kız Kodlama Günleri: micro:bit atölyesi',
    caption_en: 'Mother–Daughter Coding Days: micro:bit workshop',
  },
  { src: `${IMG}/g06.jpg`, caption_tr: 'Scratch ile oyun ve animasyon tasarımı', caption_en: 'Game and animation design with Scratch' },
  { src: `${IMG}/g07.jpg`, caption_tr: 'Tablet üzerinde kodlama çalışması', caption_en: 'Coding on a tablet' },
  { src: `${IMG}/g08.jpg`, caption_tr: 'STEM Kariyer Keşfi: metal 3B yazıcı', caption_en: 'STEM Career Discovery: metal 3D printer' },
  {
    src: `${IMG}/g09.jpg`,
    caption_tr: 'STEM Kariyer Keşfi: Ege Üniversitesi EdTech gezisi',
    caption_en: 'STEM Career Discovery: Ege University EdTech visit',
  },
  { src: `${IMG}/g10.jpg`, caption_tr: 'STEM Kariyer Keşfi: laboratuvar ziyareti', caption_en: 'STEM Career Discovery: laboratory visit' },
  {
    src: `${IMG}/g24.jpg`,
    caption_tr: 'STEM Kariyer Keşfi: araştırma laboratuvarı',
    caption_en: 'STEM Career Discovery: research laboratory',
  },
  { src: `${IMG}/g11.jpg`, caption_tr: 'Bilim ve Sanat Merkezi atölyesi', caption_en: 'Science and Art Centre workshop' },
  { src: `${IMG}/g12.jpg`, caption_tr: 'Bilim ve Sanat Merkezi atölyesi', caption_en: 'Science and Art Centre workshop' },
  { src: `${IMG}/g13.jpg`, caption_tr: 'Kapsayıcı Kodlama Laboratuvarı', caption_en: 'Inclusive Coding Lab' },
  { src: `${IMG}/g14.jpg`, caption_tr: 'Kapsayıcı Kodlama Laboratuvarı', caption_en: 'Inclusive Coding Lab' },
  {
    src: `${IMG}/g15.jpg`,
    caption_tr: 'Özel gereksinimli öğrencilerle kodlama',
    caption_en: 'Coding with students with special educational needs',
  },
  {
    src: `${IMG}/g16.jpg`,
    caption_tr: 'Özel gereksinimli öğrencilerle kodlama',
    caption_en: 'Coding with students with special educational needs',
  },
  { src: `${IMG}/g17.jpg`, caption_tr: 'Girls in STEM atölyesi', caption_en: 'Girls in STEM workshop' },
  { src: `${IMG}/g18.jpg`, caption_tr: 'Girls in STEM atölyesi', caption_en: 'Girls in STEM workshop' },
  { src: `${IMG}/g19.jpg`, caption_tr: 'Lise öğrencileriyle kodlama atölyesi', caption_en: 'Coding workshop with high school students' },
  { src: `${IMG}/g20.jpg`, caption_tr: 'Lise öğrencileriyle kodlama atölyesi', caption_en: 'Coding workshop with high school students' },
  { src: `${IMG}/g21.jpg`, caption_tr: 'Anne–Kız Kodlama Günleri', caption_en: 'Mother–Daughter Coding Days' },
  { src: `${IMG}/g22.jpg`, caption_tr: 'Anne–Kız Kodlama Günleri', caption_en: 'Mother–Daughter Coding Days' },
  { src: `${IMG}/g23.jpg`, caption_tr: 'Sınıf içi Code Week etkinliği', caption_en: 'In-class Code Week activity' },
]

// Logo yalnızca kurumun kendi yüklediği dosya varsa gösterilir.
// Okul adları resmî özel ad olduğu için İngilizcede de Türkçe kalır; name_en yalnızca yerleşik İngilizce adı olanlarda.
export const CODE4ALL_PARTNERS: { name: string; name_en?: string; logo?: string }[] = [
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
  { name: 'İzmir Bilim ve Sanat Merkezleri', name_en: 'İzmir Science and Art Centres' },
  { name: 'Ege Üniversitesi', name_en: 'Ege University', logo: `${IMG}/logos/ege-universitesi.png` },
]

// file: PDF yüklendiğinde public/files/code4all/ altındaki yol yazılır; null iken düğme "Yakında" görünür.
export const CODE4ALL_RESOURCES: { label_tr: string; label_en: string; file: string | null }[] = [
  {
    label_tr: 'Proje Tanıtımı, Etkinlik Planları ve Ölçme Araçları',
    label_en: 'Project Overview, Activity Plans and Assessment Tools',
    file: null,
  },
  { label_tr: 'İlkokul Bilgisayarsız Kodlama Etkinliği', label_en: 'Primary School Unplugged Coding Activity', file: null },
  { label_tr: 'Ortaokul Bilgisayarsız Kodlama Etkinliği', label_en: 'Middle School Unplugged Coding Activity', file: null },
  { label_tr: 'Lise Bilgisayarsız Yapay Zekâ Etkinliği', label_en: 'High School Unplugged AI Activity', file: null },
  { label_tr: 'VinciBot Öğretmen Rehberi ve Çalışma Sayfaları', label_en: 'VinciBot Teacher Guide and Worksheets', file: null },
  { label_tr: 'Bee-Bot Öğretmen Kılavuzu', label_en: 'Bee-Bot Teacher Guide', file: null },
  { label_tr: 'Resource Pack – English Summary', label_en: 'Resource Pack – English Summary', file: null },
]

export const CODE4ALL_LINKS = {
  codeWeekMap: 'https://codeweek.eu/events?page=1&year=2026&query=cw26-3980E',
  instagram: 'https://www.instagram.com/egitimtoder/',
  facebook: 'https://www.facebook.com/profile.php?id=61596237392085',
  linkedin: 'https://www.linkedin.com/company/etoder',
}
