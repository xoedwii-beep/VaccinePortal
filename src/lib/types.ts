export interface Individual {
    id: string;
    name: string;
    dob: string;
    category: 'Child' | 'Adult' | 'Senior';
    contact: string;
    registeredDate: string;
}

export interface VaccinationRecord {
    id: string;
    individualId: string;
    vaccineName: string;
    doseNumber: number;
    scheduledDate: string;
    administeredDate?: string;
    status: 'Pending' | 'Completed' | 'Missed';
    notes?: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    stock: number;
    minStock: number;
    lastUpdated: string;
}
