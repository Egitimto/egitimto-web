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

// Küçük PDF'ler public/files/code4all/{tr,en}/ altında. Bee-Bot'un büyük boy (33×48 cm) baskı dosyaları
// Supabase'in dosya sınırını aştığı ve git deposunu şişireceği için GitHub Release'te durur.
// Ziyaretçinin diline göre file_tr / file_en verilir; ikisi de null iken düğme "Yakında" görünür.
const FILES = '/files/code4all'
const RELEASE = 'https://github.com/Egitimto/egitimto-web/releases/download/code4all-kaynak-paketi'
const LARGE_PRINT = { note_tr: '33×48 cm baskı dosyası, büyük boyutlu', note_en: '33×48 cm print file, large download' }

export const CODE4ALL_RESOURCES: {
  label_tr: string
  label_en: string
  file_tr: string | null
  file_en: string | null
  note_tr?: string
  note_en?: string
}[] = [
  {
    label_tr: 'Proje Tanıtımı, Etkinlik Planları ve Ölçme Araçları',
    label_en: 'Project Overview, Activity Plans and Assessment Tools',
    file_tr: null,
    file_en: null,
  },
  {
    label_tr: 'İlkokul Bilgisayarsız Kodlama Etkinliği',
    label_en: 'Primary School Unplugged Coding Activity',
    file_tr: `${FILES}/tr/Ilkokul_Bilgisayarsiz_Kodlama_Etkinligi.pdf`,
    file_en: `${FILES}/en/Primary_Unplugged_Coding_Activity.pdf`,
  },
  {
    label_tr: 'Ortaokul Bilgisayarsız Kodlama Etkinliği',
    label_en: 'Middle School Unplugged Coding Activity',
    file_tr: `${FILES}/tr/Ortaokul_Bilgisayarsiz_Kodlama_Etkinligi.pdf`,
    file_en: `${FILES}/en/Lower_Secondary_Unplugged_Coding_Activity.pdf`,
  },
  {
    label_tr: 'Lise Bilgisayarsız Yapay Zekâ Etkinliği',
    label_en: 'High School Unplugged AI Activity',
    file_tr: `${FILES}/tr/Lise_Bilgisayarsiz_Yapay_Zeka_Etkinligi.pdf`,
    file_en: `${FILES}/en/Upper_Secondary_Unplugged_AI_Literacy_Activity.pdf`,
  },
  {
    label_tr: 'VinciBot Öğretmen Rehberi ve Çalışma Sayfaları',
    label_en: 'VinciBot Teacher Guide and Worksheets',
    file_tr: `${FILES}/tr/VinciBot_Ogretmen_Rehberi_ve_Calisma_Sayfalari.pdf`,
    file_en: `${FILES}/en/VinciBot_Teachers_Guide_and_Worksheets.pdf`,
  },
  {
    label_tr: 'Bee-Bot Öğretmen Kılavuzu',
    label_en: 'Bee-Bot Teacher Guide',
    file_tr: `${FILES}/tr/BeeBot_Ogretmen_Kilavuzu_A4.pdf`,
    file_en: `${FILES}/en/BeeBot_Teachers_Guide_A4.pdf`,
  },
  {
    label_tr: 'Bee-Bot Zemin Karoları',
    label_en: 'Bee-Bot Floor Tiles',
    file_tr: `${RELEASE}/1_zemin_karolari.pdf`,
    file_en: `${RELEASE}/1_floor_tiles.pdf`,
    ...LARGE_PRINT,
  },
  {
    label_tr: 'Bee-Bot Komut Kartları',
    label_en: 'Bee-Bot Command Cards',
    file_tr: `${FILES}/tr/2_komut_kartlari.pdf`,
    file_en: `${FILES}/en/2_command_cards.pdf`,
  },
  {
    label_tr: 'Bee-Bot Görev Kartları',
    label_en: 'Bee-Bot Task Cards',
    file_tr: `${RELEASE}/3_gorev_kartlari.pdf`,
    file_en: `${RELEASE}/3_task_cards.pdf`,
    ...LARGE_PRINT,
  },
  {
    label_tr: 'Bee-Bot Komut Dizme Tahtaları',
    label_en: 'Bee-Bot Command Boards',
    file_tr: `${RELEASE}/4_komut_dizme_tahtalari.pdf`,
    file_en: `${RELEASE}/4_command_boards.pdf`,
    ...LARGE_PRINT,
  },
  {
    label_tr: 'Anne–Kız Bilgisayarsız Kodlama',
    label_en: 'Mother–Daughter Unplugged Coding',
    file_tr: `${FILES}/tr/Anne_Kiz_Bilgisayarsiz_Kodlama.pdf`,
    file_en: `${FILES}/en/Mother_Daughter_Unplugged_Coding.pdf`,
  },
  {
    label_tr: 'Anne–Kız micro:bit Yönergeleri',
    label_en: 'Mother–Daughter micro:bit Instructions',
    file_tr: `${FILES}/tr/Anne_Kiz_microbit_Yonergeler.pdf`,
    file_en: `${FILES}/en/Mother_Daughter_microbit_Instructions.pdf`,
  },
  {
    label_tr: 'Resource Pack – English Summary',
    label_en: 'Resource Pack – English Summary',
    file_tr: null,
    file_en: null,
  },
]

export const CODE4ALL_LINKS = {
  codeWeekMap: 'https://codeweek.eu/events?page=1&year=2026&query=cw26-3980E',
}
