export const deals = [
  {
    id: 1,
    client: "Chandan Kalita",
    clientInitials: "CK",
    dealName: "Chandan Deal",
    budget: 5000,
    status: "Negotiating",
    assignee: "Michael Speed",
    active: true,
    date: "2025-05-03"
  },
  {
    id: 2,
    client: "Michael Speed",
    clientInitials: "MS",
    dealName: "Website Redesign",
    budget: 7000,
    status: "Negotiating",
    assignee: "Michael Speed",
    active: true,
    date: "2025-05-04"
  },
  {
    id: 3,
    client: "John Doe",
    clientInitials: "JD",
    dealName: "Kickback Project",
    budget: 10000,
    status: "Kickedback",
    assignee: "Sarah Lee",
    active: true,
    date: "2025-05-02"
  },
  {
    id: 4,
    client: "Alice",
    clientInitials: "A",
    dealName: "Pipeline Expansion",
    budget: 8000,
    status: "Pipeline",
    assignee: "Michael Speed",
    active: false,
    date: "2025-04-28"
  },
  {
    id: 5,
    client: "David Warner",
    clientInitials: "DW",
    dealName: "Mobile App Launch",
    budget: 12000,
    status: "Pipeline",
    assignee: "John Doe",
    active: true,
    date: "2025-05-06"
  },
  {
    id: 6,
    client: "Emma Watson",
    clientInitials: "EW",
    dealName: "Marketing Campaign",
    budget: 15000,
    status: "Negotiating",
    assignee: "Sarah Lee",
    active: true,
    date: "2025-05-07"
  },
  {
    id: 7,
    client: "Chris Evans",
    clientInitials: "CE",
    dealName: "Product Testing",
    budget: 4000,
    status: "Kickedback",
    assignee: "Michael Speed",
    active: false,
    date: "2025-05-08"
  },
  {
    id: 8,
    client: "Sophia Turner",
    clientInitials: "ST",
    dealName: "UI/UX Design",
    budget: 6000,
    status: "Pipeline",
    assignee: "Emma Watson",
    active: true,
    date: "2025-05-09"
  },
  {
    id: 9,
    client: "Tom Holland",
    clientInitials: "TH",
    dealName: "Server Migration",
    budget: 9000,
    status: "Negotiating",
    assignee: "Chris Evans",
    active: true,
    date: "2025-05-10"
  },
  {
    id: 10,
    client: "Scarlett Johansson",
    clientInitials: "SJ",
    dealName: "New Feature Build",
    budget: 20000,
    status: "Pipeline",
    assignee: "Michael Speed",
    active: true,
    date: "2025-05-11"
  }
];

// helpers
export const STATUSES = ["Pipeline", "Negotiating", "Kickedback"];

export const currency = (n) =>
  n?.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
