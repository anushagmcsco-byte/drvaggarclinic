import { DoctorProfile, ServiceItem, BlogPost, Testimonial, DiagnosticTest } from '../types';
import drGoutamExactPortrait from '../assets/images/dr_goutam_exact.png';
import drMonicaExactPortrait from '../assets/images/dr_monica_exact.png';

export { drGoutamExactPortrait, drMonicaExactPortrait };

export const HOSPITAL_INFO = {
  name: "Dr. Vaggar Hospital",
  alternateName: "Dr. Vaggar's Heart & Kidney Care Centre",
  shortName: "Dr. Vaggar Clinic",
  tagline: "Advanced Heart & Kidney Care in Vijayapura",
  subTagline: "Compassionate, Specialized Cardiac, Renal and Diagnostic Healthcare",
  phone: "+91-86558-81949",
  phoneFormatted: "+91 86558 81949",
  alternatePhone: "+91-94481-81949",
  emergencyPhone: "+91-86558-81949",
  whatsappNumber: "918655881949",
  email: "info@drvaggarhospital.com",
  alternateEmail: "drvaggarhospital@gmail.com",
  address: {
    line1: "Near Bus-stand, Meenaxi Chowk",
    line2: "Godbole Mala",
    city: "Vijayapura (Bijapur)",
    state: "Karnataka",
    pincode: "586101",
    country: "India",
    fullAddress: "Bus-stand, Meenaxi Chowk, Godbole Mala, Vijayapura, Karnataka 586101"
  },
  timings: {
    opdWeekdays: "Monday - Saturday: 9:00 AM – 8:00 PM",
    opdSunday: "Sunday: 10:00 AM – 2:00 PM (Prior Appointment Recommended)",
    emergency: "24/7 Emergency Cardiac & Renal Support"
  },
  social: {
    facebook: "https://facebook.com/drvaggarhospital",
    instagram: "https://instagram.com/drvaggarhospital",
    youtube: "https://youtube.com/@drvaggarhospital",
    whatsapp: "https://wa.me/918655881949?text=Hello%20Dr.%20Vaggar%20Hospital,%20I%20would%20like%20to%20book%20an%20appointment."
  },
  stats: [
    { label: "Years of Medical Excellence", value: "15+" },
    { label: "Successful Cardiac Interventions & Consultations", value: "25,000+" },
    { label: "Kidney Care Patients Treated", value: "18,000+" },
    { label: "Specialized Diagnostic Tests Performed", value: "45,000+" },
    { label: "Patient Satisfaction Rate", value: "99%" }
  ]
};

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-goutam-s-vaggar",
    name: "Dr. Goutam S. Vaggar",
    title: "Dr. Goutam S. Vaggar",
    specialty: "Cardiology",
    qualifications: "MBBS, MD (General Medicine), DM (Cardiology), FESC",
    designation: "Chief Consultant Interventional Cardiologist & Heart Specialist",
    experienceYears: 16,
    bio: "Dr. Goutam S. Vaggar is a renowned Senior Interventional Cardiologist in Vijayapura with over 16 years of clinical excellence. Specializing in adult and pediatric cardiology, coronary angiographies, complex angioplasties, heart failure management, echocardiography, and preventive cardiology, Dr. Vaggar has delivered life-saving cardiac care to thousands across North Karnataka and Southern Maharashtra.",
    specializations: [
      "Interventional Cardiology & Coronary Angioplasty (PTCA)",
      "Adult & Pediatric 2D Echocardiography & Color Doppler",
      "Heart Failure & Cardiomyopathy Management",
      "Arrhythmia & Pacemaker Implantation",
      "Hypertension & Preventive Cardiac Wellness",
      "Treadmill Stress Testing (TMT) & 24-Hr Holter Analysis",
      "Cardiorenal Syndrome Management"
    ],
    opdTimings: "Mon - Sat: 9:30 AM - 1:30 PM & 4:30 PM - 8:00 PM",
    contactNumber: "+91-86558-81949",
    email: "drgoutam@drvaggarhospital.com",
    imageUrl: drGoutamExactPortrait,
    memberships: [
      "Cardiological Society of India (CSI)",
      "European Society of Cardiology (ESC)",
      "Indian Medical Association (IMA)",
      "Association of Physicians of India (API)"
    ]
  },
  {
    id: "dr-monica-r-nayaka",
    name: "Dr. Monica R. Nayaka",
    title: "Dr. Monica R. Nayaka",
    specialty: "Nephrology",
    qualifications: "MBBS, MD (Internal Medicine), DM (Nephrology), DNB (Nephrology)",
    designation: "Chief Consultant Nephrologist & Kidney Transplant Physician",
    experienceYears: 14,
    bio: "Dr. Monica R. Nayaka (Dr. Monica Nayak) is an eminent Nephrologist and Kidney Transplant Specialist at Dr. Vaggar's Heart & Kidney Care Centre. With extensive expertise in diagnosing and managing Chronic Kidney Disease (CKD), Acute Kidney Injury (AKI), Diabetic Nephropathy, Glomerulonephritis, and Hemodialysis protocols, Dr. Nayaka is dedicated to preserving renal function and improving quality of life for kidney patients.",
    specializations: [
      "Chronic Kidney Disease (CKD) Stages 1-5 Management",
      "Diabetic Kidney Disease & Hypertensive Nephrosclerosis",
      "Hemodialysis, Peritoneal Dialysis & Vascular Access Care",
      "Pre & Post Kidney Transplant Evaluation & Care",
      "Acute Renal Failure & Critical Care Nephrology",
      "Glomerular Diseases, Nephrotic & Nephritic Syndromes",
      "Kidney Stones (Nephrolithiasis) & Recurrent UTI Management"
    ],
    opdTimings: "Mon - Sat: 10:00 AM - 2:00 PM & 5:00 PM - 7:30 PM",
    contactNumber: "+91-86558-81949",
    email: "drmonica@drvaggarhospital.com",
    imageUrl: drMonicaExactPortrait,
    memberships: [
      "Indian Society of Nephrology (ISN)",
      "International Society of Nephrology (ISN Global)",
      "Indian Medical Association (IMA)",
      "Karnataka Nephrology Association"
    ]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "cardiology-services",
    slug: "cardiology-services",
    title: "Cardiology Services",
    shortDescription: "Comprehensive heart care from preventive check-ups to advanced interventional cardiology and heart failure management.",
    fullDescription: "Dr. Vaggar Hospital offers state-of-the-art cardiovascular care led by Dr. Goutam S. Vaggar. Our cardiology department is equipped with modern digital diagnostics and clinical protocols to evaluate, treat, and prevent coronary artery disease, heart attacks, heart rhythm disorders, and structural heart defects in both adults and pediatric patients.",
    iconName: "HeartPulse",
    category: "cardiology",
    doctorInCharge: "Dr. Goutam S. Vaggar",
    conditionsTreated: [
      "Coronary Artery Disease & Angina (Chest Pain)",
      "Acute Myocardial Infarction (Heart Attack) Care & Rehab",
      "Hypertension (High Blood Pressure) Management",
      "Heart Failure & Cardiomyopathy",
      "Cardiac Arrhythmias & Palpitations",
      "Valvular Heart Diseases (Mitral/Aortic Stenosis & Regurgitation)",
      "Congenital Heart Defects (Adult & Pediatric)",
      "High Cholesterol, Dyslipidemia & Atherosclerosis"
    ],
    procedures: [
      "Coronary Angiography (Radial & Femoral approach)",
      "Percutaneous Transluminal Coronary Angioplasty (PTCA / Stenting)",
      "2D Echocardiography & Color Doppler Evaluation",
      "Treadmill Exercise Stress Testing (TMT)",
      "24-Hour Ambulatory Holter ECG Monitoring",
      "Permanent Pacemaker Implantation (PPI) & Device Clinic",
      "Cardiorenal Risk Stratification & Preventive Health Packages"
    ],
    features: [
      "High-precision Philips / GE 2D Echo Ultrasound systems",
      "Rapid-response emergency cardiac care",
      "Specialized Hypertension & Lipid Optimization clinic",
      "Personalized lifestyle, diet, and post-cardiac rehabilitation guidance"
    ],
    faqs: [
      {
        question: "When should I consult a cardiologist?",
        answer: "You should see a cardiologist if you experience symptoms like chest pain, tightness, shortness of breath on exertion, unexplained dizziness, rapid or irregular heartbeats (palpitations), or if you have risk factors such as chronic hypertension, diabetes, or a family history of heart disease."
      },
      {
        question: "Is 2D Echo painful or does it involve radiation?",
        answer: "No, a 2D Echocardiogram is a completely painless, non-invasive ultrasound scan of your heart. It uses sound waves, not radiation, and is completely safe for all age groups, including pregnant women and infants."
      },
      {
        question: "What is the difference between an ECG and an Echocardiogram?",
        answer: "An ECG records the electrical activity of your heart to detect rhythm issues and heart attacks, while an Echocardiogram is an ultrasound that creates real-time moving visual images of your heart's chambers, valves, wall thickness, and pumping strength (Ejection Fraction)."
      }
    ]
  },
  {
    id: "nephrology-services",
    slug: "nephrology-services",
    title: "Nephrology Services",
    shortDescription: "Specialized diagnosis, medical treatment, and lifelong management of kidney diseases, hypertension, dialysis, and kidney transplants.",
    fullDescription: "Led by Dr. Monica R. Nayaka, our Nephrology department provides world-class renal care in Vijayapura. We specialize in slowing down the progression of Chronic Kidney Disease (CKD), treating Acute Kidney Injury (AKI), optimizing dialysis access and protocols, and guiding kidney transplant candidates through pre-transplant workups and post-transplant immunosuppression management.",
    iconName: "Activity",
    category: "nephrology",
    doctorInCharge: "Dr. Monica R. Nayaka",
    conditionsTreated: [
      "Chronic Kidney Disease (CKD) - Stages 1 through 5",
      "Diabetic Nephropathy & Hypertensive Kidney Damage",
      "Acute Kidney Injury (AKI) & Sudden Renal Failure",
      "Nephrotic Syndrome & Glomerulonephritis",
      "Proteinuria (Foamy Urine) & Microscopic / Gross Hematuria",
      "Recurrent Kidney Stones & Metabolic Evaluation",
      "Polycystic Kidney Disease & Genetic Renal Conditions",
      "Complex Urinary Tract Infections (UTI) & Pyelonephritis",
      "Electrolyte Imbalances (Hyperkalemia, Hyponatremia, Acidosis)"
    ],
    procedures: [
      "Comprehensive Renal Function & eGFR Assessment",
      "Slow-Progression CKD Protocols & Renal Diet Planning",
      "Hemodialysis Prescription & Adequacy Monitoring",
      "Peritoneal Dialysis (CAPD/APD) Consultation",
      "AV Fistula & Central Venous Dialysis Catheter Care",
      "Pre-Transplant Recipient & Donor Evaluation",
      "Post-Kidney Transplant Care & Therapeutic Drug Monitoring",
      "Resistant Hypertension Clinic"
    ],
    features: [
      "Early-stage CKD detection programs to prevent kidney failure",
      "Integrated Cardio-Renal clinical coordination",
      "Dedicated Renal Nutrition counseling",
      "Close follow-up for dialysis and transplant patients"
    ],
    faqs: [
      {
        question: "What are the earliest warning signs of kidney disease?",
        answer: "Early kidney disease often causes subtle signs: swelling (edema) in feet, ankles, or around the eyes, foamy/bubbly urine, frequent nighttime urination, fatigue, reduced appetite, nausea, muscle cramps, and uncontrolled high blood pressure."
      },
      {
        question: "How does diabetes affect the kidneys?",
        answer: "High blood glucose levels over time can damage the millions of microscopic filter units (nephrons) inside each kidney. This leads to protein leakage in urine (albuminuria) and gradual loss of filtering capacity (Diabetic Nephropathy). Early nephrologist consultation helps prevent kidney failure."
      },
      {
        question: "Can kidney damage be reversed?",
        answer: "Acute Kidney Injury (AKI) can often be reversed with prompt medical treatment. In Chronic Kidney Disease (CKD), early diagnosis and specialized medical intervention can successfully halt or substantially delay progression toward dialysis."
      }
    ]
  },
  {
    id: "diagnostic-tests",
    slug: "diagnostic-tests",
    title: "Diagnostic Tests & Cardiac/Renal Lab",
    shortDescription: "Advanced in-house diagnostic tests including 2D Echo, Color Doppler, Digital ECG, TMT, 24-hr Holter, ABPM, and Kidney Function Panels.",
    fullDescription: "Accurate diagnosis is the cornerstone of effective treatment. Dr. Vaggar Hospital hosts a modern, fully computerized diagnostic facility. Patients in Vijayapura and neighboring districts no longer need to travel to metropolitan cities for advanced cardiac and renal tests. We deliver rapid, reliable reports verified by our expert consultants.",
    iconName: "Stethoscope",
    category: "diagnostics",
    conditionsTreated: [
      "Unexplained Chest Discomfort & Palpitations",
      "Exercise-Induced Breathlessness & Fatigue",
      "Syncope, Dizziness & Sudden Fainting Spells",
      "Fluctuating Blood Pressure (White Coat / Masked Hypertension)",
      "Silent Myocardial Ischemia & Atherosclerosis Risk",
      "Renal Impairment & Microalbuminuria Screening"
    ],
    procedures: [
      "12-Lead High-Resolution Digital ECG",
      "2D Echocardiogram with Color Flow Doppler Analysis",
      "Computerized Treadmill Stress Test (TMT / Stress ECG)",
      "24-Hour Digital Holter Continuous ECG Monitor",
      "24-Hour Ambulatory Blood Pressure Monitor (ABPM)",
      "Comprehensive Renal Biomarker & Urine Albumin/Creatinine Ratio (ACR)"
    ],
    features: [
      "Same-day test reporting with doctor consultation",
      "Calibrated, high-specification digital equipment",
      "Trained cardiac and lab technologists",
      "Affordable diagnostic packages for families and seniors"
    ],
    faqs: [
      {
        question: "How should I prepare for a Treadmill Test (TMT)?",
        answer: "Wear comfortable loose clothing and running/walking shoes. Avoid heavy meals for 2-3 hours prior to the test. Discuss your regular medications with your doctor beforehand, as some heart drugs may need specific timing adjustments."
      },
      {
        question: "What is a 24-Hour Holter Monitor and how do I wear it?",
        answer: "A Holter monitor is a small, lightweight portable battery-operated device attached to chest electrodes. You wear it on a belt or strap for 24 hours while going about your normal daily activities. It continuously records your heart rhythm to catch arrhythmias that don't show up in a 10-second standard ECG."
      },
      {
        question: "What is 24-Hour ABPM (Ambulatory BP Monitoring)?",
        answer: "ABPM measures your blood pressure automatically every 15-30 minutes throughout day and night. It is the gold standard for diagnosing white-coat hypertension, nocturnal hypertension (which damages kidneys), and ensuring your BP medications work 24/7."
      }
    ]
  }
];

export const DIAGNOSTIC_TESTS: DiagnosticTest[] = [
  {
    id: "2d-echo-color-doppler",
    name: "2D Echocardiography & Color Doppler",
    shortName: "2D Echo",
    slug: "2d-echo-color-doppler",
    description: "Real-time ultrasound imaging of heart chambers, valves, blood flow direction, and ventricular pumping ejection fraction (EF).",
    purpose: "Evaluate heart muscle function, valve leaks/narrowing, congenital defects, and post-infarction damage.",
    duration: "20 - 30 minutes",
    preparation: "No special fasting required. Wear comfortable clothing.",
    reportDelivery: "Immediate report with consultant cardiologist review.",
    icon: "Heart",
    keyBenefits: [
      "Completely non-invasive and painless",
      "Zero radiation exposure",
      "Measures exact heart pumping strength (EF%)",
      "Identifies valve regurgitation, stenosis & clots"
    ]
  },
  {
    id: "treadmill-stress-test",
    name: "TMT (Treadmill Exercise Stress Test)",
    shortName: "TMT Stress Test",
    slug: "treadmill-stress-test",
    description: "Continuous 12-lead ECG monitoring while walking/running on a motorized treadmill under graded cardiac protocols.",
    purpose: "Detect hidden coronary artery blockages, exercise-induced ischemia, and evaluate cardiac functional capacity.",
    duration: "30 - 45 minutes",
    preparation: "Light meal 2-3 hours prior; wear comfortable walking shoes and loose attire.",
    reportDelivery: "Same-day printed report with doctor explanation.",
    icon: "Activity",
    keyBenefits: [
      "Gold standard for evaluating exertional chest pain",
      "Detects silent heart ischemia early",
      "Assesses exercise tolerance & post-angioplasty recovery",
      "Directly supervised by trained cardiac medical staff"
    ]
  },
  {
    id: "24-hour-holter-monitoring",
    name: "24-Hour Digital Holter Rhythm Monitoring",
    shortName: "24-Hr Holter",
    slug: "24-hour-holter-monitoring",
    description: "Continuous ambulatory ECG recording over 24-48 hours to capture transient, sporadic heart rhythm abnormalities.",
    purpose: "Investigate unexplained fainting (syncope), palpitations, intermittent bradycardia, tachycardia, and atrial fibrillation.",
    duration: "24 Hours (Device wearing period)",
    preparation: "Take a shower prior to device fitting; keep skin clean and dry.",
    reportDelivery: "Detailed multi-page report within 24 hours of device return.",
    icon: "Clock",
    keyBenefits: [
      "Catches rhythm anomalies missed by standard 10-second ECG",
      "Records during sleep, work, exercise & emotional states",
      "Compact, lightweight, silent digital recorder",
      "Correlates patient symptom diary with ECG tracing"
    ]
  },
  {
    id: "24-hour-ambulatory-bp-monitoring",
    name: "24-Hour Ambulatory Blood Pressure Monitoring (ABPM)",
    shortName: "24-Hr ABPM",
    slug: "24-hour-ambulatory-bp-monitoring",
    description: "Automated blood pressure measurement cuff worn around the clock to track daytime, workplace, and nocturnal blood pressure patterns.",
    purpose: "Diagnose resistant hypertension, white-coat effect, masked hypertension, and nocturnal non-dipping (major risk factor for kidney disease and stroke).",
    duration: "24 Hours",
    preparation: "Wear loose-sleeved shirt; continue normal daily routine.",
    reportDelivery: "Comprehensive statistical BP profile with circadian chart.",
    icon: "ShieldAlert",
    keyBenefits: [
      "Eliminates clinic-induced anxiety spikes ('White Coat' syndrome)",
      "Uncovers nocturnal hypertension that damages renal blood vessels",
      "Validates exact 24-hour efficacy of antihypertensive medication",
      "Reduces risks of cardiovascular and renal complications"
    ]
  },
  {
    id: "12-lead-digital-ecg",
    name: "12-Lead High-Resolution Digital ECG",
    shortName: "Digital ECG",
    slug: "12-lead-digital-ecg",
    description: "Rapid baseline recording of electrical impulses passing through the heart muscle from twelve distinct anatomical angles.",
    purpose: "Instant screening for heart attacks, conduction blocks, electrolyte abnormalities, and chamber enlargement.",
    duration: "5 - 10 minutes",
    preparation: "No preparation required.",
    reportDelivery: "Instant digital printout.",
    icon: "Zap",
    keyBenefits: [
      "First-line emergency screening test for chest pain",
      "Detects current or past heart attacks",
      "Instantaneous results",
      "Computerized interpretation validated by cardiologist"
    ]
  },
  {
    id: "renal-function-cardiac-biomarkers",
    name: "Renal Function & Cardiac Biomarker Panel",
    shortName: "Renal & Cardiac Lab",
    slug: "renal-function-cardiac-biomarkers",
    description: "Precision laboratory assays including Serum Creatinine, Blood Urea Nitrogen, eGFR, Urine Microalbumin, Lipid Profile, and Cardiac Troponins.",
    purpose: "Monitor kidney filtration efficiency, detect early proteinuria, and evaluate acute or chronic myocardial and vascular injury.",
    duration: "Sample collection: 10 mins",
    preparation: "Fasting 8-10 hours may be required for specific lipid/blood glucose panels.",
    reportDelivery: "Same day / within 4-6 hours.",
    icon: "FileText",
    keyBenefits: [
      "Precision computerized automated analyzers",
      "Early warning markers for diabetic nephropathy",
      "Vital for safe medication dosage adjustments in CKD",
      "Direct integration with doctor's clinical management"
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "connection-between-high-blood-pressure-and-kidney-damage",
    slug: "the-connection-between-high-blood-pressure-and-kidney-damage",
    title: "The Crucial Connection Between High Blood Pressure and Kidney Damage",
    excerpt: "High blood pressure is the second leading cause of kidney failure. Learn how hypertension harms renal blood vessels and what steps you can take to protect both your heart and kidneys.",
    category: "Nephrology",
    author: "Dr. Monica R. Nayaka",
    authorRole: "Consultant Nephrologist & Kidney Specialist",
    publishDate: "January 18, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    tags: ["High Blood Pressure", "Kidney Damage", "CKD", "Hypertension", "Renal Health"],
    content: `
### Understanding the Interconnected Loop of Heart and Kidney Health

The heart and kidneys are deeply intertwined in an ongoing biological dialogue. Your heart constantly pumps oxygen-rich blood through arteries to all organs, while your kidneys filter approximately 180 liters of blood each day, removing metabolic wastes, regulating fluid volumes, balancing electrolytes, and secreting hormones that regulate blood pressure.

When blood pressure remains persistently elevated (hypertension), it exerts immense mechanical strain on the delicate microscopic filtration units inside the kidneys, known as **nephrons**.

---

### How High Blood Pressure Damages Kidneys

1. **Narrowing and Hardening of Renal Arteries (Nephrosclerosis)**:
   High pressure causes the walls of blood vessels inside the kidney to thicken and stiffen. As the lumen narrows, blood supply to the nephrons is drastically reduced.

2. **Destruction of the Glomerular Filtration Barrier**:
   The tiny capillary clusters (glomeruli) begin to leak essential proteins into the urine—a condition known as **microalbuminuria** or **proteinuria**. This is often the earliest clinical indicator of renal strain.

3. **The Vicious Cardiorenal Cycle**:
   Damaged kidneys are less capable of removing excess sodium and water from your body. The resulting fluid retention increases blood volume, which pushes blood pressure even higher. Furthermore, ischemic kidneys produce excess renin, an enzyme that triggers severe vasoconstriction throughout the entire arterial system.

---

### Symptoms of Hypertensive Kidney Damage

In the early stages, hypertensive kidney damage is **completely silent**. Most individuals have zero pain or noticeable symptoms until significant renal reserve is lost. When symptoms emerge, they may include:

- Persistent swelling (edema) in ankles, feet, or lower legs
- Puffiness around the eyes, especially in the morning
- Foamy or bubbly appearance in urine
- Increased frequency of urination during nighttime (nocturia)
- Unexplained exhaustion, mental fatigue, or difficulty concentrating
- Blood pressure that becomes resistant to usual single-drug regimens

---

### Essential Steps to Protect Your Kidneys and Heart

- **Target Blood Pressure Goals**: Maintain your blood pressure within your physician's recommended range (typically < 130/80 mmHg for individuals with renal risk factors).
- **Annual Kidney Function Screening**: If you have hypertension or diabetes, undergo a yearly Serum Creatinine test (to calculate eGFR) and a Urine Albumin-to-Creatinine Ratio (ACR).
- **Dietary Sodium Reduction**: Limit table salt to less than 5 grams per day (about one teaspoon). Avoid processed foods, pickles, papads, and canned soups.
- **Medication Adherence**: Take prescribed antihypertensive medications consistently as advised by your doctor—never stop them because you feel well.
- **Stay Hydrated and Avoid Nephrotoxic OTC Drugs**: Avoid frequent or unmonitored use of painkiller NSAIDs (such as ibuprofen, diclofenac), which can precipitate acute kidney decline.

*For expert guidance and comprehensive renal screenings, schedule a consultation with Dr. Monica R. Nayaka at Dr. Vaggar Hospital, Vijayapura.*
    `
  },
  {
    id: "understanding-high-cholesterol-silent-symptoms-and-prevention",
    slug: "understanding-high-cholesterol-silent-symptoms-and-prevention",
    title: "Understanding High Cholesterol: Silent Symptoms, Risks & Heart Health",
    excerpt: "Why is high cholesterol called a silent threat? Discover how lipid plaque builds up in coronary arteries, how to read your lipid profile, and cardiologist-backed tips to keep arteries clear.",
    category: "Cardiology",
    author: "Dr. Goutam S. Vaggar",
    authorRole: "Consultant Interventional Cardiologist",
    publishDate: "February 04, 2026",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=80",
    tags: ["High Cholesterol", "Heart Attack Prevention", "Cardiology", "Lipid Profile", "Healthy Living"],
    content: `
### What is Cholesterol and Why Does It Matter?

Cholesterol is a waxy, fat-like substance that your liver produces naturally. It is essential for building cell membranes, synthesizing vitamin D, and producing critical hormones. However, an excess of low-density lipoprotein (LDL) or 'bad cholesterol' circulating in the bloodstream creates a dangerous condition known as **atherosclerosis**.

---

### Why High Cholesterol Has No Early Warning Symptoms

Unlike a fever or a migraine, high cholesterol produces **zero physical symptoms** in its developing stages. You can feel completely fit, active, and energetic while arterial plaque is quietly narrowing your vital coronary and carotid arteries.

Often, the very first symptom of untreated hypercholesterolemia is a major cardiovascular event:
- **Angina Pectoris** (Severe chest pressure or burning on walking)
- **Acute Myocardial Infarction** (Heart Attack)
- **Transient Ischemic Attack (TIA) or Stroke**

In rare cases of severe familial hypercholesterolemia, visible signs may appear, such as:
- *Xanthelasma*: Yellowish fatty deposits around the eyelids
- *Corneal Arcus*: A white or grayish arc around the cornea of the eye
- *Tendon Xanthomas*: Nodular swellings on the Achilles tendon or finger knuckles

---

### Deciphering Your Lipid Profile Numbers

When you receive your fasting lipid report from our diagnostic lab at Dr. Vaggar Hospital, here is how our cardiology team interprets the values:

| Lipid Parameter | Optimal Level (mg/dL) | High Risk Level (mg/dL) |
| :--- | :--- | :--- |
| **Total Cholesterol** | < 200 | > 240 |
| **LDL ('Bad') Cholesterol** | < 100 (or < 70 for heart patients) | > 160 |
| **HDL ('Good') Cholesterol** | > 40 (Men) / > 50 (Women) | < 40 |
| **Triglycerides** | < 150 | > 200 |

---

### Cardiologist-Approved Strategies to Lower Cholesterol

1. **Incorporate Heart-Healthy Soluble Fiber**:
   Oats, legumes, lentils, barley, flaxseeds, fenugreek, apples, and green leafy vegetables bind to cholesterol in the digestive tract and assist in its elimination.

2. **Eliminate Trans Fats and Limit Saturated Oils**:
   Replace deep-fried snacks, bakery shortening, and vanaspati with moderate amounts of cold-pressed oils (mustard, olive, or groundnut oil).

3. **Engage in 30 Minutes of Moderate Aerobic Exercise Daily**:
   Brisk walking, cycling, or swimming raises protective HDL cholesterol while reducing harmful triglycerides.

4. **Periodic 2D Echo & Treadmill Stress Testing (TMT)**:
   If you have a history of elevated cholesterol or diabetes, periodic functional cardiac tests ensure your heart muscle is receiving optimal blood flow.

5. **Follow Statin / Lipid-Lowering Prescriptions Reliably**:
   Modern statin medications not only lower LDL levels dramatically but also stabilize existing plaque, preventing it from rupturing and causing sudden blood clots.
    `
  },
  {
    id: "when-should-you-get-a-2d-echo-and-cardiac-stress-test",
    slug: "when-should-you-get-a-2d-echo-and-cardiac-stress-test",
    title: "When Should You Get a 2D Echo and Cardiac Stress Test?",
    excerpt: "Confused about whether you need an ECG, a 2D Echo, or a Treadmill Test (TMT)? Here is a clear guide by our cardiology experts explaining the purpose and timing of each test.",
    category: "Diagnostics",
    author: "Dr. Goutam S. Vaggar",
    authorRole: "Consultant Interventional Cardiologist",
    publishDate: "February 15, 2026",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
    tags: ["2D Echo", "TMT", "ECG", "Cardiac Diagnostics", "Preventive Care"],
    content: `
### Navigating Modern Heart Diagnostics

Many patients visiting Dr. Vaggar Hospital ask: *"Doctor, my ECG was normal last month, so why do I need a 2D Echo or a Treadmill Stress Test?"*

While an ECG is a crucial first-line test that captures a 10-second electrical snapshot of the heart at complete rest, it cannot visualize structural valve abnormalities or assess how the heart performs under exertion. Understanding the unique role of each test helps you make informed choices about your heart health.

---

### What Does a 2D Echocardiogram Reveal?

A 2D Echo is a specialized ultrasound examination of the beating heart. It provides real-time moving images showing:

- **Ejection Fraction (EF)**: The precise percentage of blood pumped out of the left ventricle with each contraction (Normal is typically 55% - 70%).
- **Heart Valve Mechanics**: Checks for valve narrowing (stenosis) or leakage (regurgitation) in mitral, aortic, and tricuspid valves.
- **Wall Motion Abnormalities**: Identifies areas of heart muscle that may have suffered damage or reduced blood supply due to previous silent blockages.
- **Pericardial Fluid & Chamber Sizes**: Checks for fluid around the heart, cardiac enlargement, or congenital holes (ASD / VSD).

**When you need a 2D Echo:**
- Shortness of breath when climbing stairs or lying flat
- Heart murmurs detected during physical exam
- Post-heart attack recovery evaluation
- Unexplained leg swelling or suspected heart failure
- Pre-operative evaluation before major non-cardiac surgery

---

### What Does a Treadmill Stress Test (TMT) Reveal?

During a TMT, you walk on a motorized treadmill while continuous 12-lead ECG and blood pressure are monitored at increasing incline and speed levels.

At rest, a partially blocked coronary artery (e.g., 70% blockage) may still provide sufficient blood flow, keeping the baseline ECG normal. However, when exercise increases the heart's oxygen demand, the restricted blood flow causes telltale ST-segment depressions on the monitor.

**When you need a TMT:**
- Exertional chest tightness, heaviness, or burning relieved by rest
- Health checkups for individuals over 40 with diabetes, smoking, or family history of early heart disease
- Assessing fitness before embarking on strenuous athletic regimens
- Evaluating success post-angioplasty or bypass surgery

---

### Diagnostic Services at Dr. Vaggar Hospital

Our hospital in Vijayapura is equipped with modern, high-resolution 2D Color Doppler echocardiography and computerized TMT systems, ensuring accurate, verified reports on the same day.
    `
  },
  {
    id: "early-warning-signs-of-chronic-kidney-disease-ckd",
    slug: "early-warning-signs-of-chronic-kidney-disease-ckd",
    title: "Early Warning Signs of Chronic Kidney Disease (CKD) You Shouldn't Ignore",
    excerpt: "Over 85% of people with early-stage kidney disease don't realize they have it. Learn the warning signs, risk factors, and proactive strategies to safeguard kidney function.",
    category: "Nephrology",
    author: "Dr. Monica R. Nayaka",
    authorRole: "Consultant Nephrologist & Kidney Specialist",
    publishDate: "March 02, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80",
    tags: ["Chronic Kidney Disease", "CKD Signs", "Nephrology", "Creatinine", "Health Awareness"],
    content: `
### The Silent Nature of Renal Decline

The kidneys possess remarkable compensatory capability. Each kidney contains around one million functional filtering units (nephrons). Even when thousands of nephrons are lost to chronic hypertension or diabetes, the remaining healthy nephrons work harder to compensate.

Consequently, a person can lose up to **60% to 70% of kidney function** before noticeable systemic symptoms appear. Recognizing early warning signals is critical to stopping the progression toward end-stage renal disease (ESRD).

---

### 7 Critical Warning Signs of Kidney Dysfunction

1. **Persistent Swelling (Edema) in Feet, Ankles, or Face**:
   When kidneys fail to filter excess sodium and water, fluid accumulates in gravity-dependent areas, causing shoes to feel tight and leaving finger indentations on the skin (pitting edema).

2. **Changes in Urine Appearance and Frequency**:
   - Foamy, frothy, or bubbly urine (indicating leaked albumin protein)
   - Waking up multiple times each night to pass urine (nocturia)
   - Pinkish, tea-colored, or cola-colored urine (microscopic hematuria)

3. **Persistent Fatigue, Weakness, and Anemia**:
   Healthy kidneys manufacture the essential hormone **erythropoietin (EPO)**, which instructs your bone marrow to produce red blood cells. Declining kidneys produce less EPO, leading to chronic anemia, pale skin, and exhaustion.

4. **Severe Skin Itching and Dryness (Uremic Pruritus)**:
   As urea and mineral-phosphorus wastes build up in the bloodstream, they deposit in skin tissues, causing intense, relentless itching that does not respond to ordinary lotions.

5. **Metallic Taste in Mouth or Ammonia Breath**:
   Uremia changes how food tastes, particularly meat and protein, leading to appetite loss, morning nausea, and unintended weight drop.

6. **Shortness of Breath on Minor Exertion**:
   Can occur due to excess fluid backing up into the lungs (pulmonary congestion) or severe renal anemia.

7. **Difficult-to-Control Blood Pressure**:
   Sudden worsening of previously stable blood pressure is both a cause and a major indicator of advancing renal strain.

---

### Who Should Get Screened Regularly?

If you belong to any of these high-risk categories, you should get a simple Serum Creatinine, eGFR, and Urine Albumin test every 6 to 12 months:
- Diagnosed with Type 1 or Type 2 Diabetes
- History of Hypertension (High Blood Pressure)
- Family history of kidney failure or polycystic kidney disease
- Age above 50 years
- History of recurrent kidney stones or frequent urinary infections
    `
  },
  {
    id: "living-with-hypertension-diet-exercise-and-monitoring-tips",
    slug: "living-with-hypertension-diet-exercise-and-monitoring-tips",
    title: "Living with Hypertension: Daily Diet, Exercise, and Monitoring Tips",
    excerpt: "Managing high blood pressure effectively is the single most impactful way to safeguard your heart, kidneys, and brain. Practical, everyday guidance from our specialists.",
    category: "Wellness & Lifestyle",
    author: "Dr. Goutam S. Vaggar & Dr. Monica R. Nayaka",
    authorRole: "Specialist Medical Team",
    publishDate: "March 12, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80",
    tags: ["Hypertension", "DASH Diet", "Blood Pressure Monitoring", "Lifestyle Medicine", "Preventive Care"],
    content: `
### Hypertension: The Lifelong Management Approach

Hypertension is not a short-term ailment that disappears after a few days of pills. It is a long-term condition that requires consistent, daily attention to lifestyle, nutrition, physical activity, and medical guidance.

By adopting a structured daily routine, you can significantly reduce your reliance on multiple medications and shield your vital organs from damage.

---

### The DASH Diet (Dietary Approaches to Stop Hypertension)

Clinical trials have shown that adhering to a DASH-style eating pattern can reduce systolic blood pressure by 8 to 14 mmHg within just a few weeks.

- **Cut Down on Added Salt**: Limit your daily salt intake to under 1 level teaspoon (< 2,300 mg sodium, ideally < 1,500 mg for hypertensive individuals). Use lemon juice, cumin, turmeric, coriander, and garlic to flavor food without salt.
- **Boost Potassium-Rich Whole Foods**: Potassium naturally counteracts sodium's hypertensive effects. Include bananas, coconut water (check with nephrologist if CKD is present), spinach, sweet potatoes, and tomatoes.
- **Switch to Whole Grains**: Replace polished white rice and refined flour with whole wheat, jowar, bajra, ragi, and brown rice.
- **Healthy Fats**: Choose small quantities of nuts (almonds, walnuts) and seeds over saturated ghee, butter, and palm oil.

---

### Safe Exercise Guidelines

- **Aim for 150 minutes of moderate-intensity exercise weekly** (e.g., 30 minutes of brisk walking 5 days a week).
- **Avoid sudden extreme isometric weight lifting** without medical clearance, as heavy straining can trigger acute blood pressure spikes.
- **Practice Deep Breathing & Meditation**: 10 minutes of slow, rhythmic pranayama or deep abdominal breathing calms the sympathetic nervous system and lowers arterial tension.

---

### Best Practices for Home Blood Pressure Monitoring

- **Rest for 5 minutes** in a quiet room before taking a measurement.
- **Keep your arm supported** at heart level; do not talk or move while the cuff is inflating.
- **Measure twice daily**: once in the morning before medications, and once in the evening before dinner.
- **Maintain a written logbook or digital record** to share with your cardiologist during clinic reviews.
    `
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientName: "Basavaraj Patil",
    location: "Vijayapura",
    treatment: "Cardiac Consultation & Angioplasty",
    rating: 5,
    review: "Dr. Goutam Vaggar is truly a blessing for Vijayapura. My father had severe chest pain and breathlessness. Dr. Vaggar diagnosed a 90% coronary blockage with 2D Echo and TMT and performed angioplasty with utmost precision. The care and attention given by the entire hospital staff was exceptional.",
    date: "January 2026"
  },
  {
    id: "t2",
    patientName: "Sunita Kulkarni",
    location: "Bagalkot",
    treatment: "Chronic Kidney Disease & Hypertension Care",
    rating: 5,
    review: "I had uncontrolled high blood pressure and my creatinine was rising. Dr. Monica Nayak explained everything patiently and adjusted my medicines and renal diet. My creatinine has stabilized and my swelling has completely gone. Best kidney hospital in North Karnataka!",
    date: "February 2026"
  },
  {
    id: "t3",
    patientName: "Mallikarjun Biradar",
    location: "Indi, Vijayapura",
    treatment: "2D Echo, TMT & Cardiac Checkup",
    rating: 5,
    review: "Very clean hospital right at Meenaxi Chowk. State-of-the-art diagnostic machines for 2D Echo and TMT test. Got reports on the same day and Dr. Goutam explained each test in simple Kannada and English. Highly recommended for any heart or BP problem.",
    date: "March 2026"
  },
  {
    id: "t4",
    patientName: "Praveen Deshmukh",
    location: "Solapur / Vijayapura",
    treatment: "Kidney Stones & Renal Evaluation",
    rating: 5,
    review: "Dr. Monica Nayaka is an expert in nephrology. Her diagnosis was accurate and she avoided unnecessary procedures. Dr. Vaggar Hospital gives high quality treatment at very genuine and affordable costs.",
    date: "February 2026"
  }
];

export const FAQS = [
  {
    question: "Where is Dr. Vaggar Hospital located?",
    answer: "Dr. Vaggar Hospital is centrally located near Bus-stand at Meenaxi Chowk, Godbole Mala, Vijayapura (Bijapur), Karnataka 586101. It is easily accessible by public and private transport."
  },
  {
    question: "What are the hospital OPD timings?",
    answer: "OPD operates Monday through Saturday from 9:00 AM to 8:00 PM, and on Sundays from 10:00 AM to 2:00 PM. Emergency cardiac and renal services are supported 24/7."
  },
  {
    question: "How can I book an appointment with Dr. Goutam Vaggar or Dr. Monica Nayaka?",
    answer: "You can book directly via the 'Book Appointment' button on this website, call +91-86558-81949, or send a WhatsApp message to +91 86558 81949."
  },
  {
    question: "Are diagnostic tests like 2D Echo and TMT done on the same day?",
    answer: "Yes, our in-house cardiology diagnostic lab performs 2D Echo with Color Doppler, Digital ECG, TMT, 24-hr Holter, and 24-hr ABPM with same-day reports and doctor consultation."
  },
  {
    question: "Do you accept health insurance and cashless claims?",
    answer: "We support major health insurance policies, TPA reimbursements, and provide itemized medical documentation for all hospital treatments and procedures."
  }
];

export const ROUTE_METADATA: Record<string, { title: string; description: string; keywords: string; canonical: string }> = {
  "/": {
    title: "Dr. Vaggar Hospital | Heart & Kidney Care Centre, Vijayapura",
    description: "Dr Vaggar Hospital (Dr Vaggar Clinic) is a specialized Heart and Kidney Hospital in Vijayapura, Karnataka. Expert cardiology, nephrology & diagnostic services by Dr. Goutam S. Vaggar and Dr. Monica R. Nayaka.",
    keywords: "Dr Vaggar Hospital, Dr Vaggar Clinic, Heart Hospital Vijayapura, Kidney Hospital Vijayapura, Cardiologist Bijapur, Nephrologist Bijapur, Dr Goutam Vaggar, Dr Monica Nayaka, 2D Echo Bijapur, TMT test Vijayapura",
    canonical: "https://drvaggarhospital.com/"
  },
  "/about-us": {
    title: "About Us | Dr. Vaggar Hospital - Heart & Kidney Care Centre",
    description: "Learn about Dr. Vaggar Hospital's mission, advanced cardiology and nephrology facilities, experienced doctors, and patient-centered healthcare in Vijayapura.",
    keywords: "About Dr Vaggar Hospital, Heart and Kidney Specialist Bijapur, Cardiac Care Karnataka, Dr Goutam Vaggar, Dr Monica Nayak",
    canonical: "https://drvaggarhospital.com/about-us"
  },
  "/services": {
    title: "Our Services | Cardiology, Nephrology & Diagnostics | Dr. Vaggar Hospital",
    description: "Explore comprehensive heart care, kidney disease management, dialysis support, and advanced diagnostic testing at Dr. Vaggar Hospital, Vijayapura.",
    keywords: "Cardiology Services, Nephrology Services, Diagnostic Tests, Heart Checkup Bijapur, Kidney Care Vijayapura",
    canonical: "https://drvaggarhospital.com/services"
  },
  "/services/cardiology-services": {
    title: "Cardiology Services | Dr. Vaggar Hospital Vijayapura",
    description: "Expert cardiology care in Vijayapura by Dr. Goutam S. Vaggar. Coronary angioplasty, heart failure, 2D Echo, arrhythmia, hypertension, and pediatric heart care.",
    keywords: "Cardiology Services Vijayapura, Cardiologist Bijapur, Angioplasty, Heart Attack Treatment, Echo Doppler Bijapur, Dr Goutam Vaggar",
    canonical: "https://drvaggarhospital.com/services/cardiology-services"
  },
  "/services/nephrology-services": {
    title: "Nephrology Services | Dr. Vaggar Hospital Vijayapura",
    description: "Comprehensive kidney disease care by Dr. Monica R. Nayaka. Chronic Kidney Disease (CKD), dialysis care, diabetic nephropathy, kidney stones, and transplant follow-up.",
    keywords: "Nephrology Services Vijayapura, Kidney Specialist Bijapur, CKD treatment, Dialysis Vijayapura, Dr Monica Nayaka Nephrologist",
    canonical: "https://drvaggarhospital.com/services/nephrology-services"
  },
  "/services/diagnostic-tests": {
    title: "Diagnostic Tests (2D Echo, TMT, Holter, ABPM) | Dr. Vaggar Hospital",
    description: "Advanced cardiac and renal diagnostics in Vijayapura: 12-lead ECG, 2D Echocardiography, TMT Stress Test, 24-hr Holter, 24-hr ABPM & Kidney lab tests.",
    keywords: "2D Echo Vijayapura, TMT Stress Test Bijapur, Holter Monitoring Vijayapura, ABPM Blood Pressure, ECG Test Bijapur",
    canonical: "https://drvaggarhospital.com/services/diagnostic-tests"
  },
  "/doctors": {
    title: "Our Doctors | Dr. Goutam S. Vaggar & Dr. Monica R. Nayaka",
    description: "Meet our leading specialists: Dr. Goutam S. Vaggar (Interventional Cardiologist) and Dr. Monica R. Nayaka (Nephrologist & Kidney Specialist) at Dr. Vaggar Hospital, Vijayapura.",
    keywords: "Doctors at Dr Vaggar Hospital, Dr Goutam S Vaggar, Dr Monica R Nayaka, Cardiologist, Nephrologist Vijayapura",
    canonical: "https://drvaggarhospital.com/doctors"
  },
  "/blog": {
    title: "Health Blog & Medical Insights | Dr. Vaggar Hospital",
    description: "Read doctor-authored articles on heart health, high blood pressure, kidney disease prevention, cholesterol management, and medical diagnostics.",
    keywords: "Dr Vaggar Hospital Blog, Heart Health Articles, Kidney Health Tips, High Blood Pressure Prevention, Cardiology News Vijayapura",
    canonical: "https://drvaggarhospital.com/blog"
  },
  "/contact-us": {
    title: "Contact Us & Location | Dr. Vaggar Hospital Vijayapura",
    description: "Contact Dr. Vaggar Hospital at Meenaxi Chowk, Godbole Mala, Vijayapura, Karnataka. Call +91-86558-81949 or email info@drvaggarhospital.com for appointments and emergencies.",
    keywords: "Contact Dr Vaggar Hospital, Dr Vaggar Hospital Address, Phone Number, Vijayapura Meenaxi Chowk, Hospital Location",
    canonical: "https://drvaggarhospital.com/contact-us"
  },
  "/book-appointment": {
    title: "Book an Appointment | Dr. Vaggar Hospital",
    description: "Schedule your consultation with Dr. Goutam S. Vaggar (Cardiologist) or Dr. Monica R. Nayaka (Nephrologist) online with instant confirmation.",
    keywords: "Book Doctor Appointment Vijayapura, Cardiologist Appointment, Nephrologist Consultation, Dr Vaggar Hospital Booking",
    canonical: "https://drvaggarhospital.com/book-appointment"
  }
};
