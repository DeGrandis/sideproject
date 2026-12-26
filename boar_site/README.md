# boar.degrand.is

The page of a co-op boar hunting game that has no title yet. Static files, served by nginx; no build step, no cookies,
nothing loaded from elsewhere.

- The title and the Steam address are set in one file: `site/title.js`. The page's address says only "boar", so it can
  stay whatever the title becomes.
- The files are made in the game's private repo (`site/`, with `site/make.py` for pictures and films) and copied here.
- `noindex` (in the page and in nginx) keeps it out of search engines until it is meant to be found.
- The pictures and films are not free to use.
