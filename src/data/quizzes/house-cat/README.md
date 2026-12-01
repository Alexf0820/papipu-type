# House Cat Type

Edit the Japanese and English questions, scoring, result stories, mottos and compatibility pairs in `content/handoff.json`, then run `npm run import-quiz-content -- house-cat`.

All eight cats have their own illustrated faces. Their WebP files in `public/characters/house-cat/` are complete illustrations used for the result and both compatibility cards.

Run `npm run validate-quiz -- house-cat` and `npm run verify-quiz -- house-cat` to check structure, language parity and result distribution.

After changing cat artwork, names, or mottos, run `python scripts/render-house-cat-cards.py` (Pillow and Noto Sans CJK JP). Commit the regenerated Japanese and English share cards with the content.
