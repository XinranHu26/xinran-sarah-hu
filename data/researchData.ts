export interface Grant {
  id: string
  title: string
  sponsor: string
  period: string
  role: string
  amount?: string
  investigators: string
}

export const totalAwarded = '$916,250'

export const grantsAwarded: Grant[] = [
  {
    id: 'SPR-5000',
    title:
      'Retention of the Early-Career Highway Technician Workforce: Exploring and Addressing Their Career Trajectories and Challenges',
    sponsor: 'Indiana Department of Transportation (INDOT)',
    period: 'Oct 2025 – May 2027',
    role: 'Research Assistant',
    amount: '$276,248',
    investigators: 'Dr. Yunfeng Chen (PI), Dr. Jiansong Zhang (Co-PI), Dr. Steven Dunlop (Co-PI)',
  },
  {
    id: 'SPR-4838',
    title: 'Automated Personalized Ergonomic Risk Report Generation System',
    sponsor: 'Indiana Department of Transportation (INDOT)',
    period: 'Aug 2023 – Jun 2028',
    role: 'Lead Research Assistant',
    amount: '$283,508',
    investigators: 'Dr. Yunfeng Chen (PI), Dr. Yiheng Feng (Co-PI), Dr. Jiansong Zhang (Co-PI)',
  },
  {
    id: 'SPR-4806',
    title:
      'INDOT Training Gap Analysis, Developing a Training Program for INDOT Workforce Development and Smart Tool for Effective Planning for Workforce',
    sponsor: 'Indiana Department of Transportation (INDOT)',
    period: 'Oct 2023 – Oct 2025',
    role: 'Research Assistant',
    amount: '$256,665',
    investigators: 'Dr. Steven Dunlop (PI), Dr. Satish Ukkusuri (Co-PI), Dr. Yunfeng Chen (Co-PI)',
  },
  {
    id: 'SPR-4523',
    title: 'Applied Ergonomics',
    sponsor: 'Indiana Department of Transportation (INDOT)',
    period: 'Aug 2020 – Mar 2023',
    role: 'Research Assistant',
    amount: '$99,829',
    investigators: 'Dr. Yunfeng Chen (PI), Dr. Jiansong Zhang (Co-PI)',
  },
]

export interface Theme {
  title: string
  description: string
  tags: string[]
  /** Set on work that predates the three current areas */
  earlier?: boolean
}

export const researchThemes: Theme[] = [
  {
    title: 'AI and Computer Vision in Construction',
    description:
      'An automated, personalized ergonomic risk assessment system for highway maintenance work. It applies pose estimation to roughly 1,600 videos of crews at work and estimates each worker\u2019s risk. Most vision-based methods of this kind are built and validated on laboratory or simulated data; I validated this one against Xsens wearable motion capture during live maintenance work across multiple INDOT districts. Agencies can assess risk across a workforce without interrupting operations.',
    tags: ['Computer Vision', 'Pose Estimation', 'Field Validation'],
  },
  {
    title: 'Construction Safety and Health',
    description:
      'Measuring what maintenance tasks demand of workers, and testing whether ergonomic tools actually help. Field studies of passive back exoskeletons and add-on ergonomic handles combine trunk and shoulder kinematics, muscle activity, and physiological measures of fatigue with workers\u2019 own acceptance of the devices \u2014 so agencies can choose equipment that lowers demand and that crews will actually use.',
    tags: ['Wearable Sensing', 'EMG', 'Fatigue', 'Usability'],
  },
  {
    title: 'Workforce Development',
    description:
      'Examining where and when transportation workers leave the agency. Analysis of INDOT exit surveys found turnover rising from the third year of service. Existing transportation workforce studies focus mainly on compensation and human resource practices; this work brings human factors into retention research, so agencies can target retention efforts by career stage and job type.',
    tags: ['Workforce', 'Retention', 'Survey Analysis'],
  },
  {
    title: 'Earlier Work: BIM and Project Organization Networks',
    description:
      'Network analysis of how building information modeling affects project performance across life-cycle stages, and how organizations synchronize in response to complex project delays.',
    tags: ['BIM', 'Network Analysis', 'Project Management'],
    earlier: true,
  },
]
