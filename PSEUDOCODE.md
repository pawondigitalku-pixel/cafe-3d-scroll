# Pseudocode

## Boot
```
SmoothScroll mounts → create Lenis (stopped), drive it from gsap.ticker,
                      lenis.on('scroll', ScrollTrigger.update), lock <html>
Preloader           → tween counter 0→86 over ~2.2s, wait for document.fonts,
                      finish to 100, fade copy, clip-path curtain up
                    → setUI({ ready: true })
ready               → Lenis.start(), header drops in, hero copy + badge rise,
                      hero bottles + floaters fly in (intro 0→1)
prefers-reduced-motion → no Lenis, short preloader, CSS animations disabled
```

## One canvas, many views
```
<Canvas fixed, pointer-events:none, z above content>
  ClearEachFrame (priority 0.5): reset clear colour to transparent, clear
  <View.Port/>
Each section places <View className="absolute inset-0"> in its sticky stage.
drei scissors that view's own scene (camera + Studio lights + env) into the
canvas at the element's rectangle; off-screen views are skipped.
```

## Scroll story (every pinned section)
```
section height N×100vh, inner stage position:sticky; top:0; height:100svh
ScrollTrigger(start 'top top', end 'bottom bottom').onUpdate(p):
    scroll[section] = p                      // read by useFrame, no re-render
    DOM: per-letter / per-word opacity & transforms from range(p, a, b)
    setState only when a discrete index changes (active extrait, tier)
useFrame: read scroll[section], damp toward targets with 1 - exp(-dt·k)
```

## Hero
```
active = floor(p × 4)
for each hero bottle: presence → lerp(presence, active ? 1 : 0)
    scale = mix(.35, 1, ease(presence)); spin in with (1-presence)·1.4π
floaters: positions as fractions of the visible half width/height
          (own layout for phones), bob + pointer parallax
badge rotation = p × 220°
```

## The ten (concave gallery)
```
ring of N niches at radius R round the camera, item i at angle i·STEP
offset → damp toward p·(N-1); ring.rotation.y = offset·STEP
focus_i = max(0, 1 - |i - offset|) → scale, lift, spin
```

## Horizontal tracks (lookbook, atelier)
```
x = -p · (track.scrollWidth - innerWidth)
lookbook: for each card, d = (slotCentre - viewportCentre)/half
          transform = rotateY(-d·32°) translateZ(|d|·90px)
```
