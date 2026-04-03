
// ============================================================
// Firestore Schema — Nayi Udan Student Support Platform
// ============================================================
//
// Collections:
//   /students/{studentId}        — Student profiles
//   /users/{userId}              — Admin/coordinator users with scoped access
//   /organization/{vibhaagId}    — Org hierarchy (subcollections: prants > prakhands)
//     /prants/{prantId}
//       /prakhands/{prakhandId}
//   /communications/{commId}     — Scoped announcements/events
//
// Access Model (dual):
//   1. Destination-based:  user.destinationScope = { country?, state?, city? }
//   2. Org-based:          user.orgScope = { vibhaagId?, prantId?, prakhandId? }
//   National-level users have no scope filters (see everything).
// ============================================================

// ─── Student ────────────────────────────────────────────────

export interface StudentDestination {
  continent: string;
  country: string;
  state: string;
  city: string;
  university: string;
  course: string;
}

export interface ContactInfo {
  name: string;
  mobile: string;
  email: string;
  hasWhatsapp: boolean;
}

export interface StudentOrg {
  vibhaagId: string;
  vibhaagName: string;
  prantId: string;
  prantName: string;
  prakhandId: string;
  prakhandName: string;
}

export interface Student {
  id: string;                     // Firestore doc ID (= StudentID)
  fullName: string;
  email: string;
  mobile: string;
  hasWhatsapp: boolean;
  currentAddress: string;
  homeCity: string;
  homeState: string;
  qualification: string;
  previousUniversity: string;
  previousCollege: string;

  destination: StudentDestination;
  org: StudentOrg;

  parent: ContactInfo;
  parentAddress: string;
  mother: ContactInfo;

  meta: {
    inCharge: string;
    referredBy: string;
    supportNeeded: string;
    previousAssociation: string;
    parentAssociation: string;
    notesStudent: string;
    notesParent: string;
    createdAt: string;            // ISO timestamp
  };
}

// ─── User / Access ──────────────────────────────────────────

export enum UserRole {
  NATIONAL = 'national',
  VIBHAAG = 'vibhaag',
  PRANT = 'prant',
  PRAKHAND = 'prakhand',
  DESTINATION_CONTINENT = 'destination_continent',
  DESTINATION_COUNTRY = 'destination_country',
  DESTINATION_CITY = 'destination_city',
}

/** Destination-based access scope */
export interface DestinationScope {
  continent?: string;   // e.g. "Europe"
  country?: string;     // e.g. "Germany"
  city?: string;        // e.g. "Munich"
}

/** Org-hierarchy access scope */
export interface OrgScope {
  vibhaagId?: string;
  prantId?: string;
  prakhandId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  destinationScope?: DestinationScope;
  orgScope?: OrgScope;
}

// ─── Organization hierarchy ─────────────────────────────────

export interface Vibhaag {
  id: string;
  name: string;
}

export interface Prant {
  id: string;
  name: string;
  vibhaagId: string;
}

export interface Prakhand {
  id: string;
  name: string;
  prantId: string;
  vibhaagId: string;
}

// ─── Communications ─────────────────────────────────────────

export type CommunicationType = 'EVENT' | 'ANNOUNCEMENT' | 'ACTIVITY' | 'URGENT';

export interface CommunicationScope {
  level: 'global' | 'country' | 'vibhaag' | 'prant' | 'prakhand';
  targetId?: string;   // e.g. country name or vibhaagId
}

export interface CommunicationItem {
  id: string;
  title: string;
  date: string;
  desc: string;
  type: CommunicationType;
  scope: CommunicationScope;
  createdAt: string;
}

// ─── Continent mapping (utility) ────────────────────────────

export const COUNTRY_TO_CONTINENT: Record<string, string> = {
  'USA': 'North America',
  'Canada': 'North America',
  'Germany': 'Europe',
  'France': 'Europe',
  'UK': 'Europe',
  'Switzerland': 'Europe',
  'Netherlands': 'Europe',
  'Ireland': 'Europe',
  'Austria': 'Europe',
  'Australia': 'Oceania',
  'Japan': 'Asia',
  'Undecided': 'Undecided',
};
