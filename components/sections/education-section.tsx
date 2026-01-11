"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CityFlipCard } from "@/components/city-flip-card"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { SchoolModal } from "@/components/school-modal"




interface EducationSectionProps {
  language: "TR" | "EN"
}

const schoolsData = [
  {
    name: "Islington Centre for English (ICE)",
    nameEn: "Islington Centre for English (ICE)",
    website: "https://letslearnenglish.org/",
    address: "97 White Lion Street, Islington, London, N1 9PF, United Kingdom",
    addressEn: "97 White Lion Street, Islington, London, N1 9PF, United Kingdom",
    transport: "Angel Station – Northern Line (Zone 1), 1 dakika yürüme",
    transportEn: "Angel Station – Northern Line (Zone 1), 1 minute walk",
    courses: [
      "General English (Beginner–Advanced)",
      "Intensive / Super Intensive English",
      "IELTS Preparation",
      "Evening & Part-Time Courses",
      "English + Activities (English Plus)",
      "Online Courses",
    ],
    coursesEn: [
      "General English (Beginner–Advanced)",
      "Intensive / Super Intensive English",
      "IELTS Preparation",
      "Evening & Part-Time Courses",
      "English + Activities (English Plus)",
      "Online Courses",
    ],
    classSize: "Ortalama 8–12 öğrenci",
    classSizeEn: "Average 8–12 students",
    duration: "1–52 hafta arası (esnek başlangıç)",
    durationEn: "1–52 weeks (flexible start)",
    accommodation: "Aile yanı + yurt seçenekleri (okul aracılığıyla)",
    accommodationEn: "Homestay + residence options (through school)",
    suitableFor: "Londra merkezde, butik bir okul isteyen; küçük sınıf + konuşma odaklı eğitim arayan öğrenciler",
    suitableForEn:
      "Students seeking a boutique school in central London with small classes and conversation-focused learning",
    logo: "/images/c4-b1sl-c4-b1ngton.webp",
  },
  {
    name: "Kaplan International Languages – London",
    nameEn: "Kaplan International Languages – London",
    website: "https://www.kaplaninternational.com/",
    locations: ["Kaplan London Covent Garden", "Kaplan London Leicester Square"],
    locationsEn: ["Kaplan London Covent Garden", "Kaplan London Leicester Square"],
    address: "Multiple locations in Central London",
    addressEn: "Multiple locations in Central London",
    transport: "Central London locations",
    transportEn: "Central London locations",
    accreditation: "British Council, English UK, ISI",
    accreditationEn: "British Council, English UK, ISI",
    courses: [
      "General English",
      "Semi-Intensive & Intensive English",
      "Business English",
      "Cambridge Exam Prep",
      "IELTS Preparation",
      "Long-Term English (Academic Year / Semester)",
    ],
    coursesEn: [
      "General English",
      "Semi-Intensive & Intensive English",
      "Business English",
      "Cambridge Exam Prep",
      "IELTS Preparation",
      "Long-Term English (Academic Year / Semester)",
    ],
    classSize: "Ortalama 12–15 öğrenci, maksimum 17",
    classSizeEn: "Average 12–15 students, maximum 17",
    duration: "1 hafta – 52 hafta",
    durationEn: "1 week – 52 weeks",
    accommodation: "Kaplan öğrenci yurtları, Aile yanı, Residence seçenekleri",
    accommodationEn: "Kaplan student residences, Homestay, Residence options",
    suitableFor: "Uluslararası öğrenci ağı, yüksek kalite standartları, akademik hedefler ve yoğun program isteyenler",
    suitableForEn:
      "Those seeking international student network, high quality standards, academic goals and intensive programs",
    logo: "/images/kaplan-international-languages-logo.png",
  },
  {
    name: "Speak Up London",
    nameEn: "Speak Up London",
    website: "https://speakuplondon.com/",
    address: "139 Oxford Street, London, W1D 2JA (Oxford Street üzerinde)",
    addressEn: "139 Oxford Street, London, W1D 2JA (on Oxford Street)",
    transport: "Oxford Circus / Tottenham Court Road (Zone 1)",
    transportEn: "Oxford Circus / Tottenham Court Road (Zone 1)",
    courses: [
      "General English",
      "Business English",
      "IELTS Preparation",
      "Conversational English",
      "Evening & Weekend Courses",
      "Online Lessons",
      "Young Learners Summer/Winter Programmes",
    ],
    coursesEn: [
      "General English",
      "Business English",
      "IELTS Preparation",
      "Conversational English",
      "Evening & Weekend Courses",
      "Online Lessons",
      "Young Learners Summer/Winter Programmes",
    ],
    classSize: "Maksimum 16 öğrenci (ortalama 12)",
    classSizeEn: "Maximum 16 students (average 12)",
    duration: "Kısa ve uzun dönem, esnek başlangıç",
    durationEn: "Short and long term, flexible start",
    accommodation: "Aile yanı, residence, yurt yönlendirmeleri",
    accommodationEn: "Homestay, residence, accommodation referrals",
    suitableFor:
      "Merkezde yaşamak isteyenler, sosyal programlarla aktif bir öğrenim isteyen yetişkin ve genç öğrenciler",
    suitableForEn:
      "Those wanting to live in the center, adult and young students seeking active learning with social programs",
    logo: "/images/speakuplondon-logo.webp",
  },
]

export function EducationSection({ language }: { language: "TR" | "EN" }) {
  const [activeTab, setActiveTab] = useState("dil-okulu")
  const [selectedSchool, setSelectedSchool] = useState<(typeof schoolsData)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSchoolClick = (school: (typeof schoolsData)[0]) => {
    setSelectedSchool(school)
    setIsModalOpen(true)
  }

  const handleWhatsAppContact = () => {
    window.open("https://wa.me/905458503997", "_blank")
  }

  const content = {
    TR: {
      title: "İngiltere'de Eğitim",
      subtitle: "İngiltere'de eğitim seçenekleri hakkında detaylı bilgi edinin",
      tabs: {
        language: "Dil Okulu",
        university: "Üniversite",
        master: "Master",
        summer: "Yaz Okulu",
        visa: "Vize",
      },
      whatsappCTA: "Size en uygun eğitim yolunu birlikte belirlemek için WhatsApp üzerinden bize ulaşabilirsiniz.",
      whatsappButton: "WhatsApp ile İletişime Geç",
     languageSchool: {
  intro:
    "Birleşik Krallık, İngilizceyi ana dilinde ve doğal bir ortamda öğrenmek isteyen öğrenciler için dünyanın en güçlü eğitim altyapılarından birini sunar. Şehirlerin sunduğu farklı yaşam tarzları, geniş okul profilleri ve zengin program seçenekleri sayesinde her öğrenci kendi hedeflerine uygun bir öğrenme yolu oluşturabilir.",
  programInfo:
    "Eğitim seçenekleri; günlük iletişim becerilerini geliştirmeye yönelik temel kurslardan, hızlı ilerleme sağlayan yoğun programlara; IELTS ve üniversite hazırlık kurslarından, profesyonel gelişimi destekleyen Business English programlarına kadar geniş bir yelpazeye sahiptir. Dil seviyeniz, zaman planınız ve kişisel hedefleriniz doğrultusunda sizin için en uygun programı birlikte belirliyoruz.",
  citySelection:
    "Doğru şehri seçmek bu yolculuktaki en kritik adımlardan biridir. Yaşam maliyetleri, sosyal çevre, okul yoğunluğu ve şehir yaşamı her şehirde farklılık gösterdiğinden, lokasyon öğrenme kalitesini doğrudan etkiler. Bu nedenle seçim sürecini birlikte yürütüyor, sizi ve ihtiyaçlarınızı yakından tanıyarak yönlendirme sağlıyoruz.",
  citiesTitle: "Popüler Şehirler",
  cities: [
    {
      name: "London",
      description:
        "En geniş okul seçenekleri ve gerçek anlamda çok kültürlü bir yaşam; sınırsız akademik ve sosyal fırsatlar.",
      image: "/london-city.jpg",
    },
    {
      name: "Cambridge",
      description:
        "Akademik odaklanma ve sakin atmosfer arayanlar için ideal.",
      image: "/cambridge-university.jpg",
    },
    {
      name: "Brighton",
      description:
        "Genç nüfus, sahil yaşamı ve yaratıcı enerjisiyle dinamik bir şehir.",
      image: "/brighton-beach.jpg",
    },
    {
      name: "Manchester",
      description:
        "Uygun yaşam maliyetleri ve güçlü okul alternatifleriyle öne çıkar.",
      image: "/manchester-city-stadium.png",
    },
    {
      name: "Oxford",
      description:
        "Köklü akademik geleneği ve güvenli şehir yapısıyla prestijli bir eğitim deneyimi.",
      image: "/oxford-university.jpg",
    },
    {
      name: "Bournemouth",
      description:
        "Sakin, ekonomik ve öğrenci dostu bir sahil şehri.",
      image: "/bournemouth-beach.jpg",
    },
    {
      name: "Liverpool",
      description:
        "Kültürel çeşitlilik, müzik ve sosyal yaşamın iç içe geçtiği canlı bir şehir.",
      image: "/liverpool-waterfront.jpg",
    },
    {
      name: "Edinburgh",
      description:
        "Tarihi dokusu, kaliteli okulları ve prestijli yapısıyla güçlü bir alternatif.",
      image: "/edinburgh-castle.jpg",
    },
    {
      name: "Eastbourne",
      description:
        "Daha genç yaş grupları için uygun, huzurlu ve güvenli bir şehir.",
      image: "/eastbourne-pier.jpg",
    },
    {
      name: "Bristol",
      description:
        "Modern öğrenci kültürü ve yaratıcı şehir atmosferiyle dikkat çeker.",
      image: "/bristol-bridge.jpg",
    },
  ],

       schoolsTitle: "Çalıştığımız Bazı Dil Okulları",
schoolsDescription:
  "Birleşik Krallık genelinde birçok şehirde geniş okul alternatifleriyle çalışıyoruz. Öğrencinin hedefleri, bütçesi ve program süresini göz önünde bulundurarak en uygun seçeneği birlikte belirliyoruz.",
schools: schoolsData,

supportTitle: "Learn & Lodge Sizin İçin Ne Yapar?",
supportDescription:
  "Okul ve şehir seçiminden kayıt işlemlerine, konaklama planlamasından (gerekmesi halinde) vize hazırlığına ve İngiltere’ye varış sonrası yerleşim desteğine kadar tüm süreci uçtan uca yönetiyoruz. Süreç boyunca erişilebilir ve kişiye özel rehberlik sunarak eğitim yolculuğunuzun sorunsuz ve güvenle ilerlemesini sağlıyoruz.",
     },

      university: {
  title: "İngiltere'de Lisans Eğitimi",
  intro:
    "İngiltere’de lisans eğitimi; akademik derinliği, güçlü üniversite yapısı ve üç yıllık kompakt sistemiyle uluslararası öğrenciler için sağlam bir yol sunar. Öğrencinin akademik geçmişi ve seçilen bölüme bağlı olarak, üniversiteye geçiş niteliğinde bir Foundation Year önerilebilir. Bu hazırlık yılı, akademik adaptasyonu destekler ve lisans programına sorunsuz bir geçiş sağlar.",
  advantagesTitle: "İngiltere’de Lisans Eğitiminin Avantajları",
  advantages: [
    {
      title: "Uluslararası geçerliliğe sahip diploma",
      description:
        "Dünya genelinde tanınan ve kabul gören bir akademik derece.",
    },
    {
      title: "3 yılda mezuniyet",
      description:
        "Kariyer veya yüksek lisans planlarına daha hızlı geçiş imkânı.",
    },
    {
      title: "18 ay mezuniyet sonrası çalışma izni",
      description:
        "İngiltere’de profesyonel iş deneyimi kazanma fırsatı.",
    },
    {
      title: "Global ağ",
      description:
        "Çok kültürlü akademik ortam sayesinde güçlü uluslararası bağlantılar.",
    },
  ],
  processTitle: "Başvuru Sürecinde Neler Önemli?",
  processDescription:
    "Bölüm seçimi, İngilizce seviyesi, lise not ortalaması ve güçlü bir personal statement başvurunun temelini oluşturur. Doğru üniversite ve bölüm seçimi, akademik başarıyı ve uzun vadeli kariyer gelişimini doğrudan etkiler.",
  supportTitle: "Learn & Lodge Desteği",
  supportDescription:
    "Üniversite araştırması, başvuru dosyası, referans süreci, konaklama planlaması ve vize rehberliği dahil olmak üzere tüm lisans başvuru sürecini tek merkezden yönetiyor; öğrencilerin her aşamada bilinçli ve güvende ilerlemesini sağlıyoruz.",
},

     masters: {
  title: "İngiltere'de Yüksek Lisans (Master)",
  intro:
    "İngiltere’de yüksek lisans programları, bir yıl içinde yoğun ve odaklı bir akademik gelişim sunar. Akademik bilgi, mesleki beceriler ve uluslararası deneyimi bir araya getiren bu yapı, kısa sürede kariyerde güçlü bir adım atmayı sağlar.",
  featuresTitle: "İngiltere Yüksek Lisans Programlarının Temel Özellikleri",
  features: [
    {
      title: "1 yılda tamamlanır",
      description:
        "Zaman kazandıran, hızlı ilerleme sağlayan akademik yapı.",
    },
    {
      title: "Alan uzmanlaşması",
      description:
        "Yoğun teorik ve teknik içerik ile derinlemesine uzmanlık.",
    },
    {
      title: "Global bağlantılar",
      description:
        "Uluslararası akademik ve profesyonel ağlara erişim.",
    },
    {
      title: "18 ay çalışma izni",
      description:
        "Mezuniyet sonrası İngiltere’de çalışma fırsatı.",
    },
  ],
  applicationTitle: "Başvuru Süreci Nasıl Oluşur?",
  applicationDescription:
    "Akademik transkript, referans mektupları, motivasyon mektubu ve İngilizce yeterlilik belgesi başvurunun temelini oluşturur. En kritik unsur, seçilen programın adayın akademik geçmişi ve kariyer hedefleriyle uyumlu olmasıdır.",
  supportTitle: "Learn & Lodge Desteği",
  supportDescription:
    "Program seçiminden belge hazırlığına, başvuru dosyasından vize ve yerleşim sürecine kadar tüm aşamaları sizinle birlikte planlıyor ve profesyonel şekilde yönetiyoruz.",
},

    summerSchool: {
  title: "Yaz Okulları",
  intro:
    "Yaz okulları, genç öğrencilerin İngilizce öğrenirken yeni kültürleri güvenli bir sosyal ortamda keşfetmelerini sağlayan kapsamlı programlardır. Eğitim, konaklama, aktiviteler ve gözetim tek bir sistem içinde sunulur.",
  structureTitle: "Program İçeriği",
  structure: [
    {
      title: "Dil dersleri",
      description: "Yaş ve seviyeye uygun haftalık ders programları.",
    },
    {
      title: "Konaklama",
      description: "Özenle seçilmiş aile yanı veya yurt seçenekleri.",
    },
    {
      title: "Aktiviteler",
      description: "Spor, sanat, sosyal etkinlikler ve şehir gezileri.",
    },
    {
      title: "Gözetim",
      description: "24/7 öğrenci takibi ve güvenlik.",
    },
  ],
  suitableTitle: "Kimler İçin Uygundur?",
  suitableDescription:
    "9–17 yaş arası öğrenciler için farklı kampüs ve program seçenekleri mevcuttur. Seçimlerde yaş, ilgi alanları, eğitim ihtiyacı ve güvenlik önceliklidir.",
  supportTitle: "Learn & Lodge Desteği",
  supportDescription:
    "Program seçimi, kayıt, aile bilgilendirmeleri, uçuş planlaması ve (gerekirse) vize işlemleri dahil tüm süreci yönetiyor; öğrencilerin güvenli ve unutulmaz bir yaz geçirmesini sağlıyoruz.",
},

      visa: {
  title: "Vize",
  intro:
    "İngiltere eğitim vizeleri; program süresi, okul kabulü ve finansal yeterliliğe göre şekillenir. Öğrencinin durumuna göre Student Visa, Short-Term Study Visa veya Visitor Visa kategorilerinden en uygunu seçilir.",
  stepsTitle: "Vize Sürecinin Temel Aşamaları",
  steps: [
    {
      title: "Evrak hazırlığı",
      description: "Pasaport, finansal belgeler, kabul mektubu.",
    },
    {
      title: "Çeviriler",
      description: "Gerekli belgelerin İngilizce tercümeleri.",
    },
    {
      title: "Başvuru formu",
      description: "Eksiksiz ve doğru şekilde doldurulması.",
    },
    {
      title: "Randevu & biyometri",
      description: "Uygun tarihler için yönlendirme.",
    },
    {
      title: "Süreç takibi",
      description: "Sonuçlanana kadar başvurunun izlenmesi.",
    },
  ],
  whyTitle: "Neden Profesyonel Destek?",
  whyDescription:
    "İngiltere vize süreci teknik ve detaylıdır. Küçük bir hata bile gecikme veya retle sonuçlanabilir. Doğru kategori seçimi ve eksiksiz dosya başarı oranını doğrudan artırır.",
  supportTitle: "Learn & Lodge Desteği",
  supportDescription:
    "Eğitim planınıza uygun şekilde vize başvuru sürecinde rehberlik ederek; doğru, düzenli ve güvenli ilerlemesine destek oluyoruz.",
},

    },
   EN: {
  title: "Education in the UK",
  subtitle: "Explore education options in the UK with clear, personalized guidance",
  tabs: {
    language: "Language School",
    university: "University",
    master: "Master’s",
    summer: "Summer School",
    visa: "Visa",
  },
  whatsappCTA:
    "Contact us via WhatsApp to determine the most suitable education path for you together.",
  whatsappButton: "Contact via WhatsApp",

  languageSchool: {
    intro:
      "The UK offers one of the world’s strongest educational infrastructures for students who wish to experience English in an immersive environment. With diverse city lifestyles, a wide range of school profiles, and extensive program options, every student can build a learning pathway aligned with their individual goals.",
    programInfo:
      "Educational opportunities range from foundational courses designed to improve everyday communication skills, to intensive programs for faster progress, IELTS and university preparation courses for academically focused learners, and Business English programs that support professional development. Based on your language level, available time, and personal objectives, we work together to determine the most suitable program for you.",
    citySelection:
      "Choosing the right city is one of the most critical steps in this journey. As living costs, social environments, school density, and lifestyles vary significantly from city to city, location has a direct impact on the quality of learning. For this reason, we guide the selection process collaboratively, taking the time to get to know you and your needs in depth.",
    citiesTitle: "Popular Cities",
    cities: [
      {
        name: "London",
        description:
          "The widest range of schools and a truly multicultural lifestyle, offering endless academic and social opportunities.",
        image: "/london-city.jpg",
      },
      {
        name: "Cambridge",
        description:
          "Ideal for students seeking focus and academic excellence, with a calm atmosphere and strong educational heritage.",
        image: "/cambridge-university.jpg",
      },
      {
        name: "Brighton",
        description:
          "A lively coastal city with a young population, creative energy, and a relaxed seaside lifestyle.",
        image: "/brighton-beach.jpg",
      },
      {
        name: "Manchester",
        description:
          "Known for affordable living costs and a strong variety of school options in a dynamic urban setting.",
        image: "/manchester-city-stadium.png",
      },
      {
        name: "Oxford",
        description:
          "A city with a long-established academic tradition, offering a safe environment and a prestigious learning experience.",
        image: "/oxford-university.jpg",
      },
      {
        name: "Bournemouth",
        description:
          "A calm, cost-effective coastal city, popular for its relaxed pace and student-friendly atmosphere.",
        image: "/bournemouth-beach.jpg",
      },
      {
        name: "Liverpool",
        description:
          "A vibrant social life enriched by cultural diversity, music, and a strong sense of community.",
        image: "/liverpool-waterfront.jpg",
      },
      {
        name: "Edinburgh",
        description:
          "A prestigious option with historic character, high-quality schools, and a distinctive cultural identity.",
        image: "/edinburgh-castle.jpg",
      },
      {
        name: "Eastbourne",
        description:
          "Well-suited for younger learners, known for its peaceful environment and safe city structure.",
        image: "/eastbourne-pier.jpg",
      },
      {
        name: "Bristol",
        description:
          "A modern, creative city with a strong student culture and an innovative, forward-thinking atmosphere.",
        image: "/bristol-bridge.jpg",
      },
    ],
    schoolsTitle: "Some of Our Language Schools",
    schoolsDescription:
      "We collaborate with a wide range of school options across many cities in the UK, and together we identify the most suitable choice by considering the student’s goals, budget, and program duration.",
    schools: schoolsData,
    supportTitle: "What Does Learn & Lodge Do for You?",
    supportDescription:
      "We manage all steps end-to-end, including school and city selection, registration procedures, accommodation planning, visa preparation if necessary, and settlement support upon arrival in the UK. Throughout the process, we provide accessible and personalized guidance to ensure your educational journey progresses smoothly.",
  },

  university: {
    title: "Undergraduate Education in the UK",
    intro:
      "Undergraduate programs in the UK offer international students a strong academic pathway through their depth of study, well-established university structures, and compact three-year degree model. Depending on a student’s academic background and chosen department, a Foundation Year may be recommended as a university transition year to support adaptation and ensure smooth progression into the degree program.",
    advantagesTitle: "Advantages of Undergraduate Education in the UK",
    advantages: [
      {
        title: "Internationally Recognized Degree",
        description:
          "A qualification accepted and respected in many countries worldwide.",
      },
      {
        title: "Graduation in 3 Years",
        description:
          "A shorter study period allows for a faster transition into career or postgraduate plans.",
      },
      {
        title: "18-Month Post-Study Work Permit",
        description:
          "The opportunity to gain professional work experience in the UK after graduation.",
      },
      {
        title: "Global Network",
        description:
          "A multicultural academic environment that fosters strong international connections.",
      },
    ],
    processTitle: "What Matters in the Application Process?",
    processDescription:
      "Key elements such as course selection, English language proficiency, high school GPA, and a well-crafted personal statement form the foundation of a successful application. Choosing the right course and university plays a critical role in shaping both academic performance and long-term career development.",
    supportTitle: "Learn & Lodge Support",
    supportDescription:
      "We manage the entire undergraduate application process from a single center, including university research, application preparation, reference coordination, accommodation planning, and visa guidance—ensuring students move forward with clarity, confidence, and continuous support at every stage.",
  },

  masters: {
    title: "Master’s in the UK",
    intro:
      "Master’s programs in the UK offer intensive and focused academic development within a one-year structure. By combining academic depth, professional skill-building, and international exposure, this model enables students to take a strong and efficient step toward their career goals in a short period of time.",
    featuresTitle: "Key Features of UK Master’s Programs",
    features: [
      {
        title: "Completed in 1 Year",
        description:
          "A time-efficient structure that accelerates career progression.",
      },
      {
        title: "Field Specialization",
        description:
          "Programs provide intensive theoretical and technical knowledge tailored to specific disciplines.",
      },
      {
        title: "Global Connections",
        description:
          "Opportunities to build international academic and professional networks.",
      },
      {
        title: "18-Month Work Permit",
        description:
          "The option to gain professional experience in the UK after graduation.",
      },
    ],
    applicationTitle: "How Is the Application Process Structured?",
    applicationDescription:
      "Key components of a successful application include an academic transcript, letters of recommendation, a statement of purpose, and proof of English language proficiency. Ensuring that the chosen program aligns closely with the applicant’s academic background and career objectives is the most critical factor.",
    supportTitle: "Learn & Lodge Support",
    supportDescription:
      "We plan and manage the entire process with you—from program selection and document preparation to application submission, visa procedures, and settlement steps—ensuring your application is completed professionally and accurately.",
  },

  summerSchool: {
    title: "Summer Schools",
    intro:
      "Summer schools are comprehensive programs that enable young learners to improve their English while discovering new cultures in a safe and supportive social environment. Education, accommodation, activities, and supervision are provided as an integrated whole.",
    structureTitle: "What Does the Program Include?",
    structure: [
      {
        title: "Language Lessons",
        description:
          "Weekly lesson schedules designed according to students’ age and language level.",
      },
      {
        title: "Accommodation",
        description:
          "Carefully selected homestays or supervised dormitory options.",
      },
      {
        title: "Activities",
        description:
          "A rich program of sports, arts, social events, and city tours.",
      },
      {
        title: "Supervision",
        description:
          "24/7 student monitoring and security to ensure safety and well-being.",
      },
    ],
    suitableTitle: "Who Is It Suitable For?",
    suitableDescription:
      "Programs are available for students aged 9–17, with various campus and program alternatives. Age, interests, educational needs, and safety criteria are prioritized when making selections.",
    supportTitle: "Learn & Lodge Support",
    supportDescription:
      "We manage the entire process end to end—including program selection, registration, family briefings, flight planning, and visa procedures if required—ensuring students enjoy a safe, enriching, and memorable summer experience.",
  },

  visa: {
    title: "Visa",
    intro:
      "UK education visa applications are structured according to the duration of the program, the school’s acceptance, and the applicant’s financial eligibility. Based on individual circumstances, the most appropriate visa category—such as a Student Visa, Short-Term Study Visa, or Visitor Visa—is selected.",
    stepsTitle: "Key Stages of the Visa Process",
    steps: [
      {
        title: "Document Preparation",
        description:
          "Passport, financial documents, and official acceptance letters are gathered and reviewed.",
      },
      {
        title: "Translations",
        description:
          "All required documents are translated into English in line with visa standards.",
      },
      {
        title: "Application Form",
        description:
          "The visa application form is completed accurately and in full.",
      },
      {
        title: "Appointment & Biometrics",
        description:
          "Guidance is provided for booking biometric appointments on suitable dates.",
      },
      {
        title: "Process Tracking",
        description:
          "The application is monitored closely until a final decision is issued.",
      },
    ],
    whyTitle: "Why Professional Support Matters",
    whyDescription:
      "The UK visa process is highly technical and detail-oriented. Even minor errors can result in delays or refusals. Selecting the correct visa category and preparing a complete, well-structured application directly increases the likelihood of success.",
    supportTitle: "Learn & Lodge Support",
    supportDescription:
      "We provide guidance throughout the visa application process in line with your education plan, supporting a correct, organised, and secure progression.",
  },
},
  }

  const t = content[language]

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#566238] mb-4">{t.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <Tabs defaultValue="language" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-[#566238]/10">
            <TabsTrigger value="language" className="data-[state=active]:bg-[#566238] data-[state=active]:text-white">
              {t.tabs.language}
            </TabsTrigger>
            <TabsTrigger value="university" className="data-[state=active]:bg-[#566238] data-[state=active]:text-white">
              {t.tabs.university}
            </TabsTrigger>
            <TabsTrigger value="master" className="data-[state=active]:bg-[#566238] data-[state=active]:text-white">
              {t.tabs.master}
            </TabsTrigger>
            <TabsTrigger value="summer" className="data-[state=active]:bg-[#566238] data-[state=active]:text-white">
              {t.tabs.summer}
            </TabsTrigger>
            <TabsTrigger value="visa" className="data-[state=active]:bg-[#566238] data-[state=active]:text-white">
              {t.tabs.visa}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="language" className="space-y-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">{t.languageSchool.intro}</p>
              <p className="text-foreground leading-relaxed mt-4">{t.languageSchool.programInfo}</p>
              <p className="text-foreground leading-relaxed mt-4">{t.languageSchool.citySelection}</p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#566238] mb-8 text-center">
                {t.languageSchool.citiesTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {t.languageSchool.cities.map((city, index) => (
                  <CityFlipCard key={index} name={city.name} description={city.description} imageUrl={city.image} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#566238] mb-4 text-center">
                {t.languageSchool.schoolsTitle}
              </h3>
              <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                {t.languageSchool.schoolsDescription}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {t.languageSchool.schools.map((school, index) => (
                  <Card
                    key={index}
                    className="border-[#566238]/20 hover:border-[#566238] transition-colors cursor-pointer group"
                    onClick={() => handleSchoolClick(school)}
                  >
                    <CardContent className="p-8 flex items-center justify-center min-h-[200px]">
                      <img
                        src={school.logo || "/placeholder.svg"}
                        alt={school.name}
                        className="max-w-full h-auto max-h-32 object-contain group-hover:scale-105 transition-transform"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#566238] text-center">
                  {t.languageSchool.supportTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-foreground leading-relaxed max-w-4xl mx-auto text-lg">
                  {t.languageSchool.supportDescription}
                </p>
                <div className="text-center space-y-4 pt-4">
                  <p className="text-foreground leading-relaxed max-w-3xl mx-auto">{t.whatsappCTA}</p>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-[#566238] hover:bg-[#6b7845] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.whatsappButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="university" className="space-y-8">
            <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden mb-8">
              <img
                src="/university-lecture.jpg"
                alt="University Education"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">{t.university.intro}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#566238] mb-6">{t.university.advantagesTitle}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {t.university.advantages.map((advantage, index) => (
                  <Card key={index} className="border-[#566238]/20">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#566238] flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-[#AEBd71] flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {advantage.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{advantage.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-xl text-[#566238]">{t.university.processTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{t.university.processDescription}</p>
              </CardContent>
            </Card>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#566238] text-center">
                  {t.university.supportTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-foreground leading-relaxed max-w-4xl mx-auto text-lg">
                  {t.university.supportDescription}
                </p>
                <div className="text-center space-y-4 pt-4">
                  <p className="text-foreground leading-relaxed max-w-3xl mx-auto">{t.whatsappCTA}</p>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-[#566238] hover:bg-[#6b7845] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.whatsappButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="master" className="space-y-8">
            <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden mb-8">
              <img
                src="/master-graduation.jpg"
                alt="Master's Degree"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">{t.masters.intro}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#566238] mb-6">{t.masters.featuresTitle}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {t.masters.features.map((feature, index) => (
                  <Card key={index} className="border-[#566238]/20">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#566238] flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-[#AEBd71] flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-xl text-[#566238]">{t.masters.applicationTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{t.masters.applicationDescription}</p>
              </CardContent>
            </Card>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#566238] text-center">
                  {t.masters.supportTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-foreground leading-relaxed max-w-4xl mx-auto text-lg">
                  {t.masters.supportDescription}
                </p>
                <div className="text-center space-y-4 pt-4">
                  <p className="text-foreground leading-relaxed max-w-3xl mx-auto">{t.whatsappCTA}</p>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-[#566238] hover:bg-[#6b7845] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.whatsappButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="summer" className="space-y-8">
            <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden mb-8">
              <img src="/summer-school.jpg" alt="Summer School" className="w-full h-full object-cover object-center" />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">{t.summerSchool.intro}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#566238] mb-6">{t.summerSchool.structureTitle}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {t.summerSchool.structure.map((item, index) => (
                  <Card key={index} className="border-[#566238]/20">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#566238] flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-[#AEBd71] flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-xl text-[#566238]">{t.summerSchool.suitableTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{t.summerSchool.suitableDescription}</p>
              </CardContent>
            </Card>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#566238] text-center">
                  {t.summerSchool.supportTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-foreground leading-relaxed max-w-4xl mx-auto text-lg">
                  {t.summerSchool.supportDescription}
                </p>
                <div className="text-center space-y-4 pt-4">
                  <p className="text-foreground leading-relaxed max-w-3xl mx-auto">{t.whatsappCTA}</p>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-[#566238] hover:bg-[#6b7845] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.whatsappButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visa" className="space-y-8">
            <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden mb-8">
              <img src="/visa-passport.jpg" alt="UK Visa" className="w-full h-full object-cover object-center" />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed">{t.visa.intro}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#566238] mb-6">{t.visa.stepsTitle}</h3>
              <div className="space-y-4">
                {t.visa.steps.map((step, index) => (
                  <Card key={index} className="border-[#566238]/20">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#566238] flex items-start gap-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#566238] text-white flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground ml-11">{step.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-xl text-[#566238]">{t.visa.whyTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{t.visa.whyDescription}</p>
              </CardContent>
            </Card>

            <Card className="border-[#566238]/20 bg-[#566238]/5">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#566238] text-center">{t.visa.supportTitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-foreground leading-relaxed max-w-4xl mx-auto text-lg">
                  {t.visa.supportDescription}
                </p>
                <div className="text-center space-y-4 pt-4">
                  <p className="text-foreground leading-relaxed max-w-3xl mx-auto">{t.whatsappCTA}</p>
                  <Button
                    onClick={handleWhatsAppContact}
                    className="bg-[#566238] hover:bg-[#6b7845] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.whatsappButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <SchoolModal
        school={selectedSchool}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        language={language}
      />
    </section>
  )
}
