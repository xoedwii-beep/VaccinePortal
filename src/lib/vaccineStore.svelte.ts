import { browser } from '$app/environment';
import type { Individual, VaccinationRecord, InventoryItem } from './types';

class VaccineStore {
    individuals = $state<Individual[]>([]);
    records = $state<VaccinationRecord[]>([]);
    inventory = $state<InventoryItem[]>([]);

    constructor() {
        if (browser) {
            const savedIndividuals = localStorage.getItem('vp_individuals');
            const savedRecords = localStorage.getItem('vp_records');
            const savedInventory = localStorage.getItem('vp_inventory');

            if (savedIndividuals) this.individuals = JSON.parse(savedIndividuals);
            else this.individuals = this.getMockIndividuals();

            if (savedRecords) this.records = JSON.parse(savedRecords);
            else this.records = this.getMockRecords();

            if (savedInventory) this.inventory = JSON.parse(savedInventory);
            else this.inventory = this.getMockInventory();
        }
    }

    // Persist state to localStorage
    private persist() {
        if (browser) {
            localStorage.setItem('vp_individuals', JSON.stringify(this.individuals));
            localStorage.setItem('vp_records', JSON.stringify(this.records));
            localStorage.setItem('vp_inventory', JSON.stringify(this.inventory));
        }
    }

    // Individual Actions
    addIndividual(individual: Omit<Individual, 'id' | 'registeredDate'>) {
        const newIndividual: Individual = {
            ...individual,
            id: `VP-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
            registeredDate: new Date().toISOString().split('T')[0]
        };
        this.individuals.push(newIndividual);
        this.persist();
        return newIndividual;
    }

    // Record Actions
    addRecord(record: Omit<VaccinationRecord, 'id'>) {
        const newRecord: VaccinationRecord = {
            ...record,
            id: crypto.randomUUID()
        };
        this.records.push(newRecord);
        this.persist();
    }

    updateRecordStatus(recordId: string, status: VaccinationRecord['status'], administeredDate?: string) {
        const record = this.records.find(r => r.id === recordId);
        if (record) {
            record.status = status;
            if (administeredDate) record.administeredDate = administeredDate;
            this.persist();
        }
    }

    // Mock Data Helpers
    private getMockIndividuals(): Individual[] {
        return [
            { id: 'VP-X1Y2Z3', name: 'James Carter', dob: '2020-05-15', category: 'Child', contact: '+1 (555) 010-2233', registeredDate: '2024-01-10' },
            { id: 'VP-A2B3C4', name: 'Maria Garcia', dob: '1985-11-22', category: 'Adult', contact: '+1 (555) 010-4455', registeredDate: '2024-01-12' },
            { id: 'VP-L9M8N7', name: 'Robert Chen', dob: '1955-03-08', category: 'Senior', contact: '+1 (555) 010-6677', registeredDate: '2024-01-15' },
        ];
    }

    private getMockRecords(): VaccinationRecord[] {
        return [
            { id: '1', individualId: 'VP-X1Y2Z3', vaccineName: 'MMR', doseNumber: 1, scheduledDate: '2024-01-20', administeredDate: '2024-01-20', status: 'Completed' },
            { id: '2', individualId: 'VP-X1Y2Z3', vaccineName: 'Polio', doseNumber: 2, scheduledDate: '2024-02-15', status: 'Pending' },
            { id: '3', individualId: 'VP-A2B3C4', vaccineName: 'Flu Shot', doseNumber: 1, scheduledDate: '2023-12-05', administeredDate: '2023-12-05', status: 'Completed' },
            { id: '4', individualId: 'VP-L9M8N7', vaccineName: 'Pneumococcal', doseNumber: 1, scheduledDate: '2024-01-05', status: 'Missed' },
        ];
    }

    private getMockInventory(): InventoryItem[] {
        return [
            { id: 'v1', name: 'COVID-19 (Pfizer)', stock: 150, minStock: 50, lastUpdated: '2024-02-01' },
            { id: 'v2', name: 'Flu Vaccine', stock: 12, minStock: 20, lastUpdated: '2024-02-05' },
            { id: 'v3', name: 'MMR', stock: 45, minStock: 15, lastUpdated: '2024-02-03' },
            { id: 'v4', name: 'Polio', stock: 80, minStock: 25, lastUpdated: '2024-01-28' },
        ];
    }
}

export const vaccineStore = new VaccineStore();
