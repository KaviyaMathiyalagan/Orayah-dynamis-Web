export type TeamMember = {
  driveId: string; name: string; role: string; image: string; photoFile?: string
  width: number; height: number; qualification: string; department: string
  specialization?: string; institution: string; responsibility: string
  scope: string; references: { title: string; text: string }[]
  detailFile: string; detailCaption: string
}

// Responsibilities are the supplied member assignments. References describe
// the shared concept design, not individual authorship or completed tests.
export const team: TeamMember[] = [
  {
    driveId: 'r3', name: 'Wordson Jayakumar', role: 'Power Electronics Engineer',
    qualification: 'M.E. – Pursuing', department: 'EEE', specialization: 'Power Electronics & Drives', institution: 'Government College of Technology',
    image: 'wordson-jayakumar', photoFile: 'wordson-jayakumar.jpg', width: 1696, height: 2528,
    responsibility: 'Power Conversion & Electrical Architecture',
    scope: 'The proposed architecture connects renewable inputs, a common DC link, and separate AC and DC distribution paths.',
    references: [
      { title: 'Source conditioning', text: 'The drawing identifies MPPT DC–DC conversion for solar PV, DC–DC conversion for the thermoelectric input, and rectification followed by DC–DC conversion for the piezo input.' },
      { title: 'Power distribution', text: 'A 400 V DC link supplies a single-phase bidirectional inverter for 230 V, 50 Hz AC and an isolated step-down converter for 48 V DC. These are design targets.' },
      { title: 'Switching and protection', text: 'The reference includes a static transfer switch for grid and island operation, DC-side isolation, AC protection, and anti-islanding protection.' },
    ],
    detailFile: 'power-conversion.png', detailCaption: 'Renewable sources, power conditioning, and the common 400 V DC link.',
  },
  {
    driveId: 'r2', name: 'Kaviya S', role: 'Energy Storage Engineer',
    qualification: 'M.E. – Pursuing', department: 'EEE', specialization: 'Power Electronics & Drives', institution: 'Government College of Technology',
    image: 'kaviya-s', width: 1095, height: 1437,
    responsibility: 'Hybrid Energy Storage Systems',
    scope: 'The proposed initial storage layer uses a battery bank, battery management, and a controlled charging and discharging interface.',
    references: [
      { title: 'Battery storage', text: 'Modular battery packs and a battery management system connect to the DC link through a proposed bidirectional DC–DC converter. State of Charge and State of Health inform storage decisions.' },
      { title: 'Gravity storage · future concept', text: 'The research concept specifies a four-quadrant motor-generator drive, winch, position encoder, limit switches, and emergency braking. It is not part of the initial battery prototype.' },
      { title: 'Thermal storage · future concept', text: 'The PCM concept pairs thermal charging with a heat exchanger, temperature sensing, and a controller. It stores thermal energy, rather than electrical charge.' },
    ],
    detailFile: 'hybrid-storage.png', detailCaption: 'Battery storage and the proposed gravity and PCM research branches.',
  },
  {
    driveId: 'r1', name: 'Kaviya Mathiyalagan', role: 'Software & AI Engineer',
    qualification: 'B.E. – Pursuing', department: 'CSE', institution: 'Sri Ramakrishna Institute of Technology',
    image: 'kaviya-mathiyalagan', width: 521, height: 642,
    responsibility: 'Intelligent Energy Management & Software',
    scope: 'The proposed Intelligent Energy Management System coordinates energy availability, storage condition, and community load priorities.',
    references: [
      { title: 'Forecasting and monitoring', text: 'The IEMS reference combines energy forecasting with voltage, current, temperature, and state-of-charge measurements. It also identifies State of Health monitoring.' },
      { title: 'Scheduling and demand response', text: 'Adaptive load scheduling and priority-based load management are proposed functions for allocating available energy between critical and flexible loads.' },
      { title: 'Predictive control', text: 'The drawing identifies predictive optimization and fault prediction as control-layer concepts. These are not claims of deployed AI or validated software performance.' },
    ],
    detailFile: 'energy-management.png', detailCaption: 'Intelligent energy management and the proposed predictive control layer.',
  },
]
