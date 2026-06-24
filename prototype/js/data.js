/**
 * Propelis Tickets — Mock customer dataset (10 enterprise clients)
 */
const TIME_RANGES = [
  { id: "lastWeek", label: "Last Week" },
  { id: "lastSprint", label: "Last Sprint" },
  { id: "lastMonth", label: "Last Month" },
  { id: "last3Months", label: "Last 3 Months" },
  { id: "last6Months", label: "Last 6 Months" },
];

const TIME_RANGE_ORDER = TIME_RANGES.map((r) => r.id);

function tickets(pending, completed, inProgress) {
  return { pending, completed, inProgress };
}

const CUSTOMERS = [
  {
    id: "nestle",
    name: "Nestlé",
    domain: "nestle.com",
    logo: "assets/logos/nestle.svg",
    address: "Av. Nestlé 55, Vevey, Switzerland",
    industry: "Food & Beverage",
    region: "EMEA",
    contactPerson: "Claire Dubois",
    contactEmail: "claire.dubois@nestle.com",
    contactPhone: "+41 21 924 1111",
    applications: ["MediaBox", "DragonFly", "Wave2"],
    propelisPOC: {
      name: "Sarah Chen",
      email: "sarah.chen@propelis.io",
      phone: "+1 415 555 0142",
      department: "Enterprise Success",
      timezone: "CET (UTC+1)",
    },
    ticketData: {
      lastWeek: tickets(12, 34, 8),
      lastSprint: tickets(28, 89, 19),
      lastMonth: tickets(45, 156, 32),
      last3Months: tickets(128, 412, 87),
      last6Months: tickets(245, 798, 164),
    },
  },
  {
    id: "nike",
    name: "Nike",
    domain: "nike.com",
    logo: "assets/logos/nike.svg",
    address: "One Bowerman Drive, Beaverton, OR 97005, USA",
    industry: "Retail & Apparel",
    region: "North America",
    contactPerson: "Marcus Williams",
    contactEmail: "marcus.williams@nike.com",
    contactPhone: "+1 503 671 6453",
    applications: ["MediaBox", "Wave2", "Wave3"],
    propelisPOC: {
      name: "James Okonkwo",
      email: "james.okonkwo@propelis.io",
      phone: "+1 503 555 0198",
      department: "Strategic Accounts",
      timezone: "PST (UTC-8)",
    },
    ticketData: {
      lastWeek: tickets(8, 42, 14),
      lastSprint: tickets(22, 95, 31),
      lastMonth: tickets(38, 178, 52),
      last3Months: tickets(96, 534, 148),
      last6Months: tickets(187, 1024, 289),
    },
  },
  {
    id: "nvidia",
    name: "Nvidia",
    domain: "nvidia.com",
    logo: "assets/logos/nvidia.svg",
    address: "2788 San Tomas Expressway, Santa Clara, CA 95051, USA",
    industry: "Technology & Semiconductors",
    region: "North America",
    contactPerson: "Priya Sharma",
    contactEmail: "priya.sharma@nvidia.com",
    contactPhone: "+1 408 486 2000",
    applications: ["DragonFly", "Wave2", "Wave3"],
    propelisPOC: {
      name: "Alex Rivera",
      email: "alex.rivera@propelis.io",
      phone: "+1 408 555 0176",
      department: "Technical Solutions",
      timezone: "PST (UTC-8)",
    },
    ticketData: {
      lastWeek: tickets(18, 56, 22),
      lastSprint: tickets(41, 124, 48),
      lastMonth: tickets(67, 245, 89),
      last3Months: tickets(198, 678, 234),
      last6Months: tickets(356, 1245, 412),
    },
  },
  {
    id: "adobe",
    name: "Adobe",
    domain: "adobe.com",
    logo: "assets/logos/adobe.svg",
    address: "345 Park Avenue, San Jose, CA 95110, USA",
    industry: "Software & Creative Cloud",
    region: "North America",
    contactPerson: "Emily Nakamura",
    contactEmail: "emily.nakamura@adobe.com",
    contactPhone: "+1 408 536 6000",
    applications: ["MediaBox", "DragonFly", "Wave3"],
    propelisPOC: {
      name: "Daniel Park",
      email: "daniel.park@propelis.io",
      phone: "+1 408 555 0134",
      department: "Customer Engineering",
      timezone: "PST (UTC-8)",
    },
    ticketData: {
      lastWeek: tickets(15, 38, 11),
      lastSprint: tickets(33, 102, 27),
      lastMonth: tickets(52, 198, 44),
      last3Months: tickets(142, 567, 118),
      last6Months: tickets(278, 1089, 231),
    },
  },
  {
    id: "microsoft",
    name: "Microsoft",
    domain: "microsoft.com",
    logo: "assets/logos/microsoft.svg",
    address: "One Microsoft Way, Redmond, WA 98052, USA",
    industry: "Technology & Cloud",
    region: "North America",
    contactPerson: "David Larson",
    contactEmail: "david.larson@microsoft.com",
    contactPhone: "+1 425 882 8080",
    applications: ["MediaBox", "DragonFly", "Wave2", "Wave3"],
    propelisPOC: {
      name: "Rachel Kim",
      email: "rachel.kim@propelis.io",
      phone: "+1 425 555 0167",
      department: "Global Enterprise",
      timezone: "PST (UTC-8)",
    },
    ticketData: {
      lastWeek: tickets(24, 67, 19),
      lastSprint: tickets(58, 178, 45),
      lastMonth: tickets(89, 312, 78),
      last3Months: tickets(267, 892, 198),
      last6Months: tickets(489, 1678, 367),
    },
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    domain: "coca-cola.com",
    logo: "assets/logos/coca-cola.svg",
    address: "1 Coca-Cola Plaza, Atlanta, GA 30313, USA",
    industry: "Food & Beverage",
    region: "North America",
    contactPerson: "Angela Martinez",
    contactEmail: "angela.martinez@coca-cola.com",
    contactPhone: "+1 404 676 2121",
    applications: ["MediaBox", "Wave2"],
    propelisPOC: {
      name: "Michael Torres",
      email: "michael.torres@propelis.io",
      phone: "+1 404 555 0189",
      department: "Enterprise Success",
      timezone: "EST (UTC-5)",
    },
    ticketData: {
      lastWeek: tickets(9, 28, 7),
      lastSprint: tickets(21, 74, 16),
      lastMonth: tickets(34, 134, 29),
      last3Months: tickets(98, 389, 82),
      last6Months: tickets(178, 712, 156),
    },
  },
  {
    id: "unilever",
    name: "Unilever",
    domain: "unilever.com",
    logo: "assets/logos/unilever.svg",
    address: "100 Victoria Embankment, London EC4Y 0DY, UK",
    industry: "Consumer Goods",
    region: "EMEA",
    contactPerson: "Thomas Berg",
    contactEmail: "thomas.berg@unilever.com",
    contactPhone: "+44 20 7822 5252",
    applications: ["MediaBox", "DragonFly", "Wave2"],
    propelisPOC: {
      name: "Sophie Laurent",
      email: "sophie.laurent@propelis.io",
      phone: "+44 20 7946 0958",
      department: "EMEA Accounts",
      timezone: "GMT (UTC+0)",
    },
    ticketData: {
      lastWeek: tickets(11, 31, 9),
      lastSprint: tickets(26, 86, 21),
      lastMonth: tickets(41, 167, 38),
      last3Months: tickets(118, 445, 96),
      last6Months: tickets(212, 834, 178),
    },
  },
  {
    id: "samsung",
    name: "Samsung",
    domain: "samsung.com",
    logo: "assets/logos/samsung.svg",
    address: "129 Samsung-ro, Yeongtong-gu, Suwon, South Korea",
    industry: "Electronics & Technology",
    region: "APAC",
    contactPerson: "Jin-Ho Park",
    contactEmail: "jinho.park@samsung.com",
    contactPhone: "+82 2 2255 0114",
    applications: ["DragonFly", "Wave2", "Wave3"],
    propelisPOC: {
      name: "Kenji Tanaka",
      email: "kenji.tanaka@propelis.io",
      phone: "+82 2 555 0145",
      department: "APAC Solutions",
      timezone: "KST (UTC+9)",
    },
    ticketData: {
      lastWeek: tickets(16, 45, 13),
      lastSprint: tickets(37, 112, 34),
      lastMonth: tickets(58, 223, 61),
      last3Months: tickets(167, 598, 167),
      last6Months: tickets(298, 1089, 298),
    },
  },
  {
    id: "sony",
    name: "Sony",
    domain: "sony.com",
    logo: "assets/logos/sony.svg",
    address: "1-7-1 Konan, Minato-ku, Tokyo 108-0075, Japan",
    industry: "Entertainment & Electronics",
    region: "APAC",
    contactPerson: "Yuki Tanabe",
    contactEmail: "yuki.tanabe@sony.com",
    contactPhone: "+81 3 6748 2111",
    applications: ["MediaBox", "Wave3"],
    propelisPOC: {
      name: "Lisa Hoffman",
      email: "lisa.hoffman@propelis.io",
      phone: "+81 3 5555 0178",
      department: "Media & Entertainment",
      timezone: "JST (UTC+9)",
    },
    ticketData: {
      lastWeek: tickets(7, 22, 6),
      lastSprint: tickets(19, 58, 14),
      lastMonth: tickets(29, 112, 24),
      last3Months: tickets(84, 312, 68),
      last6Months: tickets(156, 567, 124),
    },
  },
  {
    id: "accenture",
    name: "Accenture",
    domain: "accenture.com",
    logo: "assets/logos/accenture.svg",
    address: "1 Grand Canal Square, Dublin 2, Ireland",
    industry: "Professional Services",
    region: "Global",
    contactPerson: "Robert Flynn",
    contactEmail: "robert.flynn@accenture.com",
    contactPhone: "+353 1 646 2000",
    applications: ["MediaBox", "DragonFly", "Wave2", "Wave3"],
    propelisPOC: {
      name: "Nina Patel",
      email: "nina.patel@propelis.io",
      phone: "+353 1 555 0192",
      department: "Partner Success",
      timezone: "GMT (UTC+0)",
    },
    ticketData: {
      lastWeek: tickets(20, 52, 15),
      lastSprint: tickets(48, 134, 38),
      lastMonth: tickets(74, 267, 62),
      last3Months: tickets(212, 734, 178),
      last6Months: tickets(389, 1345, 312),
    },
  },
];

const APP_MULTIPLIERS = {
  MediaBox: 1,
  DragonFly: 0.85,
  Wave2: 0.72,
  Wave3: 0.6,
};

function formatAppName(app) {
  if (app === "Wave2") return "Wave 2";
  if (app === "Wave3") return "Wave 3";
  return app;
}

function normalizeForSearch(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function customerMatchesQuery(customer, q) {
  return normalizeForSearch(customer.name).startsWith(q);
}

function filterCustomers(query) {
  const q = normalizeForSearch(query);
  const sorted = [...CUSTOMERS].sort((a, b) => a.name.localeCompare(b.name));

  if (!q) return sorted;

  return sorted.filter((customer) => customerMatchesQuery(customer, q));
}

function getPreviousTimeRange(rangeId) {
  const index = TIME_RANGE_ORDER.indexOf(rangeId);
  if (index <= 0) return null;
  return TIME_RANGE_ORDER[index - 1];
}

function getTicketPreview(customer, app) {
  const metrics = getTicketsForRange(customer, "lastMonth", app ?? customer.applications[0]);
  return `${metrics.pending} pending · ${metrics.completed} done`;
}

function getCustomerById(id) {
  return CUSTOMERS.find((c) => c.id === id);
}

function getTicketsForRange(customer, range, app) {
  const base = customer.ticketData[range];
  if (!base) {
    return { pending: 0, completed: 0, inProgress: 0 };
  }
  if (!app) return { ...base };
  const m = APP_MULTIPLIERS[app] ?? 1;
  return {
    pending: Math.round(base.pending * m),
    completed: Math.round(base.completed * m),
    inProgress: Math.round(base.inProgress * m),
  };
}

function calcMetricSummary(metrics) {
  const total = metrics.pending + metrics.completed + metrics.inProgress;
  const max = Math.max(metrics.pending, metrics.completed, metrics.inProgress, 1);

  return {
    total,
    percentages: {
      pending: total ? Math.round((metrics.pending / total) * 100) : 0,
      completed: total ? Math.round((metrics.completed / total) * 100) : 0,
      inProgress: total ? Math.round((metrics.inProgress / total) * 100) : 0,
    },
    barWidths: {
      pending: (metrics.pending / max) * 100,
      completed: (metrics.completed / max) * 100,
      inProgress: (metrics.inProgress / max) * 100,
    },
  };
}

function getMetricsWithTrend(customer, range, app) {
  const current = getTicketsForRange(customer, range, app);
  const previousRange = getPreviousTimeRange(range);
  const previous = previousRange
    ? getTicketsForRange(customer, previousRange, app)
    : { pending: 0, completed: 0, inProgress: 0 };

  return {
    current,
    previous,
    summary: calcMetricSummary(current),
  };
}
