# ResponseHVAC Performance Backlog

## Resolved: homepage optimization (November 30, 2026)

- Reduced the mobile hero video from the original 1280×720 H.264 asset (approximately 2.34 MB) to a 640×360 H.264 asset (443 KB) while preserving the approved scene.
- Added a poster-first hero path so the above-the-fold image is available immediately and the video is attached after the critical page render.
- Split below-the-fold interactive landing sections into deferred client bundles while keeping their marketing content server-rendered.
- Reduced the measured homepage transfer from approximately 3.36 MB to a median of approximately 861 KB in the comparable local Lighthouse runs. CLS remained 0.

## Follow-up

- Local Lighthouse homepage LCP remains variable at approximately 4.4–5.4 seconds under the throttled test profile, with median TBT around 223 ms on mobile and 239 ms on desktop. The remaining work is likely in the browser's throttled execution/paint path rather than the hero video transfer, which was removed from the critical Lighthouse window.
- Live production Lighthouse recorded a high one-run mobile homepage TBT of 10.3 seconds. This remains a follow-up investigation and was not changed during the branding release.
- Lighthouse's local trace included a `RootCauses`/`TraceElements` error while attributing the LCP element (`frame_sequence` was undefined). Re-run against the deployed production build before making further hero changes.
- Consider a separately scoped investigation of remaining route JavaScript and paint timing if production measurements continue to miss the LCP/TBT targets.
