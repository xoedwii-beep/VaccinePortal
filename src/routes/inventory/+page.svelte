<script lang="ts">
    import {
        Package,
        RefreshCcw,
        AlertTriangle,
        TrendingUp,
        TrendingDown,
        Plus,
        History,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";

    const inventory = $derived(vaccineStore.inventory);

    const totalStock = $derived(
        inventory.reduce((acc, item) => acc + item.stock, 0),
    );
    const lowStockCount = $derived(
        inventory.filter((item) => item.stock <= item.minStock).length,
    );
</script>

<div class="inventory-page">
    <div class="page-header mb-6">
        <div class="header-main">
            <h1>Vaccine Inventory</h1>
            <p>Monitor and manage vaccine stock levels.</p>
        </div>
        <div class="header-actions">
            <button class="btn btn-outline">
                <History size={18} />
                Stock History
            </button>
            <button class="btn btn-primary">
                <Plus size={18} />
                Add New Batch
            </button>
        </div>
    </div>

    <div class="inventory-overview mb-6">
        <div class="card overview-item">
            <div class="icon-wrap info">
                <Package size={24} />
            </div>
            <div>
                <p class="label">Total Stock</p>
                <p class="value">{totalStock} Doses</p>
            </div>
        </div>
        <div class="card overview-item">
            <div class="icon-wrap warning">
                <AlertTriangle size={24} />
            </div>
            <div>
                <p class="label">Low Stock items</p>
                <p class="value">{lowStockCount} Vaccines</p>
            </div>
        </div>
        <div class="card overview-item">
            <div class="icon-wrap success">
                <TrendingUp size={24} />
            </div>
            <div>
                <p class="label">Usage Rate</p>
                <p class="value">+15% week-on-week</p>
            </div>
        </div>
    </div>

    <div class="card p-0">
        <div class="table-container">
            <table class="inventory-table">
                <thead>
                    <tr>
                        <th>Vaccine Type</th>
                        <th>Stock Status</th>
                        <th>Available Doses</th>
                        <th>Min. Stock Level</th>
                        <th>Last Logged</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {#each inventory as item}
                        <tr>
                            <td>
                                <p class="vaccine-name">{item.name}</p>
                            </td>
                            <td>
                                {#if item.stock <= item.minStock}
                                    <span class="stock-status low">
                                        <AlertTriangle size={12} />
                                        Low Stock
                                    </span>
                                {:else}
                                    <span class="stock-status good">
                                        <TrendingUp size={12} />
                                        Healthy
                                    </span>
                                {/if}
                            </td>
                            <td>
                                <div class="stock-bar-wrap">
                                    <div class="stock-text">
                                        {item.stock} Doses
                                    </div>
                                    <div class="progress-bar">
                                        <div
                                            class="progress-fill"
                                            style="width: {Math.min(
                                                (item.stock / item.minStock) *
                                                    25,
                                                100,
                                            )}%; background: {item.stock <=
                                            item.minStock
                                                ? '#ef4444'
                                                : '#10b981'}"
                                        ></div>
                                    </div>
                                </div>
                            </td>
                            <td>{item.minStock}</td>
                            <td class="last-updated">{item.lastUpdated}</td>
                            <td>
                                <button class="btn-text">
                                    <RefreshCcw size={14} />
                                    Update
                                </button>
                            </td>
                        </tr>
                    {/each}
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

    .inventory-overview {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
    }

    .overview-item {
        display: flex;
        align-items: center;
        gap: 1.25rem;
    }

    .icon-wrap {
        width: 48px;
        height: 48px;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .icon-wrap.info {
        background: #eff6ff;
        color: #2563eb;
    }
    .icon-wrap.warning {
        background: #fffbeb;
        color: #d97706;
    }
    .icon-wrap.success {
        background: #f0fdf4;
        color: #16a34a;
    }

    .overview-item .label {
        font-size: 0.8125rem;
        color: var(--text-muted);
        font-weight: 500;
        margin-bottom: 0.125rem;
    }

    .overview-item .value {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-main);
    }

    .table-container {
        overflow-x: auto;
    }

    .inventory-table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
    }

    .inventory-table th {
        background: #fcfcfd;
        padding: 1rem 1.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--text-muted);
        border-bottom: 1px solid var(--border);
    }

    .inventory-table td {
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid var(--border);
    }

    .vaccine-name {
        font-weight: 600;
        color: var(--text-main);
    }

    .stock-status {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        font-size: 0.75rem;
        font-weight: 600;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
    }

    .stock-status.low {
        background: #fee2e2;
        color: #991b1b;
    }
    .stock-status.good {
        background: #dcfce7;
        color: #166534;
    }

    .stock-bar-wrap {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
        min-width: 120px;
    }

    .stock-text {
        font-size: 0.8125rem;
        font-weight: 500;
    }

    .progress-bar {
        height: 6px;
        background: var(--bg-main);
        border-radius: 3px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        border-radius: 3px;
    }

    .last-updated {
        font-size: 0.8125rem;
        color: var(--text-muted);
    }

    .btn-text {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        color: var(--primary);
        font-size: 0.8125rem;
        font-weight: 600;
    }

    @media (max-width: 768px) {
        .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
    }
</style>
