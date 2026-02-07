<script lang="ts">
    import {
        Calendar,
        ChevronRight,
        Search,
        Filter,
        CheckCircle2,
        Clock,
        AlertCircle,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";

    let searchQuery = $state("");
    let filterStatus = $state("All");

    const filteredRecords = $derived(
        vaccineStore.records
            .filter((record) => {
                const individual = vaccineStore.individuals.find(
                    (i) => i.id === record.individualId,
                );
                const matchesSearch =
                    individual?.name
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    individual?.id
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    record.vaccineName
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase());

                const matchesFilter =
                    filterStatus === "All" || record.status === filterStatus;

                return matchesSearch && matchesFilter;
            })
            .sort(
                (a, b) =>
                    new Date(a.scheduledDate).getTime() -
                    new Date(b.scheduledDate).getTime(),
            ),
    );

    const getIndividual = (id: string) => {
        return vaccineStore.individuals.find((i) => i.id === id);
    };

    const handleStatusUpdate = (
        recordId: string,
        status: "Completed" | "Pending" | "Missed",
    ) => {
        const adminDate =
            status === "Completed"
                ? new Date().toISOString().split("T")[0]
                : undefined;
        vaccineStore.updateRecordStatus(recordId, status, adminDate);
    };
</script>

<div class="schedules-page">
    <div class="page-header mb-6">
        <div class="header-main">
            <h1>Vaccination Schedules</h1>
            <p>Manage and track upcoming vaccination doses.</p>
        </div>
        <div class="header-actions">
            <div class="search-box">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search by name or ID..."
                    bind:value={searchQuery}
                />
            </div>
            <select bind:value={filterStatus} class="filter-select">
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Missed">Missed</option>
            </select>
        </div>
    </div>

    <div class="card p-0 overflow-hidden">
        {#if filteredRecords.length === 0}
            <div class="empty-state p-6">
                <Calendar size={48} class="mb-4" />
                <h3>No schedules found</h3>
                <p>Try adjusting your search or filters.</p>
            </div>
        {:else}
            <div class="table-container">
                <table class="schedule-table">
                    <thead>
                        <tr>
                            <th>Individual</th>
                            <th>Vaccine Info</th>
                            <th>Scheduled Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each filteredRecords as record}
                            {@const person = getIndividual(record.individualId)}
                            <tr>
                                <td>
                                    <div class="person-info">
                                        <p class="person-name">
                                            {person?.name || "Unknown"}
                                        </p>
                                        <p class="person-id">
                                            {record.individualId}
                                        </p>
                                    </div>
                                </td>
                                <td>
                                    <div class="vaccine-info">
                                        <p class="vaccine-name">
                                            {record.vaccineName}
                                        </p>
                                        <p class="dose-count">
                                            Dose {record.doseNumber}
                                        </p>
                                    </div>
                                </td>
                                <td>
                                    <div
                                        class="date-info"
                                        class:overdue={new Date(
                                            record.scheduledDate,
                                        ) < new Date() &&
                                            record.status === "Pending"}
                                    >
                                        <Calendar size={14} />
                                        <span>{record.scheduledDate}</span>
                                    </div>
                                </td>
                                <td>
                                    <span
                                        class="status-pill {record.status.toLowerCase()}"
                                    >
                                        {#if record.status === "Completed"}
                                            <CheckCircle2 size={14} />
                                        {:else if record.status === "Pending"}
                                            <Clock size={14} />
                                        {:else}
                                            <AlertCircle size={14} />
                                        {/if}
                                        {record.status}
                                    </span>
                                </td>
                                <td>
                                    <div class="action-buttons">
                                        {#if record.status === "Pending"}
                                            <button
                                                class="btn-icon complete"
                                                title="Mark Completed"
                                                onclick={() =>
                                                    handleStatusUpdate(
                                                        record.id,
                                                        "Completed",
                                                    )}
                                            >
                                                <CheckCircle2 size={18} />
                                            </button>
                                            <button
                                                class="btn-icon miss"
                                                title="Mark Missed"
                                                onclick={() =>
                                                    handleStatusUpdate(
                                                        record.id,
                                                        "Missed",
                                                    )}
                                            >
                                                <AlertCircle size={18} />
                                            </button>
                                        {/if}
                                        <button
                                            class="btn-icon view"
                                            title="View Details"
                                        >
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        {/if}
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
        gap: 1rem;
    }

    .search-box {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: var(--bg-surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        width: 300px;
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

    .filter-select {
        padding: 0.5rem 1rem;
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        background: var(--bg-surface);
        font-size: 0.875rem;
        cursor: pointer;
    }

    .table-container {
        overflow-x: auto;
    }

    .schedule-table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
    }

    .schedule-table th {
        background: var(--bg-main);
        padding: 1rem 1.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
        border-bottom: 1px solid var(--border);
    }

    .schedule-table td {
        padding: 1rem 1.5rem;
        border-bottom: 1px solid var(--border);
        vertical-align: middle;
    }

    .person-name {
        font-weight: 600;
        font-size: 0.9375rem;
    }

    .person-id {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .vaccine-name {
        font-weight: 500;
        font-size: 0.9375rem;
        color: var(--primary);
    }

    .dose-count {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .date-info {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--text-main);
    }

    .date-info.overdue {
        color: #ef4444;
        font-weight: 600;
    }

    .status-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .status-pill.completed {
        background: #dcfce7;
        color: #15803d;
    }
    .status-pill.pending {
        background: #eff6ff;
        color: #1d4ed8;
    }
    .status-pill.missed {
        background: #fef2f2;
        color: #b91c1c;
    }

    .action-buttons {
        display: flex;
        gap: 0.5rem;
    }

    .btn-icon {
        width: 32px;
        height: 32px;
        border-radius: var(--radius-sm);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        background: var(--bg-main);
        color: var(--text-muted);
    }

    .btn-icon.complete:hover {
        background: #dcfce7;
        color: #15803d;
    }
    .btn-icon.miss:hover {
        background: #fef2f2;
        color: #b91c1c;
    }
    .btn-icon.view:hover {
        background: var(--bg-main);
        color: var(--primary);
        border: 1px solid var(--border);
    }

    .empty-state {
        text-align: center;
        color: var(--text-muted);
    }

    .empty-state :global(svg) {
        opacity: 0.3;
    }

    @media (max-width: 768px) {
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
