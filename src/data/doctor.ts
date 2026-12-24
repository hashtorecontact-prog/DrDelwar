export interface ChamberInfo {
  id: string;
  name: string;
  shortName: string;
  position?: string;
  address: string;
  locationArea: string;
  visitingHours: string;
  closedOn: string;
  phone: string;
  phoneDisplay: string;
  mapQuery: string;
  mapEmbedUrl: string;
  notes?: string;
}

export interface DoctorProfile {
  name: string;
  prefix: string;
  honorific: string;
  fullName: string;
  specialization: string;
  subSpecialties: string[];
  qualifications: string[];
  experienceYears: string;
  currentRole: string;
  currentHospital: string;
  bioShort: string;
  bioLong: string[];
  missionStatement: string;
  medicalPhilosophy: string[];
  areasOfExpertise: {
    category: string;
    description: string;
    items: string[];
  }[];
  keyStatistics: {
    value: string;
    numericValue: number;
    suffix: string;
    label: string;
    sublabel: string;
  }[];
  contact: {
    email: string;
    whatsapp: string;
    whatsappFormatted: string;
    whatsappUrl: string;
  };
  portraits: {
    mainStudio: string;
    hospitalCorridor: string;
    consultationDesk: string;
    logo: string;
  };
  chambers: ChamberInfo[];
  testimonials: {
    id: string;
    quote: string;
    author: string;
    role: string;
    category: string;
  }[];
}

export const doctorData: DoctorProfile = {
  prefix: "Brig. Gen. (Retd.)",
  honorific: "Professor Dr.",
  name: "M. H. M. Delwar Hossain",
  fullName: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain",
  specialization: "Anesthesiologist, Critical Care & Pain Management Specialist",
  subSpecialties: [
    "Cardiac Anesthesia",
    "Neuro Anesthesia",
    "Pediatric Anesthesia",
    "General Anesthesia",
    "Trauma Anesthesia",
    "Advanced Pain Management",
    "Critical Care (ICU) Medicine",
    "Perioperative Medicine"
  ],
  qualifications: ["MBBS", "DA", "MCPS", "FCPS"],
  experienceYears: "28+",
  currentRole: "Chief Consultant (ICU)",
  currentHospital: "Universal Medical College Hospital Ltd.",
  bioShort:
    "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain is a renowned Anesthesiologist and Critical Care Specialist with over 28 years of professional medical excellence, serving distinguished military and civilian tertiary healthcare institutions.",
  bioLong: [
    "I am Brig. Gen. (Retd.) Prof. Dr. MHM Delwar Hossain, an Anesthesiologist with more than 28 years of dedicated clinical experience. My lifelong mission has always been to ensure safe, effective, and comfortable treatment for every patient under my care.",
    "Throughout my career, I have served in key medical institutions across the nation and internationally, including the Joint Military Hospital (JMH), Combined Military Hospital (CMH), and Universal Medical College & Hospital Ltd.",
    "My comprehensive clinical expertise encompasses Cardiac Anesthesia, Neuro Anesthesia, Pediatric Anesthesia, General Anesthesia, and Trauma Anesthesia. I also specialize in advanced interventional pain management, providing targeted therapeutic solutions for arthritis, persistent nerve pain, spinal conditions, trigeminal/maxillary neuralgia, and acute post-surgical discomfort.",
    "My focus is always centered on patient safety, physiological stability, absolute comfort, and rapid post-operative recovery."
  ],
  missionStatement:
    "Delivering trusted, evidence-based anesthesia care, intensive critical support, and compassionate pain relief with clinical precision and patient dignity.",
  medicalPhilosophy: [
    "Patient Safety Above All: Anesthesia is not merely making a patient sleep; it is the vigilant guardian of human physiological stability throughout surgical intervention.",
    "Compassionate Pain Management: Pain should never be an accepted aftermath of illness or surgery. Modern multimodal pain relief restores function, dignity, and quality of life.",
    "Rigorous Pre-Operative Assessment: Detailed risk stratification and thorough cardiopulmonary preparation turn high-risk surgical candidates into safe operative successes.",
    "Continuous ICU Vigilance: In critical care, minutes matter. Rapid diagnostic acumen paired with humane bedside care guides critically ill patients back to recovery."
  ],
  areasOfExpertise: [
    {
      category: "Surgical Anesthesia Specialties",
      description: "Comprehensive perioperative anesthetic care for major and complex surgical procedures.",
      items: [
        "Cardiac & Thoracic Anesthesia",
        "Neuro & Cranial Anesthesia",
        "Pediatric & Neonatal Surgical Anesthesia",
        "Trauma & Emergency Surgical Support",
        "Obstetric & Gynecological Anesthesia"
      ]
    },
    {
      category: "Interventional Pain Management",
      description: "Targeted, minimally invasive therapies for severe acute and debilitating chronic pain disorders.",
      items: [
        "Maxillary Nerve Block & Facial Pain Relief",
        "Spinal Epidural & Facet Joint Injections",
        "Chronic Arthritis & Joint Degeneration Therapy",
        "Neuropathic & Peripheral Nerve Pain Management",
        "Post-Surgical Discomfort & Multimodal Analgesia"
      ]
    },
    {
      category: "Critical Care & ICU Supervision",
      description: "Advanced life support, invasive hemodynamic monitoring, and mechanical ventilation.",
      items: [
        "Chief Consultant Direction for Multi-Disciplinary ICU",
        "Sepsis, ARDS & Multi-Organ Failure Management",
        "Invasive Arterial & Central Venous Line Placement",
        "Perioperative Stabilization for Critically Ill Patients",
        "Post-Cardiac Arrest & Neuro-Intensive Care"
      ]
    }
  ],
  keyStatistics: [
    {
      value: "28+",
      numericValue: 28,
      suffix: "+",
      label: "Years of Medical Experience",
      sublabel: "Clinical & Academic Leadership"
    },
    {
      value: "4",
      numericValue: 4,
      suffix: "",
      label: "Prestigious Qualifications",
      sublabel: "MBBS, DA, MCPS, FCPS"
    },
    {
      value: "3",
      numericValue: 3,
      suffix: "",
      label: "Consultation Chambers",
      sublabel: "Convenient Access in Dhaka"
    },
    {
      value: "100%",
      numericValue: 100,
      suffix: "%",
      label: "Patient Safety Commitment",
      sublabel: "Gold-Standard Perioperative Care"
    }
  ],
  contact: {
    email: "contact@drmhmdelwar.com",
    whatsapp: "+880 1718-146276",
    whatsappFormatted: "+880 1718-146276",
    whatsappUrl: "https://wa.me/8801718146276"
  },
  portraits: {
    mainStudio: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png",
    hospitalCorridor: "/assets/aistudio/Dr_MHM_Delwar_Portrait_609af82c.jpg",
    consultationDesk: "/assets/aistudio/Dr_MHM_Delwar_landscape_992fd04a.png",
    logo: "/assets/aistudio/Dr_MHM_Delwar_Portrait_logo_5b757f5a.png"
  },
  chambers: [
    {
      id: "ibn-sina",
      name: "Ibn Sina Diagnostic Center, Dhanmondi",
      shortName: "Ibn Sina Dhanmondi",
      address: "House #48, Road #9/A, Dhanmondi, Dhaka - 1209",
      locationArea: "Dhanmondi, Dhaka",
      visitingHours: "6:00 PM – 6:30 PM",
      closedOn: "Closed on Friday",
      phone: "+8809610010615",
      phoneDisplay: "+880 9610-010615",
      mapQuery: "Ibn Sina Diagnostic Center House 48 Road 9A Dhanmondi Dhaka 1209",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Ibn%20Sina%20Diagnostic%20Center%20House%2048%20Road%209A%20Dhanmondi%20Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed",
      notes: "Early booking is recommended due to focused evening consultation slots."
    },
    {
      id: "universal-medical",
      name: "Universal Medical College Hospital Ltd.",
      shortName: "Universal Medical College",
      position: "Chief Consultant (ICU)",
      address: "74G/75, Peacock Square, New Airport Road, Dhaka-1215, Bangladesh",
      locationArea: "Mohakhali / New Airport Road, Dhaka",
      visitingHours: "06:00 PM – 08:00 PM",
      closedOn: "Closed on Friday",
      phone: "10667",
      phoneDisplay: "10667 / +880 9606-111222",
      mapQuery: "Universal Medical College Hospital Mohakhali Dhaka",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Universal%20Medical%20College%20Hospital%20Mohakhali%20Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed",
      notes: "Direct ICU Consultation, Pre-Operative Risk Evaluations, and Inpatient Reviews."
    },
    {
      id: "mahmuda-medical",
      name: "Mahmuda Medical & Dental Center",
      shortName: "Mahmuda Medical Center",
      address: "House 1090 (1st Floor), Road 6/A Avenue 8, Mirpur DOHS, Dhaka",
      locationArea: "Mirpur DOHS, Dhaka",
      visitingHours: "8:00 PM – 10:00 PM",
      closedOn: "Closed on Friday",
      phone: "+8801680274801",
      phoneDisplay: "+880 1680-274801",
      mapQuery: "Mahmuda Medical & Dental Center Mirpur DOHS Dhaka",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Mirpur%20DOHS%20Avenue%208%20Road%206A%20Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed",
      notes: "Convenient late evening clinic for DOHS and Mirpur residents."
    }
  ],
  testimonials: [
    {
      id: "test-1",
      quote:
        "Dr. Delwar provided exceptional care during my surgery. His expertise in anesthesia and pain management made the whole experience safe and comfortable. I am truly grateful for his guidance and attention.",
      author: "Amina R.",
      role: "Surgical Patient",
      category: "General & Surgical Anesthesia"
    },
    {
      id: "test-2",
      quote:
        "I have been consulting Dr. Delwar for chronic pain management. His thorough approach and personalized treatment plan have significantly improved my quality of life. Highly recommended!",
      author: "Rafiq H.",
      role: "Pain Management Patient",
      category: "Chronic Pain & Arthritis Therapy"
    },
    {
      id: "test-3",
      quote:
        "As a critical care patient, I felt completely safe under Dr. Delwar's supervision. His professionalism, compassion, and knowledge are unmatched. He genuinely cares about his patients' well-being.",
      author: "Farhana S.",
      role: "ICU Patient Family Member",
      category: "Critical Care Supervision"
    }
  ]
};
