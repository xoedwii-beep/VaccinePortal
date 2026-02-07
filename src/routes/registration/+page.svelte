<script lang="ts">
    import {
        UserPlus,
        Calendar,
        Phone,
        User as UserIcon,
        Check,
    } from "lucide-svelte";
    import { vaccineStore } from "$lib/vaccineStore.svelte";
    import { goto } from "$app/navigation";

    let formData = $state({
        name: "",
        dob: "",
        category: "Adult" as "Child" | "Adult" | "Senior",
        contact: "",
    });

    let isSubmitting = $state(false);
    let showSuccess = $state(false);
    let generatedId = $state("");

    const handleSubmit = async (e: Event) => {
        e.preventDefault();
        isSubmitting = true;

        // Simulate network delay
        await new Promise((r) => setTimeout(r, 800));

        const result = vaccineStore.addIndividual(formData);
        generatedId = result.id;

        isSubmitting = false;
        showSuccess = true;

        // Reset form after 3 seconds or on redirect
        setTimeout(() => {
            goto("/");
        }, 3000);
    };
</script>

<div class="registration-page">
    <div class="page-header mb-6">
        <h1>Individual Registration</h1>
        <p>Register a new individual to the vaccination platform.</p>
    </div>

    <div class="grid grid-cols-1 lg-grid-cols-2 gap-6">
        <div class="card">
            <form onsubmit={handleSubmit} class="registration-form">
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <div class="input-wrapper">
                        <UserIcon size={18} />
                        <input
                            type="text"
                            id="name"
                            bind:value={formData.name}
                            placeholder="e.g. John Doe"
                            required
                        />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="dob">Date of Birth</label>
                        <div class="input-wrapper">
                            <Calendar size={18} />
                            <input
                                type="date"
                                id="dob"
                                bind:value={formData.dob}
                                required
                            />
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="category">Category</label>
                        <select
                            id="category"
                            bind:value={formData.category}
                            class="form-select"
                        >
                            <option value="Child">Child (0-17)</option>
                            <option value="Adult">Adult (18-64)</option>
                            <option value="Senior">Senior (65+)</option>
                        </select>
                    </div>
                </div>

                <div class="form-group">
                    <label for="contact">Contact Details</label>
                    <div class="input-wrapper">
                        <Phone size={18} />
                        <input
                            type="tel"
                            id="contact"
                            bind:value={formData.contact}
                            placeholder="e.g. +1 (555) 000-0000"
                            required
                        />
                    </div>
                </div>

                <div class="form-actions mt-4">
                    <button
                        type="button"
                        class="btn btn-outline"
                        onclick={() => goto("/")}>Cancel</button
                    >
                    <button
                        type="submit"
                        class="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Registering..."
                            : "Register Individual"}
                    </button>
                </div>
            </form>
        </div>

        <div class="info-sidebar">
            <div class="card info-card mb-4">
                <h3>Registration Tips</h3>
                <ul class="tips-list">
                    <li>Ensure the name matches official identification.</li>
                    <li>
                        Date of birth is used to calculate age-appropriate
                        vaccine cohorts.
                    </li>
                    <li>
                        A unique Vaccination ID will be generated upon
                        submission.
                    </li>
                </ul>
            </div>

            {#if showSuccess}
                <div class="card success-card">
                    <div class="success-icon">
                        <Check size={32} />
                    </div>
                    <h3>Registration Successful!</h3>
                    <p>The individual has been registered with ID:</p>
                    <div class="id-badge">{generatedId}</div>
                    <p class="redirect-notice">Redirecting to dashboard...</p>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    .registration-page {
        max-width: 1000px;
        margin: 0 auto;
    }

    .page-header h1 {
        font-size: 1.875rem;
        font-weight: 700;
    }

    .page-header p {
        color: var(--text-muted);
    }

    .registration-form {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .form-group label {
        font-weight: 600;
        font-size: 0.875rem;
        color: var(--text-main);
    }

    .input-wrapper {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.625rem 1rem;
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        background: var(--bg-main);
        transition: border-color 0.2s;
    }

    .input-wrapper:focus-within {
        border-color: var(--primary);
        background: white;
    }

    .input-wrapper input {
        border: none;
        background: transparent;
        width: 100%;
        font-size: 0.9375rem;
        color: var(--text-main);
    }

    .input-wrapper input:focus {
        outline: none;
    }

    .input-wrapper :global(svg) {
        color: var(--text-muted);
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }

    .form-select {
        padding: 0.625rem;
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        background: var(--bg-main);
        font-size: 0.9375rem;
    }

    .form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border);
    }

    .info-card h3 {
        font-size: 1.125rem;
        margin-bottom: 1rem;
    }

    .tips-list {
        padding-left: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        color: var(--text-muted);
        font-size: 0.875rem;
    }

    .success-card {
        text-align: center;
        background: #ecfdf5;
        border-color: #10b981;
        animation: slideIn 0.3s ease-out;
    }

    .success-icon {
        width: 64px;
        height: 64px;
        background: var(--secondary);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.5rem;
    }

    .id-badge {
        display: inline-block;
        background: white;
        border: 2px dashed var(--secondary);
        padding: 0.5rem 1.5rem;
        border-radius: var(--radius-md);
        font-weight: 700;
        font-size: 1.25rem;
        color: var(--secondary);
        margin: 1rem 0;
    }

    .redirect-notice {
        font-size: 0.875rem;
        color: var(--text-muted);
        font-style: italic;
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 1024px) {
        .form-row {
            grid-template-columns: 1fr;
        }
        .grid-cols-1 {
            grid-template-columns: 1fr;
        }
    }
</style>
