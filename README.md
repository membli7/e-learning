# Lumio

A single-school learning app for Node.js 24 with built-in SQLite. Start in this folder with `npm ci` on a fresh checkout, then `npm start`. Open http://127.0.0.1:3000. Windows PowerShell users can use `npm.cmd`.

## Local preview

By default the server listens on the loopback interface. It creates preview.db with sample progress for Alex Morgan. Open Account settings in the sidebar to switch to Ms. Rivera (teacher) or Sam Taylor (second student). Sign out to create a new preview student. These profiles are for local testing only. Never publish or reverse proxy the preview.

- Open My subjects and pick a topic. A perfect practice score earns 50 XP once. Study days use East Africa time. Reviews return at increasing intervals up to 16 days, with missed topics brought back for practice.
- The six languages each have eight short introductory units. Turn over cards, listen where the device has a suitable voice, match pairs and build sentences in Daily conversations. Chinese includes pinyin. Latin audio may be unavailable.
- [Hypothesis Lab](http://127.0.0.1:3000/#lab) includes 331 school investigation notebooks and 12 university computation exercises. See the [curriculum map](CURRICULUM.md) for grade, reader page and source links. The existing 24 science lessons and anatomy explorer remain available under My subjects.
- Live classes lets teachers open Zoom scheduling, paste the participant join URL, set the matching local date and time and invite a single student or the school. Hosts start their scheduled meeting in Zoom. Use only participant links, never host credentials. The app does not create or synchronize Zoom meetings automatically. Changes in Zoom must be communicated separately. [Zoom invitation instructions](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063688)
- The bell checks for new invitations every five seconds while the app is visible. Open the inbox to mark invitations read. There is no background push service.
- Competitions run for 24 hours. Everyone gets the same six questions, with one scored submission per account. Attempts expire after one hour. Correct answers earn 10 XP each. Scores shows that event's standings. Leaderboard combines mastery and competition points per subject. These are practice competitions, not proctored exams.

## Running an investigation

Search by topic, filter by grade, field and method, or open a notebook from the curriculum index. Write a hypothesis and name your controls. Enter measured observations manually from a school-approved practical or teacher demonstration. Use a consistent series name for each group. Use the Hands-on filter for physical work or Raw readings to find notebooks with paired readings. For example, record the two water levels to calculate displacement, two masses for percentage change in osmosis, or initial and final burette readings for a titre. The readings and calculated value are kept together in the table and CSV. A stopwatch is available in measurement mode. An experiment can store 100 trials per account. Recorded trials and edits to the planning and conclusion fields save to SQLite. Check the saved status before leaving. Use separate accounts for separate learners. Export CSV before replacing readings.

For independent work, 82 science notebooks have simplified simulations and 249 have illustrative datasets. Example datasets are invented for analysis and kept outside the measurement log. Simulations display model assumptions. Computation tasks execute locally on the device. The app separates series and data sources, calculates means and sample standard deviations for repeats, and plots numeric results. Use the optional linear fit only for approximately linear data. It weights each distinct setting equally. Write the interpretation and limitations in the conclusion field.

The app supports supervised laboratory work and data analysis. It cannot operate physical equipment, verify observations or substitute for the school's practical safety procedures. The notebook has no automatic grading or teacher access to private results.

## School mode

Use a separate process with DEMO=0. If HOST differs from 127.0.0.1 preview access is also automatically disabled. The default school database is school.db. Set different private STUDENT_CODE and TEACHER_CODE values through the host's secret manager. Registration for a role is disabled when its code is missing. Use unique school usernames. Users see other participants' display names on rankings, so choose suitable aliases for students.

Example PowerShell launch after configuring both registration codes in the environment

```powershell
$env:DEMO = '0'
$env:PORT = '3100'
$env:HOST = '127.0.0.1'
npm.cmd start
```

Open http://127.0.0.1:3100 to register locally. For access from other devices, put this school process behind an HTTPS reverse proxy, use SECURE_COOKIE=1 for HTTPS, and keep SQLite on persistent private storage. DB_PATH can override the database location. Use one server process. Do not share databases between preview and school mode.

Before admitting real pupils, have the school review course accuracy, privacy, retention, access and Zoom policies. Plan backups and recovery. Add deployment-level rate limits and monitoring, account management and individual enrolment controls before wider deployment. This version has no password reset, account revocation interface or separate class rosters. School-wide invitations go to all accounts.

## Verification

- `npm test` starts an in-memory school server on port 34581. It tests account permissions, targeted invitations, all 94 lessons, competition scoring and ranking. Test answers use the included curriculum, so these checks do not independently validate academic content.
- `npx playwright install chromium` then `node browser-test.mjs` runs browser smoke checks on port 34582. Alternatively set CHROMIUM_PATH to an installed Chromium executable. These tests use temporary in-memory data and do not contact Zoom.
- `node lab-browser-test.mjs` opens every lab notebook against an isolated server on port 34584. It enters test measurements in every school notebook, runs the default settings for all computation and simulation tasks, and checks paired readings, retrieval and export for density, a pendulum, osmosis and titration. Set CHROMIUM_PATH as above when using a local Chromium installation.
- `node curriculum.mjs` regenerates the mapping after curriculum edits. `node curriculum.mjs --check` checks the saved map and page bounds against the catalogue. These checks do not independently validate the scientific content.
- The server entry point is server.mjs. Curriculum, illustrations, browser interactions and styling are under public/.
