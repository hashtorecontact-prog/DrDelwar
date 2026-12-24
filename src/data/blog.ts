export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  coverImage: string;
  summaryPoints: string[];
  content: {
    introduction: string;
    sections: {
      heading: string;
      paragraphs: string[];
      bulletPoints?: string[];
    }[];
    conclusion: string;
  };
  relatedSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "pre-anesthesia-evaluation",
    title: "The Importance of Pre-Anesthesia Evaluation for High-Risk Patients",
    excerpt:
      "For patients with heart disease, diabetes, asthma, hypertension, or older age, a pre-anesthesia evaluation identifies risks and customizes perioperative plans for safety.",
    category: "Patient Safety & Surgery",
    readTime: "4 min read",
    publishedDate: "October 18, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Senior Anesthesiologist & Critical Care Specialist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_landscape_992fd04a.png",
    summaryPoints: [
      "Detects undiagnosed cardiac, respiratory, and metabolic conditions before entering the operating room.",
      "Allows structured medication adjustments (such as blood thinners and diabetic agents).",
      "Transforms high-risk surgical candidates into stable, predictable operative journeys."
    ],
    content: {
      introduction:
        "Preparing for surgery often causes natural anxiety. Many patients focus exclusively on their surgical procedure and surgeon, yet the pre-anesthesia evaluation conducted days or hours before entering the operating room is equally pivotal in safeguarding your life.",
      sections: [
        {
          heading: "Why Pre-Anesthesia Assessment Matters",
          paragraphs: [
            "Anesthesia drugs alter heart rate, blood pressure, respiratory drive, and airway tone. For a young, healthy individual, physiological reserve easily buffers these shifts. However, for patients managing hypertension, coronary artery disease, asthma, chronic obstructive pulmonary disease (COPD), or renal impairment, these changes must be carefully anticipated.",
            "The pre-anesthetic check-up (PAC) is a systematic consultation where your anesthesiologist reviews your complete medical history, previous experiences with anesthesia, current medications, family history, and physical examination findings."
          ]
        },
        {
          heading: "Critical Elements Reviewed During Your Consultation",
          paragraphs: [
            "During your visit, your doctor evaluates specific physiological parameters to formulate a tailor-made anesthetic strategy:",
            "Open communication regarding all prescription drugs, over-the-counter painkillers, and herbal supplements is crucial, as many interact directly with anesthetics or blood clotting mechanisms."
          ],
          bulletPoints: [
            "Airway & Dentition: Assessing mouth opening, neck mobility, and loose teeth to plan safe tracheal intubation.",
            "Cardiovascular Status: Reviewing ECG, echocardiograms, blood pressure trends, and exercise tolerance.",
            "Metabolic Regulation: Fasting blood glucose, HbA1c levels, and electrolyte balances in diabetic patients.",
            "Medication Reconciliation: Clarifying which pills to take with a sip of water on the morning of surgery and which to hold."
          ]
        },
        {
          heading: "Fasting Guidelines (NPO Orders)",
          paragraphs: [
            "Patients frequently ask why they cannot eat or drink before surgery. When general anesthesia is induced, natural protective airway reflexes temporarily pause. Any food or fluid remaining in the stomach could regurgitate into the lungs, causing aspiration pneumonia.",
            "Adhering strictly to fasting guidelines—usually 6 hours for light solid foods and 2 hours for clear water—is one of the most effective safety rules in modern medicine."
          ]
        }
      ],
      conclusion:
        "A thorough pre-anesthesia evaluation eliminates surprises in the operating room. Treat this consultation as your forum to ask questions, share anxieties, and partner with your anesthesiologist for a secure surgical outcome."
    },
    relatedSlugs: ["what-to-know-general-anesthesia", "role-of-anesthesiologists", "spinal-vs-general-anesthesia"]
  },
  {
    slug: "chronic-pain-management",
    title: "Managing Chronic Pain – When to See a Pain Specialist",
    excerpt:
      "Chronic pain affects millions of people, yet many continue to suffer in silence or rely solely on temporary painkillers. Learn how interventional pain therapy restores function.",
    category: "Pain Management",
    readTime: "5 min read",
    publishedDate: "September 24, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Senior Anesthesiologist & Pain Specialist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_landscape_992fd04a.png",
    summaryPoints: [
      "Pain lasting beyond 3 months is a disease in itself, not just an acute symptom.",
      "Specialized interventional nerve blocks treat the root cause rather than masking symptoms with heavy pills.",
      "Targeted therapy exists for trigeminal/maxillary neuralgia, spinal arthritis, and post-surgical discomfort."
    ],
    content: {
      introduction:
        "Acute pain serves as a biological warning bell, alerting the body to an injury or inflammation. However, when discomfort persists for more than three months, it transitions into chronic pain—a complex neurobiological condition that alters nervous system signaling, interrupts sleep, and impairs mobility.",
      sections: [
        {
          heading: "Recognizing When General Painkillers Are No Longer Enough",
          paragraphs: [
            "Many individuals endure years of discomfort relying on continuous oral NSAIDs or muscle relaxants. Over time, prolonged painkiller use places significant burdens on the stomach lining, kidneys, and liver without providing sustainable relief.",
            "If your pain persists despite rest and standard medication, radiates into limbs, produces burning or electric-shock sensations, or prevents normal daily activities, it is time to consult an interventional pain specialist."
          ]
        },
        {
          heading: "What Is Interventional Pain Management?",
          paragraphs: [
            "Interventional pain medicine uses targeted, image-guided procedures to stop pain signals right at their origin.",
            "By delivering anti-inflammatory agents or therapeutic local anesthetics directly adjacent to irritated nerves or degenerated joint facets, we achieve substantial relief with minimal systemic drug exposure."
          ],
          bulletPoints: [
            "Maxillary Nerve Blocks: Rapid, targeted relief for severe facial pain, dental neuralgia, and trigeminal nerve irritability.",
            "Spinal Injections: Epidural steroid injections and facet joint blocks for lumbar disc prolapse, sciatica, and cervical spondylosis.",
            "Joint Infiltrations: Lubricating and anti-inflammatory injections for advanced knee and shoulder osteoarthritis.",
            "Nerve Desensitization: Comprehensive protocols to settle hyperexcitable nerve pathways following surgery."
          ]
        },
        {
          heading: "A Compassionate, Multi-Disciplinary Approach",
          paragraphs: [
            "Effective pain therapy is never one-size-fits-all. A thoughtful pain physician evaluates posture, ergonomics, psychological fatigue, and physical activity levels alongside clinical diagnostics.",
            "The overarching objective is not merely reducing a number on a 1-to-10 pain score, but restoring your ability to walk your neighborhood, sleep uninterrupted through the night, and engage joyfully with your family."
          ]
        }
      ],
      conclusion:
        "Pain is not an inevitable consequence of aging or surgery. Contemporary interventional therapies provide effective alternatives to lifelong suffering. Schedule a clinical assessment to explore targeted options suited to your diagnosis."
    },
    relatedSlugs: ["post-surgical-pain-management", "role-of-anesthesiologists", "pre-anesthesia-evaluation"]
  },
  {
    slug: "role-of-anesthesiologists",
    title: "Understanding the Role of Anesthesiologists in Safe Surgery",
    excerpt:
      "When preparing for surgery, many patients focus on the surgeon. Discover how the anesthesiologist acts as your physiological guardian every second you are asleep.",
    category: "Medical Expertise",
    readTime: "4 min read",
    publishedDate: "September 02, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Chief Consultant (ICU) & Senior Anesthesiologist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_Portrait_609af82c.jpg",
    summaryPoints: [
      "The anesthesiologist regulates life-sustaining cardiac and respiratory systems throughout operations.",
      "Expertise extends far beyond the operating room: ICU supervision, resuscitation, and pain clinics.",
      "Advanced training combines pharmacology, physiology, intensive care, and crisis management."
    ],
    content: {
      introduction:
        "There is a famous adage in medicine: 'Surgeons operate, but anesthesiologists keep patients alive.' While surgeons concentrate with laser precision on the intricate technical steps of an operation, the anesthesiologist is responsible for everything else: your heartbeat, breathing, brain oxygenation, and physiological balance.",
      sections: [
        {
          heading: "The Guardian of Vital Signs",
          paragraphs: [
            "From the moment you enter the operating theater until you wake in recovery, your anesthesiologist monitors your physiology second by second. This involves fine-tuning medication infusions, managing intravenous fluids, correcting subtle blood pressure shifts, and overseeing mechanical ventilation.",
            "If unexpected bleeding, allergic reactions, or arrhythmias occur, the anesthesiologist intervenes instantly with corrective medications and volume replacement, protecting vital organs from hypoperfusion."
          ]
        },
        {
          heading: "Specialized Training & Fellowship Rigor",
          paragraphs: [
            "Becoming a fully accredited anesthesiologist requires intensive postgraduate training. Following an MBBS degree, physicians undertake years of specialized residency culminating in rigorous diplomas and fellowships such as DA, MCPS, and FCPS.",
            "This extensive training encompasses pharmacology, cardiology, pulmonology, neurology, crisis resource management, and invasive airway techniques."
          ]
        },
        {
          heading: "Beyond the Operating Room",
          paragraphs: [
            "Today's anesthesiologist is a true perioperative physician. You will find them directing multi-bed Intensive Care Units (ICUs), administering life support during polytrauma emergencies, facilitating painless childbirth in labor wards, and conducting outpatient interventional pain clinics.",
            "Their overarching mission across all these settings remains identical: guarding human life during medical vulnerability."
          ]
        }
      ],
      conclusion:
        "When you undergo surgery, take comfort in knowing that a seasoned specialist doctor is right at the head of your bed, watching over every breath and heartbeat until you are resting safely in recovery."
    },
    relatedSlugs: ["pre-anesthesia-evaluation", "what-to-know-general-anesthesia", "chronic-pain-management"]
  },
  {
    slug: "what-to-know-general-anesthesia",
    title: "What Should Patients Know Before Undergoing General Anesthesia?",
    excerpt:
      "Demystifying common myths, explaining the step-by-step induction process, and outlining practical tips for a calm, comfortable perioperative experience.",
    category: "Patient Guide",
    readTime: "5 min read",
    publishedDate: "August 14, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Senior Anesthesiologist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png",
    summaryPoints: [
      "General anesthesia is a reversible medical state, not ordinary sleep.",
      "Patients breathe oxygen through a soft mask before drifting off in under thirty seconds.",
      "Modern drugs eliminate severe nausea and allow pleasant, prompt awakening."
    ],
    content: {
      introduction:
        "Fear of the unknown is natural. For many patients scheduled for surgery, the prospect of 'going under' feels more intimidating than the surgical procedure itself. Understanding what actually occurs during general anesthesia dispels misconceptions and replaces anxiety with confidence.",
      sections: [
        {
          heading: "What Exactly Is General Anesthesia?",
          paragraphs: [
            "General anesthesia is a medically induced, reversible state characterized by unconsciousness, amnesia (no memory of the surgery), analgesia (freedom from pain), and muscle relaxation.",
            "Unlike natural sleep, you cannot be awakened by sounds or physical touch while anesthetized. Instead, medications are continuously titrated through an intravenous cannula or inhaled breathing mixture to keep you perfectly comfortable until the surgeon completes the final stitch."
          ]
        },
        {
          heading: "The Three Phases of Anesthesia",
          paragraphs: [
            "Your surgical journey progresses through three carefully orchestrated phases:",
            "Modern anesthetics wear off quickly once paused, allowing you to regain orientation smoothly without lingering cloudiness."
          ],
          bulletPoints: [
            "Induction: You breathe gentle oxygen through a lightweight mask. A relaxing sedative followed by an anesthetic is administered through your IV. Most patients report drifting off peacefully within 20 to 30 seconds.",
            "Maintenance: While you are asleep, the anesthesiologist uses specialized instruments to protect your airway and delivers precise vapor and intravenous medication keeping your depth of anesthesia steady.",
            "Emergence: When the surgery concludes, the anesthetic agents are stopped. Reversal medications are administered to restore natural muscle tone and breathing, and you wake up comfortably in the recovery room."
          ]
        },
        {
          heading: "Practical Preparation Tips for Patients",
          paragraphs: [
            "Remove all removable items: Contact lenses, dentures, hairpins, and jewelry should be removed prior to transport to the theater.",
            "Wear comfortable, loose clothing for your hospital stay, and arrange for an adult relative or companion to escort you home following discharge."
          ]
        }
      ],
      conclusion:
        "Modern anesthesiology is among the safest branches of contemporary healthcare. With continuous computer monitoring and decades of clinical experience, you are in attentive hands every moment."
    },
    relatedSlugs: ["spinal-vs-general-anesthesia", "pre-anesthesia-evaluation", "post-surgical-pain-management"]
  },
  {
    slug: "spinal-vs-general-anesthesia",
    title: "Spinal Anesthesia vs General Anesthesia: Understanding the Difference",
    excerpt:
      "Compare spinal and general anesthesia. Learn why numbing the lower body is often safer for knee, hernia, and Cesarean surgeries.",
    category: "Anesthesia Types",
    readTime: "4 min read",
    publishedDate: "July 29, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Senior Anesthesiologist & Critical Care Specialist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_landscape_992fd04a.png",
    summaryPoints: [
      "Spinal anesthesia numbs only the lower half of your body, leaving your airway untouched.",
      "General anesthesia renders your entire body unconscious and requires assisted breathing.",
      "The choice depends on surgical site, duration, and personal cardiovascular profile."
    ],
    content: {
      introduction:
        "When patients are booked for lower abdominal, orthopedic, or Cesarean surgeries, their anesthesiologist frequently recommends spinal or regional anesthesia instead of putting them completely to sleep. Understanding the distinct merits of each method helps you appreciate the rationale behind your medical team's choice.",
      sections: [
        {
          heading: "How Spinal Anesthesia Works",
          paragraphs: [
            "In spinal anesthesia, a tiny amount of local anesthetic is injected through an ultrathin needle into the fluid-filled subarachnoid space surrounding the lower spinal nerves.",
            "Within minutes, you feel a gentle warmth spreading down your legs, followed by numbness and temporary inability to move your lower extremities. You remain awake and breathing entirely on your own, completely shielded from any surgical pain below the waist."
          ]
        },
        {
          heading: "Key Advantages of Spinal Anesthesia",
          paragraphs: [
            "Because spinal anesthesia does not depress respiratory drive or require mechanical ventilation, it offers several distinct physiological advantages, especially for elderly patients or individuals with asthma and heart disease:"
          ],
          bulletPoints: [
            "No airway manipulation: Eliminates sore throat, hoarseness, and vocal cord irritation.",
            "Lower cardiovascular strain: Avoids dramatic blood pressure fluctuations seen during emergence from general anesthesia.",
            "Superior immediate post-operative comfort: The numbing effect tapers off gradually over 3 to 5 hours, providing a smooth, pain-free transition.",
            "Reduced blood clots: Enhanced blood flow in lower limbs lowers the risk of deep vein thrombosis (DVT)."
          ]
        },
        {
          heading: "When Is General Anesthesia Preferred?",
          paragraphs: [
            "General anesthesia remains the gold standard for operations involving the brain, chest, upper abdomen, head, and neck. It is also selected for surgeries of prolonged duration, emergency cases with coagulopathy (blood clotting disorders), or when a patient expresses severe anxiety about remaining conscious."
          ]
        }
      ],
      conclusion:
        "Neither technique is universally 'better'—each is selected based on your specific medical health, the planned surgery, and safety criteria. Your anesthesiologist will discuss which approach provides you the highest safety margin."
    },
    relatedSlugs: ["what-to-know-general-anesthesia", "pre-anesthesia-evaluation", "post-surgical-pain-management"]
  },
  {
    slug: "post-surgical-pain-management",
    title: "Common Questions About Post-Surgical Pain Management",
    excerpt:
      "Effective pain management after surgery accelerates healing, prevents complications, and promotes rapid mobility. Here is how modern multimodal analgesia works.",
    category: "Recovery & Pain",
    readTime: "5 min read",
    publishedDate: "July 11, 2026",
    author: {
      name: "Prof. Dr. M. H. M. Delwar Hossain",
      title: "Senior Anesthesiologist & Pain Specialist",
      avatar: "/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png"
    },
    coverImage: "/assets/aistudio/Dr_MHM_Delwar_Portrait_609af82c.jpg",
    summaryPoints: [
      "Controlling pain after surgery is essential for deep breathing, coughing, and early walking.",
      "Multimodal analgesia combines small doses of different non-sedating medications for superior comfort.",
      "Openly reporting your pain intensity enables prompt adjustment of your recovery plan."
    ],
    content: {
      introduction:
        "Patients frequently worry about how much pain they will endure once their surgical anesthesia wears off. Historically, post-operative pain was viewed as an unavoidable burden to endure. In modern medicine, effective pain control is recognized as a vital clinical priority that directly impacts wound healing and hospital discharge time.",
      sections: [
        {
          heading: "Why Good Pain Control Speeds Up Recovery",
          paragraphs: [
            "When post-operative pain is uncontrolled, patients tend to take shallow breaths to guard their incisions, increasing the likelihood of lung atelectasis and chest infections. Pain also triggers stress hormone release, which elevates blood pressure and heart rate.",
            "Conversely, when discomfort is maintained at a manageable level, you can cough comfortably, sit upright, take nourishing meals, and begin early walking, which dramatically reduces the risk of blood clots in the legs."
          ]
        },
        {
          heading: "What Is Multimodal Analgesia?",
          paragraphs: [
            "Rather than relying on high doses of a single heavy opioid drug, which can cause nausea, constipation, and drowsiness, anesthesiologists employ multimodal analgesia. This strategy combines complementary medications and nerve blocks that act on different points along the pain pathway:"
          ],
          bulletPoints: [
            "Peripheral nerve blocks and surgical wound infiltration with long-acting local anesthetics.",
            "Intravenous paracetamol and non-steroidal anti-inflammatory drugs (NSAIDs) to quell local tissue inflammation.",
            "Targeted neuropathic modulators to prevent central sensitization.",
            "Low-dose rescue analgesics reserved strictly for breakthrough discomfort."
          ]
        },
        {
          heading: "How to Communicate With Your Medical Team",
          paragraphs: [
            "Do not wait until your pain becomes unbearable before requesting assistance. Medications work far more effectively when administered before pain spikes sharply.",
            "Use the standard 0-to-10 pain intensity scale to describe your sensation to nurses and doctors, and mention whether pain is at rest or specifically when attempting to breathe deeply or stand."
          ]
        }
      ],
      conclusion:
        "Comfortable post-operative recovery is a collaborative effort between patient and perioperative team. By combining multimodal medications with personalized care, we ensure your surgical journey is as smooth and pain-free as possible."
    },
    relatedSlugs: ["chronic-pain-management", "what-to-know-general-anesthesia", "pre-anesthesia-evaluation"]
  }
];
