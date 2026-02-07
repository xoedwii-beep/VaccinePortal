<script lang="ts">
  import { 
    LayoutDashboard, 
    UserPlus, 
    Calendar, 
    ClipboardList, 
    BarChart3, 
    Package, 
    Settings, 
    Activity 
  } from 'lucide-svelte';
  import { page } from '$app/state';

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Register Individual', icon: UserPlus, path: '/registration' },
    { name: 'Schedules', icon: Calendar, path: '/schedules' },
    { name: 'Vaccination Records', icon: ClipboardList, path: '/records' },
    { name: 'Inventory', icon: Package, path: '/inventory' },
    { name: 'Reports', icon: BarChart3, path: '/reports' },
    { name: 'Audit Log', icon: Activity, path: '/audit-log' },
  ];
</script>

<aside class="sidebar">
  <div class="logo">
    <div class="logo-icon">VP</div>
    <span class="logo-text">VaccinePortal</span>
  </div>

  <nav class="nav">
    {#each menuItems as item}
      <a 
        href={item.path} 
        class="nav-item" 
        class:active={page.url.pathname === item.path}
      >
        <item.icon size={20} />
        <span>{item.name}</span>
      </a>
    {/each}
  </nav>

  <div class="nav-footer">
    <a href="/settings" class="nav-item">
      <Settings size={20} />
      <span>Settings</span>
    </a>
  </div>
</aside>

<style>
  .sidebar {
    width: var(--sidebar-width);
    height: 100vh;
    background: var(--bg-surface);
    border-right: 1px solid var(--border);
    position: fixed;
    left: 0;
    top: 0;
    display: flex;
    flex-direction: column;
    z-index: 100;
  }

  .logo {
    padding: 2rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .logo-icon {
    background: var(--primary);
    color: white;
    width: 32px;
    height: 32px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.875rem;
  }

  .logo-text {
    font-weight: 700;
    font-size: 1.25rem;
    letter-spacing: -0.025em;
    color: var(--text-main);
  }

  .nav {
    flex: 1;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-md);
    color: var(--text-muted);
    font-weight: 500;
    font-size: 0.9375rem;
    transition: all 0.2s;
  }

  .nav-item:hover {
    background: var(--bg-main);
    color: var(--primary);
  }

  .nav-item.active {
    background: var(--primary);
    color: white;
  }

  .nav-footer {
    padding: 1rem 0.5rem;
    border-top: 1px solid var(--border);
  }

  @media (max-width: 1024px) {
    .sidebar {
      width: 70px;
    }
    .logo-text, .nav-item span {
      display: none;
    }
    .logo {
      padding: 1.5rem 1rem;
    }
  }
</style>
