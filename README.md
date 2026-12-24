# Zodiac match

Tap two signs and see how the old stories pair them: a picture, a pair story by element, a trait and a tip for each sign, and one question to talk about.

## Contract

- Two taps and no waiting screen. No score, percentile, prediction, rating, premium or ad gate.
- Signs and pair results stay in browser memory and never enter analytics, the address or the shared link. A saved picture is made on the device.
- Texts are in 12 locale files: `traits` and `tips` by sign, `pairs` by the two elements in alphabetical order. The cats are in `js/signs.js`.
- One Auto Ads loader and an app-scoped service worker.
- Events, once per load: view, first pick, first result, restart, share, picture and related click.
- The marriage and personality studies stay on the page under "about".
- Check with `node scripts/verify-zodiac-pair-reset.js --mutations` in the root repository.
