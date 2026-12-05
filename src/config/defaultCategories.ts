import type { EventCategory } from '../types/expo';

export const DEFAULT_EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'science-projects',
    name: 'Science Projects',
    description:
      'Working scientific models, physics/chemistry experiments, renewable energy demonstrators, and environmental solutions built from core scientific principles.',
    guidelines: [
      'Demonstrate a clear hypothesis, scientific principle, or real-world problem.',
      'Working physical models, charts, or safe live demonstrations are strongly encouraged.',
      'Hazardous chemicals, open flames, or unsafe pressurized setups are not permitted.',
    ],
    evaluationCriteria: [
      'Scientific accuracy & conceptual clarity (30%)',
      'Originality & experimental approach (25%)',
      'Working model quality & demonstration (25%)',
      'Real-world impact & Q&A response (20%)',
    ],
    iconName: 'Atom',
    isProposed: true,
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence and Machine Learning',
    description:
      'Intelligent applications using computer vision, natural language tools, predictive analytics, or AI-assisted learning and healthcare tools.',
    guidelines: [
      'Teams may bring laptops, tablets, or pre-trained models running locally or via cloud.',
      'Clearly explain the dataset, model logic, and problem solved rather than generic prompts.',
      'Live demo or recorded fallback video is recommended in case of offline hall conditions.',
    ],
    evaluationCriteria: [
      'Problem relevance & AI suitability (30%)',
      'Technical implementation & dataset understanding (30%)',
      'Accuracy, usability & live demo (20%)',
      'Ethics, novelty & presentation clarity (20%)',
    ],
    iconName: 'BrainCircuit',
    isProposed: true,
  },
  {
    id: 'robotics-automation',
    name: 'Robotics and Automation',
    description:
      'Autonomous bots, line followers, obstacle avoiders, smart agricultural rovers, robotic arms, and automated mechanical systems.',
    guidelines: [
      'Robots must operate safely within a tabletop or standard floor demonstration zone.',
      'Use battery-powered supplies (12V or below recommended) with proper wiring insulation.',
      'Bring spare batteries, chargers, and basic repair tools on expo day.',
    ],
    evaluationCriteria: [
      'Mechanical build & electronics reliability (30%)',
      'Automation logic & precision (30%)',
      'Innovation & real-life utility (20%)',
      'Live task execution & team explanation (20%)',
    ],
    iconName: 'Bot',
    isProposed: true,
  },
  {
    id: 'iot-smart-devices',
    name: 'IoT and Smart Devices',
    description:
      'Sensor-driven connected hardware using Arduino, ESP32, or Raspberry Pi for smart homes, water management, disaster alerts, and precision farming.',
    guidelines: [
      'Include live sensor readings via serial monitor, LCD, mobile dashboard, or web UI.',
      'Bring your own power bank or standard 230V adapter (extension support provided at stalls).',
      'Explain hardware architecture, sensor calibration, and connectivity flow.',
    ],
    evaluationCriteria: [
      'Hardware-software integration (30%)',
      'Sensor reliability & live output (25%)',
      'Practical usefulness for society/campus (25%)',
      'Cost-effectiveness & presentation (20%)',
    ],
    iconName: 'Cpu',
    isProposed: true,
  },
  {
    id: 'software-web-apps',
    name: 'Software and Web Applications',
    description:
      'Full-stack web platforms, mobile apps, educational tools, productivity software, and community portals solving student or civic challenges.',
    guidelines: [
      'Applications must be interactive and demonstrable on a team laptop or mobile device.',
      'Show clean UI/UX design, core workflows, and data handling.',
      'Original student-built code is required; clearly credit any open-source libraries used.',
    ],
    evaluationCriteria: [
      'User experience & interface design (25%)',
      'Functionality & technical depth (30%)',
      'Problem-solving value & scalability (25%)',
      'Code understanding & demo quality (20%)',
    ],
    iconName: 'Code2',
    isProposed: true,
  },
  {
    id: 'innovative-engineering',
    name: 'Innovative Engineering Projects',
    description:
      'Cross-disciplinary prototypes in sustainable infrastructure, assistive technology, smart transport, green energy, and frugal engineering.',
    guidelines: [
      'Focus on practical engineering design, structural strength, or sustainable materials.',
      'Include a concise poster or slide explaining cost, materials, and societal benefit.',
      'Prototypes should fit comfortably within the allotted exhibition desk space.',
    ],
    evaluationCriteria: [
      'Engineering design & feasibility (30%)',
      'Creativity & multidisciplinary thinking (25%)',
      'Prototype craftsmanship & safety (25%)',
      'Social/environmental relevance (20%)',
    ],
    iconName: 'Cog',
    isProposed: true,
  },
];
