export interface MedicalService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: string;
  keyFeatures: string[];
  clinicalFocus: string[];
  patientBenefits: string[];
}

export const medicalServices: MedicalService[] = [
  {
    id: "general-anesthesia",
    slug: "general-anesthesia",
    title: "General Anesthesia",
    shortDescription:
      "State-of-the-art reversible unconsciousness and total pain insensibility for complex major surgical interventions with rigorous continuous hemodynamic monitoring.",
    fullDescription:
      "General anesthesia induces a carefully controlled, medically reversible state of unconsciousness, muscle relaxation, and profound pain suppression. With over 28 years of clinical leadership across premier military and civilian hospitals, Prof. Dr. Delwar provides individualized anesthetic protocols using modern volatile agents, total intravenous anesthesia (TIVA), and cutting-edge continuous monitoring of airway pressures, end-tidal carbon dioxide, oxygenation, and depth of anesthesia.",
    iconName: "Activity",
    category: "Surgical Anesthesia",
    keyFeatures: [
      "Rigorous pre-anesthetic cardiovascular and airway assessment",
      "Customized drug dosing tailored to patient age and organ function",
      "Real-time continuous invasive and non-invasive hemodynamic tracking",
      "Smooth, rapid emergence with minimal post-operative nausea"
    ],
    clinicalFocus: [
      "Major abdominal and gastrointestinal procedures",
      "Cardiothoracic and vascular surgeries",
      "Complex orthopedic reconstructions",
      "Advanced laparoscopic and minimally invasive surgeries"
    ],
    patientBenefits: [
      "Complete absence of pain and surgical awareness",
      "Careful multi-organ physiological protection throughout surgery",
      "Rapid and comfortable recovery in post-anesthesia care units"
    ]
  },
  {
    id: "neuro-pediatric-anesthesia",
    slug: "neuro-pediatric-anesthesia",
    title: "Neuro & Pediatric Anesthesia",
    shortDescription:
      "Specialized anesthetic management protecting delicate cerebral hemodynamics and delivering gentle, compassionate perioperative care for pediatric and neonatal patients.",
    fullDescription:
      "Neuroanesthesia demands exact regulation of intracranial pressure, cerebral perfusion pressure, and brain relaxation to safeguard critical neurological pathways. In pediatric surgery, children have unique respiratory and metabolic requirements. Prof. Dr. Delwar combines decades of specialized experience in CMH and university medical centers to provide gentle, safe, weight-adjusted anesthetic care that eases child anxiety while maintaining utmost clinical precision.",
    iconName: "Brain",
    category: "Specialized Anesthesia",
    keyFeatures: [
      "Targeted cerebral perfusion and intracranial pressure control",
      "Neuro-monitoring friendly anesthetic depth management",
      "Compassionate child-friendly induction reducing separation anxiety",
      "Micro-dosed pediatric pharmacology and specialized airway equipment"
    ],
    clinicalFocus: [
      "Craniotomies, aneurysm surgeries, and spinal canal operations",
      "Pediatric congenital anomalies and general pediatric surgeries",
      "Pediatric day-care procedures and diagnostic imaging sedation"
    ],
    patientBenefits: [
      "Cerebral protection and reduced neurological morbidity",
      "Trauma-free anesthetic experience for children and peace of mind for parents",
      "Optimized fluid and temperature management throughout surgery"
    ]
  },
  {
    id: "regional-spinal-anesthesia",
    slug: "regional-spinal-anesthesia",
    title: "Regional & Spinal Anesthesia Procedures",
    shortDescription:
      "Targeted central neuraxial and peripheral nerve blocks delivering precise site-specific numbness, superior muscle relaxation, and extended post-operative pain relief.",
    fullDescription:
      "Regional anesthesia—including spinal (subarachnoid), epidural, and combined spinal-epidural (CSE) techniques—blocks pain signals from specific anatomical regions while allowing the patient to remain comfortably conscious or lightly sedated. This approach eliminates the systemic recovery demands of general anesthesia and delivers outstanding post-operative analgesia lasting hours to days.",
    iconName: "ShieldAlert",
    category: "Neuraxial & Regional",
    keyFeatures: [
      "Sub-millimeter precision in spinal and epidural needle placement",
      "Ultrasound-guided peripheral nerve blocks for extremity procedures",
      "Substantially reduced risk of pulmonary and deep vein thrombotic complications",
      "Continuous epidural catheter options for extended multi-day pain relief"
    ],
    clinicalFocus: [
      "Lower extremity orthopedic surgeries (hip, knee, ankle)",
      "Urological, hernia, and lower abdominal interventions",
      "Vascular reconstruction in high-risk pulmonary patients"
    ],
    patientBenefits: [
      "Rapid post-operative oral intake and quicker return to mobility",
      "Minimal grogginess, throat soreness, or anesthetic hangover",
      "Significantly reduced need for systemic opioid painkillers"
    ]
  },
  {
    id: "advanced-pain-management",
    slug: "advanced-pain-management",
    title: "Advanced Pain Management (Including Maxillary Nerve Block)",
    shortDescription:
      "Comprehensive interventional and multimodal medical solutions for intractable trigeminal/maxillary neuralgia, severe spinal disorders, arthritis, and chronic neuropathic conditions.",
    fullDescription:
      "Debilitating pain shatters quality of life. Prof. Dr. Delwar specializes in interventional pain medicine, applying targeted diagnostic and therapeutic nerve blocks—notably including the Maxillary Nerve Block for intractable facial neuralgia, craniofacial pain syndromes, and chronic neuropathic disorders. Patients suffering from long-standing arthritis, sciatica, facet joint arthropathy, and intractable post-surgical pain receive custom multimodal therapies combining targeted injections, pharmacological optimization, and rehabilitative support.",
    iconName: "HeartPulse",
    category: "Interventional Pain",
    keyFeatures: [
      "Specialized Maxillary Nerve Block for refractory facial and trigeminal pain",
      "Targeted spine interventions: transforaminal, interlaminar epidural, facet blocks",
      "Intra-articular therapeutic injections for chronic degenerative joint arthritis",
      "Evidence-based multimodal pharmacology avoiding chronic opioid dependency"
    ],
    clinicalFocus: [
      "Trigeminal and maxillary neuralgia refractory to standard oral medications",
      "Lumbar and cervical disc herniation, sciatica, and spinal canal stenosis",
      "Severe osteoarthritis of knees, shoulders, and hips",
      "Persistent post-surgical pain and neuropathic complex syndromes"
    ],
    patientBenefits: [
      "Direct relief targeting the precise anatomic generator of pain",
      "Minimally invasive outpatient procedures with zero hospital stay",
      "Restoration of sleep, daily mobility, and occupational functioning"
    ]
  },
  {
    id: "critical-care-trauma",
    slug: "critical-care-trauma",
    title: "Critical Care & Trauma Anesthesia Support",
    shortDescription:
      "24/7 Chief Consultant ICU leadership, advanced invasive hemodynamic stabilization, mechanical ventilation, and rapid resuscitation for severe trauma and multi-organ failure.",
    fullDescription:
      "As Chief Consultant (ICU) at Universal Medical College Hospital Ltd. and former senior clinical lead at CMH, Prof. Dr. Delwar oversees intensive resuscitation and perioperative care for the most critical hospital patients. Whether managing severe polytrauma, septic shock, acute respiratory distress syndrome (ARDS), or complex post-cardiac surgical recovery, his clinical approach centers on rapid physiological reversal, organ preservation, and evidence-grounded critical care protocols.",
    iconName: "Stethoscope",
    category: "Intensive Care Unit (ICU)",
    keyFeatures: [
      "Chief Consultant oversight for advanced multi-disciplinary ICU beds",
      "Expertise in lung-protective mechanical ventilation and ARDS rescue",
      "Point-of-care ultrasound, arterial catheterization, and central venous access",
      "Damage-control resuscitation protocols for massive surgical and polytrauma cases"
    ],
    clinicalFocus: [
      "Severe septic shock, multi-organ dysfunction, and metabolic crises",
      "Massive trauma, severe crush injuries, and emergency surgical stabilization",
      "Post-cardiac arrest cerebral resuscitation and neuro-ICU care"
    ],
    patientBenefits: [
      "Constant expert consultant presence during life's most vulnerable moments",
      "Continuous titration of vasopressors, inotropes, and respiratory parameters",
      "Clear, empathetic communication with anxious family members"
    ]
  },
  {
    id: "obgyn-anesthesia",
    slug: "obgyn-anesthesia",
    title: "OB-GYN Anesthesia & Perioperative Patient Management",
    shortDescription:
      "Compassionate, safe obstetric anesthesia for elective and emergency Cesarean deliveries, painless labor epidurals, and high-risk gynecological oncologic surgeries.",
    fullDescription:
      "Childbirth and gynecological surgery require dual patient vigilance—protecting both mother and baby. Prof. Dr. Delwar provides rapid, reliable spinal anesthesia for painless Cesarean delivery, continuous labor epidurals that allow mothers to rest comfortably through active contractions, and customized perioperative protocols for major pelvic and oncologic surgeries in patients with co-existing cardiac, hypertensive, or endocrine conditions.",
    iconName: "Users",
    category: "Obstetric & Women's Health",
    keyFeatures: [
      "Rapid-onset, ultrathin spinal anesthesia for safe Cesarean deliveries",
      "Labor epidural analgesia with motor-sparing walking epidural protocols",
      "High-risk maternal stabilization for preeclampsia and gestational diabetes",
      "Enhanced Recovery After Surgery (ERAS) protocols for gynecological oncology"
    ],
    clinicalFocus: [
      "Elective and emergency Cesarean sections",
      "Painless labor analgesia consultations",
      "Major laparoscopic and open hysterectomies, myomectomies, and oncology"
    ],
    patientBenefits: [
      "Mother is awake, alert, and pain-free to bond immediately with newborn",
      "Gentle hemodynamic stability preventing sudden maternal blood pressure drops",
      "Quicker ambulation and comfortable breastfeeding without sedating medications"
    ]
  }
];
