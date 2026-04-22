<script>
  let { data } = $props();
</script>

<svelte:head><title>Markdown Share</title></svelte:head>

<main>
  <h1>Markdown Share</h1>
  {#if data.files.length === 0}
    <p class="empty">No markdown files found in <code>content/</code>.</p>
  {:else}
    <ul>
      {#each data.files as file}
        <li><a href="/{file}">{file.replace(/\.md$/, '')}</a> <span class="ext">.md</span></li>
      {/each}
    </ul>
  {/if}
</main>

<style>
  :global(body) {
    font-family: system-ui, sans-serif;
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
    color: #222;
    background: #fafafa;
  }
  h1 { border-bottom: 2px solid #ddd; padding-bottom: 0.5rem; }
  ul { list-style: none; padding: 0; }
  li { padding: 0.4rem 0; }
  a { text-decoration: none; color: #0066cc; font-size: 1.1rem; }
  a:hover { text-decoration: underline; }
  .ext { color: #999; font-size: 0.85rem; }
  .empty { color: #888; }
  code { background: #eee; padding: 0.1em 0.4em; border-radius: 3px; }
</style>
