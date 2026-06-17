// Mock database for IT School

export const SCHOOL_INFO = {
  nameKh: "សាលា អាយធី (IT School)",
  nameEn: "IT School",
  slogan: "Developing Skills for the Digital Future",
  hotline: "012 345 678 / 098 765 432",
  email: "info@itschool.edu.kh",
  socials: {
    facebook: "https://facebook.com/itschool.edu.kh",
    telegram: "https://t.me/itschool_kh",
    youtube: "https://youtube.com/itschool_kh",
    tiktok: "https://tiktok.com/@itschool_kh"
  }
};

export const BRANCHES = [
  {
    id: "sr-sits",
    nameKh: "សាខាទី១ សៀមរាប (SITS)",
    nameEn: "SITS Information Technology School",
    addressKh:
      "ផ្លូវវត្តបូរ៍ ក្រុងសៀមរាប ខេត្តសៀមរាប",
    addressEn:
      "Wat Bo Road, Krong Siem Reap, Siem Reap, Cambodia",
    phone: "099 303 172",
    email: "sits@itschool.edu.kh",
    mapUrl:
      "https://maps.app.goo.gl/WNKtcpMhwCJuCpnUA",
    location: {
      lat: 13.361,
      lng: 103.859
    },
    image: "/images/branches/sits-siemreap.jpg"
  },


  {
    id: "sr-tech-smart",
    nameKh: "សាខាទី២ សៀមរាប (ធីច ស្មាត)",
    nameEn: "Teach Smart International School",
    addressKh:
      "ផ្លូវវត្តបូរ៍ ក្រុងសៀមរាប ខេត្តសៀមរាប",
    addressEn:
      "Wat Bo Road, Krong Siem Reap, Siem Reap, Cambodia",
    phone: "081 373 797",
    email: "techsmart@itschool.edu.kh",
    mapUrl:
      "https://maps.app.goo.gl/rQReD1NRX2YBPmZZ9",
    location: {
      lat: 13.361,
      lng: 103.859
    },
    image: "/images/branches/tech-smart.jpg"
  },


  {
    id: "sr-bcs",
    nameKh: "សាខាទី៣ សៀមរាប (ប៊ី ស៊ី អេស)",
    nameEn: "BCS Information Technology School",
    addressKh:
      "តំបន់ Sala Baitang ផ្លូវ ៥០ Aleah Road ក្រុងសៀមរាប",
    addressEn:
      "Sala Baitang Area, 50 Aleah Road, Krong Siem Reap, Cambodia",
    phone: "077 973 311",
    email: "bcs@itschool.edu.kh",
    mapUrl:
      "https://maps.app.goo.gl/JdcRrcEzPbJhHVer9",
    location: {
      lat: 13.350,
      lng: 103.861
    },
    image: "/images/branches/bcs.jpg"
  },


  {
    id: "sr-its",
    nameKh: "សាខាទី៤ សៀមរាប (អាយ ធី)",
    nameEn: "ITS Computer School",
    addressKh:
      "ក្រុងសៀមរាប ខេត្តសៀមរាប",
    addressEn:
      "Krong Siem Reap, Siem Reap, Cambodia",
    phone: "012 350 596",
    email: "its@itschool.edu.kh",
    mapUrl:
      "https://maps.app.goo.gl/ZNeo7DsrUbygJg4i9",
    location: {
      lat: 13.361,
      lng: 103.859
    },
    image: "/images/branches/its.jpg"
  }
];

export const IT_PROGRAMS = [
  {
    id: "graphic-design",
    titleKh: "វគ្គសិក្សា រចនាក្រាហ្វិក (Graphic Design)",
    titleEn: "Graphic Design Program",
    icon: "Palette",
    descriptionKh: "សិក្សាអំពីទ្រឹស្តីពណ៌ ការរចនាប្លង់ និមិត្តសញ្ញា និងការបង្កើតបដាផ្សព្វផ្សាយពាណិជ្ជកម្មកម្រិតខ្ពស់។",
    descriptionEn: "Learn color theory, layout design, typography, brand logo design, and high-converting marketing materials.",
    tools: ["Adobe Photoshop (Ps)", "Adobe Illustrator (Ai)", "CorelDRAW"],
    duration: "4 Months",
    fee: "$180"
  },
  {
    id: "video-editing",
    titleKh: "វគ្គសិក្សា កាត់តវីដេអូ និងផាត់ពណ៌ (Video Editor)",
    titleEn: "Video Editing & Effects Program",
    icon: "Video",
    descriptionKh: "សិក្សាពីការកាត់តវីដេអូ ការធ្វើចលនាអក្សរ និងរូបភាព ព្រមទាំងការផាត់ពណ៌កម្រិតអាជីព។",
    descriptionEn: "Master timeline editing, multi-cam sequences, motion graphics, visual effects, and professional color grading.",
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "CapCut Pro"],
    duration: "4 Months",
    fee: "$200"
  },
  {
    id: "architecture-3d",
    titleKh: "វគ្គសិក្សា គំនូរប្លង់ និង 3D (CAD & SketchUp)",
    titleEn: "AutoCAD & SketchUp Program",
    icon: "Compass",
    descriptionKh: "សិក្សាពីការគូរគំនូរប្លង់អគារ ២វិមាត្រ និងការបង្កើតគំរូ 3D ស្ថាបត្យកម្ម ព្រមទាំងការ Render រូបភាពឱ្យដូចពិតៗ។",
    descriptionEn: "Learn 2D architectural blueprint drafting, 3D structural modeling, interior/exterior walkthroughs, and realistic photo rendering.",
    tools: ["AutoCAD", "SketchUp", "V-Ray / Lumion"],
    duration: "3 Months",
    fee: "$150"
  },
  {
    id: "basic-office-repair",
    titleKh: "វគ្គសិក្សា កុំព្យូទ័ររដ្ឋបាល និងជួសជុល (Basic Computer & Repair)",
    titleEn: "Computer Office & Hardware Repair",
    icon: "Laptop",
    descriptionKh: "សិក្សាពីការប្រើប្រាស់កម្មវិធីការិយាល័យ ការវិភាគទិន្នន័យកម្រិតខ្ពស់ និងការដំឡើង ថែទាំ ជួសជុលគ្រឿងបន្លាស់កុំព្យូទ័រ។",
    descriptionEn: "Learn document formatting, professional presentations, advanced formulas (Excel VLOOKUP, Pivot), hardware troubleshooting, and OS installation.",
    tools: ["Microsoft Word & PowerPoint", "Advanced Excel", "Computer Troubleshooting & Repair"],
    duration: "3 Months",
    fee: "$120"
  },
  {
    id: "digital-marketing",
    titleKh: "វគ្គសិក្សា ទីផ្សារឌីជីថល និង MMO (Digital Marketing & Social Media)",
    titleEn: "Digital Marketing & MMO Program",
    icon: "TrendingUp",
    descriptionKh: "សិក្សាពីការគ្រប់គ្រងទំព័រហ្វេសប៊ុក យុទ្ធសាស្ត្រវីដេអូទិន្នន័យខ្លីលើ TikTok និងរបៀបបង្កើតប្រាក់ចំណូលតាមអនឡាញ (MMO)។",
    descriptionEn: "Learn Facebook Page management & ads campaign, TikTok content strategies, video monetization, and Make Money Online (MMO) strategies.",
    tools: ["Facebook Page Ads", "TikTok Creator", "YouTube & MMO Tools"],
    duration: "3 Months",
    fee: "$150"
  }
];

export const LANGUAGE_PROGRAMS = [
  {
    id: "english",
    titleKh: "វគ្គសិក្សា ភាសាអង់គ្លេស",
    titleEn: "English Language Courses",
    icon: "Globe",
    descriptionKh: "ភាសាអង់គ្លេសសម្រាប់ទំនាក់ទំនងទូទៅ និងភាសាអង់គ្លេសសម្រាប់ការងារ/អាជីវកម្ម។",
    descriptionEn: "General English communication, academic preparation (IELTS/TOEFL), and Business English.",
    levels: ["General English (Level 1 - 12)", "Business English", "English for Kids"],
    duration: "1 Year per level",
    fee: "$80 / Term"
  },
  {
    id: "chinese",
    titleKh: "វគ្គសិក្សា ភាសាចិន",
    titleEn: "Chinese Language Courses",
    icon: "Languages",
    descriptionKh: "ភាសាចិនតាំងពីកម្រិតដំបូង ទំនាក់ទំនងប្រចាំថ្ងៃ និងការត្រៀមប្រឡង HSK។",
    descriptionEn: "Chinese from beginner pinyin, everyday conversation, business communication, and HSK preparation.",
    levels: ["Beginner Chinese (Pinyin)", "HSK Preparation (HSK 1 - 6)", "Chinese for Business"],
    duration: "6 Months per level",
    fee: "$90 / Term"
  }
];

export const MOCK_STUDENTS = {
  "STD001": {
    password: "password123",
    nameKh: "សុខ ដារ៉ា",
    nameEn: "Sok Dara",
    gender: "Male",
    dob: "2002-05-12",
    branch: "Phnom Penh Campus",
    program: "Graphic Design & English",
    batch: "Batch 18",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120",
    grades: [
      { subject: "Adobe Photoshop (Ps)", credit: 3, score: 92, grade: "A" },
      { subject: "Adobe Illustrator (Ai)", credit: 3, score: 88, grade: "B+" },
      { subject: "CorelDRAW Layouts", credit: 2, score: 85, grade: "B" },
      { subject: "Color Theory & Branding", credit: 2, score: 95, grade: "A" },
      { subject: "English Academic Speaking", credit: 3, score: 90, grade: "A" }
    ],
    attendance: "96%",
    gpa: 3.82,
    status: "Pass"
  },
  "STD002": {
    password: "password123",
    nameKh: "ចាន់ ណារី",
    nameEn: "Chan Nary",
    gender: "Female",
    dob: "2003-09-20",
    branch: "Siem Reap Campus",
    program: "Video Editing & Chinese",
    batch: "Batch 18",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120",
    grades: [
      { subject: "Adobe Premiere Pro Editing", credit: 3, score: 94, grade: "A" },
      { subject: "Adobe After Effects Animation", credit: 3, score: 91, grade: "A" },
      { subject: "CapCut Pro Speed Edits", credit: 2, score: 96, grade: "A" },
      { subject: "Audio Mixing & Color Grading", credit: 2, score: 89, grade: "B+" },
      { subject: "Chinese Conversation HSK 2", credit: 3, score: 85, grade: "B" }
    ],
    attendance: "98%",
    gpa: 3.88,
    status: "Pass"
  },
  "STD003": {
    password: "password123",
    nameKh: "កែវ ពិសិដ្ឋ",
    nameEn: "Keo Piseth",
    gender: "Male",
    dob: "2001-11-05",
    branch: "Battambang Campus",
    program: "AutoCAD & SketchUp Architectural Drawing",
    batch: "Batch 17",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
    grades: [
      { subject: "AutoCAD 2D Drafting", credit: 4, score: 84, grade: "B" },
      { subject: "SketchUp 3D Modeling", credit: 4, score: 86, grade: "B+" },
      { subject: "V-Ray Lighting & Textures", credit: 3, score: 80, grade: "C+" },
      { subject: "Construction Blueprint Reading", credit: 2, score: 90, grade: "A" }
    ],
    attendance: "91%",
    gpa: 3.42,
    status: "Pass"
  },
  "STD004": {
    password: "password123",
    nameKh: "វណ្ណៈ រដ្ឋា",
    nameEn: "Vannak Rotha",
    gender: "Male",
    dob: "2000-02-14",
    branch: "Kampong Cham Campus",
    program: "Basic Computer & MMO",
    batch: "Batch 19",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
    grades: [
      { subject: "MS Word & PowerPoint Formatting", credit: 3, score: 95, grade: "A" },
      { subject: "Advanced MS Excel Operations", credit: 3, score: 91, grade: "A" },
      { subject: "PC Troubleshooting & OS Installation", credit: 3, score: 88, grade: "B+" },
      { subject: "Facebook & Social Ads Strategy", credit: 2, score: 82, grade: "B" },
      { subject: "MMO Affiliate & Content Creation", credit: 2, score: 86, grade: "B+" }
    ],
    attendance: "94%",
    gpa: 3.68,
    status: "Pass"
  }
};
