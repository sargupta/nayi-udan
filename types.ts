
export interface Student {
  // Core Info
  StudentID: string;
  FullName: string;
  Email: string;
  Mobile: string;
  hasWhatsapp?: boolean;
  CurrentAddress: string;
  Qualification: string;
  PreviousUniversity: string;

  // Destination Info
  DestinationCountry: string;
  DestinationState: string;
  DestinationCity: string;
  DestinationUniversity: string;
  CourseEnrolled: string;

  // Parent/Guardian Info
  ParentName: string; // Father/Guardian
  ParentMobile: string;
  ParentEmail: string;
  hasParentWhatsapp?: boolean;
  ParentAddress: string;
  MotherName: string;
  MotherMobile: string;
  MotherEmail: string;
  hasMotherWhatsapp?: boolean;

  // Organizational & Support Info
  InCharge: string;
  Timestamp: string;
  ReferredBy: string;
  SupportNeeded: string;
  PreviousAssociation: string;
  ParentAssociation: string;
  AdditionalNotesStudent?: string;
  AdditionalNotesParent?: string;
  Vibhaag: string;
  Prant: string;
  Prakhand: string;

  // Kept for compatibility, can be derived or removed later
  HomeCity: string;
  HomeState: string;
  PreviousCollege: string; // Now PreviousUniversity
}

export enum UserRole {
  NATIONAL = 'National Pramukh',
  VIBHAAG = 'Vibhaag Pramukh',
  PRANT = 'Prant Pramukh',
  PRAKHAND = 'Prakhand Pramukh',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  vibhaag?: string;
  prant?: string;
  prakhand?: string;
}

export interface CommunicationItem {
    id: number;
    title: string;
    date: string;
    desc: string;
    type: 'EVENT' | 'ANNOUNCEMENT' | 'ACTIVITY' | 'URGENT';
    icon: string;
    iconBg: string;
    tagStyle: string;
}
