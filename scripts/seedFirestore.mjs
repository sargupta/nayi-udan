/**
 * Seeds Firestore with properly modeled data:
 *   - /organization (vibhaag > prants > prakhands)
 *   - /users (with scoped access)
 *   - /students (normalized from newStudentData.ts)
 *   - /communications (sample announcements)
 *
 * Usage: node scripts/seedFirestore.mjs
 */

import admin from "firebase-admin";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ─── Firebase init ──────────────────────────────────────────

if (!admin.apps.length) {
  const keyPath = resolve(__dirname, "../key.json");
  admin.initializeApp({
    credential: admin.credential.cert(keyPath),
  });
}

const db = admin.firestore();

// ─── Parse student data from TS file ────────────────────────

const rawTs = readFileSync(
  resolve(__dirname, "../data/newStudentData.ts"),
  "utf-8"
);
const jsonStr = rawTs.substring(rawTs.indexOf("["), rawTs.lastIndexOf("]") + 1);
let rawStudents = [];
try {
  rawStudents = eval(jsonStr);
} catch (e) {
  console.error("Failed to parse student data:", e.message);
  process.exit(1);
}

// ─── Country → Continent mapping ────────────────────────────

const COUNTRY_TO_CONTINENT = {
  USA: "North America",
  Canada: "North America",
  Germany: "Europe",
  France: "Europe",
  UK: "Europe",
  Switzerland: "Europe",
  Netherlands: "Europe",
  Ireland: "Europe",
  Austria: "Europe",
  Australia: "Oceania",
  Japan: "Asia",
  Undecided: "Undecided",
};

// ─── Organization seed data ─────────────────────────────────
// Since all current data has "Dummy" org values, we create a realistic
// hierarchy based on the InCharge assignments in AuthContext.

const orgTree = {
  "vibhaag-bangalore": {
    name: "Bangalore",
    prants: {
      "prant-karnataka": {
        name: "Karnataka",
        prakhands: {
          "prakhand-bangalore-south": { name: "Bangalore South" },
          "prakhand-bangalore-central": { name: "Bangalore Central" },
          "prakhand-bangalore-north": { name: "Bangalore North" },
          "prakhand-rajajinagar": { name: "Rajajinagar" },
          "prakhand-sahakara-nagar": { name: "Sahakara Nagar" },
          "prakhand-jayanagar": { name: "Jayanagar" },
          "prakhand-yelahanka": { name: "Yelahanka" },
        },
      },
    },
  },
  "vibhaag-north-karnataka": {
    name: "North Karnataka",
    prants: {
      "prant-karnataka-north": {
        name: "Karnataka North",
        prakhands: {
          "prakhand-gulbarga": { name: "Gulbarga" },
        },
      },
    },
  },
  "vibhaag-andhra": {
    name: "Andhra",
    prants: {
      "prant-andhra-pradesh": {
        name: "Andhra Pradesh",
        prakhands: {
          "prakhand-vijayawada": { name: "Vijayawada" },
        },
      },
    },
  },
};

// Map InCharge name → prakhand assignment
const INCHARGE_TO_PRAKHAND = {
  "Mala ji": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-bangalore-south" },
  "Shilpa ji": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-bangalore-central" },
  "Srilakshmi ji": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-bangalore-north" },
  "Ravi ji": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-rajajinagar" },
  "Yogesh Singla": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-sahakara-nagar" },
  "Rajeev Raghunath": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-jayanagar" },
  "Shivanna ji": { vibhaagId: "vibhaag-bangalore", prantId: "prant-karnataka", prakhandId: "prakhand-yelahanka" },
  "Bhakthi ji": { vibhaagId: "vibhaag-north-karnataka", prantId: "prant-karnataka-north", prakhandId: "prakhand-gulbarga" },
  "Hamsa ji": { vibhaagId: "vibhaag-andhra", prantId: "prant-andhra-pradesh", prakhandId: "prakhand-vijayawada" },
};

function getOrgForStudent(inCharge) {
  const mapping = INCHARGE_TO_PRAKHAND[inCharge];
  if (!mapping) {
    return {
      vibhaagId: "vibhaag-bangalore",
      vibhaagName: "Bangalore",
      prantId: "prant-karnataka",
      prantName: "Karnataka",
      prakhandId: "prakhand-bangalore-south",
      prakhandName: "Bangalore South",
    };
  }
  // Resolve names from orgTree
  const vibhaag = orgTree[mapping.vibhaagId];
  const prant = vibhaag.prants[mapping.prantId];
  const prakhand = prant.prakhands[mapping.prakhandId];
  return {
    vibhaagId: mapping.vibhaagId,
    vibhaagName: vibhaag.name,
    prantId: mapping.prantId,
    prantName: prant.name,
    prakhandId: mapping.prakhandId,
    prakhandName: prakhand.name,
  };
}

// ─── Transform student to new schema ────────────────────────

function transformStudent(raw) {
  const org = getOrgForStudent(raw.InCharge);
  const continent = COUNTRY_TO_CONTINENT[raw.DestinationCountry] || "Unknown";

  return {
    id: raw.StudentID,
    fullName: (raw.FullName || "").trim(),
    email: raw.Email || "",
    mobile: raw.Mobile || "",
    hasWhatsapp: raw.hasWhatsapp || false,
    currentAddress: raw.CurrentAddress || "",
    homeCity: raw.HomeCity || "",
    homeState: raw.HomeState || "",
    qualification: raw.Qualification || "",
    previousUniversity: raw.PreviousUniversity || "",
    previousCollege: raw.PreviousCollege || "",

    destination: {
      continent,
      country: raw.DestinationCountry || "",
      state: raw.DestinationState || "",
      city: raw.DestinationCity || "",
      university: raw.DestinationUniversity || "",
      course: raw.CourseEnrolled || "",
    },

    org,

    parent: {
      name: raw.ParentName || "",
      mobile: raw.ParentMobile || "",
      email: raw.ParentEmail || "",
      hasWhatsapp: raw.hasParentWhatsapp || false,
    },
    parentAddress: raw.ParentAddress || "",

    mother: {
      name: raw.MotherName || "",
      mobile: raw.MotherMobile || "",
      email: raw.MotherEmail || "",
      hasWhatsapp: raw.hasMotherWhatsapp || false,
    },

    meta: {
      inCharge: raw.InCharge || "",
      referredBy: raw.ReferredBy || "",
      supportNeeded: raw.SupportNeeded || "",
      previousAssociation: raw.PreviousAssociation || "",
      parentAssociation: raw.ParentAssociation || "",
      notesStudent: raw.AdditionalNotesStudent || "",
      notesParent: raw.AdditionalNotesParent || "",
      createdAt: raw.Timestamp || new Date().toISOString(),
    },
  };
}

// ─── Users seed data ────────────────────────────────────────

const users = [
  // National (sees everything)
  { id: "user-national-1", name: "Sanjay Sharma", email: "sanjay@nayi-udan.org", role: "national" },

  // Destination-based coordinators
  { id: "user-dest-usa", name: "Ramesh Patel", email: "ramesh@nayi-udan.org", role: "destination_country", destinationScope: { continent: "North America", country: "USA" } },
  { id: "user-dest-europe", name: "Priya Iyer", email: "priya@nayi-udan.org", role: "destination_continent", destinationScope: { continent: "Europe" } },
  { id: "user-dest-germany", name: "Anil Kumar", email: "anil@nayi-udan.org", role: "destination_country", destinationScope: { continent: "Europe", country: "Germany" } },
  { id: "user-dest-uk", name: "Sunita Reddy", email: "sunita@nayi-udan.org", role: "destination_country", destinationScope: { continent: "Europe", country: "UK" } },

  // Org-based coordinators (InCharges mapped to Prakhand level)
  ...Object.entries(INCHARGE_TO_PRAKHAND).map(([name, org], i) => ({
    id: `user-ic-${i + 1}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@nayi-udan.org`,
    role: "prakhand",
    orgScope: org,
  })),

  // Vibhaag-level
  { id: "user-vibhaag-blr", name: "Mahesh Rao", email: "mahesh@nayi-udan.org", role: "vibhaag", orgScope: { vibhaagId: "vibhaag-bangalore" } },
  { id: "user-vibhaag-andhra", name: "Lakshmi Devi", email: "lakshmi@nayi-udan.org", role: "vibhaag", orgScope: { vibhaagId: "vibhaag-andhra" } },
];

// ─── Communications seed data ───────────────────────────────

const communications = [
  {
    id: "comm-1",
    title: "Pre-departure orientation",
    date: "2025-08-15",
    desc: "Mandatory session for all USA-bound students. Check email for Zoom link.",
    type: "EVENT",
    scope: { level: "country", targetId: "USA" },
    createdAt: new Date().toISOString(),
  },
  {
    id: "comm-2",
    title: "Visa Guidance Uploaded",
    date: "2025-07-20",
    desc: "New document covering F1 visa interview questions.",
    type: "ANNOUNCEMENT",
    scope: { level: "global" },
    createdAt: new Date().toISOString(),
  },
  {
    id: "comm-3",
    title: "Welcome Session 2025",
    date: "2025-09-01",
    desc: "Virtual meet and greet with alumni and seniors.",
    type: "ACTIVITY",
    scope: { level: "global" },
    createdAt: new Date().toISOString(),
  },
  {
    id: "comm-4",
    title: "Tuition Fee Deadline",
    date: "2025-08-20",
    desc: "Reminder to clear pending dues for the Fall 2025 semester.",
    type: "URGENT",
    scope: { level: "global" },
    createdAt: new Date().toISOString(),
  },
];

// ─── Seed functions ─────────────────────────────────────────

async function seedOrganization() {
  console.log("Seeding organization hierarchy...");
  for (const [vibhaagId, vibhaag] of Object.entries(orgTree)) {
    await db.collection("organization").doc(vibhaagId).set({ name: vibhaag.name });
    for (const [prantId, prant] of Object.entries(vibhaag.prants)) {
      await db
        .collection("organization").doc(vibhaagId)
        .collection("prants").doc(prantId)
        .set({ name: prant.name, vibhaagId });
      for (const [prakhandId, prakhand] of Object.entries(prant.prakhands)) {
        await db
          .collection("organization").doc(vibhaagId)
          .collection("prants").doc(prantId)
          .collection("prakhands").doc(prakhandId)
          .set({ name: prakhand.name, prantId, vibhaagId });
      }
    }
  }
  console.log("  ✓ Organization seeded");
}

async function seedUsers() {
  console.log("Seeding users...");
  const batch = db.batch();
  for (const user of users) {
    batch.set(db.collection("users").doc(user.id), user);
  }
  await batch.commit();
  console.log(`  ✓ ${users.length} users seeded`);
}

async function seedStudents() {
  console.log("Seeding students...");
  const students = rawStudents.map(transformStudent);

  // Firestore batch limit is 500
  const BATCH_SIZE = 450;
  for (let i = 0; i < students.length; i += BATCH_SIZE) {
    const batch = db.batch();
    const chunk = students.slice(i, i + BATCH_SIZE);
    for (const student of chunk) {
      batch.set(db.collection("students").doc(student.id), student);
    }
    await batch.commit();
    console.log(`  ✓ Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${chunk.length} students`);
  }
  console.log(`  ✓ ${students.length} total students seeded`);
}

async function seedCommunications() {
  console.log("Seeding communications...");
  const batch = db.batch();
  for (const comm of communications) {
    batch.set(db.collection("communications").doc(comm.id), comm);
  }
  await batch.commit();
  console.log(`  ✓ ${communications.length} communications seeded`);
}

// ─── Main ───────────────────────────────────────────────────

async function main() {
  console.log("🚀 Starting Firestore seed...\n");
  await seedOrganization();
  await seedUsers();
  await seedStudents();
  await seedCommunications();
  console.log("\n✅ Firestore seeded successfully!");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
