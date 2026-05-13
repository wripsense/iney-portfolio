# /public/videos/

Place your MP4 files here. The site expects the following filenames:

| File | Used in |
|------|---------|
| `horse-bg.mp4` | Hero background (atmospheric, very low opacity) |
| `mark-reel-01.mp4` | Case 1 — Mark, Reel 01 (vertical 9:16) |
| `mark-reel-02.mp4` | Case 1 — Mark, Reel 02 (vertical 9:16) |
| `rage-commercial.mp4` | Case 2 — RAGE by VIRA (horizontal 16:9) |
| `experiment-01.mp4` | Archive / Experiments card |

## How to activate videos

### Hero background
In `components/Hero.tsx`, replace the placeholder div:
```tsx
// BEFORE (placeholder)
<div className="hero-bg-placeholder"> ... </div>

// AFTER (real video)
<video src="/videos/horse-bg.mp4" muted loop playsInline autoPlay />
```

### Reel cards (Works section)
In `components/Works.tsx`, inside the `.reel-frame` divs, uncomment:
```tsx
<video
  src={`/videos/${file}`}
  muted loop playsInline
  style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }}
/>
```

### RAGE commercial
In `components/Works.tsx`, inside `.comm-frame`, uncomment:
```tsx
<video
  src="/videos/rage-commercial.mp4"
  muted loop playsInline
  style={{ width:'100%', height:'100%', objectFit:'cover', filter:'saturate(0.2)', transition:'filter .6s' }}
/>
```

### Modal
In `components/Modal.tsx`, replace the placeholder with:
```tsx
{data && (
  <video
    src={data.path}
    muted controls playsInline
    style={{ width:'100%', height:'100%', objectFit:'cover' }}
  />
)}
```

## Recommended specs
- **horse-bg.mp4** — 1920×1080, H.264, low bitrate (it's nearly invisible), loopable
- **Reels** — 1080×1920 (9:16), H.264, under 30MB each
- **Commercial** — 1920×1080 (16:9), H.264
- All files: web-optimised, `faststart` flag for streaming (`ffmpeg -movflags +faststart`)
