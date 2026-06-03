<script>
  import { onMount } from 'svelte';

  // Island #3 — the Home "fake browser" build animation. Hydrated client:visible.
  // The site's single slow, cinematic moment: a tiny website builds itself inside
  // the frame on a ~11s loop. SSR renders the fully-built frame, so no-JS and
  // reduced-motion show a complete, static composition (decorative, aria-hidden).
  const FULL = 6;
  let stage = $state(FULL); // SSR + reduced-motion = fully built, static

  // Weighted sequence: build up, hold, fade, repeat.
  const SEQ = [1, 2, 3, 4, 5, 6, 6, 0];

  onMount(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return; // hold at FULL, no loop
    stage = 0; // fade out, then build
    let p = 0;
    const timer = setInterval(() => {
      stage = SEQ[p];
      p = (p + 1) % SEQ.length;
    }, 1350);
    return () => clearInterval(timer);
  });
</script>

<div class="viewport" aria-hidden="true">
  <div class="bar">
    <span></span><span></span><span></span>
  </div>
  <div class="screen">
    <span class="el title" class:on={stage >= 1}></span>
    <span class="el line" class:on={stage >= 2}></span>
    <span class="el line short" class:on={stage >= 3}></span>
    <span class="el hero" class:on={stage >= 4}></span>
    <span class="el pill" class:on={stage >= 5}></span>
  </div>
</div>

<style>
  .viewport {
    width: min(560px, 100%);
    border-radius: var(--folio-radius-md);
    box-shadow: 0 20px 60px rgba(31, 42, 55, 0.12);
    overflow: hidden;
    background: #fff;
  }
  .bar {
    display: flex;
    gap: 7px;
    padding: 10px 14px;
    background: color-mix(in srgb, var(--folio-room-home) 60%, #fff);
    border-bottom: 1px solid color-mix(in srgb, var(--folio-room-home) 80%, #fff);
  }
  .bar span {
    width: 9px;
    height: 9px;
    border-radius: var(--folio-radius-full);
    background: color-mix(in srgb, var(--folio-accent) 35%, #fff);
  }
  .screen {
    height: 220px;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    justify-content: center;
  }
  .el {
    border-radius: var(--folio-radius);
    opacity: 0;
    transform: translateY(8px);
    /* deliberate, weighted easing — the one slow moment */
    transition:
      opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .el.on {
    opacity: 1;
    transform: none;
  }
  .title {
    height: 22px;
    width: 55%;
    background: var(--folio-room-home);
  }
  .line {
    height: 10px;
    width: 80%;
    background: color-mix(in srgb, var(--folio-room-home) 75%, #fff);
  }
  .line.short {
    width: 68%;
  }
  .hero {
    height: 80px;
    width: 100%;
    background: color-mix(in srgb, var(--folio-room-home) 90%, var(--folio-accent));
  }
  .pill {
    height: 18px;
    width: 120px;
    border-radius: var(--folio-radius-full);
    background: color-mix(in srgb, var(--folio-accent) 50%, #fff);
  }
</style>
