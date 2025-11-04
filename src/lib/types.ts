
export type Transaction = {
  id: string;
  type: "Income" | "Expense";
  amount: number;
  date: string;
  category: string;
  description: string;
};

export type MaintenanceCategory = {
  id: string;
  name: string;
  type: 'Income' | 'Expense';
  icon?: any; // Lucide icon component
  color?: string;
};

export type Person = {
  id: string;
  name: string;
  type: "Owner" | "Tenant";
  property: string;
  contact: string;
  initials: string;
  status: "active" | "inactive";
  phone1: string;
  phone2?: string;
  nid?: string;
  committeeRole?: string;
};

export type MonthlyData = {
  month: string;
  Income: number;
  Expense: number;
};

export type Apartment = {
  id: string;
  name: string;
  size: number; // in square feet
  floorNumber: number;
};

export type Issue = {
  id: string;
  name: string;
  description: string;
  status: "Open" | "In Progress" | "Closed";
  createdBy: string;
  userType: "Tenant" | "Owner";
  createdAt: string;
  apartment: string;
  ownerName: string;
};

export type CommitteeRole = {
  id: string;
  name: string;
};

export type Committee = {
  id: string;
  name: string;
  committeeRole: string;
  apartments: string[];
};

export type Staff = {
  id: string;
  fullName: string;
  houseNo: string;
  roadNo: string;
  postOffice: string;
  thana: string;
  district: string;
  nid: string;
  phone1: string;
  phone2?: string;
  type: 'Guard' | 'Manager' | 'Housekeeper' | 'Driver' | 'Sweeper' | 'Others';
  status: 'active' | 'inactive';
  joinDate: string;
  leaveDate?: string;
  isPresent: boolean;
  apartment?: string;
};


export type CategoricalChartData = {
  data: { name: string; value: number; color?: string }[];
  tableData: { category: string; amount: number; percentage: string }[];
  total: number;
};

export type CommitteeType = {
    id: string,
    name: string
}
