// Swamitva — mock Uttar Pradesh land records dataset.
// Internally consistent: each parcel's events reference real owner IDs,
// current owner = latest ownership event, audit log derived from events.

export type VerificationStatus =
  | "verified"
  | "pending"
  | "disputed"
  | "frozen"
  | "review";

export type EventType =
  | "created"
  | "transfer"
  | "inheritance"
  | "mutation"
  | "court"
  | "review_cleared"
  | "document_added"
  | "confirmation";

export interface Owner {
  id: string;
  name: string;
  fatherName: string;
  aadhaarMasked: string; // XXXX-XXXX-1234
  village?: string;
}

export interface ParcelDocument {
  id: string;
  name: string;
  category:
    | "Khatauni"
    | "Registry"
    | "Mutation"
    | "Court Order"
    | "Tax Receipt"
    | "Ownership Certificate"
    | "Survey";
  date: string;
  uploadedBy: string;
  status: "verified" | "pending" | "disputed";
  hash: string;
}

export interface ParcelEvent {
  id: string;
  date: string; // YYYY-MM-DD
  type: EventType;
  title: string;
  authority: string;
  fromOwnerId?: string;
  toOwnerId?: string;
  documentIds?: string[];
  status: "verified" | "pending" | "disputed";
  note?: string;
}

export interface ParcelMapPolygon {
  // Normalized 0..100 coords for SVG rendering
  points: [number, number][];
  centroid: [number, number];
  adjacent: { id: string; label: string; points: [number, number][] }[];
}

export interface Parcel {
  id: string; // SWAM-UP-...
  plotNumber: string;
  khasra: string;
  district: string;
  tehsil: string;
  village: string;
  areaSqM: number;
  areaHectare: number;
  status: VerificationStatus;
  lastUpdated: string;
  coordinates: { lat: number; lng: number };
  currentOwnerId: string;
  trustScore: number;
  verifications: {
    ownership: boolean;
    registry: boolean;
    mutation: boolean;
    boundary: boolean;
    documentIntegrity: boolean;
  };
  events: ParcelEvent[];
  documents: ParcelDocument[];
  map: ParcelMapPolygon;
}

// ───────── Owners ─────────
export const owners: Owner[] = [
  { id: "O01", name: "Ram Kumar Yadav", fatherName: "Shyam Lal Yadav", aadhaarMasked: "XXXX-XXXX-1024" },
  { id: "O02", name: "Shyam Kumar Yadav", fatherName: "Ram Kumar Yadav", aadhaarMasked: "XXXX-XXXX-2841" },
  { id: "O03", name: "Sunita Devi", fatherName: "Shyam Kumar Yadav", aadhaarMasked: "XXXX-XXXX-7733" },
  { id: "O04", name: "Mahesh Chand Verma", fatherName: "Hari Prasad Verma", aadhaarMasked: "XXXX-XXXX-3120" },
  { id: "O05", name: "Anita Verma", fatherName: "Mahesh Chand Verma", aadhaarMasked: "XXXX-XXXX-9981" },
  { id: "O06", name: "Rajesh Singh", fatherName: "Daya Ram Singh", aadhaarMasked: "XXXX-XXXX-4456" },
  { id: "O07", name: "Vinod Pandey", fatherName: "Brij Mohan Pandey", aadhaarMasked: "XXXX-XXXX-6612" },
  { id: "O08", name: "Geeta Pandey", fatherName: "Vinod Pandey", aadhaarMasked: "XXXX-XXXX-2298" },
  { id: "O09", name: "Suresh Mishra", fatherName: "Om Prakash Mishra", aadhaarMasked: "XXXX-XXXX-1187" },
  { id: "O10", name: "Kamla Devi", fatherName: "Lakhan Singh", aadhaarMasked: "XXXX-XXXX-7745" },
  { id: "O11", name: "Arun Tiwari", fatherName: "Ramesh Tiwari", aadhaarMasked: "XXXX-XXXX-5530" },
  { id: "O12", name: "Pankaj Srivastava", fatherName: "Anil Srivastava", aadhaarMasked: "XXXX-XXXX-8810" },
  { id: "O13", name: "Sarita Srivastava", fatherName: "Pankaj Srivastava", aadhaarMasked: "XXXX-XXXX-4421" },
  { id: "O14", name: "Mohd. Imran Khan", fatherName: "Mohd. Yusuf Khan", aadhaarMasked: "XXXX-XXXX-9012" },
  { id: "O15", name: "Mohd. Salim Khan", fatherName: "Mohd. Imran Khan", aadhaarMasked: "XXXX-XXXX-6633" },
  { id: "O16", name: "Devendra Pratap Singh", fatherName: "Yogendra Pratap Singh", aadhaarMasked: "XXXX-XXXX-2207" },
  { id: "O17", name: "Neha Singh", fatherName: "Devendra Pratap Singh", aadhaarMasked: "XXXX-XXXX-9911" },
  { id: "O18", name: "Hari Om Gupta", fatherName: "Banwari Lal Gupta", aadhaarMasked: "XXXX-XXXX-3344" },
  { id: "O19", name: "Pooja Gupta", fatherName: "Hari Om Gupta", aadhaarMasked: "XXXX-XXXX-7780" },
  { id: "O20", name: "Vikram Chaudhary", fatherName: "Ranjit Chaudhary", aadhaarMasked: "XXXX-XXXX-5566" },
];

export const ownerMap: Record<string, Owner> = Object.fromEntries(
  owners.map((o) => [o.id, o]),
);

// Locations
const LOCATIONS: { district: string; tehsil: string; villages: string[]; lat: number; lng: number }[] = [
  { district: "Lucknow", tehsil: "Mohanlalganj", villages: ["Sisendi", "Nigoha", "Kasmandi Kalan"], lat: 26.85, lng: 80.95 },
  { district: "Varanasi", tehsil: "Pindra", villages: ["Phulwaria", "Kapildhara", "Baragaon"], lat: 25.32, lng: 83.0 },
  { district: "Prayagraj", tehsil: "Soraon", villages: ["Mauaima", "Bahadurpur", "Holagarh"], lat: 25.6, lng: 81.7 },
  { district: "Kanpur Nagar", tehsil: "Bilhaur", villages: ["Sheorajpur", "Araul", "Chaubepur"], lat: 26.65, lng: 80.27 },
  { district: "Meerut", tehsil: "Sardhana", villages: ["Salawa", "Daurala", "Pohli"], lat: 29.14, lng: 77.62 },
  { district: "Agra", tehsil: "Etmadpur", villages: ["Tundla", "Firozabad Road", "Nagla Mansa"], lat: 27.22, lng: 78.13 },
  { district: "Gorakhpur", tehsil: "Sahjanwa", villages: ["Pipraich", "Belghat", "Khorabar"], lat: 26.78, lng: 83.27 },
];

const AUTHORITIES = [
  "Tehsildar Office",
  "Sub-Registrar Office",
  "Lekhpal — Revenue Dept.",
  "District Magistrate Office",
  "Civil Court (Junior Division)",
  "Naib Tehsildar",
];

// Deterministic pseudo-random
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function hash16(s: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ("0".repeat(16) + (h >>> 0).toString(16)).slice(-16);
}

function makeMap(seed: number, label: string): ParcelMapPolygon {
  const r = rng(seed);
  const cx = 50, cy = 50;
  const radius = 22 + r() * 6;
  const sides = 5 + Math.floor(r() * 3);
  const pts: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const a = (Math.PI * 2 * i) / sides + r() * 0.3;
    const rad = radius * (0.85 + r() * 0.25);
    pts.push([+(cx + Math.cos(a) * rad).toFixed(2), +(cy + Math.sin(a) * rad).toFixed(2)]);
  }
  // adjacent neighbors
  const adjacent: ParcelMapPolygon["adjacent"] = [];
  const dirs: [number, number, string][] = [
    [0, -45, "N"], [45, 0, "E"], [0, 45, "S"], [-45, 0, "W"],
  ];
  for (const [dx, dy, dir] of dirs) {
    if (r() < 0.75) {
      const npts: [number, number][] = pts.map(([x, y]) => [x + dx, y + dy]);
      adjacent.push({ id: `${label}-${dir}`, label: `Adj. ${dir}`, points: npts });
    }
  }
  return { points: pts, centroid: [cx, cy], adjacent };
}

// Build parcels
function buildParcels(): Parcel[] {
  const out: Parcel[] = [];
  const statusCycle: VerificationStatus[] = [
    "verified", "verified", "verified", "pending", "verified",
    "disputed", "verified", "review", "verified", "frozen",
  ];

  for (let i = 0; i < 50; i++) {
    const r = rng(1000 + i * 37);
    const loc = LOCATIONS[i % LOCATIONS.length];
    const village = loc.villages[i % loc.villages.length];
    const plotNumber = `${100 + i * 7}`;
    const khasra = `${200 + i * 3}/${1 + (i % 9)}`;
    const id = `SWAM-UP-${String(i + 1).padStart(4, "0")}`;
    const areaSqM = 600 + Math.floor(r() * 4400);
    const status = statusCycle[i % statusCycle.length];

    // Ownership chain — 1 to 3 owners
    const startOwnerIdx = (i * 3) % owners.length;
    const chainLen = 1 + (i % 3); // 1..3
    const chain: string[] = [];
    for (let k = 0; k < chainLen + 1; k++) {
      chain.push(owners[(startOwnerIdx + k) % owners.length].id);
    }

    // Documents
    const docs: ParcelDocument[] = [
      {
        id: `${id}-D1`, name: "Khatauni 2024", category: "Khatauni",
        date: "2024-04-12", uploadedBy: "Lekhpal — Revenue Dept.",
        status: "verified", hash: hash16(id + "khatauni"),
      },
      {
        id: `${id}-D2`, name: "Sale Deed Registry", category: "Registry",
        date: "2008-06-18", uploadedBy: "Sub-Registrar Office",
        status: "verified", hash: hash16(id + "registry"),
      },
      {
        id: `${id}-D3`, name: "Mutation Order", category: "Mutation",
        date: "2020-11-03", uploadedBy: "Tehsildar Office",
        status: status === "pending" ? "pending" : "verified",
        hash: hash16(id + "mutation"),
      },
      {
        id: `${id}-D4`, name: "Land Tax Receipt FY24", category: "Tax Receipt",
        date: "2024-03-22", uploadedBy: "Tehsildar Office",
        status: "verified", hash: hash16(id + "tax"),
      },
      {
        id: `${id}-D5`, name: "Survey Report", category: "Survey",
        date: "2015-09-10", uploadedBy: "Survey of UP",
        status: status === "disputed" ? "disputed" : "verified",
        hash: hash16(id + "survey"),
      },
    ];
    if (status === "disputed" || status === "frozen") {
      docs.push({
        id: `${id}-D6`, name: "Civil Court Notice", category: "Court Order",
        date: "2023-08-14", uploadedBy: "Civil Court (Junior Division)",
        status: "verified", hash: hash16(id + "court"),
      });
    }
    docs.push({
      id: `${id}-D7`, name: "Ownership Certificate", category: "Ownership Certificate",
      date: "2025-01-15", uploadedBy: "District Magistrate Office",
      status: status === "verified" ? "verified" : "pending",
      hash: hash16(id + "owncert"),
    });

    // Events
    const events: ParcelEvent[] = [];
    events.push({
      id: `${id}-E1`, date: "2001-03-21", type: "created",
      title: "Parcel Record Created",
      authority: "Revenue Dept., UP", toOwnerId: chain[0],
      status: "verified", documentIds: [`${id}-D5`],
    });
    let ev = 2;
    let curDate = new Date("2008-06-18");
    for (let k = 0; k < chainLen; k++) {
      const isInheritance = k > 0 && (i + k) % 2 === 0;
      events.push({
        id: `${id}-E${ev++}`,
        date: curDate.toISOString().slice(0, 10),
        type: isInheritance ? "inheritance" : "transfer",
        title: isInheritance ? "Inheritance Event" : "Ownership Transfer",
        authority: isInheritance ? "Tehsildar Office" : "Sub-Registrar Office",
        fromOwnerId: chain[k],
        toOwnerId: chain[k + 1],
        documentIds: [`${id}-D2`],
        status: "verified",
        note: isInheritance
          ? `Inheritance recorded from ${ownerMap[chain[k]].name} to ${ownerMap[chain[k + 1]].name}.`
          : `Registered sale deed executed before Sub-Registrar.`,
      });
      curDate = new Date(curDate.getTime() + (1000 * 60 * 60 * 24 * 365 * (3 + (k % 4))));
    }
    events.push({
      id: `${id}-E${ev++}`, date: "2020-11-03", type: "mutation",
      title: "Mutation Approved", authority: "Tehsildar Office",
      documentIds: [`${id}-D3`],
      status: status === "pending" ? "pending" : "verified",
    });

    if (status === "disputed" || status === "frozen" || status === "review") {
      events.push({
        id: `${id}-E${ev++}`, date: "2023-08-14", type: "court",
        title: status === "frozen" ? "Frozen by Court Order" : "Court Review Initiated",
        authority: "Civil Court (Junior Division)",
        documentIds: [`${id}-D6`].filter((d) => docs.some((x) => x.id === d)),
        status: status === "frozen" ? "disputed" : "pending",
        note: "Adjacent boundary contested by neighbouring parcel holder.",
      });
      if (status === "review") {
        events.push({
          id: `${id}-E${ev++}`, date: "2024-05-22", type: "review_cleared",
          title: "Review Cleared",
          authority: "District Magistrate Office", status: "verified",
        });
      }
    }
    events.push({
      id: `${id}-E${ev++}`, date: "2025-01-15", type: "confirmation",
      title: "Current Owner Confirmed",
      authority: "District Magistrate Office",
      toOwnerId: chain[chainLen],
      documentIds: [`${id}-D7`],
      status: status === "frozen" ? "disputed" : status === "verified" ? "verified" : "pending",
    });

    // Verifications
    const verifications = {
      ownership: status === "verified" || status === "review",
      registry: status !== "disputed",
      mutation: status === "verified" || status === "review" || status === "pending",
      boundary: status !== "disputed" && status !== "frozen",
      documentIntegrity: true,
    };
    const trustScore =
      40 +
      (verifications.ownership ? 14 : 0) +
      (verifications.registry ? 12 : 0) +
      (verifications.mutation ? 10 : 0) +
      (verifications.boundary ? 12 : 0) +
      (verifications.documentIntegrity ? 8 : 0) -
      (status === "disputed" ? 22 : 0) -
      (status === "frozen" ? 18 : 0) -
      (status === "pending" ? 8 : 0);

    out.push({
      id, plotNumber, khasra,
      district: loc.district, tehsil: loc.tehsil, village,
      areaSqM, areaHectare: +(areaSqM / 10000).toFixed(4),
      status,
      lastUpdated: events[events.length - 1].date,
      coordinates: {
        lat: +(loc.lat + (r() - 0.5) * 0.1).toFixed(5),
        lng: +(loc.lng + (r() - 0.5) * 0.1).toFixed(5),
      },
      currentOwnerId: chain[chainLen],
      trustScore: Math.max(20, Math.min(99, trustScore)),
      verifications,
      events: events.sort((a, b) => a.date.localeCompare(b.date)),
      documents: docs,
      map: makeMap(2000 + i, id),
    });
  }
  return out;
}

export const parcels: Parcel[] = buildParcels();
export const parcelMap: Record<string, Parcel> = Object.fromEntries(
  parcels.map((p) => [p.id, p]),
);

// Aggregate stats
export const stats = {
  totalParcels: parcels.length,
  verifiedRecords: parcels.filter((p) => p.status === "verified").length,
  documentsSecured: parcels.reduce((a, p) => a + p.documents.length, 0),
  ownershipEvents: parcels.reduce((a, p) => a + p.events.length, 0),
  pendingVerifications: parcels.filter((p) => p.status === "pending" || p.status === "review").length,
  disputed: parcels.filter((p) => p.status === "disputed" || p.status === "frozen").length,
};

export const districts = Array.from(new Set(parcels.map((p) => p.district))).sort();

export function statusLabel(s: VerificationStatus): string {
  return {
    verified: "Verified",
    pending: "Pending Verification",
    disputed: "Disputed",
    frozen: "Frozen by Court",
    review: "Under Review",
  }[s];
}

export function eventTypeLabel(t: EventType): string {
  return {
    created: "Parcel Created",
    transfer: "Ownership Transfer",
    inheritance: "Inheritance",
    mutation: "Mutation Approved",
    court: "Court Action",
    review_cleared: "Review Cleared",
    document_added: "Document Added",
    confirmation: "Owner Confirmed",
  }[t];
}

export function formatArea(sqM: number): string {
  if (sqM >= 10000) return `${(sqM / 10000).toFixed(2)} ha`;
  return `${sqM.toLocaleString("en-IN")} m²`;
}

export function formatDate(d: string): string {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
