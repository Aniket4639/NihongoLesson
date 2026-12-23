# Nihongo Lesson 日本語

A static Japanese learning site: JLPT N5–N1 and Business Japanese.
React + Vite + React Router. The app lives in `frontend/`, with content in `frontend/src/data`. The `backend/` directory is reserved for future work.

## Run

```
cd frontend
yarn install
yarn dev
```

## Frontend structure

```
src/
  data/<level>/{vocabulary,grammar,kanji,reading}.js   n5 n4 n3 n2 n1 business
  data/realLife.js     real-life scenes
  data/levels.js       level + section metadata
  pages/               one file per route
  components/          Layout, PageHeader, SectionTabs
public/images/         Tokyo photos (Unsplash)
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/level/:levelId` | Level overview |
| `/level/:levelId/vocabulary` · `grammar` · `kanji` · `reading` | Study sections |
| `/level/:levelId/reading/:readingId` | Passage + translation + quiz |
| `/real-life`, `/real-life/:id` | Real-life scenes |

To add content, append entries to the matching data file.
