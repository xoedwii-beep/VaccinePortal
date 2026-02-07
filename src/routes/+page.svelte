<script lang="ts">
    import {
        Users,
        Syringe,
        CalendarClock,
        CheckCircle2,
        TrendingUp,
        AlertTriangle,
        ArrowRight,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";

    const stats = $derived([
        {
            label: "Total Registered",
            value: vaccineStore.individuals.length,
            icon: Users,
            color: "#2563eb",
            trend: "+12% from last month",
        },
        {
            label: "Vaccines Administered",
            value: vaccineStore.records.filter((r) => r.status === "Completed")
                .length,
            icon: Syringe,
            color: "#10b981",
            trend: "+5% from last month",
        },
        {
            label: "Upcoming (7 Days)",
            value: vaccineStore.records.filter((r) => r.status === "Pending")
                .length,
            icon: CalendarClock,
            color: "#f59e0b",
            trend: "3 scheduled today",
        },
        {
            label: "Schedules Completed",
            value: 124, // Mock total across history
            icon: CheckCircle2,
            color: "#6366f1",
            trend: "98% success rate",
        },
    ]);

    const recentRecords = $derived(
        vaccineStore.records
            .slice()
            .sort(
                (a, b) =>
                    new Date(b.scheduledDate).getTime() -
                    new Date(a.scheduledDate).getTime(),
            )
            .slice(0, 5),
    );

    const getIndividualName = (id: string) => {
        return (
            vaccineStore.individuals.find((i) => i.id === id)?.name || "Unknown"
        );
    };
</script>

<div class="dashboard">
    <div class="welcome-section">
        <h1>Dashboard Overview</h1>
        <p>Welcome back, Dr. Wilson. Here's what's happening today.</p>
    </div>

    <!-- Stats Grid -->
    <div class="stats-grid mb-6">
        {#each stats as stat}
            <div class="card stat-card">
                <div class="stat-header">
                    <div
                        class="stat-icon"
                        style="background: {stat.color}15; color: {stat.color}"
                    >
                        <stat.icon size={24} />
                    </div>
                    <div class="stat-trend">
                        <TrendingUp size={14} />
                        <span>{stat.trend}</span>
                    </div>
                </div>
                <div class="stat-body">
                    <p class="stat-value">{stat.value}</p>
                    <p class="stat-label">{stat.label}</p>
                </div>
            </div>
        {/each}
    </div>

    <div class="dashboard-grid">
        <!-- Coverage Chart Mockup -->
        <div class="card chart-card">
            <div class="card-header">
                <h2>Vaccination Coverage</h2>
                <select class="chart-select">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                </select>
            </div>
            <div class="chart-container">
                <!-- Pure CSS/SVG Chart for simplicity -->
                <svg viewBox="0 0 400 200" class="coverage-svg">
                    <path
                        d="M0,180 Q100,140 200,150 T400,100"
                        fill="none"
                        stroke="var(--primary)"
                        stroke-width="3"
                    />
                    <path
                        d="M0,180 Q100,140 200,150 T400,100 V200 H0 Z"
                        fill="url(#grad)"
                        opacity="0.1"
                    />
                    <defs>
                        <linearGradient
                            id="grad"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                        >
                            <stop
                                offset="0%"
                                style="stop-color:var(--primary);stop-opacity:1"
                            />
                            <stop
                                offset="100%"
                                style="stop-color:var(--primary);stop-opacity:0"
                            />
                        </linearGradient>
                    </defs>
                    <!-- Grid lines -->
                    {#each [0, 1, 2, 3, 4] as i}
                        <line
                            x1="0"
                            y1={i * 45 + 20}
                            x2="400"
                            y2={i * 45 + 20}
                            stroke="var(--border)"
                            stroke-dasharray="4"
                        />
                    {/each}
                </svg>
                <div class="chart-labels">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                </div>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="card activity-card">
            <div class="card-header">
                <h2>Recent Vaccinations</h2>
                <a href="/records" class="view-all">View All</a>
            </div>
            <div class="activity-list mt-4">
                {#each recentRecords as record}
                    <div class="activity-item">
                        <div class="activity-avatar">
                            {getIndividualName(record.individualId).charAt(0)}
                        </div>
                        <div class="activity-info">
                            <p class="activity-name">
                                {getIndividualName(record.individualId)}
                            </p>
                            <p class="activity-detail">
                                {record.vaccineName} - Dose {record.doseNumber}
                            </p>
                        </div>
                        <div class="activity-meta">
                            <p class="activity-date">{record.scheduledDate}</p>
                            <span
                                class="status-badge"
                                class:completed={record.status === "Completed"}
                                class:pending={record.status === "Pending"}
                                class:missed={record.status === "Missed"}
                            >
                                {record.status}
                            </span>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </div>

    <!-- Inventory Alert Section -->
    <div class="card inventory-alert mt-6">
        <div class="flex align-center gap-4">
            <div class="alert-icon">
                <AlertTriangle size={24} />
            </div>
            <div class="flex-1">
                <h3>Low Stock Alert</h3>
                <p>
                    Flu Vaccine is below minimum stock (12/20 doses). Please
                    order more.
                </p>
            </div>
            <button class="btn btn-primary">
                Manage Inventory
                <ArrowRight size={18} />
            </button>
        </div>
    </div>
</div>

<style>
    .welcome-section {
        margin-bottom: 2rem;
    }

    .welcome-section h1 {
        font-size: 1.875rem;
        font-weight: 700;
        color: var(--text-main);
    }

    .welcome-section p {
        color: var(--text-muted);
    }

    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1.5rem;
    }

    .stat-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    .stat-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1rem;
    }

    .stat-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .stat-trend {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        font-size: 0.75rem;
        color: var(--secondary);
        font-weight: 500;
    }

    .stat-value {
        font-size: 1.5rem;
        font-weight: 700;
        line-height: 1;
    }

    .stat-label {
        font-size: 0.875rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .dashboard-grid {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 1.5rem;
    }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }

    .card-header h2 {
        font-size: 1.125rem;
        font-weight: 600;
    }

    .chart-select {
        padding: 0.5rem;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
        font-size: 0.875rem;
        color: var(--text-muted);
    }

    .chart-container {
        height: 250px;
        display: flex;
        flex-direction: column;
    }

    .coverage-svg {
        width: 100%;
        height: 100%;
    }

    .chart-labels {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        color: var(--text-muted);
        font-size: 0.75rem;
    }

    .view-all {
        color: var(--primary);
        font-size: 0.875rem;
        font-weight: 500;
    }

    .activity-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .activity-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border);
    }

    .activity-item:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    .activity-avatar {
        width: 40px;
        height: 40px;
        background: var(--bg-main);
        color: var(--primary);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        border: 1px solid var(--border);
    }

    .activity-name {
        font-size: 0.9375rem;
        font-weight: 600;
    }

    .activity-detail {
        font-size: 0.8125rem;
        color: var(--text-muted);
    }

    .activity-meta {
        margin-left: auto;
        text-align: right;
    }

    .activity-date {
        font-size: 0.75rem;
        color: var(--text-muted);
        margin-bottom: 0.25rem;
    }

    .status-badge {
        padding: 0.125rem 0.5rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 500;
    }

    .status-badge.completed {
        background: #dcfce7;
        color: #166534;
    }
    .status-badge.pending {
        background: #fef9c3;
        color: #854d0e;
    }
    .status-badge.missed {
        background: #fee2e2;
        color: #991b1b;
    }

    .inventory-alert {
        background: #fef2f2;
        border: 1px solid #fecaca;
    }

    .alert-icon {
        width: 48px;
        height: 48px;
        background: #fee2e2;
        color: #ef4444;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .inventory-alert h3 {
        font-size: 1rem;
        font-weight: 600;
        color: #991b1b;
    }

    .inventory-alert p {
        font-size: 0.875rem;
        color: #b91c1c;
    }

    @media (max-width: 1280px) {
        .dashboard-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
