<script lang="ts">
    import {
        BarChart3,
        PieChart,
        TrendingUp,
        Users,
        Calendar,
        Download,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";

    const individuals = $derived(vaccineStore.individuals);
    const records = $derived(vaccineStore.records);

    const categoryData = $derived([
        {
            name: "Children",
            count: individuals.filter((i) => i.category === "Child").length,
            color: "#3b82f6",
        },
        {
            name: "Adults",
            count: individuals.filter((i) => i.category === "Adult").length,
            color: "#10b981",
        },
        {
            name: "Seniors",
            count: individuals.filter((i) => i.category === "Senior").length,
            color: "#6366f1",
        },
    ]);

    const recordStats = $derived([
        {
            label: "Completed",
            count: records.filter((r) => r.status === "Completed").length,
            color: "#10b981",
        },
        {
            label: "Pending",
            count: records.filter((r) => r.status === "Pending").length,
            color: "#3b82f6",
        },
        {
            label: "Missed",
            count: records.filter((r) => r.status === "Missed").length,
            color: "#ef4444",
        },
    ]);

    const maxCategory = $derived(Math.max(...categoryData.map((d) => d.count)));
</script>

<div class="reports-page">
    <div class="page-header mb-6">
        <div class="header-main">
            <h1>Reports & Analytics</h1>
            <p>Analyze vaccination coverage and performance metrics.</p>
        </div>
        <div class="header-actions">
            <button class="btn btn-primary">
                <Download size={18} />
                Generate Monthly Report
            </button>
        </div>
    </div>

    <div class="reports-grid">
        <div class="card">
            <div class="card-header mb-4">
                <div class="header-icon"><Users size={20} /></div>
                <h3>Demographics Distribution</h3>
            </div>
            <div class="bar-chart mt-6">
                {#each categoryData as item}
                    <div class="bar-item">
                        <div class="bar-label">
                            <span>{item.name}</span>
                            <span class="count">{item.count}</span>
                        </div>
                        <div class="bar-track">
                            <div
                                class="bar-fill"
                                style="width: {(item.count / maxCategory) *
                                    100}%; background: {item.color}"
                            ></div>
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <div class="card">
            <div class="card-header mb-4">
                <div class="header-icon"><PieChart size={20} /></div>
                <h3>Dose Completion Status</h3>
            </div>
            <div class="pie-chart-mock mt-4">
                <svg viewBox="0 0 100 100" class="pie-svg">
                    <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#f1f5f9"
                        stroke-width="20"
                        fill="none"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#10b981"
                        stroke-width="20"
                        fill="none"
                        stroke-dasharray="120 251"
                        stroke-dashoffset="0"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#3b82f6"
                        stroke-width="20"
                        fill="none"
                        stroke-dasharray="80 251"
                        stroke-dashoffset="-120"
                    />
                </svg>
                <div class="chart-legend">
                    {#each recordStats as stat}
                        <div class="legend-item">
                            <span class="dot" style="background: {stat.color}"
                            ></span>
                            <span class="label">{stat.label}</span>
                            <span class="val">{stat.count}</span>
                        </div>
                    {/each}
                </div>
            </div>
        </div>

        <div class="card lg-col-2">
            <div class="card-header mb-4">
                <div class="header-icon"><TrendingUp size={20} /></div>
                <h3>Monthly Vaccination Trend</h3>
            </div>
            <div class="trend-chart-mock">
                <svg viewBox="0 0 800 200" class="trend-svg">
                    <polyline
                        points="0,180 100,160 200,170 300,120 400,130 500,80 600,100 700,60 800,40"
                        fill="none"
                        stroke="var(--primary)"
                        stroke-width="4"
                        stroke-linejoin="round"
                    />
                    {#each [0, 100, 200, 300, 400, 500, 600, 700, 800] as x}
                        <circle
                            cx={x}
                            cy={180 - Math.random() * 150}
                            r="6"
                            fill="white"
                            stroke="var(--primary)"
                            stroke-width="2"
                        />
                    {/each}
                </svg>
                <div class="chart-labels">
                    <span>Jul</span><span>Aug</span><span>Sep</span><span
                        >Oct</span
                    ><span>Nov</span><span>Dec</span><span>Jan</span><span
                        >Feb</span
                    >
                </div>
            </div>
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

    .reports-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
    }

    .lg-col-2 {
        grid-column: span 2;
    }

    .card-header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .header-icon {
        width: 36px;
        height: 36px;
        background: var(--bg-main);
        color: var(--primary);
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .card-header h3 {
        font-size: 1rem;
        font-weight: 600;
    }

    /* Bar Chart */
    .bar-chart {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
    }

    .bar-item {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .bar-label {
        display: flex;
        justify-content: space-between;
        font-size: 0.875rem;
        font-weight: 500;
    }

    .bar-track {
        height: 8px;
        background: var(--bg-main);
        border-radius: 4px;
        overflow: hidden;
    }

    .bar-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.6s ease-out;
    }

    /* Pie Chart */
    .pie-chart-mock {
        display: flex;
        align-items: center;
        gap: 2rem;
    }

    .pie-svg {
        width: 150px;
        height: 150px;
        transform: rotate(-90deg);
    }

    .chart-legend {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }

    .legend-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.875rem;
    }

    .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
    }

    .legend-item .val {
        margin-left: auto;
        font-weight: 600;
        padding-left: 1rem;
    }

    /* Trend Chart */
    .trend-chart-mock {
        padding: 1rem 0;
    }

    .trend-svg {
        width: 100%;
        height: 150px;
    }

    .chart-labels {
        display: flex;
        justify-content: space-between;
        padding-top: 1rem;
        color: var(--text-muted);
        font-size: 0.75rem;
    }

    @media (max-width: 1024px) {
        .reports-grid {
            grid-template-columns: 1fr;
        }
        .lg-col-2 {
            grid-column: span 1;
        }
    }
</style>
