# Tabs UI Upgrade — Runnable Project

Reconstruction of the uploaded 12.3-second screen recording.

## Run locally
No framework, build step, or dependencies required.

```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Recreated from the video

### Basic Tabs
- Overview — Dashboard Overview; “View reports, monitor activity and manage settings from a single place.”
- Reports — Reports Center; “Access monthly reports, exports and performance summaries.”
- Settings — Account Settings; “Manage preferences, notifications and account security.”

### Premium Tabs
- Dashboard — AI Analytics Dashboard; revenue `$24K`, growth `+18%`, users `2.4K`.
- Analytics — Advanced Analytics; revenue `$31K`, growth `+27%`, users `3.8K`.
- Insights — Smart Insights; revenue `$42K`, growth `+34%`, users `5.1K`.
- Premium PRO badge, sliding purple indicator, animated panel transitions.

## Visible source code extracted from the video

The code panel is small, but the following HTML is legible:
```html
<div class="premium-tabs">
  <div class="indicator"></div>
  <button class="premium-tab active">
    Dashboard
  </button>
</div>
```

The visible CSS includes:
```css
.indicator {
  border-radius: 18px;
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
  transition: .4s ease;
  box-shadow: 0 8px 20px #6366f144;
}
```

The rest of the project is a complete working reconstruction based on the visible UI, text, states, and readable source snippets. The screen recording does not show every original source line clearly, so this is not claimed to be a byte-for-byte extraction. The app is frontend-only; no real analytics backend or API is connected.
