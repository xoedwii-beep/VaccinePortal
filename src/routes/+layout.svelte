<script lang="ts">
  import '../app.css';
  import Sidebar from '$lib/components/Sidebar.svelte';
  import Header from '$lib/components/Header.svelte';

  let { children } = $props();
</script>

<div class="app-layout">
  <Sidebar />
  <div class="main-content">
    <Header />
    <main class="page-body">
      {@render children()}
    </main>
  </div>
</div>

<style>
  .app-layout {
    display: flex;
    min-height: 100vh;
  }

  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-left: var(--sidebar-width);
    transition: margin-left 0.2s;
  }

  .page-body {
    flex: 1;
    padding: 2rem;
  }

  @media (max-width: 1024px) {
    .main-content {
      margin-left: 70px;
    }
  }

  @media (max-width: 768px) {
    .page-body {
      padding: 1rem;
    }
  }
</style>
