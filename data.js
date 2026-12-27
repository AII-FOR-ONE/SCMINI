/**
 * SCMINI Student Council Data
 * -------------------------------------------------
 * แก้ไขชื่อ ตำแหน่ง คำคม นโยบาย และพาธรูปภาพ (photo) ได้ที่นี่เลยครับ
 * ตัวอย่าง: photo: "./assets/member-01.jpg"
 */
window.COUNCIL_MEMBERS = [
  {
    id: "01",
    code: "SC-01 // LEADER",
    faction: "SCMINI EXECUTIVE",
    name: "ประธานสภานักเรียน",
    nameEn: "PRESIDENT",
    role: "หัวหน้าคณะกรรมการสภานักเรียน",
    giantWord: "ASCEND",
    stars: 6,
    accent: "#e11d74",
    accentGlow: "rgba(225, 29, 116, 0.58)",
    accentSoft: "rgba(225, 29, 116, 0.16)",
    accentDeep: "#4a0826",
    accentSecondary: "#a855f7",
    photo: "",
    motto: "“นำทุกไอเดียของนักเรียน ให้กลายเป็นความจริงที่ยิ่งใหญ่กว่าเดิม”",
    bio: "ผู้นำหลักของทีมสภานักเรียน ดูแลภาพรวมการประสานงานระหว่างนักเรียน คณะครู และฝ่ายบริหาร พร้อมขับเคลื่อนโครงการสำคัญของโรงเรียนให้เกิดผลลัพธ์ที่จับต้องได้",
    missions: [
      "ยกระดับกิจกรรมโรงเรียนให้สนุก ทันสมัย และทุกคนมีส่วนร่วม",
      "เปิดช่องทางรับฟังเสียงนักเรียนแบบโปร่งใสและตอบกลับรวดเร็ว",
      "สร้างวัฒนธรรมทีมสภาที่ทำงานเป็นระบบและพร้อมช่วยเหลือทุกกลุ่ม"
    ],
    stats: [
      { label: "LEADERSHIP", value: 98 },
      { label: "STRATEGY", value: 94 },
      { label: "COMMUNICATION", value: 92 },
      { label: "EXECUTION", value: 95 }
    ],
    featured: true
  },
  {
    id: "02",
    code: "SC-02 // OPERATIONS",
    faction: "SCMINI COMMAND",
    name: "รองประธานสภานักเรียน",
    nameEn: "VICE PRESIDENT",
    role: "ฝ่ายบริหารและประสานงานกลาง",
    giantWord: "VANGUARD",
    stars: 6,
    accent: "#dc2626",
    accentGlow: "rgba(220, 38, 38, 0.58)",
    accentSoft: "rgba(220, 38, 38, 0.16)",
    accentDeep: "#450a0a",
    accentSecondary: "#f97316",
    photo: "",
    motto: "“แผนที่ชัดเจนคือจุดเริ่มต้นของการลงมือทำที่ไม่เคยพลาด”",
    bio: "มือขวาของประธานสภา คอยควบคุมตารางงาน ดูแลความเรียบร้อยหน้างาน และแก้ปัญหาเฉพาะหน้าในทุกกิจกรรมใหญ่ของโรงเรียน",
    missions: [
      "บริหารคิวงานและประสานงานระหว่างฝ่ายต่าง ๆ ให้ลื่นไหล",
      "ติดตามความคืบหน้าโครงการให้เสร็จทันตามเป้าหมาย",
      "สนับสนุนและดูแลสวัสดิการของเพื่อนนักเรียนทุกคน"
    ],
    stats: [
      { label: "LEADERSHIP", value: 93 },
      { label: "STRATEGY", value: 96 },
      { label: "COMMUNICATION", value: 89 },
      { label: "EXECUTION", value: 97 }
    ],
    featured: false
  },
  {
    id: "03",
    code: "SC-03 // ARCHIVE",
    faction: "SCMINI CHRONICLE",
    name: "เลขานุการสภานักเรียน",
    nameEn: "SECRETARY",
    role: "ฝ่ายเอกสารและบันทึกการประชุม",
    giantWord: "CHRONICLE",
    stars: 5,
    accent: "#c0266e",
    accentGlow: "rgba(192, 38, 110, 0.56)",
    accentSoft: "rgba(192, 38, 110, 0.16)",
    accentDeep: "#3b0a24",
    accentSecondary: "#f472b6",
    photo: "",
    motto: "“รายละเอียดเล็ก ๆ คือสิ่งที่ทำให้งานใหญ่สมบูรณ์แบบ”",
    bio: "ผู้ดูแลความเรียบร้อยของเอกสารทั้งหมด จัดทำบันทึกการประชุม สรุปมติ และจัดระเบียบข้อมูลโครงการให้ตรวจสอบย้อนหลังได้ง่าย",
    missions: [
      "บันทึกและสรุปผลการประชุมสภานักเรียนอย่างเป็นระบบ",
      "จัดทำเอกสารขออนุญาตและรายงานสรุปกิจกรรม",
      "ดูแลคลังข้อมูลกลางของสภานักเรียนให้เป็นปัจจุบัน"
    ],
    stats: [
      { label: "LEADERSHIP", value: 86 },
      { label: "STRATEGY", value: 92 },
      { label: "COMMUNICATION", value: 94 },
      { label: "EXECUTION", value: 96 }
    ],
    featured: false
  },
  {
    id: "04",
    code: "SC-04 // TREASURY",
    faction: "SCMINI AEGIS",
    name: "เหรัญญิกสภานักเรียน",
    nameEn: "TREASURER",
    role: "ฝ่ายการเงินและงบประมาณ",
    giantWord: "AEGIS",
    stars: 5,
    accent: "#0ea5e9",
    accentGlow: "rgba(14, 165, 233, 0.58)",
    accentSoft: "rgba(14, 165, 233, 0.16)",
    accentDeep: "#082f49",
    accentSecondary: "#38bdf8",
    photo: "",
    motto: "“ทุกบาททุกสตางค์ต้องโปร่งใส ตรวจสอบได้ และคุ้มค่าที่สุด”",
    bio: "ผู้พิทักษ์งบประมาณของสภานักเรียน วางแผนการใช้จ่าย ควบคุมต้นทุน และทำบัญชีรายรับ-รายจ่ายอย่างชัดเจนเพื่อให้ทุกโครงการเดินหน้าได้เต็มประสิทธิภาพ",
    missions: [
      "วางแผนงบประมาณประจำปีและจัดสรรให้เหมาะกับแต่ละกิจกรรม",
      "จัดทำรายงานรายรับ-รายจ่ายที่โปร่งใสและตรวจสอบได้",
      "ประสานงานเรื่องสปอนเซอร์และทรัพยากรสนับสนุนโครงการ"
    ],
    stats: [
      { label: "LEADERSHIP", value: 85 },
      { label: "STRATEGY", value: 97 },
      { label: "COMMUNICATION", value: 88 },
      { label: "EXECUTION", value: 95 }
    ],
    featured: false
  },
  {
    id: "05",
    code: "SC-05 // MEDIA",
    faction: "SCMINI SIGNAL",
    name: "ประชาสัมพันธ์สภานักเรียน",
    nameEn: "PUBLIC RELATIONS",
    role: "ฝ่ายสื่อสาร โซเชียล และครีเอทีฟ",
    giantWord: "ECHO",
    stars: 5,
    accent: "#f43f5e",
    accentGlow: "rgba(244, 63, 94, 0.58)",
    accentSoft: "rgba(244, 63, 94, 0.16)",
    accentDeep: "#4c0519",
    accentSecondary: "#fb7185",
    photo: "",
    motto: "“สื่อสารให้ถึงใจ เพื่อเชื่อมทุกห้องเรียนเข้าไว้ด้วยกัน”",
    bio: "ตัวแทนเสียงของสภานักเรียน ดูแลคอนเทนต์ โปสเตอร์ วิดีโอ และช่องทางโซเชียลมีเดีย พร้อมสร้างภาพลักษณ์ที่น่าจดจำให้กับทุกกิจกรรมของโรงเรียน",
    missions: [
      "ประชาสัมพันธ์ข่าวสารและกิจกรรมสำคัญให้นักเรียนรับรู้ทั่วถึง",
      "ออกแบบสื่อสร้างสรรค์ทั้งภาพนิ่ง วิดีโอ และแคมเปญออนไลน์",
      "เป็นสะพานเชื่อมรับฟีดแบ็กจากนักเรียนกลับเข้าสู่ทีมสภา"
    ],
    stats: [
      { label: "LEADERSHIP", value: 88 },
      { label: "STRATEGY", value: 90 },
      { label: "COMMUNICATION", value: 99 },
      { label: "EXECUTION", value: 93 }
    ],
    featured: false
  }
];
