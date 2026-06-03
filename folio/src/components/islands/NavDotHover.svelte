<script>
  // Island #1 — nav-dot hover preview. Hydrated client:idle.
  // The dots render server-side (links work with no JS); hydration adds the
  // hover/focus tooltip with the destination room's color swatch.
  let { active } = $props();

  const rooms = [
    { key: 'home', name: 'Home', href: '/' },
    { key: 'work', name: 'Work', href: '/work/' },
    { key: 'studio', name: 'Studio', href: '/studio/' },
    { key: 'journal', name: 'Journal', href: '/journal/' },
    { key: 'begin', name: 'Begin', href: '/begin/' },
  ];

  let hovered = $state(null);
</script>

<nav class="dots" aria-label="Pages" style={`--active-room: var(--folio-room-${active})`}>
  {#each rooms as r (r.key)}
    <a
      href={r.href}
      class="dot"
      class:active={r.key === active}
      aria-label={r.name}
      aria-current={r.key === active ? 'page' : undefined}
      onmouseenter={() => (hovered = r.key)}
      onmouseleave={() => (hovered = null)}
      onfocus={() => (hovered = r.key)}
      onblur={() => (hovered = null)}
    >
      {#if hovered === r.key}
        <span class="tip" role="tooltip">
          <span class="swatch" style={`background: var(--folio-room-${r.key})`}></span>
          {r.name}
        </span>
      {/if}
    </a>
  {/each}
</nav>

<style>
  .dots {
    display: flex;
    gap: 14px;
    align-items: center;
  }
  .dot {
    position: relative;
    width: 10px;
    height: 10px;
    border-radius: var(--folio-radius-full);
    border: 1px solid var(--folio-accent);
    background: transparent;
    display: block;
  }
  .dot.active {
    background: var(--active-room);
  }
  .tip {
    position: absolute;
    top: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    font-family: var(--folio-font-mono);
    font-size: var(--folio-mono-size);
    letter-spacing: var(--folio-mono-tracking);
    text-transform: uppercase;
    color: var(--folio-text);
    background: var(--room-bg);
    border: 1px solid var(--folio-accent);
    border-radius: var(--folio-radius);
    padding: 5px 8px;
    z-index: 2;
  }
  .swatch {
    width: 10px;
    height: 10px;
    border-radius: var(--folio-radius-full);
    border: 1px solid var(--folio-accent);
  }
</style>
