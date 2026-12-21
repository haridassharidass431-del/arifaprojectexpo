export type EligibleClass = '10' | '11' | '12';

export type RegistrationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface EventCategory {
  id: string;
  name: string;
  description: string;
  guidelines: string[];
  evaluationCriteria: string[];
  iconName?: string;
  isProposed: boolean;
}

export interface EventSettings {
  eventName: string;
  tagline: string;
  eventDate: string;
  eventIsoDate: string;
  collegeName: string;
  venue: string;
  address: string;
  registrationDeadline: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  websiteUrl: string;
  prizeDetails: string;
  certificateNote: string;
}

export interface StudentMemberInput {
  fullName: string;
  studentClass: EligibleClass | '';
  schoolName: string;
  phone: string;
  email: string;
}

export interface RegistrationFormInput {
  teamName: string;
  projectTitle: string;
  category: string;
  projectDescription: string;
  projectRequirements: string;
  memberCount: 1 | 2 | 3;
  members: StudentMemberInput[];
  teamLeaderIndex: number;
  teacherName: string;
  teacherPhone: string;
  district: string;
  schoolVillage: string;
}

export interface RegistrationSubmissionResult {
  registrationId: string;
  tokenNumber: string;
  studentIds?: string[];
  message?: string;
  submissionDate: string;
  teamName: string;
  projectTitle: string;
  category: string;
  projectDescription: string;
  projectRequirements: string;
  teamLeader: string;
  memberCount: number;
  schoolName: string;
  district: string;
  teacherName: string;
  teacherPhone: string;
  status: RegistrationStatus;
  members: Array<{
    fullName: string;
    studentClass: EligibleClass;
    schoolName: string;
    phone: string;
    email: string;
  }>;
}

export interface AdminDashboardStats {
  totalTeams: number;
  totalStudents: number;
  totalSchools: number;
  statusCounts: Record<RegistrationStatus, number>;
  classCounts: Record<EligibleClass, number>;
  categoryCounts: Record<string, number>;
}

export interface AdminRegistrationRecord {
  registrationId: string;
  submissionDate: string;
  teamName: string;
  projectTitle: string;
  category: string;
  projectDescription: string;
  projectRequirements: string;
  teamLeader: string;
  memberCount: number;
  schoolName: string;
  district: string;
  teacherName: string;
  teacherPhone: string;
  status: RegistrationStatus;
  members: Array<{
    registrationId: string;
    studentName: string;
    studentClass: EligibleClass;
    schoolName: string;
    phone: string;
    email: string;
  }>;
}
