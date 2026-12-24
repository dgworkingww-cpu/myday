# V17 multimedia interaction, staged overlay (not deployed)
Based on frozen V16 integration. Changes only multimedia viewer/model/CSS, private local-file flow, small Games/Online viewer/ref call-sites and tests. No backend, catalog, assets, Hub or audio generation changes.

## Actual gameplay
* Five photo effects in the real catalog25 question flow: aperture reveal, blur, true canvas pixelation, crop/zoom and dark/grayscale silhouette. Reviewed content-context choices for all 14 catalog25 and 20 staged catalog26 photos, keyed only by opaque IDs; no answer/source/title in mapping. Stable on each device. Four levels, distinct step labels, reset/next only before explicit readiness. Full photo does not automatically unlock answers.
* Existing credited video/sound/music fragments play directly, bounded to their actual clip window (maximum 12 s); no third-party fetch, no reconstruction, no invented clip. Progress follows real playback; pause and restart before ready do not release answer gate. Once actual playback completes, readiness remains sticky if replay/retry occurs, so the question timer is neither restarted nor re-locked. Explicit media failure retry or authorized host skip, one skip action per mount. Voice/media refs prevent accidental overlap. Original attribution remains on existing reveal.
* Controls at least 44 px, focus-visible, descriptive status and progress, fixed frame/overflow containment, reduced motion honored. No new answer-bearing paths/alt labels.
* Optional existing private-file mode now exposed in the local Svoyak lobby. User chooses files and explicitly authorizes local use/processing per selection. Existing-file original/short reverse/8-bit/slow/fast variants only. No remote fetch or upload. Temporary object URLs revoked when done; failed transform does not silently substitute original. Answer options disabled until actual fragment ready; this does not replace ordinary in-question media.
* Online host remains authoritative for shared question start/skip. No backend changes, no claim of real-device synchronization or new online private-file support. Hub continues its existing pinned catalog until separately updated.

## Test harness
frontend-next/tests/multimedia-v17.test.mjs tests reducer gate/clip/photo mode/authorization.
frontend-next/tests/multimedia-v17-browser.py tests actual local catalog25 question modes/skip/replay/private file using real existing credited asset copies, 320/390 px.
Existing svoyak-v16-online-browser.py tests actual engine snapshots and host readiness in mocked online browser, 320/390 px. Physical Telegram/iPhone not tested.
