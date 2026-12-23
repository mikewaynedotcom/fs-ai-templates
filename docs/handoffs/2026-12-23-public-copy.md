# Public copy cleanup: publish and visual check

The public pages of 16 template sites no longer carry demo wording, made-up episodes or made-up listings.
GitHub is updated. The live sites still show the old pages until each project is published.
The staff dashboards did not change. Leave them as they are.

## 1. Publish (AI Studio, at app.funnelstreams.com)
For each project: open the Git panel, pull the latest main, then Publish.

| Site | Live address | Commit to publish | AI Studio project | Sub-account |
| --- | --- | --- | --- | --- |
| Late Bloomers Radio | https://podcaster-late-bloom.vibepreview.app | [4cbc9eb](https://github.com/mikewaynedotcom/podcaster-late-bloom/commit/4cbc9eb) | 1797441102206030973 | 1QXfeiAWHtFKANAlhkCB |
| Soft Money Sessions | https://podcaster-soft-money.vibepreview.app | [bc08475](https://github.com/mikewaynedotcom/podcaster-soft-money/commit/bc08475) | 1797441405511130556 | 1QXfeiAWHtFKANAlhkCB |
| The Front Stoop | https://podcaster-the-front.vibepreview.app | [88acdd7](https://github.com/mikewaynedotcom/podcaster-the-front/commit/88acdd7) | 1797441758602076668 | 1QXfeiAWHtFKANAlhkCB |
| The Second Act Circle | https://podcaster-the-second.vibepreview.app | [1e081d5](https://github.com/mikewaynedotcom/podcaster-the-second/commit/1e081d5) | 1797441992313079070 | 1QXfeiAWHtFKANAlhkCB |
| Still Water | https://podcaster-still-wate.vibepreview.app | [d24282a](https://github.com/mikewaynedotcom/podcaster-still-wate/commit/d24282a) | 1797442201034457551 | 1QXfeiAWHtFKANAlhkCB |
| Night Shift Notes | https://podcaster-night-shif.vibepreview.app | [233fa91](https://github.com/mikewaynedotcom/podcaster-night-shif/commit/233fa91) | 1797442393327960208 | 1QXfeiAWHtFKANAlhkCB |
| Mixtape Mothers | https://podcaster-mixtape-mo.vibepreview.app | [59802fc](https://github.com/mikewaynedotcom/podcaster-mixtape-mo/commit/59802fc) | 1797442579011139188 | 1QXfeiAWHtFKANAlhkCB |
| The Founders' Desk | https://podcaster-the-founde.vibepreview.app | [1781ea7](https://github.com/mikewaynedotcom/podcaster-the-founde/commit/1781ea7) | 1797442772229443304 | 1QXfeiAWHtFKANAlhkCB |
| Bookish Hours | https://podcaster-bookish-ho.vibepreview.app | [d4bbfa1](https://github.com/mikewaynedotcom/podcaster-bookish-ho/commit/d4bbfa1) | 1797442969841827308 | 1QXfeiAWHtFKANAlhkCB |
| Wildly Curious | https://podcaster-wildly-cur.vibepreview.app | [955bcd9](https://github.com/mikewaynedotcom/podcaster-wildly-cur/commit/955bcd9) | 1797443169064318217 | 1QXfeiAWHtFKANAlhkCB |
| Celeste Ward-Ames | https://speaker-celeste-ward.vibepreview.app | [b583ec9](https://github.com/mikewaynedotcom/speaker-celeste-ward/commit/b583ec9) | 1797410480003530337 | 1QXfeiAWHtFKANAlhkCB |
| Joanna Bell | https://speaker-joanna-bell.vibepreview.app | [9dca216](https://github.com/mikewaynedotcom/speaker-joanna-bell/commit/9dca216) | 1797411426849771009 | 1QXfeiAWHtFKANAlhkCB |
| The Sequence Shelf | https://the-sequence-shelf.vibepreview.app | [831418d](https://github.com/mikewaynedotcom/the-sequence-shelf/commit/831418d) | 1797444536941352021 | 1QXfeiAWHtFKANAlhkCB |
| Linden & Vey Realty | https://slate-sixtysix.vibepreview.app | [95834b5](https://github.com/mikewaynedotcom/slate-sixtysix/commit/95834b5) | 1795906355850604122 | bBro29pimjP20tGztycS |
| Stoop & Key Realty | https://slate-sixtyfour.vibepreview.app | [eae85a8](https://github.com/mikewaynedotcom/slate-sixtyfour/commit/eae85a8) | 1795906355734975170 | bBro29pimjP20tGztycS |
| Tendwell pitch deck | https://blank-slate-d34899ac.vibepreview.app | [aafa839](https://github.com/mikewaynedotcom/blank-slate-d34899ac/commit/aafa839) | 1795906357385360800 | bBro29pimjP20tGztycS |

The Sequence Shelf: the checkout and the price are not part of this change. Do not test a purchase.

## 2. Visual check on the live pages (1200 and 390 px wide)
Every public page in the menu, not the dashboard.
- Podcasters: the episodes page now shows topics or questions, because there are no real episodes yet.
- Real estate: the home page shows floor plans (Linden & Vey) or neighborhoods (Stoop & Key) in place of listings.
- Button text is easy to read. Several buttons had dark text on dark or white on lime, and that is fixed.
- No empty gaps where a phone, email, host name or listen link used to be.
- Photos load on Celeste Ward-Ames and Stoop & Key. They come from links that expire about January 12, 2027.
  Saving them into each repo's `public/images/` keeps them: `node scripts/fetch-images.mjs`.
- New 800 x 500 thumbnails are still needed for those two sites in `thumbnails/`.

## Checked before the push
Types and builds pass on all 16. 136 page views at 1200 and 390 px: no page errors, no sideways scrolling and no
leftover demo words. The photos above could not load in the test browser, so they were not seen.

## Left for the owner
Each starter's README has the list under "What the owner fills in". Forms keep what a visitor sends only in the
visitor's own browser until AI Studio Cloud is on.
