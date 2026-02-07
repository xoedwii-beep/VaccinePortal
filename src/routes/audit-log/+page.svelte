<script lang="ts">
    import {
        Activity,
        User,
        Clock,
        ShieldCheck,
        Info,
        AlertCircle,
    } from "lucide-svelte";

    const logs = [
        {
            id: 1,
            action: "Individual Registered",
            user: "Dr. Sarah Wilson",
            target: "John Doe (VP-K9J4L2)",
            time: "2024-02-07 10:15 AM",
            status: "success",
        },
        {
            id: 2,
            action: "Vaccination Updated",
            user: "Dr. Sarah Wilson",
            target: "Maria Garcia (VP-A2B3C4)",
            time: "2024-02-07 09:45 AM",
            status: "success",
        },
        {
            id: 3,
            action: "Stock Level Alert",
            user: "System",
            target: "Flu Vaccine (v2)",
            time: "2024-02-07 08:30 AM",
            status: "warning",
        },
        {
            id: 4,
            action: "User Login",
            user: "Nurse Mark",
            target: "Portal Access",
            time: "2024-02-07 08:00 AM",
            status: "info",
        },
        {
            id: 5,
            action: "Schedule Generated",
            user: "System",
            target: "Batch Processing",
            time: "2024-02-06 11:30 PM",
            status: "success",
        },
        {
            id: 6,
            action: "Database Backup",
            user: "System",
            target: "Cloud Storage",
            time: "2024-02-06 12:00 AM",
            status: "success",
        },
        {
            id: 7,
            action: "Record Modified",
            user: "Admin User",
            target: "Robert Chen (VP-L9M8N7)",
            time: "2024-02-05 02:15 PM",
            status: "info",
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "success":
                return "#10b981";
            case "warning":
                return "#f59e0b";
            case "info":
                return "#3b82f6";
            case "error":
                return "#ef4444";
            default:
                return "#64748b";
        }
    };
</script>

<div class="audit-log-page">
    <div class="page-header mb-6">
        <div class="header-main">
            <h1>Activity Audit Log</h1>
            <p>Track all system actions and manual data updates.</p>
        </div>
        <div class="header-actions">
            <button class="btn btn-outline">
                <ShieldCheck size={18} />
                Verify Logs
            </button>
        </div>
    </div>

    <div class="card p-0">
        <div class="timeline">
            {#each logs as log}
                <div class="log-item">
                    <div class="time-column">
                        <span class="time-bubble"></span>
                        <span class="time-text">{log.time}</span>
                    </div>
                    <div class="content-column">
                        <div class="log-card">
                            <div class="log-header">
                                <span
                                    class="action-badge"
                                    style="background: {getStatusColor(
                                        log.status,
                                    )}15; color: {getStatusColor(log.status)}"
                                >
                                    {#if log.status === "success"}
                                        <ShieldCheck size={14} />
                                    {:else if log.status === "warning"}
                                        <AlertCircle size={14} />
                                    {:else}
                                        <Info size={14} />
                                    {/if}
                                    {log.action}
                                </span>
                                <div class="user-block">
                                    <User size={14} />
                                    <span>{log.user}</span>
                                </div>
                            </div>
                            <p class="target-text">
                                Target: <strong>{log.target}</strong>
                            </p>
                        </div>
                    </div>
                </div>
            {/each}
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

    .timeline {
        padding: 2rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .log-item {
        display: flex;
        gap: 2rem;
    }

    .time-column {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        min-width: 160px;
        padding-top: 0.75rem;
        position: relative;
    }

    .time-bubble {
        width: 12px;
        height: 12px;
        background: var(--primary);
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 0 0 1px var(--primary);
        position: absolute;
        right: -25px;
        top: 14px;
        z-index: 10;
    }

    .time-column::after {
        content: "";
        position: absolute;
        right: -20px;
        top: 26px;
        bottom: -34px;
        width: 2px;
        background: var(--border);
    }

    .log-item:last-child .time-column::after {
        display: none;
    }

    .time-text {
        font-size: 0.8125rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .content-column {
        flex: 1;
    }

    .log-card {
        background: var(--bg-main);
        padding: 1rem;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
    }

    .log-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .action-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.25rem 0.625rem;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.025em;
    }

    .user-block {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.8125rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .target-text {
        font-size: 0.875rem;
        color: var(--text-main);
    }

    @media (max-width: 768px) {
        .log-item {
            flex-direction: column;
            gap: 0.5rem;
        }
        .time-column {
            align-items: flex-start;
            min-width: unset;
            padding-top: 0;
        }
        .time-bubble,
        .time-column::after {
            display: none;
        }
    }
</style>
