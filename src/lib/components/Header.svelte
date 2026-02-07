<script lang="ts">
  import { Search, Bell, User } from "lucide-svelte";
</script>

<header class="header">
  <div class="search-bar">
    <Search size={18} class="search-icon" />
    <input
      type="text"
      placeholder="Search individuals, vaccines, or records..."
    />
  </div>

  <div class="user-actions">
    <button class="action-btn">
      <Bell size={20} />
      <span class="badge"></span>
    </button>
    <div class="user-profile">
      <div class="profile-info">
        <p class="user-name">Dr. Sarah Wilson</p>
        <p class="user-role">Administrator</p>
      </div>
      <div class="avatar">
        <User size={20} />
      </div>
    </div>
  </div>
</header>

<style>
  .header {
    height: 70px;
    background: var(--bg-surface);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2rem;
    position: sticky;
    top: 0;
    z-index: 90;
    margin-left: var(--sidebar-width);
    transition: margin-left 0.2s;
  }

  .search-bar {
    display: flex;
    align-items: center;
    background: var(--bg-main);
    padding: 0.5rem 1rem;
    border-radius: var(--radius-md);
    width: 400px;
    border: 1px solid var(--border);
  }

  :global(.search-bar .search-icon) {
    color: var(--text-muted);
  }

  .search-bar input {
    border: none;
    background: transparent;
    padding: 0 0.75rem;
    width: 100%;
    font-size: 0.875rem;
    color: var(--text-main);
  }

  .search-bar input:focus {
    outline: none;
  }

  .user-actions {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .action-btn {
    position: relative;
    color: var(--text-muted);
    transition: color 0.2s;
  }

  .action-btn:hover {
    color: var(--primary);
  }

  .badge {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 8px;
    height: 8px;
    background: #ef4444;
    border-radius: 50%;
    border: 2px solid var(--bg-surface);
  }

  .user-profile {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
  }

  .profile-info {
    text-align: right;
  }

  .user-name {
    font-weight: 600;
    font-size: 0.875rem;
  }

  .user-role {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .avatar {
    width: 36px;
    height: 36px;
    background: var(--bg-main);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    border: 1px solid var(--border);
  }

  @media (max-width: 1024px) {
    .header {
      margin-left: 70px;
    }
  }

  @media (max-width: 768px) {
    .search-bar {
      display: none;
    }
  }
</style>
