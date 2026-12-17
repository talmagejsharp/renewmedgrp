export const specialties = [
  {
    slug: "anesthesia",
    name: "Anesthesia",
    title: "Anesthesia care teams",
    summary:
      "Physicians and CRNAs work together to keep operating rooms staffed and surgical schedules on track.",
    description:
      "Renew recruits and schedules anesthesia teams and provides clinical oversight. Our physicians work directly with surgical departments to improve operating room efficiency and manage subsidy costs.",
    points: [
      [
        "Medical direction",
        "We recruit physician and CRNA leaders, mentor medical directors and provide interim leadership.",
      ],
      [
        "Scheduling and compensation",
        "We evaluate how shifts are assigned and how clinicians are paid, and help hospitals implement changes.",
      ],
      [
        "Program development",
        "We support payer negotiations and proposals, and help teams review perioperative care, enhanced recovery, blood use and same-day joint replacement programs.",
      ],
    ],
    lead: "darin-rentz",
  },
  {
    slug: "radiology",
    name: "Radiology",
    title: "Radiology services",
    summary:
      "Our radiologists provide timely readings and work directly with the clinicians caring for each patient.",
    description:
      "We manage staffing, subspecialty coverage and quality review so hospitals can expand imaging services while keeping turnaround times in focus.",
    points: [
      [
        "Board-certified radiologists",
        "We organize radiology coverage around the types of studies your hospital performs.",
      ],
      [
        "Timely interpretation",
        "We track turnaround times and review accuracy to support clinical decisions.",
      ],
      [
        "Collaboration",
        "Radiologists work with referring clinicians to keep the patient’s care moving forward.",
      ],
    ],
  },
  {
    slug: "hospital-medicine",
    name: "Hospital Medicine",
    title: "Fully Managed Hospitalist Programs",
    summary: "Dedicated hospitalists coordinate inpatient care from admission through discharge.",
    description:
      "Renew brings together hospitalist teams, physician leaders and performance reporting. We work with each hospital to provide dependable inpatient coverage and reduce delays in care.",
    points: [
      [
        "Inpatient efficiency",
        "Hospitalists review the steps that affect how long patients stay in the hospital.",
      ],
      [
        "Care coordination",
        "A dedicated team helps clinicians coordinate treatment and discharge plans.",
      ],
      [
        "Operational alignment",
        "Program leaders use hospital performance measures to set priorities and follow progress.",
      ],
    ],
    lead: "dr-brandon-jensen",
  },
  {
    slug: "critical-care-icu",
    name: "Critical Care (ICU)",
    title: "Fully Managed Critical Care Programs",
    summary:
      "Intensivists provide continuous ICU coverage with shared protocols and ongoing quality review.",
    description:
      "Renew manages the intensivist team and works with hospitals to standardize ICU care. Clinical leaders review outcomes and costs to identify where practice varies across shifts.",
    points: [
      ["Continuous coverage", "Dedicated intensivists provide round-the-clock coverage in the ICU."],
      ["Consistent care", "Shared clinical protocols guide the team on every shift."],
      [
        "Cost management",
        "Physician leaders track program performance and look for ways to reduce unnecessary expense.",
      ],
    ],
  },
];

export const model = [
  [
    "Recruitment",
    "We build a clinical team for your department, from the medical director to the clinicians covering each shift.",
  ],
  ["Credentialing", "We coordinate hospital privileges and payer enrollment for incoming providers."],
  [
    "Physician leadership",
    "A physician leader takes responsibility for clinical quality and works directly with hospital administration.",
  ],
  [
    "Performance management",
    "We track staffing, quality and financial results against the hospital’s goals.",
  ],
];

// Recovered recruiting listings. Confirm availability with recruiting before treating as live.
export const regions = {
  Arkansas: [["Anesthesia", "CRNA, MD"]],
  California: [
    ["Anesthesia", "MD, CRNA"],
    ["Hospital Medicine", "MD, NP"],
    ["Pulmonary / Critical Care", "MD, NP"],
    ["Radiology", "MD"],
    ["Psychiatry", "MD, NP"],
    ["GI", "MD"],
    ["Family Medicine", "MD"],
  ],
  Colorado: [["Anesthesia", "MD, CRNA"]],
  Missouri: [["Anesthesia", "CRNA, MD"]],
  Montana: [["Anesthesia", "CRNA"]],
  Nevada: [["Radiology", "MD"]],
  Tennessee: [["Anesthesia", "MD, CRNA"]],
  Texas: [["Anesthesia", "MD, CRNA"]],
};
