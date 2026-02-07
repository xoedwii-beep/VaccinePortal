<script lang="ts">
    import {
        ClipboardList,
        Download,
        Printer,
        Search,
        FileText,
        ExternalLink,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";

    let searchQuery = $state("");

    const completedRecords = $derived(
        vaccineStore.records
            .filter((record) => record.status === "Completed")
            .filter((record) => {
                const individual = vaccineStore.individuals.find(
                    (i) => i.id === record.individualId,
                );
                return (
                    individual?.name
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    individual?.id
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    record.vaccineName
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                );
            })
            .sort(
                (a, b) =>
                    new Date(b.administeredDate!).getTime() -
                    new Date(a.administeredDate!).getTime(),
            ),
    );

    const getIndividual = (id: string) => {
        return vaccineStore.individuals.find((i) => i.id === id);
    };
</script>

<div class="records-page">
    <div class="page-header mb-6">
        <div class="header-main">
            <h1>Vaccination Records</h1>
            <p>Historical log of all administered vaccinations.</p>
        </div>
        <div class="header-actions">
            <div class="search-box">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search records..."
                    bind:value={searchQuery}
                />
            </div>
            <button class="btn btn-outline">
                <Download size={18} />
                Export CSV
            </button>
            <button class="btn btn-outline">
                <Printer size={18} />
                Print List
            </button>
        </div>
    </div>

    <div class="card p-0">
        <div class="table-container">
            <table class="records-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Individual</th>
                        <th>Vaccine</th>
                        <th>Dose</th>
                        <th>Provider</th>
                        <th>Certificates</th>
                    </tr>
                </thead>
                <tbody>
                    {#each completedRecords as record}
                        {@const person = getIndividual(record.individualId)}
                        <tr>
                            <td class="date-cell">
                                <span class="date"
                                    >{record.administeredDate}</span
                                >
                            </td>
                            <td>
                                <div class="person-cell">
                                    <p class="name">{person?.name}</p>
                                    <p class="id">{person?.id}</p>
                                </div>
                            </td>
                            <td>
                                <div class="vaccine-cell">
                                    <p class="vaccine">{record.vaccineName}</p>
                                    <p class="category">{person?.category}</p>
                                </div>
                            </td>
                            <td>
                                <span class="dose-tag"
                                    >Dose {record.doseNumber}</span
                                >
                            </td>
                            <td class="provider-cell">
                                <span>Health Center A</span>
                            </td>
                            <td>
                                <div class="action-links">
                                    <button class="btn-text">
                                        <FileText size={16} />
                                        View
                                    </button>
                                    <button class="btn-text">
                                        <ExternalLink size={16} />
                                        Share
                                    </button>
                                </div>
                            </td>
                        </tr>
                    {/each}
                    {#if completedRecords.length === 0}
                        <tr>
                            <td
                                colspan="6"
                                class="p-10 text-center color-muted"
                            >
                                <ClipboardList
                                    size={40}
                                    class="mb-2 opacity-20"
                                />
                                <p>No vaccination records found.</p>
                            </td>
                        </tr>
                    {/if}
                </tbody>
            </table>
        </div>
    </div>
</div>

<style>
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
    }

    .header-main h1 {
        font-size: 1.875rem;
        font-weight: 700;
    }

    .header-main p {
        color: var(--text-muted);
    }

    .header-actions {
        display: flex;
        gap: 0.75rem;
    }

    .search-box {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: var(--bg-surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        width: 260px;
    }

    .search-box input {
        border: none;
        background: transparent;
        width: 100%;
        font-size: 0.875rem;
    }

    .search-box input:focus {
        outline: none;
    }

    .search-box :global(svg) {
        color: var(--text-muted);
    }

    .table-container {
        overflow-x: auto;
    }

    .records-table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
    }

    .records-table th {
        background: #fcfcfd;
        padding: 1rem 1.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
        border-bottom: 1px solid var(--border);
    }

    .records-table td {
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid var(--border);
        vertical-align: middle;
    }

    .date {
        font-weight: 500;
        font-size: 0.875rem;
    }

    .person-cell .name {
        font-weight: 600;
        font-size: 0.9375rem;
    }

    .person-cell .id {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .vaccine-cell .vaccine {
        font-weight: 600;
        color: var(--primary);
        font-size: 0.9375rem;
    }

    .vaccine-cell .category {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .dose-tag {
        padding: 0.125rem 0.625rem;
        background: var(--bg-main);
        border: 1px solid var(--border);
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
    }

    .provider-cell {
        font-size: 0.875rem;
        color: var(--text-muted);
    }

    .action-links {
        display: flex;
        gap: 1rem;
    }

    .btn-text {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        color: var(--primary);
        font-size: 0.8125rem;
        font-weight: 500;
        transition: opacity 0.2s;
    }

    .btn-text:hover {
        opacity: 0.7;
    }

    .text-center {
        text-align: center;
    }
    :global(.opacity-20) {
        opacity: 0.2;
    }
    .color-muted {
        color: var(--text-muted);
    }
    .p-10 {
        padding: 2.5rem;
    }

    @media (max-width: 1024px) {
        .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
        .header-actions {
            width: 100%;
        }
        .search-box {
            flex: 1;
        }
    }
</style>
