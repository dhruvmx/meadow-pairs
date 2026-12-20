# Meadow Pairs
[Open the interactive fieldbook](https://dhruvmx.github.io/meadow-pairs/)

Pin the even meadow. Choose One dominates. Richness and sample size hold steady while the chance of two different species changes. Adjust the four counts to construct counterexamples.

Open index.html locally. Run `node test.js` to check 625 configurations against direct enumeration of unordered pairs. An empty or single-flower meadow has no valid pair.

All counts and illustrations are synthetic. The model assumes uniform sampling without replacement. It describes composition only. It cannot assess habitat quality or detect unseen species. The formula follows directly from counting distinct pairs, as shown in the app.

OpenAI Codex generated the concept, illustrations in SVG, code, tests and text and performed verification.

## Compare the two meadows

![Even meadow with 600 different-species pairs](before.jpg)

![Dominated meadow with 216 different-species pairs](after.jpg)
