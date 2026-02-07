<script lang="ts">
    import { Settings, Bell, Lock, Eye, Globe, Database } from "lucide-svelte";
</script>

<div class="settings-page">
    <div class="page-header mb-6">
        <h1>System Settings</h1>
        <p>Configure portal preferences and security options.</p>
    </div>

    <div class="grid grid-cols-1 gap-6">
        <div class="card">
            <div class="settings-section">
                <div class="section-header">
                    <Bell size={20} />
                    <h3>Notifications</h3>
                </div>
                <div class="settings-item">
                    <div>
                        <p class="setting-name">Email Alerts</p>
                        <p class="setting-desc">
                            Receive weekly vaccination summary reports.
                        </p>
                    </div>
                    <div class="toggle-mock active"></div>
                </div>
                <div class="settings-item">
                    <div>
                        <p class="setting-name">Low Stock Alerts</p>
                        <p class="setting-desc">
                            Notify healthcare staff when inventory is low.
                        </p>
                    </div>
                    <div class="toggle-mock active"></div>
                </div>
            </div>

            <div class="settings-section mt-6">
                <div class="section-header">
                    <Lock size={20} />
                    <h3>Security & Privacy</h3>
                </div>
                <div class="settings-item">
                    <div>
                        <p class="setting-name">Two-Factor Authentication</p>
                        <p class="setting-desc">
                            Add an extra layer of security to your account.
                        </p>
                    </div>
                    <button class="btn btn-outline">Enable</button>
                </div>
            </div>

            <div class="settings-section mt-6">
                <div class="section-header">
                    <Database size={20} />
                    <h3>Data Management</h3>
                </div>
                <div class="btn-group mt-2">
                    <button class="btn btn-outline">Export All Data</button>
                    <button
                        class="btn btn-outline"
                        style="color: #ef4444; border-color: #fee2e2"
                        >Clear Local Storage</button
                    >
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .page-header h1 {
        font-size: 1.875rem;
        font-weight: 700;
    }
    .page-header p {
        color: var(--text-muted);
    }

    .settings-section {
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--border);
    }

    .settings-section:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    .section-header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 1.5rem;
        color: var(--primary);
    }

    .section-header h3 {
        font-size: 1.125rem;
        color: var(--text-main);
    }

    .settings-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
    }

    .setting-name {
        font-weight: 600;
        font-size: 0.9375rem;
    }
    .setting-desc {
        font-size: 0.8125rem;
        color: var(--text-muted);
    }

    .toggle-mock {
        width: 44px;
        height: 24px;
        background: var(--border);
        border-radius: 12px;
        position: relative;
        cursor: pointer;
    }

    .toggle-mock::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
        transition: transform 0.2s;
    }

    .toggle-mock.active {
        background: var(--primary);
    }

    .toggle-mock.active::after {
        transform: translateX(20px);
    }

    .btn-group {
        display: flex;
        gap: 1rem;
    }
</style>
