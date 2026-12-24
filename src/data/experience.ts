export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  period: string;
  description: string;
  tag: string;
  iconType: "academic" | "military" | "international" | "hospital" | "milestone";
  highlights: string[];
}

export const careerTimeline: ExperienceItem[] = [
  {
    id: "exp-current-icu",
    role: "Chief Consultant (ICU)",
    institution: "Universal Medical College Hospital Ltd.",
    period: "2012–Present",
    description:
      "Leading the tertiary Intensive Care Unit (ICU) and critical care clinical governance. Overseeing multi-disciplinary resuscitation, ventilator management, critical hemodynamic protocols, and complex surgical pre-anesthetic clearances.",
    tag: "Current Clinical Leadership",
    iconType: "hospital",
    highlights: [
      "Head of Multi-Bed Advanced Intensive Care Unit",
      "Lead consultant for acute multi-organ resuscitation & ARDS",
      "Senior pre-operative risk evaluator for major surgeries"
    ]
  },
  {
    id: "exp-mymensingh",
    role: "General Duty Medical Officer",
    institution: "Mymensingh Medical College",
    period: "2015–2018",
    description:
      "Served with distinction, contributing to medical education and advanced anesthesia practices.",
    tag: "Academic & Clinical Service",
    iconType: "academic",
    highlights: [
      "Clinical bedside teaching for medical undergraduates and interns",
      "Contributed to departmental surgical anesthesia workflows",
      "Participated in regional healthcare quality and safety reviews"
    ]
  },
  {
    id: "exp-cmh-prof",
    role: "Professor",
    institution: "Combined Military Hospital (CMH)",
    period: "1981–2011",
    description:
      "Served with distinction, contributing to medical education and advanced anesthesia practices.",
    tag: "Military Medical Leadership",
    iconType: "military",
    highlights: [
      "Three decades of distinguished military service culminating in Brigadier General (Retd.) rank",
      "Directed academic training for post-graduate FCPS, MCPS, and DA trainees in Anesthesiology",
      "Supervised thousands of high-complexity cardiac, neuro, pediatric, and trauma anesthetic cases"
    ]
  },
  {
    id: "exp-haiti",
    role: "Visited Haiti as Anesthesiologist and Leader of Medical Team",
    institution: "United Nations / International Peacekeeping & Humanitarian Medical Mission",
    period: "1992–1993",
    description:
      "Served with distinction, contributing to medical education and advanced anesthesia practices.",
    tag: "International Mission & Leadership",
    iconType: "international",
    highlights: [
      "Led national contingent of military and civilian medical personnel in challenging operational terrain",
      "Delivered trauma resuscitation and critical emergency surgical support",
      "Commended for leadership, operational resilience, and cross-cultural medical care"
    ]
  },
  {
    id: "exp-mozambique",
    role: "Visited Mozambique as Anesthesiologist",
    institution: "United Nations Humanitarian Assistance Medical Delegation",
    period: "1992–1993",
    description:
      "Served with distinction, contributing to medical education and advanced anesthesia practices.",
    tag: "International Mission",
    iconType: "international",
    highlights: [
      "Provided critical anesthesia and perioperative care in post-conflict humanitarian medical sectors",
      "Trained local operating theater teams on airway security and patient monitoring",
      "Administered emergency and field anesthesia under demanding resource constraints"
    ]
  },
  {
    id: "exp-anesthetist-start",
    role: "Became Anesthetist",
    institution: "Specialist Accreditation & Fellowship Qualification",
    period: "1st January, 1985",
    description:
      "Served with distinction, contributing to medical education and advanced anesthesia practices.",
    tag: "Career Defining Milestone",
    iconType: "milestone",
    highlights: [
      "Formal induction into the specialty of Anesthesiology",
      "Embarked on advanced fellowship training and specialized clinical coursework",
      "Laid foundation for 28+ years of dedicated perioperative excellence"
    ]
  }
];
