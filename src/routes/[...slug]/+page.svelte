<script>
  let { data } = $props();
</script>

<svelte:head><title>{data.title}</title></svelte:head>

<nav><a href="/">← Index</a></nav>

<article>{@html data.html}</article>

<style>
  :global(body) {
    font-family: system-ui, sans-serif;
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
    color: #222;
    background: #fafafa;
  }
  nav { margin-bottom: 1.5rem; }
  nav a { color: #0066cc; text-decoration: none; font-size: 0.9rem; }
  nav a:hover { text-decoration: underline; }

  article :global(h1),
  article :global(h2),
  article :global(h3) { border-bottom: 1px solid #eee; padding-bottom: 0.3rem; }
  article :global(img) { max-width: 100%; border-radius: 4px; }
  article :global(pre) {
    background: #1e1e1e; color: #d4d4d4;
    padding: 1rem; border-radius: 6px; overflow-x: auto;
  }
  article :global(code) { background: #eee; padding: 0.1em 0.4em; border-radius: 3px; font-size: 0.9em; }
  article :global(pre code) { background: none; padding: 0; }
  article :global(blockquote) {
    border-left: 4px solid #ddd; margin: 0; padding-left: 1rem; color: #666;
  }
  article :global(table) { border-collapse: collapse; width: 100%; }
  article :global(th), article :global(td) {
    border: 1px solid #ddd; padding: 0.5rem 0.75rem; text-align: left;
  }
  article :global(th) { background: #f0f0f0; }
  article :global(a) { color: #0066cc; }
</style>
