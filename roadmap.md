# Roadmap

## Done
- [x] "Do You Know These?" picture quiz hub (Car Logos, Company Logos, Flags, Landmarks)
- [x] Replace dead Clearbit logo source with verified Wikimedia Commons image links
- [x] Swap wordmark logos for symbol-only artwork so answers aren't given away
- [x] Apply the user-supplied Play Store app icon (header, favicon, manifest)
- [x] Restyle picture quiz with Apple-style restraint (light logo tiles, quiet hierarchy, generous spacing)
- [x] Verified in browser: all images load, answer reveal + scoring work

## In progress
- [ ] Add authenticated AI answer explainer using the Lovable AI Gateway; explain only player-submitted questions, never generate quiz questions
- [ ] Add personal progress history grouped by country and picture pack; persist completed picture scores for signed-in players
- [ ] Verify owner-only quiz session access and add regression tests for the new features
- [x] Add Currencies & Banknotes, Sports Team Logos, and Movie Posters picture packs
- [x] Play-test all three new packs and random country quizzes (South Korea, Burundi, Antigua and Barbuda)
- [x] Correct database question deduplication when distractors differ and regression-test it (157 tests passed)
- [x] Activated Apple design skill and applied press feedback, type tracking, reduced-motion/transparency/contrast support

- [x] Repeat-proofing everywhere: picture packs (unique pictures/answers/options), Ultimate Quiz (failed questions stored once, deduped on load); play-tested Peru Medium, Vietnam Hard, Sports Logos, Flags — 0 repeats

## Backlog
- Expand each picture pack toward 25+ items
- Add score persistence for signed-in players on picture quizzes

## Answered (no action)
- Playable on YouTube/TikTok/Facebook? No — those platforms don't host playable web games
  (YouTube Playables is invite-only; TikTok/Facebook games were discontinued).
  Web + Capacitor mobile app remains the distribution path.
