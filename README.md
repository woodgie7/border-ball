# border-ball
An ironic parody of the US border inspired by something my kid said about something some dude on a youtube video said

## USA vs. America

The Commissioner has handed border control to a professional dodgeball league. His rule book awards 100 points for getting someone to the asylum desk and 500 for letting a hungover tourist through. Apparently Dad knows a senator.

## Play

Download the repository, extract it and open `index.html` in a browser. You can also serve the folder from any static web host. The game runs from its HTML, CSS and two JavaScript files. It has no package dependencies.

Pick a player, choose three initials or play unranked, and keep an eye on the three lanes. Portrait and landscape layouts adapt automatically.

| Action | Keyboard | Touch or mouse |
| --- | --- | --- |
| Throw or return a ball | 1, 2, 3 | Tap the lane or its button |
| Ask for the rest of a story | Q, W, E | Tap a gold bubble or Ask |
| Choose a character | Left or right arrow | Swipe or tap a portrait |
| Pause | P or Escape | Tap pause |

## Scoring

- Stop a routine runner for 50 points. Letting them pass earns zero.
- Leave a lane open when someone expresses fear of returning or asks for protection. A referral earns 100 points. Blocking it costs a heart.
- Let the US tourist through for 500 points. VIPs never count towards the wave target.
- A throw that misses costs one point. Look for the green zone in each coach duel to double a return from 75 to 150.
- Beat five coaches to unlock Part II. The coaches send their teams onto the court. Each fast runner with a purple tag is worth 300 points.

This is satire. A person’s silence, clothes or single statement can’t establish whether they need protection. The game treats a referral as a chance to tell the rest of the story. It makes no decision about asylum eligibility.

## High scores

The top ten live in the current browser profile. Matching initials share a score, and the higher score wins. Clearing site data removes the scores. Unranked games leave the initials table untouched.

## Make it yours

| File | What to change |
| --- | --- |
| `src/game.js` | Edit `list` for the cast, `bosses` for the duels, `options.pairs` for follow-up lines and `special` for Part II teams. |
| `src/drawing.js` | Draw a different skyline, logo, sprite set or ball. |
| `game.css` | Restyle the controls, scoreboard and mobile layout. |
| `index.html` | Change the document, game shell and navigation labels. |

For difficulty changes, start with `times` and `spawns` in `src/game.js`. They control crossing time and arrival spacing in seconds. Test both keyboard and touch. A good first check is that a regular hit followed by an empty throw leaves 49 points. A perfect unmodified game scores 11,250 after Part I and 34,950 overall.

## License

GNU General Public License v3.0. See [LICENSE](LICENSE). Fork it, change it and share what you make.
