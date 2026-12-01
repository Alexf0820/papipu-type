# Dog Type

Edit the bilingual questions, scoring, result stories, mottos and compatibility in `content/handoff.json`, then run `npm run import-quiz-content -- dog`.

Each dog has its own illustrated expression and pose in `public/characters/dog/`. The result, compatibility sections and 48 share cards use the same eight illustrations. The share images are generated during the build.

Run `npm run validate-quiz -- dog` and `npm run verify-quiz -- dog` to check content, scoring and language parity.
