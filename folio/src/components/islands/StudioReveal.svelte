<script>
  import { onMount } from 'svelte';

  // Island #2 — the "What we won't do" reveal. Hydrated client:visible.
  // The list is SSR'd and fully visible with no JS; hydration animates the
  // already-present lines in on arrival. Reduced motion shows them at once.
  let { items } = $props();

  let revealed = $state(items.map(() => false));
  let enhanced = $state(false);
  let list;

  onMount(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      revealed = items.map(() => true);
      return; // no enhanced hidden-state; list stays visible
    }
    enhanced = true; // activates the hidden-until-revealed CSS
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          items.forEach((_, i) => setTimeout(() => (revealed[i] = true), i * 150));
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(list);
  });
</script>

<ul class="wont-do" class:enhanced bind:this={list}>
  {#each items as line, i (i)}
    <li class:revealed={revealed[i]}>{line}</li>
  {/each}
</ul>

<style>
  .wont-do {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: var(--folio-deck-size);
    max-width: var(--folio-measure);
  }
  /* Hidden state applies only once JS has enhanced the list (no-JS = visible). */
  .wont-do.enhanced li {
    opacity: 0;
    transform: translateY(6px);
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
  }
  .wont-do.enhanced li.revealed {
    opacity: 1;
    transform: none;
  }
</style>
