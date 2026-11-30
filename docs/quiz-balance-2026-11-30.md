# Quiz scoring and answer position QA

2026-11-30. Baseline commit `ddc9bb659214df829512e24471defe6eb65b0905`. The two revisions use the same verifier, seeds, eight-question sampler and runtime scoring functions. All sessions use simulated responses.

## Result distribution

Each quiz ran 1,000,000 sessions with a 25% probability for each answer position. Each sensitivity scenario ran another 100,000 sessions. The table reports the difference between the most and least frequent result in percentage points. For a 30% or 40% preference, it shows the largest difference across the four possible preferred positions.

| Quiz | Uniform, before → after | Final type range | 30% preference, before → after | 40% preference, before → after | Question/type flags, before → after |
| --- | ---: | ---: | ---: | ---: | ---: |
| Camp Gear | 4.956 → 0.266 | 12.377–12.643% | 11.427 → 0.591 | 25.292 → 0.590 | 4 → 0 |
| Spaghetti | 4.055 → 0.485 | 12.318–12.803% | 6.703 → 0.738 | 12.548 → 0.916 | 8 → 0 |
| Sushi | 4.740 → 0.445 | 12.214–12.658% | 5.220 → 0.713 | 6.510 → 0.860 | 5 → 0 |

The existing question/type indicator appears when the estimated result rate with a given question differs from the overall rate by more than five percentage points. The verifier uses 250,000 expected appearances per question for this calculation. This indicator has no formal release threshold.

### Result counts on the revised quizzes

Each cell gives the count from the uniform run, followed by the number of those wins decided by the final hash.

| Camp Gear | Wins / hash wins | Spaghetti | Wins / hash wins | Sushi | Wins / hash wins |
| --- | ---: | --- | ---: | --- | ---: |
| `peg` | 123,962 / 21,443 | `carbonara` | 123,933 / 21,505 | `tuna` | 125,276 / 20,953 |
| `tent` | 124,299 / 20,884 | `bolognese` | 126,873 / 21,396 | `salmon` | 125,767 / 21,598 |
| `lantern` | 125,049 / 21,470 | `aglioOlio` | 128,034 / 20,317 | `shrimp` | 122,138 / 21,389 |
| `chair` | 125,354 / 22,650 | `pesto` | 124,841 / 21,288 | `egg` | 126,584 / 20,877 |
| `firePit` | 123,770 / 22,010 | `arrabbiata` | 124,233 / 21,762 | `salmonRoe` | 124,927 / 21,518 |
| `sleepingBag` | 126,431 / 22,360 | `seafood` | 123,537 / 21,882 | `eel` | 124,898 / 21,803 |
| `knife` | 124,963 / 21,137 | `mushroom` | 123,183 / 21,081 | `sushiRoll` | 123,827 / 21,818 |
| `hammer` | 126,172 / 22,025 | `squidInk` | 125,366 / 21,230 | `squid` | 126,583 / 21,802 |

| Deciding stage | Camp Gear | Spaghetti | Sushi |
| --- | ---: | ---: | ---: |
| typeAlone | 806,868 | 808,317 | 804,501 |
| mainCount | 19,153 | 21,222 | 23,741 |
| trait | 0 | 0 | 0 |
| hash | 173,979 | 170,461 | 171,758 |

## Answer mapping and language parity

Across each revised 128-choice pool, each result type appears 16 times as the primary and 16 times as the secondary. Each type occupies each displayed answer position exactly four times in each role. The regression test checks both languages independently. The edits pair localized choice text with its scoring and preserve all question prompts, result prose and assets.

The resolver runs the same 10,000 sampled sessions in both languages for each quiz. The following shorter uniform runs also exercise all seven quizzes.

| Quiz | Uniform minimum–maximum at 10,000 runs | Matched Japanese / English results |
| --- | ---: | ---: |
| Camp Gear | 12.170–12.970% | 10,000 / 10,000 |
| Spaghetti | 11.910–13.350% | 10,000 / 10,000 |
| Sushi | 11.580–13.030% | 10,000 / 10,000 |
| Ice Cream | 12.110–12.800% | 10,000 / 10,000 |
| Donut | 11.960–12.890% | 10,000 / 10,000 |
| Pizza | 12.200–12.970% | 10,000 / 10,000 |
| Stationery | 12.040–13.150% | 10,000 / 10,000 |

## Reproduction

Run the first command once per revised quiz, at both the baseline and candidate revision. Run the second once per quiz to reproduce the shorter all-quiz check. Replace `<quiz-id>` with the relevant registry ID.

```sh
node scripts/verify-quiz.mjs <quiz-id> --runs 1000000 --sensitivity-runs 100000
node scripts/verify-quiz.mjs <quiz-id> --runs 10000 --sensitivity-runs 10000
```
