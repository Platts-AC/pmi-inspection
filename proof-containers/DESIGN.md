# Container proof page: design (keep this current every round)

**Plain names (round 5).** On screen, in the Adjust bar, the Advanced inspector and messages: Row = **Section**, Container = **Column**, Stack = **Line**, Split = **Cell**. Display text only: ids, sheet columns, tweak names and the engine keep the old words. "Tab row" in messages means a row of the Google Sheet tab and keeps that word.

**What it is.** A throwaway sandbox, separate from the PMI app: the layout engine (containers > stacks > cells) draws a header, six Job details fields and a "Find the customer" page from **rows of a Google Sheet tab**. Fake data only. No bridge code, no customer data, no tests/build.py output. Nothing in `app/`, `tests/`, the live script or the live Smart PMI sheet is touched. Every later round says here how it fits.

**Version.** proof 0.51.0 = no. 195 stage 3 (section gear, Widths like, placeholder lightness, Fit text, sheet-set result cards). 0.50.0 = no. 195 stage 2 (Icons tab, picture Item, bolt Item, light / dark, History-only buttons). 0.49.0 = no. 195 stage 1 (Review 0.48.0 fixes, the one-line tag + ⋯ card, badge colours, press-and-hold). 0.48.0 = no. 192 stage 2 (Use in this call fixed + ratings + the tag card; the view chips' ratings). 0.47.0 + test-door-12 = no. 192 stage 1 (History never saves, Test junk kept, the reveal chip, small fixes). 0.46.0 = no. 189 stage 3 (view chips + Use in this call). 0.45.0 = no. 189 stage 2 (History header button + Find (history) + condo grid in history mode). 0.44.0 = no. 189 stage 1 (R1 History: the iPhone scroll fix + Task R3-R9 + compression ratio on liquid; no script). 0.43.0 = no. 185 stage 2 (Compare + equipment of that day; still test-door-11). 0.42.0 + test-door-11 = no. 185 stage 1 (C7f HISTORY, read only; the page needs D11). 0.41.0 + test-door-10 = no. 183 (the C7e review fixes; the page needs D10). 0.40.0 + test-door-9 = no. 180 stage 2 (Edit / Remove a saved site; the page needs D09). 0.39.0 = fix round after C7e stage 1, Prompts no. 180 (no script change; still D08). 0.38.1 (script renamed test-door-8, same code as the final test-door-7; the page needs D08). 0.38.0 = round C7e stage 3, Prompts no. 179 (Use my location, Near me, Location at save). 0.37.0 = stage 2 (the site builder). 0.36.0 = stage 1 (the condo picker; test-door-7 part 1). 0.35.0 = small fix round after 0.34.0 (Prompts no. 177; script test-door-6). 0.34.0 = fix round after C7d stage 2 ( Danny's 0.33.0 phone test B1-B6, Prompts no. 175; script still test-door-6). 0.33.1 + test-door-6 = stage 1 (Review 0.33.0 Task R1-R9 + test fixes). 0.33.0 = round C7d stage 2 ('+ Add system', one flow from the strip / the card / the \u22ef menu, test-door-5, Prompts no. 172). 0.32.0 = stage 1 (the systems strip, one Visits row per system); 0.31.0 = phone-test fixes stage 2 (CT-28, the follow-up card); 0.30.2 = stage 1 (+ test-door-4); 0.30.1 = fix round after C7c stage 2 (Review 0.28.0 R6-R9, no script change); 0.30.0 = stage 1 (Review 0.28.0 R1-R5, R10, R11 + the script badge). 0.29.0 = C7c stage 3 (follow-ups, no script change); 0.28.0 = C7c stage 2 (the file changes, test-door-2); 0.27.0 = C7c stage 1 (different from file); 0.26.1 = urgent fix ( numbers written as text by the 0.25.0 / 0.26.0 batches hid the phone / email Lines, Prompts no. 163). 0.26.0 = fix round before C7c: Review 0.24.0 Task R1-R13 + contact names on the number's line, Prompts no. 162); test door test-door-1 unchanged. 0.25.0 = round C7b: one Visits row per call, the outbox and the save chip, Prompts no. 159; 0.24.0 = round C7a: on-file tabs, Find reads Places, pre-fill, Prompts no. 157; 0.23.0 = layout in the main app's order + fixes, Prompts no. 153; 0.22.4 = phone-test fixes, Prompts no. 152; 0.22.3 = phone-test fixes, Prompts no. 151; 0.22.2 = phone-test fixes, Prompts no. 150; 0.22.1 = fixes, Prompts no. 149; 0.22.0 = Round C4b, Prompts no. 147; 0.21.0 = Round C4a (same prompt); 0.20.0 = Round C3c stage 2, Prompts no. 145; 0.19.0 = Round C3c stage 1 (same prompt); 0.18.0 = Round C3b, Prompts no. 144; 0.17.0 = Round C3a (same prompt); 0.16.0 = Round C2b, Prompts no. 143. 0.15.0 = Round C2a (same prompt); 0.14.1 = C1 blind-test fixes, Prompts no. 141. 0.14.0 = Round C1b, Prompts no. 138. 0.13.1 = C1a fixes, Prompts no. 137. 0.13.0 = Round C1a, Prompts no. 134. 0.12.3 = small round, Prompts no. 132; 0.12.2 = fixes, Prompts no. 130. 0.12.1 = fixes, Prompts no. 125 (Q-018). Round B2 = no. 121 (0.12.0). Round B1 = no. 118 (0.11.0); round A.2 = no. 116 (0.10.2). Round A = no. 113 (0.10.0, Blueprint v0.2 stage A); round A.1 = no. 114 (0.10.1). Round 1 = no. 95, round 2 = no. 96, round 3 = no. 100, round 4 = no. 101, round 5 = no. 103, round 6 = no. 104, round 7 = no. 105, round 8 = no. 108, round 9 = no. 109. From round A on, the Brain tab 'Blueprint' is the rule book. The version lives in core/01-start.js (before 0.90.1 split: proof.js) and make.py (make.py refuses to build if they differ) and in version.json, which make.py writes.

**Files.** `index.html` (built by `python3 make.py` from the engine SOURCE parts + `core/NN-name.js` (until 0.90.1 one file `proof.js`; see the CODE MAP at the end) + `modules/`), `core/` (everything the proof adds, in 17 parts), `layout-profiles.csv` (starting copy of the four profile tabs, used when the sheet cannot be read), `test-script/Code.gs` (the TEST Apps Script), `test-proof.js` (round 1-2 desktop tests), `test-proof-r3.js` (round 3), `test-proof-r4.js` (round 4), `test-proof-r5.js` (round 5), `test-proof-r6.js` (round 6), `test-proof-r7.js` (round 7), `test-proof-r8.js` (round 8), `test-proof-r9.js` (round 9), `test-proof-r10.js` (round A: checks RA-01 to RA-22), `test-proof-r11.js` (round A.1: old-page flash), `test-proof-r12.js` (round A.2: badge, Cell widths, offline banner), `tools/convert-layout.js` (the one-time converter), `fixtures/layout-0.6.0.csv`, `layout-0.7.0.csv`, `layout-0.8.0.csv` (older tabs, for the migration tests); r4 to r10 use `test-harness.js`; r3 to r6 run the real Code.gs in Node; `tests-independent/` is the tester's own suite (read only for the builder); `version.json` (the published version, for the stale-page check), `README.md`.

**Test sheet** "PMI container proof (test)" (Drive: smart pmi > claude), shared "Anyone with the link: Viewer".

| Tab | What it holds |
|---|---|
| Layout test | Round 1 tab (not read by the page any more). Round 3 added the new column headings and an explicit Wrap yes/no on every row. Must stay the FIRST tab and must NOT get an Id column (see "Reading a tab"). |
| Layout phone / wide / android / iphone | One layout per profile. Columns: Screen, Row, Container, Stack, Cell, Weight, Type, Content, Slot, Font size, Align, Visible when, Label, **Id**, column O whose heading is the tab's own name, then (round 3, all optional) Sub label, Sub label size, Sub label place, Wrap, Pad X, Pad Y, V align, Nudge X, Nudge Y, Accent, Icon, Press style, then (round 6, all optional) Min size, Max size, Column width, Freeze, then (round 7, optional) Line height. Each tab has the badge row (Id badge, see below). |
| Tweaks | Device name, Profile, Cell id, Property, Value, Saved at. H1 "Save address", **H2 = the test web app address** (Danny pastes it once). Columns A-F are plain text. |
| Structure, Items, Fields, Profile sizes | Round A (Structure, Items), round B1 (Fields, Profile sizes; Items one row per field) and round B2 (Templates, Input style, Wheel; the Long test page): the layout shared by all profiles. Plain text: Structure F (Cell widths) and J (Templates), Items E (Recipe), G (Join sep), AE (Wheel), AF (Templates), Fields A, D, F, I, Profile sizes B. |
| Items (Round A) | Frozen copy of Round A's Items (42 rows), written once by the converter; used only when the Fields tab is missing. |

**Layout rows.** One row per cell. Screen `all` = sticky header on every page, `tray` = the drop-down Tools row (Tools button), anything else = a page (`entry`, `report`, `find`). Slot `box` = a real text box (call field `f:...` or Find box `find.*`); slot `results` = the Find list. Button actions: `set-view:<page>`, `reload-layout`, `toggle-tray`, `toggle-inspector`, `toggle-live`, `proof-profile`, `proof-save-tweaks`, `proof-clear-tweaks`, `proof-find`, `proof-cancel`. A bad row is refused with a plain line; the rest is drawn.

**Round 3 columns (how they fit).** Each is a plain value the engine already draws (engine/43-render-canvas.js, 4e-cell-accent.js); the code only checks it and puts it on the cell, the same way as Weight or Font size. A tab without the column loads exactly as 0.2.0 did (tested cell by cell against the 0.2.0 page). Bad value = the row is refused with a plain line.

| Column | Values | Engine property | Saved as a tweak |
|---|---|---|---|
| Sub label | text, 40 letters max; empty = off. The small second label drawn inside the cell (the only "cell within a cell" the engine has) | subLabel.text / enabled | subLabel |
| Sub label size | 6 to 24 (default 9) | subLabel.fontSize | subLabelSize |
| Sub label place | top-left, top-center, top-right, middle-left, middle, middle-right, bottom-left, bottom-center, bottom-right | subLabel.align + vAlign | subLabelPlace |
| Wrap | yes / no. Column missing = wrap (as 0.2.0); empty cell = cut off with "..." (Danny: every test row has an explicit yes or no) | wrap | wrap |
| Pad X, Pad Y | 0 to 40 px (engine default 10 and 4) | padX, padY | padX, padY |
| V align | top / middle / bottom | vAlign | vAlign |
| Nudge X, Nudge Y | -60 to 60 px | nudgeX, nudgeY | nudgeX, nudgeY |
| Accent | cyan, emerald, amber, purple, rose, or empty | accent | accent |
| Press style | flash, stay, busy, none (round 4; empty = the default for the button's action, see below) | pressStyle | no (tab only) |
| Min size, Max size | 6 to 48 (round 6). Empty = 6 and 48 (badge 9 and 24). Limits the Adjust bar's Size for that cell. Not a number, outside 6-48, or Min above Max = refused | minSize, maxSize | no (tab only) |
| Column width | 0.2 to 10 (round 6). The width share of that cell's whole COLUMN (container); first row of the column that has it wins; empty = 1 | container weight | no (tab only) |
| Freeze | yes / no (round 6). Whether that row's SECTION stays at the top while scrolling; first row of the section that has it wins; empty = frozen for Screen all, not frozen otherwise | row sticky | no (tab only) |
| Line height | 0.2 to 20 (round 7). The height share of that cell's LINE (stack) in its section; the first row of the line that has it wins; a different value on another cell of the same line is NOT used and a note names both tab rows; empty = 1 (a line holding the Find results keeps its old share). Section height: the heaviest line gets 50 px, the others their share (all 1 = 50 px per line, as before) | stack weight | no (tab only) |
| Icon | the engine's 13 icons: pencil, report, copy, bell, mic, help, undo, settings, fullscreen, eye, grid-borders, sun, moon (buttons only; the icon replaces the text) | icon | no (tab only) |

**Cells fill (round 4).** A typing box, a button and the results list fill their whole cell, height and width (a box or button is never under 36 px), so the cell and its content grow together when a stack, row or cell weight grows. A typing box is a "face" (the border) with the real text box inside: V align places the text up / middle / down in the face, Align places it left / centre / right. Labels keep their own V align. All of this is page CSS (make.py), no engine change.

**Text size limits (round 6; replaces the round 4 16 px floor).** Every cell draws the size the tab (or the device tweak) gives, no floor. The Adjust bar's Size stops at the cell's Min size / Max size (empty = 6 to 48; the badge 9 to 24). Known trade-off: on an iPhone a value box under 16 px makes Safari zoom in when tapped; that is now the tab's choice. The TEST script keeps its own wider check (6 to 48) and did not change.

**Button feedback (round 4).** Defined ONLY in the page CSS; the sheet only CHOOSES among these looks, it never invents one. flash = a quick brighten on press (every button, unless "none"); busy = dimmed with a working label on the button itself ("Reloading...", "Saving...", "Clearing...") until the action ends, then a short green "done" ring; stay = the engine's own active look (ctl-on) while that page or mode is on (Entry, Report, Find, Tools, Adjust, Advanced, Edit). Defaults by action: set-view, toggle-*, Adjust, Profile = stay; Reload, Save tweaks, Clear mine = busy; others = flash. The optional "Press style" column overrides one button by Id (test sample: Cancel on Find = none). A "stay" on a button that has no page or mode keeps the highlight on the last such button tapped.

**Header buttons** stay one line and the same height on every width: page CSS (make.py) gives page buttons a fixed 36 px height, no wrapping, and "..." when the text does not fit. Shorter labels and the gear icon are tab data (test tabs: "New", Tools = settings icon, Pad X 4, font 11). **Id** is the stable cell id that tweaks match on (blank = made from Screen/Row/C.S.P, which breaks if cells move, so fill it). Ids must be unique.

**Profiles.** phone (auto under 700 px wide), wide (auto otherwise), android, iphone. The Profile button in Tools cycles auto > phone > wide > android > iphone > auto; the choice is remembered on the device. A missing or empty tab falls back to "Layout phone" and the bottom line says so.

**Tweaks (per device).** Rule: a device's own tweaks beat the shared tab, on that device only. The tab is never changed by the page. Device name is made once per browser (e.g. "Android Chrome 7f3a") and remembered (a home-screen icon on iPhone has its own storage, so it gets its own name). Load order: profile tab > this device's Tweaks rows for that profile > (if a save is still waiting) this device's unsent tweaks. Matched by Id; a tweak for a missing cell or with a bad value is ignored with a plain line. Saved properties (round 3): **weight, font size, label, align, wrap, pad X, pad Y, v align, nudge X, nudge Y, accent, sub label, sub label size, sub label place** of a cell. Everything else the inspector can change (row heights, stack and container weights, adding / moving / swapping cells, row colors, cell type or action, sub label nudge) shows until Reload but is NOT saved, and the bottom line then says: "This change will not be kept after Reload (not saved by Save tweaks)." (the page compares a fingerprint of those things with the one taken at load).

**Clear mine (round 4)** redraws from the last read of the tab at once (no network), keeps the selected cell and refreshes the inspector numbers; the sheet clean-up runs in the background with a busy look on the button.

**Save tweaks** sends the full list of this device's differences from the tab for the current profile ("replace"), so undoing a change removes its row. **Clear my tweaks** removes this device's rows for the current profile. A failed save keeps the tweaks on the device (marked "not saved yet") and they are still used there. The inspector can cover the Tools row on a phone, so a Save button also shows in the bottom line whenever there are unsaved changes.

**The test script** (`test-script/Code.gs`, bound to the TEST sheet, deployed as a web app "Anyone"): it can only replace/clear rows of ONE Device name + Profile on 'Tweaks', and read one device's rows. It refuses other ops, unknown properties, bad values, values starting with = + @, more than 100 rows per save, more than 2000 rows in all, bodies over 20 KB. **Openness, said plainly:** the web app is open to anyone, and its token is in this public page, so anyone who finds both could write tweak rows to the TEST sheet. That is acceptable only because the sheet holds fake layout data; never point this script or page at a real sheet.

**Reading a tab.** Google's gviz answer (no key). Gotcha: when a tab name does not exist Google sends the FIRST tab. The page checks it got the right tab (an Id column, and no other "Layout ..." heading). Read order: live tab > last good copy on the device > `layout-profiles.csv` > copy built into the page. Tweaks: the gviz table (gives the Save address), then the script's own answer when the address is known (fresher).

**Find list (round 8, Danny's design; replaces round 2's 'results under the box').** Round 2 moved the results line right under the Find box being typed in (CSS order) and put it back only when the box lost focus; on the iPhone the keyboard can close while the box keeps focus, so the list stayed between Name and Address (Danny's 13:00 screenshot). Now the list never moves: it is the Slot `results` cell in its own line under Find / Cancel. Nothing is listed until something is typed ("Type to find"); every typed word must appear (any order); a count line ("2 matches", "50 of 120: keep typing"; at most 50 drawn) sits above a small list that scrolls inside itself. Its height comes from the results line's Line height (tabs: 6 = 300 px, about 4.3 houses); without a Line height it keeps the old 330 px place (older tabs draw as before). Find boxes have the neutral hint "Search" (labels stay Name, Address, Phone).

**Tapped box in view (round 9, Danny's rule; replaces round 8's 'always scroll it under the header', which moved the page on every tap).** When a value box gets focus the page stays exactly where it is if the box is fully visible (below the frozen header and above the keyboard, from the visual viewport). Only a box partly or fully hidden is brought just into view with a 6 px gap: down from under the header, or up from behind the keyboard (never past the header), checked again when the keyboard opens (visual viewport resize). Buttons and labels never scroll. In desktop Chrome's phone mode the browser itself also centres a focused box when the viewport is small; the iPhone does not do that for a visible box (to be confirmed by Danny). Near the bottom of the page a spacer (#proof-kbpad) gives the page room to scroll; it goes away when no box has focus. Nothing is redrawn. With an iPhone-size keyboard (390 x 664 screen, 336 px keyboard, simulated) the list shows about 0.5 house under Name, 1.3 under Address, 2.1 under Phone while typing; the full list shows once the keyboard closes. Fallback Danny accepted (not built): a strip of the top three matches right above the keyboard.

**New (round 9).** Action `new-call` (Id hdr.newcall): clears every Entry value box and the saved draft (browser storage key proof-containers.call.v1), empties the Find boxes and opens Find. When something is typed in the call, the first tap only says "Tap New again to clear this call"; a second tap within 5 s clears. Before round 9 New was `set-view:find` (it only opened Find, so old text such as 'Sa' stayed); older tabs are migrated in memory (hdr.newcall with set-view:find acts as new-call). What is typed is still kept over a reload (the draft) until New.

**Structure + Items (round A, Blueprint v0.2 stage A).** Two shared tabs describe the screen for all four profiles (decision D1):
- **Structure**: one row per Line, top to bottom. Screen (all / tray / entry / find / report ...), Section, Column (lines with the same Column sit in one side-by-side column of the Section), Line name (unique; Items point to it), Cells (1 to 12), Cell widths (one share per cell, e.g. `1 2`; empty = equal; the width belongs to the Cell, so deleting or moving an Item never moves its neighbours; Danny Q-015; the column must be formatted Plain text or Google turns `1 2` into a date), Line height (as 0.7.0), Column width (only on the FIRST line of its Column), Freeze (only on the FIRST line of its Section). A value on a later line is not used and a note names the row (Danny 19:46). Section order, Column order and Line order = row order.
- **Items**: one row per Item. Id (permanent; Tweaks attach to it), Line (a Line name), Cell (1 to Cells), then the look columns of the old tabs: Type, Content, Slot, Font size, Align, Visible when, Label, Sub label, Sub label size, Sub label place, Wrap, Pad X, Pad Y, V align, Nudge X, Nudge Y, Accent, Icon, Press style, Min size, Max size. No Screen / Row / Container / Stack / Weight / Line height / Column width / Freeze.
- A Cell with no Item is drawn empty (Id `<Line name>/<cell>`); an Item with Visible when = never also leaves its cell empty (nothing moves). Lowering Cells drops the last cells; an Item in a dropped cell is refused with a plain line.
- Read: Structure and Items are read together (all or nothing). Both found and drawable -> used; one missing or without its heading -> the old `Layout <profile>` tab, exactly as 0.9.0 (rollback = rename the Structure tab); read failed -> the newest last good copy. The footer says which: "Layout read from Structure + Items", "Layout read live from the tab ...", "Layout from the last good copy of ...".
- Last good copy: after every good read the raw Structure and Items rows are stored together in the browser (localStorage key proof-containers.bundle.v1, with the time); the old tab copy stays under its own key; when the sheet cannot be read the newer of the two is drawn.
- Bad rows (Blueprint R6): one shared formula-error check (#REF!, #N/A, #VALUE!, #NAME?, #DIV/0!, #NUM!, #NULL!, #ERROR!, Loading...) on every column of every tab, the old tabs included (the #VALUE! print bug is fixed); unknown Line name, duplicate Id, duplicate Line name, two Items in one Cell, Cell outside the line, Cells not 1 to 12, bad Line height / Cell widths / Column width / Freeze: that row alone is refused with "Structure row N" or "Items row N"; an Item on a refused Line is refused with it. The rest draws.
- Converter: `node proof-containers/tools/convert-layout.js <Layout phone.csv> <folder>` writes Structure.csv and Items.csv (every Id verbatim; Cell widths from the old Weights; rows the old page refuses, such as the deliberate Weight 0 sample row, are not copied and are listed). Run once for the test sheet (round A).

**Round A.2 (0.10.2).** (1) The version badge can never be hidden or removed by a sheet row, on the old tabs or on Structure + Items: its row is the row with the action proof-badge or the Id 'badge' (named once in the code, BADGE_ID). Visible when = never is not used, a wrong Type or Content is set back to a button with proof-badge, and each comes with a note naming the tab and row; if no badge could be drawn (row missing or refused) the default badge row is added in its own column at the right of the top section, with a note. (2) Cell widths accept only whole numbers 1 to 20 with one space between them (or one number, decimals allowed, on a 1-cell line); anything else, including what Google makes of dates, times and fractions ('2 1 2001', 'Feb 1, 2001', '1-Feb', '1:02:00', '46024', '1 1/2' = 1.5), refuses that Structure row with one hint: format the column as Plain text. (3) When the sheet cannot be read and the last good copy is drawn, the banner says 'Offline: showing the saved layout' (amber); 'Reloaded HH:MM' only after a real read. The footer lines are unchanged.

**Round B1 (0.11.0, Blueprint v0.3, BD-1 to BD-6, Q-016).** Four tabs describe the screen, shared by all profiles:
- **Fields** (meaning only, 11 columns): Field Id, Name, Short label, Aliases, Kind, Unit, Hard min, Hard max, Report wording, Scope, Notes. Field Id = letters, digits and : - _ . (60 at most), unique; a missing, bad or duplicate Field Id refuses only that row ('Fields row N'). Kind: text, number, date, choice, yesno, comment, readonly, calculated (blank = text). Scope: visit, system, house (or blank). Hard min / max are stored and checked only (the warning is B2). Report wording: blank = '{label}: {value} {unit}'; typed = a template with only {label}, {value}, {unit} (any other {word} refuses the row). The built-in field list (FIELD_FALLBACK) is used ONLY for the old Layout tabs and Round A's tabs (the one allowed second home, Q-016).
- **Items** gets Field, Recipe, Join with, Join sep and Label size. A row with a Field makes its cells from its Recipe, from its Cell to the right: pieces label (Id <Id>.label), value (the value box, Id <Id>), unit (read-only unit text, Id <Id>.unit), sub-unit (no cell: the unit in the corner of the value box), spacer (Id <Id>.spacer), report-value (the report line, Id <Id>). plus and menu are refused ('built in a later stage'). Blank Recipe: report screen = report-value; a number with a Unit = label, value, sub-unit (BD-4); else label, value. Look on a Field row (BD-6): Font size, Min size, Max size = the value box; Label size = the label (and the unit text); Align, Wrap, Pad, V align, Nudge, Accent go to every piece they fit; Type, Content, Slot are not used. Label text: Items Label, else Fields Short label, else Fields Name, then the phone's Tweak. A Recipe that needs more Cells than the Line has refuses that row. Join with + Join sep (blank = ' / ') print two Fields on one report line; each value is still stored on its own. A row without a Field is a Round A row. The value box stores what is typed, nothing more (the unit is display only).
- **Profile sizes** (9 columns): Profile, Target ('*', a Line name or an Item Id, piece Ids included), Font size, Line height, Pad X, Pad Y, Min size, Max size, Notes. Only rows for the current profile apply, in the order '*', Line, Item Id, then the phone's Tweaks. Line height needs '*' or a Line. A bad row refuses only itself ('Profile sizes row N').
- **Read:** the four tabs together (all or nothing; Profile sizes optional). No Fields tab (or no 'Field Id' heading) -> Round A: Structure + 'Items (Round A)' (the frozen backup the converter wrote; rollback = rename Fields), or Structure + Items when Items has no Field rows. No Structure -> the old Layout tab. No signal -> the newest last good copy (same key proof-containers.bundle.v1, now holding Fields, Profile sizes and which Items tab too). The footer names the tabs used.
- **Plain text (PT1):** Fields Field Id, Aliases, Unit, Report wording; Items Recipe, Join sep; Profile sizes Target (and Structure Cell widths) refuse a value that Google turned into a date, time or number (Google's answer says so) or that looks like one, with ONE hint written once in the code (PT_HINT).
- **Width tweaks (BD-2, P26):** Adjust > Width is saved under '<Line name>/<Cell>' (the Cell keeps its width when the item moves); an older width tweak saved by Item Id still applies to that item's Cell until the next Save rewrites it. Look tweaks stay keyed by Id and follow the item. A move or swap is a sheet edit (Advanced's swap is not kept after Reload, as before).
- **Converter:** tools/convert-to-b1.js (Round A Structure + Items -> Fields, Items, Structure unchanged, Profile sizes, Items (Round A)). 42 rows -> 36: the 6 Entry pairs collapse; the 3 Find boxes hold a search, not call data, and stay two rows each. It writes real numbers in every size column (BD-6).
- **No 'Layout updated' pop-up (Danny, U79):** the engine's pop-up (app/src/engine/56-version-badge-and-notice.js) is hidden by CSS (make.py) and removed by proof.js; the engine still sets the old copy aside under proof_containers_backup_v1_replaced. **Offline footer:** no 'Reloaded' when the sheet was not read; the first line says 'sheet not read (offline) HH:MM' and the last-action line says what happened.

**Round B2 (0.12.0, Blueprint v0.4, BD-3, BD-5, P21 to P24, H1 rules; Q-017 and Q-018 answered in Q&A).**
- **New columns** (read by heading name; a sheet without them draws as 0.11.0): Items Input style, Wheel, Templates; Structure Templates. Plain text: Items Wheel and Templates, Structure Templates (guarded with the one hint).
- **Input style** type (blank), wheel, both. Wheel = a range '20..250 step 1 start 120' (at most 2000 choices) or a list '16x20x1, 16x25x1, 20x20x1' (2 to 200 plain-text choices). wheel: tapping the value box opens one scroll list at the bottom of the visible screen (Cancel / Done, 5 rows of 44 px, the middle row marked); the box never opens the keyboard (readonly, inputmode none); picking fills only that box and the call (no redraw). both: a small switch in the value box (◎ wheel / ⌨ keyboard); both starts on the wheel; the last mode is kept on this phone (proof-containers.inputStyle.v1, by Field Id). Input style wheel / both without a Wheel refuses the row. Hard min / Hard max (Fields): an amber 'Outside -50..600' note inside the box; never blocks, never changes the value.
- **Visible when** always, never, when-filled, reserved. never = blank cells, the Line keeps its height (as 0.11.0). when-filled = hidden until the item has a value (or revealed); reserved = hidden until revealed (a value also shows it).
- **Templates** (BD-3): blank = every template; 'PM, Repair' = only those; '-NoCool, -Quote' = every template except those; mixing is refused. Items Templates hide one item (its cells blank, width kept); Structure Templates hide the whole Line. A Line collapses only when all its items are hidden (a Line with no items never does). The version badge and its Line can never be hidden.
- **Views** (P23): set-show:all = every Line; set-show:template (start) = the template's Lines + filled Lines + Lines revealed in this call; set-show:values = only Lines with a value (Lines that hold no field, such as titles and buttons, are not touched by the View). set-template:<name> chooses the template (set-template: alone = none). reveal-hidden and the '+N hidden' chip (top right of a Section) reveal that Section's hidden Lines for this call. View, template and reveals belong to the call: kept with it on the phone (proof-containers.callview.v1), so a Chrome reload keeps them; New clears them. The footer shows 'view ..., template ...' when the layout uses any of this.
- **In place (H1):** a hidden Line's row is display:none and its Section band is shortened by that Line's own share (the same sum the engine uses), so every other Line keeps its pixels; no renderCanvas; a box being typed in is never hidden; when Lines above a focused box hide or show, the page scrolls by the same amount. A View / Template switch waits while a value box has focus. Edit / Adjust shows everything. Only one-Column Sections collapse Lines.
- **Converter** tools/convert-to-b2.js: adds the columns, Input style 'type' on the Entry Field rows, the tray Lines Tools 4 (All, Template, Values), Tools 5 (PM, NoCool, Cond., None), Tools 6 (Long test page) and the Long test page (Screen test: a title + 45 field Lines with the wheel, list wheel, both, Templates, Structure Templates, 10 when-filled and 10 reserved samples). Entry, Find and Report unchanged.

**0.18.0 (Round C3b, Prompts no. 144; I-200; Toolbox map C3 comment-picker; main app 05b-sheet-comments.js, 37h, report.js, 07-template-report-page.js).** New tab 'Comments' (P8 terms: a test-sheet tab, read with the others on its own, kept in the last good copy): like the main app's Comments tab but with ONE header row (the Field Name; Google's reader cannot take the main app's second header row); comments stacked below; a leading '*' = a default comment. A header that matches no Field Name is noted. A Field of Kind 'comment' with a column gets a pick list (#proof-pick: comments on / off, Clear, Cancel, Done = those comments, ticked; text = the main app's sentences joined); its box is read-only ('Choose comments…'). A new call pre-fills the defaults, NOT ticked (mark 'Default'); untouched defaults do not make New ask twice. Pending (the main app's rule): an included Field that is empty, or a comment not ticked, shows '►Label: Pending' on the Report page and is left out of the copied text. The Slot report-body now draws the lines with ✕ (drop from the report = not included; the call keeps the value) and ↑ ↓ (order per call, callView.order; default Entry order); tap a Pending line = its value with Approve and Edit (Edit = Entry with the box focused, a comment opens its pick list); 'Approve all' ticks every Pending line that has a value. Copy with Pending lines = the main app's rule: first tap '1 pending: tap Copy again to copy anyway' (4 s), second tap copies without them ('Copied with 1 pending'). Test sheet: tab Comments; Fields rows 79-82 (Filter, Evaporator coil, Blower wheel, Drain, Kind comment); Entry Section 'Inspection' (Structure rows 43-47, Items rows 133-137). Converter tools/convert-to-c3b.js.
**0.22.3 (phone-test fixes, Prompts no. 151; Danny's iPhone test of 0.22.2, I-207).** (1) The box of a read-only editor field with Box lines (Input style capacitor / filter) shows its text in a plain wrapping block laid exactly over the textarea (.proof-ro-text; the textarea keeps the value and the tap, its own text is not drawn): the iPhone did not wrap the read-only textarea. Up to the Box lines rows, then it scrolls inside. Playwright's WebKit is not installed on the builder's machine: test-proof-r32.js runs the check in WebKit where it is installed (SKIPPED otherwise). (2) The view and template have their own cell: Slot 'view-line' (a sheet row; test sheet: Items 'view.line', Header 2 cell 3 beside the badge); the badge shows only the version; a sheet without that row shows the view at the start of the footer. (3) New tab 'Settings' (Setting, Value; read like Sites / Call types, kept with the last good copy): 'Customer required' = no / remind / yes (blank or missing = remind). remind: after New, Entry shows 'No customer yet · Find' in the page's flow right under the frozen top rows (sticky; it takes its own room) until the call has a customer (the Field with Find fill name); a tap opens Find. yes: New keeps the call you were on; Cancel on Find puts it back. no: as 0.22.2. Converter tools/convert-to-0223.js.
**0.22.4 (phone-test fixes, Prompts no. 152; Danny's iPhone test of 0.22.3, I-208).** (1) Cause of the one-line Capacitor box: Google's gviz gives each column ONE type (the kind most of its cells have) and sends a cell of the other kind EMPTY; the test sheet's Items AG139 (Capacitor, Box lines) was the text '3' in a column of numbers, so the page never got Box lines. The page is now immune: after the normal read, one more read per tab with every row as a header row (headers = all the rows; header rows keep their text, joined with a space) gives each column's whole text; a column that holds more than Google sent has a hidden cell between two sent ones, and a one-row read (range=R:R, headers=1) gives that row as text. Found = used, the footer says 'N text cell(s) read' and a note names tab, row and column (tip: retype it as one kind). Not found (the one-row read failed, or the cell cannot be placed) = the cell is NOT used and the footer line STARTS with '⚠ N sheet cell(s) not read (tap)'; the note names the tab, column and row (or rows a to b). If the check read itself fails, one note says so (tap Reload). Checked: Structure, Items, Fields, Profile sizes, Sites, Call types, Settings (not Comments, read as a grid). Settings 'Debug boxes' = no / yes (no by default): a grey line laid over the bottom of each multi-row, comment and editor box: box px, line px, rows asked / rows that fit, font px, TEXTAREA or INPUT, the Box lines the page got (blank = none) and Max size. (2) 'No customer yet' shows while the call needs a customer AND the Customer box is empty: typed text only hides it; only picking a customer (a Find result, or Save on New customer) ends it. (3) F11, the main app's address rule (bridge/38-house-search.js): number + direction + street name + street type (St / Street, Ave / Avenue ... Ter, Cir, Hwy, Pkwy, Trl, Way and the rest of the main app's list); exact = all equal, likely = number and name equal and the type or direction missing on one side ('1827 Oak' / '1827 Oak Street'); 'Oak Ave' is not 'Oak St'. Find lists exact, then likely (marked 'Matched: Address (likely)'), then the rest; the same-address question on Save asks for both (exact first). Test harness: opts.googleTypes answers like Google (one type per column; "'3" in a fixture = the text 3), headers=N and range=R:R answer like Google, opts.googleBlock drops chosen requests.
**0.23.0 (layout in the main app's order + fixes, Prompts no. 153; I-209, I-211).** (A) The test sheet's Entry page follows the main app's field order (notes 'App field order' = the Visits columns): Job details (Date, Call type, Problem reported, Customer Name, Address, Phone, Site, Building, System, Unit; Equipment: Condenser / Air handler / Furnace Model + Serial with the type button), Inspection (Filter size, Filter, Filter condition, Evaporator coil, Blower Wheel, Drain pan, Drain line, Pan Tabs, Primary / Auxiliary Float Switch, REME HALO, UV Light, Heat Mode), Electrical (Capacitor, its volts / amps / µF, Compressor, Outdoor Fan Motor), Startup & Refrigerant (closed fold; ambient, pressures, saturations, line temps, superheat, subcooling, discharge, approach, compression ratio), Airside (Return / Supply Dry Bulb, Wet Bulb, RH, Dew Point, ΔT), Condition & Departure (Recap, Parts used, Outcome, Next step). tools/convert-to-0230.js does it on the test copy; tools/sheet-0230.js wrote the same as ONE batch on the test sheet (old Structure / Items / Fields / Comments / Tweaks kept as hidden tabs 'undo 0.22.4 <tab>'). Field Ids and Item Ids stay, so saved calls and size tuning load into the moved lines; the one width tweak on the Tweaks tab ('Job details 3/1', the Customer label) moved with its line ('Job details 5/1'). 18 main-app lines added as plain Fields (6 comment lines with the main app's phrases on the Comments tab). Names follow the main app (Customer Name, Condenser Model, Blower Wheel, Drain pan, Dry Bulb, ΔT, Compression Ratio, Capacitor µF). (B) The Call type line is a normal line (Recipe label, value, menu; no Change button): a tap on the value or its caret opens the call-type list (Items Input style list / blank) or a wheel of the Call types tab with Use / Cancel (Input style wheel; no Wheel column needed). (C1) 'No customer yet' is repainted after the keystroke is stored (the last Backspace saw the old text) and when a box is left. (C2) An empty multi-row box shows its placeholder at the nearest one-line box's font size, in the vertical middle (CSS only while the placeholder shows and the box is not focused). (C3) Google leaves a fully blank row out of its answer but counts it as a header row: the hidden-text check asks again with that many more header rows; the hidden cell's sheet row is found by halving the gap's rows with range reads (header labels), so notes name the real row; a check that still fails says 'Not checked for text Google hides: <tab> (...)'. Test harness: a blank row is left out of Google-like answers.
**0.33.0 + test-door-5 (round C7d, Prompts no. 172, stage 2 of 2: + Add system).** (5) addSystemFlow(o) = the ONE flow (CT-23), reached from the strip's '+ Add system' (only when a place is picked), the card's 'New equipment' and the \u22ef menu's 'New equipment' (C8's photo reader will call it too): a bottom sheet (#proof-addsys) 'Additional system' / 'Replacement'; Replacement asks which system (the selected one first) and, from a line, 'Only the <piece>' or 'Whole system'; Cancel changes nothing. Additional: a new System Id (next free letter at the place) labelled 'System N', selected at once with empty lines; a value typed on the card moves there and the old system's line goes back to its file value. Replacement: the replaced slots' lines start EMPTY (no file value, no 'rated' hint, no compare) and the typed value stays. call.__sys.plan[System Id] = {kind add | replace, slots 'all' | [slot], old {slot: {id, cols}}, done {slot: new Piece Id}}; sysChanges() adds to each save of that system's row: 'newEquip' (record = the old piece, newId EQ-<visit>-<System Id>-<slot>) for a replaced slot, then 'addPiece' for every other typed line and for a new system's pieces (the reply's newId goes into plan.done; later saves only set cells in place). A plan counts as entries (the system gets its row). (7) test-door-5: 'addPiece' = a new Equipment row (Piece Id, Place / System Id / System label / Service area / Slot / Type from the piece, Status Active, Since = the call date, the typed model / serial / mfg date, ratings blank); sent again = that row's cell set in place; refused ('changed' + note) when the slot already has an Active piece. DOOR_NEED = 5. Limits: a phone-made customer (no Place Id yet) gets its systems' pieces only after its first save gave it a Place Id; the Equipment copy on the phone learns new pieces at the next Reload.

**0.32.0 (round C7d, Prompts no. 172, stage 1 of 2: the systems strip; no script change).** (1) A Slot 'systems' (Items systems.entry on a frozen 'Systems' section at the top of Entry, systems.report on a frozen 'Systems on report' section) draws one button per Active system of the picked place (label from Equipment 'System label', Service area as a sub label); the selected one is teal, a dot marks a system with entries; no place: 'System 1'. (2) Per system vs shared comes from the sheet: Fields Scope 'house' and a new Scope 'call' (f:date, f:callType, f:problem, f:site, f:building, f:unit; SCOPES accepts it) are shared, everything else is the system's own. The system on screen lives in the flat call (as before); the others wait in call.__sys.store {vals, maps (__diffs, __adds, __ok, __def, __pre, __cm, __cap, __followIds, __src), file (system, pieces, spec, records, values), equip}; sysBag() / sysUnbag() / swapTo() move them (pure: no saving, no painting); a system never opened is pre-filled from the Equipment copy (prefillSystem, split out of prefillPlace) on its first tap. call.__sys = {cur, first, order, labels, areas, store}; ensureSys() builds it for calls picked before 0.32.0 (their system = first, so their Visit Id stays). (3) rowBodies(): one Visits row per system with entries (the first system always): Visit Id = the call's for the first system, '<id>-<System Id>' for the others; the same Call token; System Id / System label per row; house file changes and a new place only on the first row; each row's Follow-up from its own lines. settleReply() finds the row's system (rowSysOf) and settles it there. (4) The Report and Copy show the selected system, with a heading line ('System 2' + service area) when the place has 2+ systems; included lines are shared by the systems. Sheet: tools/convert-to-0320.js + tools/sheet-0320.js (hidden 'undo 0.31.0 Fields / Structure / Items').

**0.31.0 (phone-test fixes, Prompts no. 169, stage 2 of 2: CT-28 + the follow-up card; no script change).** (4b) The line's \u22ef menu is the universal place for its file choices: preOptions() gives 'Typo on file' / 'New customer' (house facts) or 'New equipment' (equipment; none for a contact name) / 'Later' on every line whose value has a file value (File check alert); a phone / email line's menu also holds its contact name (nameOfLine). Chosen before or while typing, setPre() keeps it in call.__pre (a teal tag on the line, paintPreTags, '\u2713' in the menu); a difference then takes that choice at once (refreshDiff) and no card opens; Later = no decision (clears the tag, the line stays amber). Tapping \u22ef while typing never opens the card first (menuDownAt). Sheet: tools/convert-to-0310.js + tools/sheet-0310.js (Recipe + ', menu' on Customer, Address, the Mfg date lines and the 7 phone / email lines; Structure Cells 3 '3 7 1' / Cells 4 '3 3 6 1', numbers as numbers; hidden 'undo 0.30.2 Items / Structure'). (4a) the card on leaving the box stays as the safeguard. (4c) Return leaves the box (keydown Enter = blur, Entry only, not in a text area); Done and the arrows already left it (focusout). (4d) a tap on ANOTHER line's label while a box has the focus is 'leave' only (leaveTapUntil): never included, never pinned; the same line's label still toggles. (5) opening a follow-up from the list scrolls to its first open line and opens its card. (Also 0.30.2 fix: refreshDiff keeps a decision while the trimmed value stays the same.) Tests updated on purpose: r7 1c (Return now leaves the box), r37 C4b / r23 fakeCall / r24 RP (leave the box before tapping other lines' labels), r42 / r44 badge version patterns v0.3x.

**0.30.2 + test-door-4 (phone-test fixes, Prompts no. 169, stage 1 of 2; Danny's iPhone test 2026-11-25).** (1) IndexedDB: idbWrite keeps the reason (STORE.lastErr = the error's name + message, e.g. 'InvalidStateError: The database connection is closing.'; 6 s limit); a failed write reopens the database (storeReopen) and tries once more (storeRetry); IndexedDB is turned off only after 3 failed writes in a row; the database is reopened on return to the page (visible / pageshow). The banner is its own element (#proof-storewarn): it stays until tapped, a tap shows the whole reason (wrapped), a second tap closes it; the last 5 store errors stay in localStorage 'proofc-store-log'. Every write is in the browser storage too, so the outbox never depends on IndexedDB. (1b) A save waits up to 60 s for the script (a big save took the script over 20 s on Danny's test); a time-out while the phone is online = chip 'Sheet is slow, trying again (N)' + a new try in 5 s; 'Waiting for signal (N)' only when offline or the network fails. (2) test-door-4: number cells in the Automatic format ('General'; 0.#### showed '35.') in Visits, Places and Equipment; every written value trimmed (Visits, Places, Equipment, Changes). Test sheet: every 0.#### cell of Equipment / Places / Visits reset to Automatic, Equipment M14 and Changes H6 'TC-11A' (tools/sheet-0302.js, hidden 'undo 0.30.1 ...'). (3) badgeFit(): the whole 'v0.30.2 · D04' always shows: first the badge's side padding goes to 3 px, then the text shrinks (down to 8 px); refit on resize, fonts ready and for the first 10 s. (6) the page trims what it sends (Visits values, file changes, the card's On file / You entered). DOOR_NEED = 4. Harness: replyDelay (the script writes, the answer comes late). r42 B1 / B2 accept D03+.

**0.30.1 (fix round after C7c, Prompts no. 168, stage 2 of 2; Review 0.28.0 R6-R9; no script change).** (R6) rules: ruleAddress compares the city / ZIP when BOTH sides have them (S-7 'The city or ZIP differs.'); ruleName needs at least two shared words for a subset ('John' for 'John Smith' = DIFFERENT, hint 'A part of the name is missing or added.'); filtersOf reads '2x 20x25x1' / '2 pcs 20x25x1' as two (and '(2) 20x25x1' as before); yr(): a 2-digit year above this year's two digits = 19xx ('06/98' = JUN 1998); ruleTons: '036' alone or inside a model (4TTR4036L1000A) = 36,000 BTU = 3 ton; REFRIG: Opteon XL41 = R-454B; ocrKey(): only O/0, I/1 and a LOWERCASE l are look-alikes (an uppercase L is not a 1). (R7) the card belongs to the screen it opened on (cardFor.view): any other screen, a new pick (loadSite) or New closes it; the late 'leave' card is not opened after the screen or the call changed. (R8) ensureRecords(): a 0.24.0 / 0.25.x call without call.__file.pieces takes the Active pieces of its place and system; Access codes / Site notes get own / inherited parts (also patched onto 0.28.0-0.29.0 records). (R9) a call whose save carries file changes is kept (key pending.v1, up to 20) until the door answers; an answer for a call that is no longer on screen is settled on that copy (settleOn / settleAway), and a 'changed meanwhile' becomes a follow-up (followEntry: the list shows the note 'The sheet changed meanwhile: it now says ...'; the Find line counts it). The same covers New right after the close card (R7b).

**0.30.0 + test-door-3 (fix round after C7c, Prompts no. 168, stage 1 of 2; Review 0.28.0 Task R1-R5, R10, R11 + CARRY C7 row 30).** (R1) Code.gs: a New equipment whose record is the piece THIS visit made (record = newId EQ-<visit>-<slot>) updates that piece in place (old-value guarded); never 'Replaced by' itself, never a 2nd row with one Piece Id. (R2) New equipment only on a piece whose Status is Active; else 'changed' + note 'This piece is Replaced (replaced by ...)'. (R3a) page: a place's combined Access codes / Site notes keep its OWN text (records[].own) apart from the building / site parts (records[].inh, ownOf()); ownPartOf() sends only the own new parts (a building / site part, even retyped with a slip = edit distance up to a quarter, is dropped), guarded by the own old text; Code.gs adds now keep the old-value guard. (R3b) Fields Phone / Email NAME rows: File check alert, Compare as name (tools/convert-to-0300.js); the card for a contact name offers Typo on file / Later only. (R4) Code.gs addrKey_() ('123 Test St' -> '123 test', '#12' kept): a phone customer at an Address key already on Places gets THAT Place Id (one row per house); a new row gets Name = Customer and its Address key; the phone learns the returned Place Id (phone sites keep placeId; Find lists the sheet row once). (R5) Code.gs NUM_COLS: the only number columns of Places / Equipment; every other column is Plain text whatever the old cell held ('0012345', '0405' keep their zeros); noFormula_(v, num) also guards a leading '-' unless a plain negative number in a number column. (R10) Code.gs adds on Phone N compare digits (a leading 1 dropped); Email N uses the next empty Email N. (R11) Rated ODF HP is always sent as text. BADGE: 'v0.30.0 · D03' (D + two digits = test-door-N from the start ping and every save reply; remembered on the phone, key door.v1); the D part is amber when the script is older than DOOR_NEED (3), grey 'D--' before the first answer, absent without a script address; a tap says which script answers, which one is needed, and gives the raw copy link https://raw.githubusercontent.com/Platts-AC/pmi-inspection/main/proof-containers/test-script/Code.gs. Harness: getDisplayValues hides the text apostrophe (as Google does); makeScript(S, { src }) runs another door. Seven older tests (r4, r6, r7, r10a, r11, r13a, r32) read the badge's version without its ' · Dxx' part (updated on purpose); test-proof-door.js D1 now expects test-door-3.

**0.29.0 (round C7c-3, Prompts no. 164, stage 3 of 3: FOLLOW-UPS; no script change).** (1) A call closed with 'Follow up' stays on THIS phone in a list (localStorage key proof-containers.followups.v1, at most 50: Visit Id, place, customer, date, the open questions, the whole call and its view); syncFollow() keeps it up to date on every saveCall. (2) Two ways in: Tools > 'Follow-ups' (Items tools.follow, Tools 6 cell 2, action open-followups) and an amber line on Find ('1 open follow-up · tap to see', Items find.follow, Slot follow-line, Structure 'Find the customer 8'). The list (#proof-follow) shows place, date and each field (on file / entered). (3) A tap saves the call on screen first (askAtClose if it has open lines), then brings the old call back WITH its own Visit Id, so its saves update the SAME Visits row (Status stays Done, no second row). Its follow lines come back amber as 'Later' (call.__followIds keeps them marked even if retyped). (4) Settling: the card offers Typo on file / New equipment or New customer / Leave as is / Later; a file change goes to Changes with Reason 'Follow-up settled'; when none is left, the Follow-up cell is cleared and the call leaves the list. (5) Picking a place that has an open follow-up shows an amber note on Entry (#proof-follownote) before the call starts; a tap opens the list. Limits: 'Leave as is' on a follow-up writes no Changes row (test-door-2 has no 'note' change); 'New equipment' keeps the script's Reason 'New equipment'. The sheet's history of follow-ups comes in C7f. Test sheet: tools/convert-to-0290.js + tools/sheet-0290.js (one batch, hidden undo copies 'undo 0.28.0 Items / Structure', numbers as numbers).

**0.28.0 + test-door-2 (round C7c-2, Prompts no. 164, stage 2 of 3).** The card choices change the file. (1) test-script/Code.gs block FILE CHANGES (fileChanges_, tabOf_, followColor_), called inside saveVisit under the same lock and client id (the whole first answer is cached, so a lost reply gets the same answer). Each change {key, tab, record, col, old, new, reason, choice}: only Places / Equipment, only an existing record; the cell must still hold 'old' (else 'changed' + what it says now) or already hold 'new' ('already'). typo = Correction; newCust = the SAME Places row gets the new name (Danny's answer c), the old one goes to Changes; newEquip = the old piece Replaced (Until = the call date, Replaced by) and ONE new Active piece (Piece Id EQ-<visit>-<slot>; Place / System / System label / Service area / Slot / Type copied; the call's model / serial / mfg date; ratings BLANK, CT-19); add = fill a blank cell, a taken Phone N -> the next empty Phone column, Access codes / Site notes / names + ' · ' + only the new part; replace (quiet adds S-9 / S-12 / S-18) = the longer value. Every change = a Changes row (When, Who, Visit Id, Tab, Record Id, Field, Old, New, Reason). newPlace: a phone customer / no place = one Places row P-<visit> (Customer + Address needed), the Visits row gets it. The Visits Follow-up column gets one color rule (#fde68a) on first use. (2) Page: call.__file.records = where each Field's file value lives (an inherited value, e.g. a unit's address from its building, has none and is never written back); calls from 0.24.0 to 0.27.0 get their records rebuilt (ensureRecords); fileChanges() sends the choices until the door answers; settleReply() marks applied / already as done (the file snapshot takes the new value, a new piece takes over the slot and its ratings go), changed = the line is open again and the card says 'The sheet changed meanwhile: it now says ...'. (3) Equipment LRA / ODF HP / Max fuse (+ Max breaker) from Danny's tag: Compressor Save to 'Equipment.RLA, LRA', Outdoor Fan 'Equipment.ODF FLA, ODF HP', Fields rows f:maxFuse / f:maxBreaker (spec, no Item), Visits rating columns Rated LRA, Rated ODF HP, Max fuse, Max breaker after Rated filter size. specLine leaves editors alone by Compare as (dual cap, filter size). Test sheet: tools/convert-to-0280.js + sheet-0280.js (hidden 'undo 0.27.0 Equipment / Fields / Visits').

**0.27.0 (round C7c-1, Prompts no. 164, stage 1 of 3).** Different from file, no script change. (1) Fields column 'Compare as' (phone, email, address, name, model, serial, mfg date, refrigerant, metering, rating, dual cap, filter size, tonnage, unit label, equipment type, text; blank = rating when Kind is number, else text; anything else refuses the row). (2) One named function per kind (rulePhone S-1 / S-2, ruleEmail S-4, ruleAddress S-5 to S-9, ruleName S-10 to S-12, ruleModel S-13 / S-14 / S-15, ruleSerial S-15 / S-16, ruleMfg S-17 / S-18, ruleRefrigerant S-19, ruleMetering S-20, ruleRating S-21, ruleDualCap S-22, ruleFilter S-23 / S-24, ruleTons S-25, ruleUnitLabel S-26, ruleEquipType S-29, S-30 blank on file) returns same / add / diff (+ hint); CT-26: S-12 quiet add, S-14 = the card with both, S-15 = alert with the O / 0 hint, S-23 25x20x1 = 20x25x1. (3) Every Field with File check alert and a value in call.__file.values: DIFFERENT turns the line amber while typing (class proof-diffline, no pop-up); leaving the box opens #proof-diff: ON FILE | YOU ENTERED, hint, Typo on file / New equipment (Equipment fields) or New customer (Places fields) / Later / Photo (the phone's own picker, view only). File check add and quiet adds go to call.__adds. (4) The choice is kept in call.__diffs and sent with every Visits save as 'changes' (test-door-1 ignores them; stage 2 applies them). (5) Slot check-count (Items hdr.check, Header 2 cell 4): 'N to check', tap = the first open card. (6) Copy report and New ask every open one again with Leave as is / Follow up / Back (Back stops). Follow up fills the Visits 'Follow-up' column ('Field: on file X, entered Y', ' | ' between). (7) Contact name boxes keep the normal keyboard (tel only for Compare as / Find fill phone). Test sheet: tools/convert-to-0270.js + sheet-0270.js (Fields Compare as column, Items hdr.check, Structure Header 2 Cells 4; hidden 'undo 0.26.1 Fields / Items / Structure').

**0.26.1 (urgent fix, Prompts no. 163).** Cause: the 0.26.0 batch wrote Structure Cells (rows 16-22) as TEXT '3' in a column of numbers; Google's reader sends such cells empty; seven hidden cells side by side were more than the 0.22.4 recovery could place (it took one hidden cell per gap), so the 7 Lines were refused and the Phone / Email lines vanished on the phone. The 0.25.0 batch did the same on the save chip row (read anyway). (1) The recovery now halves a gap until each hidden cell has its own row, so several hidden cells in one gap are read anyway (footer tip per cell). (2) A Structure Line refused while Items sit on it shows an amber line at the top of Entry ('Some lines are missing: <Line> (<why>) ... See the notes at the bottom'), not only the footer. (3) The test harness copies Google's typing rule on EVERY tab by default (googleTypes: false only with a reason), and the converters write what the batches really wrote ("'3" = a text cell), so the tests see the same hidden cells as the sheet. (4) tools/sheet-cell.js is the one way batch tools write a cell: numbers as numberValue, text that looks like a number only as { text }. (5) Test sheet: Structure E16:E22, Items row 177 (save chip) and Items row 138 Box lines rewritten as numbers (tools/sheet-0261.js; hidden 'undo 0.26.0 Structure / Items').

**0.26.0 (fix round, Prompts no. 162; Review 0.24.0 Task R1-R13, C7 build plan CARRY, CT-27).** R1 specLine() leaves an editor's line alone (more than one rating, or a rating that is not one number: capacitor, filter size). R2 every pick (place, phone customer, New customer) first clears all file facts (Fields with Save to or Pre-fill), call.__cap and call.__equip. R4 the piece's Type (Heat pump, Furnace ...) is loaded per slot on pick. R5 call.__file gets pieces {slot: Piece Id}, placeLevel and inherited {Field Id: Place Id}; the field controls keep fileCheck. R6 a unit (#0405, Unit 0405, Apt ...) is part of the address: another unit or the building itself is not the same address; '405' finds 0405 (leading zeros ignored when matching). R7 Access codes and Site notes add up site > building > unit (deduplicated, ' · '). R8 Places Address / Address key / Floor / Access codes and Equipment Filter size / Voltage / Since / Until that Google typed as a number get a footer note (kept); Place rules rows are checked (formula errors, Kind floors / special, Site Id a site, Building Id a building, Active). R10 Places and Equipment rows keep every column (a Phone 5 travels and is searched: every 'Phone N'); capacitor ratings come from the Field's Save to order; the rating unit only from the Fields Unit column. Kept on purpose: EQUIP_TYPES (no tab until C7d), FIND_FILL_FALLBACK (old sheets), INHERIT / COMBINE (Places columns are not Fields), the Places / Equipment column lists (the order the C7 data model defines). R11 a unit is found by its building / site name and shows 'Unit 1102, Test Oceana South' when it has no customer. R12 the 11 tab reads start together. C1 today's date (YYYY-MM-DD) in each Kind date Field on the first open and on New, unless a date is there; that date alone never makes a call 'typed' or saved. C4 (CT-27) Recipe piece 'name': the contact name box on the number's line (small, grey 'name' when empty), an ordinary value box of the name Field found on the Fields tab (Save to '<tab>.<column> name'); the sheet keeps separate columns. Test sheet (one batch; hidden 'undo 0.25.0 Fields / Items / Structure'; tools/convert-to-0260.js + tools/sheet-0260.js): Fields File check, In report, Scope, Equipment, Kind number + Unit A on the amps, blank row removed; Items: name lines removed, phone / email lines 'label, name, value', Contact 1-8, call-type hint reworded; Structure: Contact 9-15 removed, 3 cells on the phone / email lines.

**0.25.0 + test-door-1 (round C7b, Prompts no. 159; C7 build plan M-8 to M-10, CT-11, CT-21).** Each call is saved as ONE Visits row (one call + one system + one tech) through the test door. (1) The door (test-script/Code.gs, the same deployment, New version) is in labeled blocks: SETTINGS, SHARED HELPERS, TWEAKS SAVER (as before), VISITS SAVER, DOORS. It refuses any spreadsheet but the test sheet (id check) and writes only Visits and Tweaks. op saveVisit, under the script lock: a client id seen in the last 6 h = the same save repeated (a lost reply) = the same row, nothing written; else the row with this Visit Id or a new row. Columns: the 20 fixed ones by heading; a Field by the header NOTE 'PMI field <Field Id>' (written the first time its heading = the Fields 'Visits column' is found, so a renamed heading keeps working), a rating by 'PMI rating <Equipment column>'; a value with no column is answered as missing (footer note), never a new column. Text cells get Plain text (serials, 0405, APR 2019 stay as typed), numbers (Kind number / calculated, ratings) a number format; a typed '=' is never a formula. Status Done stays Done; Created is kept; Last saved = ET with seconds. (2) The page makes the Visit Id (V-<yyyymmdd>-<6 letters>) and Call token (CT-...) once, on the first save (call.__visit). Each save sends the whole row: the fixed columns (Tech = Settings Tech name, else the device name; Place Id = the file's place, a phone customer PH-<id>; System Id = the file's system, else A), every Field with a Visits column, and one column per rating in the file snapshot (Rated RLA, Rated ODF FLA, Rated IDF FLA, Herm cap rated, ODF cap rated, IDF cap rated, Target SC, Rated filter size), with a new client id. (3) Outbox (saved store, key outbox.v1): the newest copy per Visit Id, sent in order, kept when the page closes; retried on signal, when the page shows again, every 30 s and on a chip tap. Saves: every 30 s when changed, Copy report (Status Done, kept Done on later edits), New (before clearing, first tap), page hidden / closed (keepalive), a tap on the chip. (4) Save chip (Items hdr.save, Header 2 cell 1, Slot save-chip): Saving… / Saved hh:mm:ss (Settings 'Save chip', {time}) / Waiting for signal (N) / Not saved: why / Saving off; never a pop-up. No address (Settings Script URL blank and no Tweaks Save address) = Saving off + footer 'Saving to the sheet is off (no script address)'. An older sheet (no Visits columns) never saves visits. (5) Test sheet, one batch (tools/convert-to-0250.js + tools/sheet-0250.js; hidden 'undo 0.24.0 Items / Settings / Visits'): Items row 184 hdr.save; Settings rows Script URL (blank), Save chip (Saved {time}), Tech name (blank); Visits header rebuilt to 148 columns: 20 fixed | house facts | equipment facts + the 8 ratings | the readings in Fields order. A walk-in typed without Find has an empty Place Id until C7c / C7e.

**0.24.0 (round C7a, Prompts no. 157; C7 build plan M-2 to M-7, CT-9 to CT-25).** Read + pre-fill; nothing is saved to the sheet yet. New test-sheet tabs (one batch, hidden 'undo 0.23.0 <tab>' copies; Plain text format except the number columns): Places (one row per house / site / building / unit / special, Parent Id up the chain, Phone 1-4 + names, Email 1-3 + names, Access codes, Site notes, Lat / Lng), Place rules (condo floors / specials; read only until C7e), Equipment (one row per piece, Status Active / Replaced / Removed, ratings), Visits (header only: fixed columns incl. Lat / Lng, then the Fields in Fields order), Changes (header only). Fields tab: 5 control columns (Pre-fill yes / spec / no, File check alert / add / none, Save to Places.<col> / Equipment.<col>[, more], Visits column, In report yes / no / ask), filled for every row; 16 new Fields (Phone 1 name to Email 3 name, Access codes, Site notes; Condenser / Air handler Mfg date) with Entry lines hidden while empty (Email 1 always shown). Sites stays the FALLBACK (used when there is no Places tab). Find lists houses, buildings (with their own street address, so '18' lists both 1805 and 1825) and visited units ('Unit Owner A', '1805 Test Ocean Dr #0405'); every phone on file matches. A pick pre-fills ONLY what the Fields tab says: Places columns (a unit / building takes Address, Access codes, Site notes, Lat / Lng from above when blank; a unit's address = building + ' #unit'), and System 1 (first System Id by label) of the ACTIVE pieces, the piece chosen by the Field's Equipment column (Outdoor / Indoor 1 / Indoor 2) or, when blank, the first piece holding that column. Ratings are SPEC (Danny b): kept in call.__file.spec, shown as small grey 'rated 10.2 A' / 'target 10 °F' beside the measured box (the main app's Show spec, 38d), never in it; the report line = 'rated 10.2 A, measured 9.8' (Settings 'Report format': Rated first / Within range / Measured first / Slash); the capacitor editor gets Herm / ODF / IDF rated µF pre-picked (an IDF tab when the air handler has one); the filter picker starts at the size on file. Readings never pre-fill. 2+ systems: 'N systems on file; System 1 loaded.' Snapshot call.__file = { place, system, systems, values, spec } for C7c. Fields 'In report' no = never in the report (Access codes, Site notes). Test harness: "'0405" = text in every answer; opts.offline.
**0.22.2 (phone-test fixes, Prompts no. 150; Danny's iPhone test I-205).** F12: the version badge has a second small line with the view and template ('Template · none', 'Values · PM'), always on screen (the top row is frozen); a new call starts in All. F13: the pin and the approved check were broken by the build (Python turned the CSS codes '\1F4CC' and '\2713' into a control character + 'F4CC' / '13', on every browser); every symbol is now an inline SVG drawing (ICON in proof.js: pin and check as CSS drawings; the comment ▾ button, ⟳ equipment, ⋯ menu, capacitor tab marks and PASS / FAIL, Report ↑ ↓ ✕, the Adjust bar ✕, the type / wheel switch). Text messages (e.g. 'Report copied ✓') keep plain text. F14: a 'Default' mark on a Box lines box has its own strip on top (the text gets padding). F15: a Box lines box always shows its rows: when its Line is too short, that Line and its Section grow by the missing pixels (fitBoxLines; starts from the engine's sizes every time, so it never adds up); iPhone's own textarea styling removed. F16: a Field's label wraps to 2 lines by default (Items Wrap blank); Wrap no = one line, Wrap yes = no limit; a word longer than the cell makes the label a little smaller (9 px at least). Test sheet: the old 'no' in Items Wrap cleared. F17: the grey placeholder follows the equipment type. F18 (test sheet): the Equipment Lines moved into Job details (sub-heading EQUIPMENT). F19: opened while the page is scrolled down, the Tools tray is pinned under the top rows (fixed, same width as the top rows) and the page stays where it was; opened at the top it opens in place as before. F20: 'Open Inspector' hidden until the page has loaded (body.proof-ready). F22: picks are numbered 1, 2, 3 in the order tapped and joined in that order. F23: the footer is one line; a tap shows all the notes; the page keeps room for it at the bottom. F21 (16 px while typing) unchanged.
**0.22.1 (fixes, Prompts no. 149; the 0.20.0 review K148, confirmed by the suite tester K150).** (1) Start: every IndexedDB step (open, read, write, read-back) has a 2.5 s limit and the whole start a 6 s cap; a stall or failure = localStorage only with the plain message, and memory keeps everything already read (bootMem: IndexedDB-only keys, the backup, writes made while starting). (2) No separate note any more: each IndexedDB record carries lsH, the fingerprint of what localStorage held after that save (the new text, or the old one when the backup write failed or was over the limit). Start: backup = lsH -> it is this page's own older backup, IndexedDB wins; backup different -> changed after (older page, hand edit), it wins. Records from 0.20-0.22 without lsH use the old note once and get lsH. (3) Two tabs (Danny's rule: the newest wins): a starting tab asks through the storage event (keys proofc-tab-ping / pong / owner, outside the saved data) whether another active tab answers within 400 ms; if one does it shows 'This page is also open in another tab.' with Continue here (claims the page, reloads); the older tab then gets the cover 'This page moved to another tab. You can close this tab.' with Use this tab, and saves nothing (lsSet refused). (4) An empty cell as null or {v:null} is '' on every tab (cellText). (5) A pin no longer writes the call's include list: a pin includes only on its own template; switching template drops it. (6) A key removed from localStorage deletes its IndexedDB record only when the record held exactly that copy and fits the backup (a cleared backup = everything comes back from IndexedDB). (7 + Danny b) Box lines boxes scroll inside (overflow auto); every editable box is 16 px from the moment it is touched until it is left (iPhone does not zoom), then the sheet's size. (8) 'Default' only on an untouched default. (9) Comments cells with a formula error are refused (footer line, counted). (10) The Comments header check looks at column A too (old one-column tab). (11) Box lines on a row with no Field = a footer note. Test harness: opts.context (same browser storage), opts.nullCells (Google's {v:null}).
**0.22.0 (Round C4b, Prompts no. 147; Toolbox map C4 field-menu, equip-cycle; main app 03-slots.js pmi.plus / pmi.menu / pmi.equip, 04-sheet-and-hooks.js openMenu, tools/fields.js equipTypes).** Three Recipe pieces are real now (each takes a cell, as unit does): plus = a '+' that opens the comment list of a comment Field (the main app shows + only there; any other Field gets an empty cell); menu = '⋯' that opens the field menu: 'Pin for future reports' / 'Unpin from future reports' (the pin of this template, as C3c), Close; equip = '⟳' on a Field with a Fields 'Equipment' value (new column: Outdoor, Indoor 1, Indoor 2): a tap cycles that slot's type through the main app's list (Outdoor: Condenser, Heat pump, Package unit, RTU, Mini-split; Indoor 1: Air handler, Coil, High wall, Cassette, Furnace; Indoor 2: Furnace, Coil, Air handler, High wall, Cassette) and every label of that slot follows: a Field Name that starts with the slot's first type ('Condenser serial') shows the type now ('Heat pump serial'), on Entry and on the Report page. The type is kept per call (call.__equip), the values per Field; New = the first types again. Test sheet: Fields column N 'Equipment' (f:outdoorModel Outdoor, rows 86-90 five new equipment Fields); Structure rows 51-56 (Section 'Equipment', Recipe 'label, equip, value, menu'); Inspection Lines get '+' (Cells 3, widths 3 6 1; Items Recipe 'label, value, plus'). Converter tools/convert-to-c4b.js.
**0.21.0 (Round C4a, Prompts no. 147; Toolbox map C4 cap-editor, filter-picker; main app tools/capacitor.js, tools/filter-size.js).** Items 'Input style' takes two more values, capacitor and filter: the value box is read-only and a tap opens that editor (chosen by the Input style only, no Field Id in code). cap-editor (#proof-cap): tabs per capacitor (HERM, ODF; + HERM / + ODF / + IDF up to 4 each; a second one of a kind numbers them 'HERM 1', 'HERM 2'), a mark on each tab (✓ within range, ✕ outside, • not measured), the result bar pinned under the tabs (measured µF, percent, PASS / FAIL / PENDING; OK range, volts and amps ranges with the bullseye), one settings line (Under load / Bench test, tolerance ±5 / 6 / 10%, details in report), per capacitor: Rated (a wheel of the main app's sizes, HERM starts at 45, ODF at 5), From volts + amps or Enter measured µF, the volts / amps / µF wheels (whole + decimal, 3 rows; volts start 340, or the bullseye; the result shows live while turning; kept only on Use), Remove; at the bottom the report preview, Cancel, Clear test, Use results. µF from volts + amps = the calc-engine rule capacitorUf (2652 x A / V). Use results: the box gets the main app's line ('Herm 45 µF rated, 44.85 µF measured (-0.3%), within range; ...'), the test is kept in the call (call.__cap by Field id) and the line goes in the report. filter-picker (#proof-filter): Width / Length (40 to 6) and Thick (5 to 1) wheels, Fractions (eighths wheels; remembered on the phone), Add another, Remove, Type instead (starts empty), Cancel, Clear, Done ('20x25x1', several joined by ', '); start = the value on the call, else the last size on this phone, else 20x20x1. Test sheet: Fields f:capTest, f:filterSizes; Entry Section 'Capacitor' (Structure rows 48-50, Items rows 138-140). Converter tools/convert-to-c4a.js.
**0.20.0 (Round C3c stage 2, Prompts no. 145; main app 34f-big-store.js).** Storage: IndexedDB (database 'proof-containers', store 'kv', one record per key {v:1, at, json}) is the main store for every key the page keeps (call, View / template state, phone customers, pins, defaults, my comments, tweaks, endpoint, device name, the last good sheet copy); an in-memory copy keeps reads synchronous. localStorage keeps a backup copy of each key while it is under the main app's limit (1.5 million characters), plus one note key proof-containers.store.meta.v1 (per key: when this page last wrote it there and a fingerprint). Start (before the first draw; at most about 2.5 s): every key is compared once: same = fine; no good record = the localStorage copy moves in (data saved by 0.18.0 / 0.19.0: the migration); different = IndexedDB wins only when the localStorage copy is this page's own older write (failed or over-limit backup), otherwise the localStorage copy wins (an older page or a hand edit wrote it later) and moves in; missing from localStorage = IndexedDB wins (backup cleared or never fit) unless the note says this page wrote it there (removed on purpose: the record goes too). Copies moved in are read back and compared before reads switch. Any failure (no IndexedDB, blocked, no answer in 2.5 s, failed write, a copy that reads back different) = localStorage only, as 0.19.0, with one plain message: "This phone's database (IndexedDB) is not working (why): saving in the browser storage only, as before." No localStorage copy is deleted. Test harness: opts.init (a script run before the page on every load).
**0.19.0 (Round C3c stage 1, Prompts no. 145; I-201, I-202; main app notes 'Comments (new layout) tab', 05b-sheet-comments.js).** (1) Pins and the phone's own default comments are kept per template: pins as {__byTpl:1, 't:<template>': [...], '': [...]} (the old flat set moves to '' = no template on first read); phone defaults in localStorage proof-containers.defaults.v1 by template, then Field id. (2) Comments tab in the main app's new layout: per-person default blocks on top (column A = the person; until sign-in this phone's name, Tools > Device name; 'everyone' when no block matches; rows below with column A blank belong to the block, several short comments are joined into one), a blank row, a row with 'Section' in column A, the Field-name row, the shared choices below. Google reads it with headers=0 (a grid). The old 0.18 one-header layout with '*' defaults is still read. Default order: this phone's 'Make default' for the template, the phone's person block, 'everyone', the old '*'. The pick list adds a box for a typed comment with 'Save to my list' (proof-containers.mycomments.v1, per Field) and 'Make default' (this template on this phone; wins over the sheet). Picks are stored as text, not position. (3) Approval: numbers need no tick; a comment value is ticked by a tap (oval face, green with a check when approved; no dot); the small ▾ button (or tapping an empty comment) opens the pick list. (4) Items column 'Box lines' (1 to 3, blank = 1): 2 or 3 makes the value box a textarea of that many rows with a smaller font (×0.86 / ×0.76). Test sheet: Comments tab rewritten in the new layout; Items column AG 'Box lines' (job.address 2, insp.drain 3). Converter tools/convert-to-c3c.js.

**0.17.0 (Round C3a, Prompts no. 144; Danny's calls I-199, I-200; main app 08-live-behavior.js, 03-slots.js, 37h, calculations.js).** (1) The fold status 'N of M filled' counts only the Lines the View / template shows. (2) A calc box can be typed over (keypad decimal); a typed value shows the main app's mark 'Manual'; the call keeps the source in call.__src (typed; a later gauge source can win); clearing the box goes back to the calculation. (3) An empty calc box shows 'Needs A + B' (the missing inputs, by Field Name), as the main app. (4) The report has no Section titles: only INCLUDED lines with a value, in Entry order. (5) Include / pin: a tap on a Field's label (the label piece, cell.proofLabelOf) = included (row tinted as the main app) / again = off; press and hold 550 ms (a move over 10 px cancels; the click after it is ignored) = pinned (pin mark; kept on this phone, key proof-containers.pins.v1), included on every new call and after Reload; a tap on a pinned label = off for this call only; hold again = unpinned. Included is per call (callView.included). Old checks changed on purpose: r22 CALC-1 no longer checks read-only; r23 includes its lines and expects no Section titles.

**0.16.0 (Round C2b, Prompts no. 143; Toolbox map round C2: report-body, copy-report).** New Slot 'report-body' (P8 terms: a listed Slot, placed by a Report-page Line; Line height counts as for the Find list): the report text built from the call with the main app's wording (app/tools/report.js reportLine, app/tools/fields.js P.text): Sections in sheet order (tray rows skipped), each with its name in capitals, then one line per Field that has a value: '►' + label + ': ' + value + unit (' ' + unit; ':1' with no space); calc values included; New customer drafts never; a blank line between Sections; nothing filled = 'Nothing in the report yet.' New Action 'copy-report': copies that text with the main app's copy (clipboard, else select-and-copy) and its messages ('Report copied ✓', 'Copy failed: select the text instead', 'Nothing in the report yet'). Test sheet Report page: 'Report 1' = title REPORT + Copy; 'Report 2' (Line height 8) = report-body. Converter tools/convert-to-c2b.js.

**0.15.0 (Round C2a, Prompts no. 143; Toolbox map round C2: fold-section, calc-engine).** New Structure column 'Fold' (P8 terms: a Structure column; open / closed / blank) on the FIRST Line of a Section (as Freeze; elsewhere = a note, a bad value = the row refused). A Fold Section uses the engine's own collapsible Section (isCollapsible, the first Line is the title bar with the arrow, hideHeaderCount), as the main app's PMI sections; a tap on the title folds / opens it (engine toggleRowCollapse, wrapped to keep the state per call in callView.folds; New = the sheet value). The title shows 'N of M filled' (Fields of the Section), painted in place (no redraw), beside the '+N hidden' chip. New Fields column 'Calc' = 'rule: f:inputA, f:inputB' with a FIXED rule list in code, ported 1:1 from the main app (app/tools/calculations.js, capacitor.js): superheat, subcooling, approach, evapTD, deltaT, deltaDP, indoorSH, indoorSC, condenserTD (a - b, 1 decimal); compressionRatio ((a + 14.7) / (b + 14.7), 2 decimals, both > 0); capacitorUf (2652 x amps / volts, 2 decimals; volts > 0, amps >= 0). A calc box is read-only, updates live as its inputs change (no redraw), blank when an input is blank or not a number; the value is kept in the call. Unknown rule, wrong input count or an input not on the Fields tab (or a calc Field) = the Fields row refused. Test sheet: Job details Fold open; new Entry Section 'Readings' (Fold closed: 10 readings + 6 calc Fields). Converter tools/convert-to-c2.js.

**0.14.1 (fixes only, Prompts no. 141; blind test K141 and Danny's F8).** (1) C1B-43: after every screen change, taps on buttons and list items are ignored for 300 ms (a double tap cannot land on the next screen); typing boxes are never blocked. (2) C1B-52: the same-address question has Cancel (draft kept); Escape and a tap outside it cancel it; it closes on any screen change or redraw. (3) The footer 'N refused' adds the refused Sites and Call types rows. (4) Plain-text refusals end with one period. (5) New Action call-type-back (sheet: ct.back): Back on the question returns to the screen Change opened it from (Entry), else to the screen with the Find list (Slot results). (6) F8: Reload also asks version.json and loads a newer version, as the badge does.

**0.14.0 (Round C1b, Prompts no. 138; study no. 133 Q2 to Q5, CT-1 to CT-8).** (1) Call types tab (fake): Call type | Template | Aliases (separated by |) | Active | Order | Notes; read with the other tabs on its own (missing tab = no question, Entry as before), kept in the last good copy with its notes; refused rows ('Call types row N'): formula error, no Call type, a type used twice, a bad Template name, Active not yes / no, Order not a number, Aliases (or Call type) that look like or were sent as a date / number (plain-text hint). Test sheet: PMI -> PM, No cool -> NoCool, Repair -> Repair, No heat -> Repair, Water leak -> Repair, Estimate -> Repair. (2) After a customer is chosen (Find tap, New customer Save, 'Already saved', F10 'Use that one') the page opens the Screen that holds the new Slot 'call-types' ('What kind of call is this?'): a 'Type to filter' box (redraws only the list) and the Active types in Order. Tapping one sets the call type (the Field with Find fill 'calltype'), its template (as set-template), View Template, and opens Entry; the footer says 'call type X'; New clears it. (3) Entry Line 'Job details 8': Call type (Kind readonly = a read-only box) + 'Change' (new Action open-call-type). Alias matching (study Q5: trailing '(...)' dropped; exact type 100, exact alias 90, word starts 70, inside the text 50) orders / filters the official list only; PMIProof.c1.matchCallType for the photo reader later. (4) Starter templates on Entry (fake Fields): problem (NoCool, Repair), filter condition (PM, wheel), drain line (PM), liquid pressure (PM, NoCool, both, PSIG), recap, outcome (wheel), next step (NoCool, Repair), parts used (Repair). (5) F9: 'New customer' is on the Find / Cancel Line (sheet rows), above the keyboard. (6) F10: Save with the same house number + street as a customer with a different name asks 'There is already a customer at <address> (<name>). Use that one?' (Use that one / Save as new; a small box over the page). Converter tools/convert-to-c1b.js; the test sheet got the same rows.

**0.13.1 (fixes only, Prompts no. 137; review K137, confirmed K138).** R1: the New customer screen is never touched by Views or Templates. R2: the Phone box uses digits only, from 3 digits on ('Type 3 or more digits'). R3: Save looks for the same name + address (St = Street, any case) on the Sites tab and the phone; if found it loads that one ('Already saved: ... (loaded it).'). R4: every typed word must start a word of its part; street words equal their short form both ways; north / south / east / west stay words. R5: exact = house number + street (unit after # / Apt / Unit / Suite, city after a comma, zip ignored), or the last 7 phone digits. R6: picking or saving a customer first clears every house-Scope Field (from the Fields tab; old tabs: the Find fill Fields), then fills them from the site (Email too). R8: the New customer screen is the Screen holding the save-new-customer button (no screen name in the code). R9: Sites Site Id / Address / Phone refused only when Google sent a date, time or number. R10: the Sites list and its refusal notes travel with the layout copy that wins (offline notes kept). R7 not a bug (left).

**0.13.0 (Round C1a, Prompts no. 134; Brain tab 'C1 design Gemini' (study no. 133), Call tool plan CT-1 to CT-8).** (1) Sites tab (fake): Site Id | Name | Address | Phone | Email | Notes | Active. Read with the four tabs but on its own; a missing tab (or Google's first-tab answer: no 'Site Id') keeps the built-in HOUSES. Kept in the last good copy. Refused rows ('Sites row N refused'): formula error, no Site Id, Site Id used twice, no Name and no Address, Active not yes / no, plain-text guard on Site Id, Address, Phone. Active no = not listed. (2) Find (study Q5, Danny 13:47 'match any box, both-match first'): each typed box is tested against its own part (Name / Address / Phone digits); a site is listed when at least one box matches; each hit shows 'Matched: Address, Name' at the right of its name line (hit height unchanged). Order: exact address or full phone, then more boxes, then Address > Phone > Name, then sheet order. St / Street, Ave / Avenue ... are the same word. (3) Find Line 'Find the customer 8': button 'New customer' (Action start-new-customer); 'No match' adds 'or tap New customer'. (4) Screen 'newcust' (sheet rows only): title + Back, Field lines Name / Address / Phone / Email, Save (save-new-customer) + Cancel (set-view:find), hint. Its value boxes fill a DRAFT (key 'new:' + Field Id), not the call. start-new-customer copies each Find box into the draft box with the same Find fill. Save needs Find fill name and address (amber 'Name and address are needed to save.'), keeps the customer on this phone (proof-containers.sites.v1), then loads it like a found house (Entry). Find lists phone customers after the sheet's ('on this phone'). (5) Fields: f:email (Scope house, Find fill email; 'email' is a Find fill word now); Customer, Address, Phone Scope house. Email is not on Entry yet (C1b). Converter step tools/convert-to-c1a.js; the test sheet got the same rows. Actions P8: start-new-customer, save-new-customer.

**0.12.3 (small round, Prompts no. 132; Danny's iPhone notes U85 and the sheet audit no. 131).** F3: the '+N hidden' chip stays reachable while typing: while its Section is on screen it slides down to just below the frozen header (and the top of what the phone shows with the keyboard up), never past its Section's bottom. Only the chip moves (no scroll, no redraw); it still acts on press without taking focus. F4: after a reveal the same chip reads 'Hide N' (the Lines this call revealed that would hide again); tapping it hides them again. Lines with a value and the box being typed in stay; other Lines keep their height (H1). RB2-09 now expects 'Hide N' after a reveal. Test sheet only: T2 Tweaks row 4 now uses the Cell key 'Job details 3/1' (the Item-Id fallback code and its test stay); T3 Items rows hdr.spacer1 / hdr.spacer2 removed (the header is identical at 360 and 390 px, check T3; the test fixtures keep them).

**0.12.2 (fixes only, Prompts no. 130; review K129 / K131 and Danny's iPhone notes).** R1: a Wheel list may hold decimals and fractions (1.5, 3/4, 1 1/2); only full dates, times and month names are refused. R2: the '+N hidden' chip shows only in Template view (Values and All show no chip, and going back to Template keeps reserved Lines hidden). R3: the chip acts on press and never takes the focus (typing goes on). R4: Sub label size, Sub label place and Wrap on a Field row are checked; a bad one refuses the whole row. R5: 'never' also drops the Field's Templates, join, wheel and unit, so the Line keeps its height and shows nothing, in every template. R6: the wheel never covers its box (a spacer gives room at the page bottom) and closes on a screen change, a redraw, New, Adjust / Advanced and a tap outside it. R7 (new Fields column 'Find fill', approved): name, address or phone; a picked house fills every Field with a Find fill, and name / address give word capitals. No column = the old fill (Customer, Address, Phone), so older sheets work as before. R8: Templates with no name (',') is refused. R9: a joined report line keeps each value's own unit ('123 PSIG / Dry'); one shared unit only when both have the same. R10: after the both switch to typing, the keypad follows the same rule as the first draw (Phone = tel). R11: a row with only a later column filled (Templates, Wheel ...) is read and refused, not skipped. R12: the tray shows the active View and template (pressed look). R13: the __proofApplyVis hook removed; r15 F7 checks behaviour. R14: a formula error keeps the cell's blank locker too. F1: in a 'both' box the unit sits left of the switch (36 px). F2: a number wheel has the highest number at the top; a list wheel stays as typed.

**0.12.1 (fixes only, Prompts no. 125, Q-018 from the Gemini blind test).** (1) BT-41: a bad Font size, Min size or Max size (or Min above Max) on a Field row refuses the whole Items row, not only the value box. (2) BT-44: a Profile sizes row with Min size above Max size is refused ('Profile sizes row N'); rows that together give one item Min above Max are not used for it (a note names the row) and the item keeps its own sizes. (3) BT-48: a cell refused while building, inside a Line that has other cells, stays as a blank locker with its width (D2 / D4); an Align that is not left, center or right refuses the row (V align was already checked). (4) BT-27: a joined report line prints only the filled values (no lone separator, no unit when empty). (5) BT-15: opening the page with no signal shows the amber 'Offline: showing the saved layout' banner, as Reload does. (6) BT-47: a Fields row with anything in any column is read (no Field Id = refused). (7) BT-23: the value box falls back to 12 like every cell (the unused 14 removed). (8) The Adjust bar's Save message may wrap to two lines instead of being cut with '...' (a wide phone font at 360 px); r4 check 7a accepts two lines at 360 px. Nothing else changed (guard G in test-proof-r15.js).

**Saved screen copy (round A.1).** The engine keeps a copy of the screen in the browser (key proof_containers_state_v1, local and session storage) and paints it before the sheet answers. Until 0.10.0 every version marked it 'proof-2', so a copy saved by 0.7.0 was painted on a reload of 0.9.0 (old badge, 'Cust...', no footer; Danny's iPhone, Gemini no. 111). Now the copy carries this version (layoutVersion 'proof-' + PROOF_VERSION, in make.py's placeholder and in proof.js, both from PROOF_VERSION): a copy from another version is set aside by the engine (key proof_containers_backup_v1_replaced) and 'Loading the layout ...' shows until the sheet answers. After every draw the page rewrites the copy (saveStateToStorage(false)), so it cannot stay stuck when the phone skips beforeunload. What lives only in that copy: the last screen as drawn, including Adjust changes not yet saved with Save tweaks; those never survived a reload anyway (every load rebuilds the screen from the sheet + saved tweaks). Saved tweaks, tweaks waiting on the phone, the Entry draft and the last good layout copies have their own keys and are not touched. The version check (version.json) now starts at load next to the first sheet read, so an old page from the browser's cache moves to the new version before it draws (Fix B). make.py also fills the engine's build stamp again (the replace was lost in a comment).

**Repaint rule (round 1, unchanged).** `renderCanvas` is never called while a text box has focus; typing repaints only the results cell. A Reload that arrives while typing waits for the box to be left. **Results above the keyboard:** while a Find box has focus, the results stack moves right under that box (CSS order only, nothing redrawn) and the page scrolls that box to the top.

**Reload button** re-reads layout and tweaks without reloading the browser page; the bottom line shows page version, profile, device, read time, rows, refused, tweaks, and the last action. Tap the bottom line to shrink it.

**Middle reset button and choice dot (round 5).** Every number control in the Adjust bar is minus | middle | plus. The middle shows the real number big and, small and grey, the change from the default ("+2", "-0.5") or "default"; it is orange when changed; a tap puts the default back. DEFAULT = what the layout tab gives that cell (the build already fills the engine default when the tab cell is empty: text size 12, align center; Width always comes from the Weight column). Value boxes show at least 16 px and their default the same way. A choice (Align, Wrap) that differs from the tab gets a small orange dot; tapping it puts the tab's choice back. A reset is an ordinary change: Save removes that tweak row, Revert undoes it. One-place switch to "show only the change": MID_STYLE = 'change' in proof.js (adds the class pb-change-only).

**Version badge as an ordinary cell (round 6; replaces round 5's pseudo-cell).** The badge is a real layout row, Id **badge**: Screen all, Row Header, its own narrow column at the right end of the top button line (Container 4, Column width 0.6), Type button, Content `proof-badge`, Font size 10, Align right. The engine draws it like any cell, so it moves with the frozen header and cannot cover other buttons. Migration: a tab without an Id badge row (every 0.5.0 tab) gets one added in memory (Font size / Align taken from an old Screen `badge` row if there is one). It cannot be hidden (Visible when other than always is refused). Adjust: a tap selects it like any cell; Size (9 to 24) and Align only; saved as ordinary tweaks (fontSize, align). Tap in Live: nothing visible when the page is current (no press look, no jump), reloads to the new version when it glows.

**Header in two lines (round 7, Danny's design; replaces round 6's badge column on the shipped tabs).** The Header section is ONE column with two lines: line 1 = Entry, Report, Reload, Tools (gear), New, Find (six equal cells, Line height 5, Pad X 2 so "Report" and "Reload" fit at 360 px at font 11); line 2 = blank cell `hdr.spacer1` | badge (Align center, Pad Y 0) | blank cell `hdr.spacer2` (three equal cells, Line height 2). Header = 70 px (50 + 20). Blank cells: Type text with empty Content: drawn with no border, box or text, but they are cells (selectable in Adjust; Danny fills them later). A 0.6.0 tab (badge in its own Container 4 with Column width) still loads unchanged. A 1:5 line ratio was tried on paper: line 2 would be 10 px, too thin for the badge text, so the tabs use 2:5.

**Two frozen sections (round 6).** The engine pins every frozen section at top 0, so two would sit on top of each other. The proof page stacks them itself after each draw (each gets top = the height of the frozen sections above it); this lives in proof.js only, the engine is unchanged.

**Stale page (round 5, replaces round 4's orange bar).** When version.json is newer the badge glows orange (calm pulse) and the message line says "A newer version is available (x): tap the badge"; a tap reloads with ?v=x. The page reloads ITSELF only when it is safe: nothing unsaved or waiting on the phone, no box or label in use, Adjust bar and inspector shut, no sheet call running; and only once per version in a browser session (an old cached page cannot loop). Checked on open, when the page is shown again, when back online and every 2 minutes. (The main PMI app checks at the same moments but never reloads by itself; it asks Reload / Not now.)

**Message line (round 5).** Every button message (Reloading..., Reloaded, Saved..., Clearing..., Label set, errors, the version note) goes to ONE line: inside the Adjust bar when it is open, otherwise a thin line pinned under the top buttons and kept on the visible screen (visualViewport), so the keyboard cannot hide it. One line; the long version stays in the bottom notes.

**Autofill fix C (round 7).** Every value box (Entry and Find) has autocomplete one-time-code and sits in its own form with autocomplete off (the form takes no space: display:contents). Enter never submits or reloads (the form returns false and Enter is stopped on value boxes); focus and caret stay. Keypads, placeholders, labels and neutral id / name are unchanged. Chosen from Danny's Android test of the ?autofill=1 page (only C showed no saved-phone bar and kept the phone keypad). On an iPhone a one-time-code box may offer text-message codes.

**Refresh page (round 7).** Tools tray, third line (tools.refresh, action refresh-page, busy look): reloads the whole page with ?v=<this version>&t=<time> (skips the browser's copy; other switches such as ?autofill dropped). With unsaved tweaks (or inspector changes, or tweaks still waiting on the phone) the first tap only says "Unsaved tweaks. Tap again to refresh anyway"; a second tap within 5 s reloads. For full-screen use where the browser has no menu.

**Save message (round 6).** "Saved: N changed, M total hh:mm", or "Saved: nothing new, M total hh:mm". N = tweaks added, changed or removed since the last read or save; M = all this device's tweaks for the profile.

**Autofill test page (round 6; round 7 adds the line "C is the chosen fix"; round 8 adds Name and Address rows A to F, F = hint "Search", neutral id / name, one-time-code in a form).** Only at the page address + `?autofill=1` (no layout read, no sheet calls). Five boxes A to E, each labelled "<letter> Phone": A = today's value box (control); B = placeholder "Type here", no phone keypad; C = autocomplete one-time-code inside a form with autocomplete off; D = read-only until tapped (restored when left); E = B + C + D. Danny reports which letters show no saved phone / address bar; no winner is applied to the real page yet.

**Autofill (round 5).** Every value box has autocomplete off, a neutral id / name (pcb- + a short code made from its Id; words like phone or address make Chrome offer saved data), autocorrect and spellcheck off, capitals only for name and address boxes. Chrome may still offer autofill; to be confirmed on Android.

**Back button (not built).** The page adds no browser history entries (switching Entry / Report / Find does not use history), so Back leaves the page. A small fix later: add one history step per page switch (history.pushState) and go to that page on popstate.

**Version badge and stale-page check (round 4).** A small badge (top right, e.g. "v0.4.0") shows the running version on every profile. On load the page fetches version.json with a time stamp (never cached); if it is newer than the running page a bar says "A newer version is available (x). Tap to reload", and the tap reloads with ?v=x&t=... so the browser cannot reuse the old copy. The page head also carries no-cache hints. A row refused for an unknown action, or a tab column the page does not know, says "this page may be out of date". Test switch: add ?pretend=0.3.0 to the address and the page acts as 0.3.0 (the badge says so), so the stale bar can be seen without publishing. Only pages from 0.4.0 on have this check; an open 0.3.0 page cannot show it.

**Phone Adjust bar (round 3).** Tools > Adjust: a bar at the bottom of the visible screen (kept above the keyboard with visualViewport). Tap a box, then ONE group at a time: Width (- / +, 0.25 steps), Size (- / +), Align (L / C / R), Wrap (on / off), Label (text box + Done), plus Revert (re-load the saved layout) and Save (the same Save tweaks). Every button is at least 44 px. Round 6: Done acts on finger LIFT (press arms it; the bar is held still from press to lift so the keyboard closing cannot move it; tester's shape: 0 of 20 taps landed on another box at 360 / 390 / 1200 px). Round 4: the other bar buttons act on PRESS (pointerdown; on phones the keyboard closing moved the bar before a release landed, so Done missed); Done commits the label, closes the box and the keyboard, goes back to the group buttons and says "Label set"; tapping the open group closes it; the bar's message is one short line ("Saved 4 tweaks 07:01"; the long one stays in the bottom line); the selected cell is kept clear of the sticky header and the bar, measured against the visible part of the screen (iPhone's visualViewport). The page scrolls so the bar never covers the selected box. While the Label box has focus only the selected cell's text is changed in place (no renderCanvas: the engine has no one-cell repaint), and the full redraw happens on Done / leaving the box. Closing the bar goes back to Live. The engine inspector stays available as Tools > Advanced and is the tool for wide screens.

**Inspector.** The engine's own inspector (not visitor mode). Tools > Advanced opens it (compact on a phone) and switches to Edit, where a tap selects a cell; closing it goes back to Live. Tool buttons (Reload, Tools, Profile, Save, Clear) still act in Edit.

**Proven on phones (round 2, Danny 2026-11-20/21):** live read, Save tweaks through the real script on Android, iPhone untouched by the Android tweak, keyboard stays up in Find with the results above it.
**Proven on the desktop (round 3, simulated Google; the real Code.gs run in Node):** test-proof.js and test-proof-r3.js (old tabs draw identically, each new column, each new tweak saved / reloaded / cleared, bad values refused by the page and by the script, header buttons one line and equal at 360 / 390 / 1200 px, the Adjust bar, the not-kept warning).
**Proven on the desktop (round 4):** test-proof-r4.js, 69 checks at 360 / 390 / 1200 px, each written first and failing on 0.3.0 (except 7b and 7c, which already passed in desktop Chromium: the phone overlap and the iPhone half-cut label could not be reproduced there).
**Proven on the desktop (round 6):** test-proof-r6.js, 94 checks at 360 / 390 / 1200 px (each written first, failing on 0.5.0), plus all earlier suites updated to the round 6 decisions (56 + 47 + 69 + 68).

**Shown but not defined by a layout row (round 6 inventory).** Everything else on screen comes from tab rows (header, Tools tray, Job fields, Find, the badge).
| Thing | What it would take to give it a row |
|---|---|
| Message line (#proof-status, incl. the "newer version" note) | A Screen all cell with a new Type "status" that the page fills; but it must float over the page above the keyboard, which a grid cell cannot do: keep it page-owned, maybe a row only for its font size / colors. |
| Adjust bar (#proof-bar) | Its own Screen "bar" tab rows (buttons as cells with actions like s+, s-, al:left). Medium: the bar must sit above the keyboard (fixed, visualViewport), so the engine would draw it in a separate fixed frame. |
| Bottom notes (#proof-notes) and its Save button | A Screen all or "notes" section with a Type "notes" cell and a proof-save-tweaks button. Small: the Save button already has an action. |
| Advanced inspector | No: it is the engine's own editor (the tool that edits rows); it stays outside the layout. |
| Engine selection outline and corner tags (Adjust / Edit) | No: editor marks, not page content. |
| Autofill test page (?autofill=1) | No: a throwaway test page; drop it once the winner is known. |

**Proven on the desktop (round 7):** test-proof-r7.js, 63 checks at 360 / 390 / 1200 px (written first; 27 failed on 0.6.0, the Enter / focus checks already passed and stay as guards), plus all earlier suites updated to the round 7 shape.

**Proven on the desktop (round 8):** test-proof-r8.js, 66 checks (360x640, 390x844, 1200 px; keyboard simulated by shrinking the viewport 300 px; written first: 32 failed on 0.7.0), plus all earlier suites updated to the round 8 shape.

**Proven on the desktop (round 9):** test-proof-r9.js, 49 checks (360x640, 390x844, 1200 px; keyboard simulated; written first: 25 failed on 0.8.0); earlier suites unchanged and passing.

**Proven on the desktop (round A):** test-proof-r10.js, 34 checks (RA-01 to RA-22 builder parts, Danny's insert-at-top note check, Cell widths), written first; earlier suites unchanged and passing.

**Proven on the desktop (round B1):** test-proof-r13.js (RB1-01 to RB1-18 and RB1-23 to RB1-27; written first: 32 failed on 0.10.2), earlier suites unchanged and passing.

**Proven on the desktop (round B2):** test-proof-r14.js (RB2-01 to RB2-10, RB2-13 to RB2-18, RB2-20, RB2-21; written before the build was finished; see the report for the count failing on 0.11.0). Files run this round: r14, r13, r10, r9, r8, r12 (the whole set is run by the separate tester).

**Proven on the desktop (0.22.3):** test-proof-r32.js (Chromium: 6 checks, 3 fail on 0.22.2; the WebKit run is skipped here) plus 23 touched files in 3 lanes. r31 F12 reads the view from its new place.
**Proven on the desktop (0.22.4):** test-proof-r33.js (11 checks; 6 fail on 0.22.3, 3b (ranking) and 1d (off by default) and UPG / G already pass there) plus 12 touched files in 3 lanes. The real Google answer to headers = all rows and range=R:R is proven only by Danny's phone test (the test sheet keeps AG139 as the text '3' for it).
**Proven on the desktop (0.23.0):** test-proof-r34.js (12 checks) plus 15 touched files in 3 lanes; the real Google answers for the blank-row retry and the range halving are proven only by Danny's phone test.
**Proven on the desktop (0.24.0):** test-proof-r35.js (16 checks) plus 16 touched files in 3 lanes.
**0.33.1 + test-door-6 (fix round after C7d, Prompts no. 175, stage 1 of 2: Review 0.33.0 Task).** R1 the test sheet: Fields Scope f:callType = call, f:filterStatus = visit (tools/sheet-0320.js wrote rows 55 / 56 = one off); every sheet tool now finds rows by their Id (sheet-cell.js rowOfId, tools/fields-ids-0331.json, tools/sheet-0331.js). R2 sysChanges(): a slot of a Replacement (whole system too) is replaced only when its line gets a model / serial / mfg date. R3 test-door-6: a new piece logs a Changes row for EVERY identity field it is made with (Model AND Serial in one save); an addPiece update in place has the old-value guard: the page sends the value it last had applied (plan.sent); 'changed' = an open line of its own (d.plan, card Keep mine / Take the sheet's / Later); a new piece's line (planLine) is never compared with the file. R4 '1 to check', the ask at Copy / New cover EVERY system (otherOpen, allOpenCount; askAtClose switches to the line's system, then back). R4 (3) defaults re-applied: NOT reproduced (applyDefaults keeps a comment the tech cleared), unchanged. R5 rowBodies(why): the first system gets a row only with entries, or as the call's only row (sharedTouched or an explicit save: chip tap, Copy, New). R6 a \u22ef choice is cleared once applied; Up / Down arrows leave the box; a tap on ANY label while a box has the focus only leaves it (0.31.0 let the same line through). R7 '+ Add system' for a phone customer too; the Add system sheet closes on every view change / pick. R8 patchQueued: the other queued rows of the call get the new Place Id; storeWake reopens the database only when it is really closed (storeAlive). R9 test-door-6: new / replacement pieces take only PIECE_IDENT columns. Also: settleOn ignores an answer for an OLDER value of a line (retyped since; the file takes the old value, the new one stays to check). The \u22ef tap's own 'leave' is recognised within 400 ms (was 1 s: a quick next edit lost its card). C3 the badge: badgeFit measures against its CELL's width and refits when the cell resizes (the 375 px clip at 10 px, reproduced). Test helpers: test-waits.js (waits for a condition; window.__proofTapReady for the 0.14.1 tap guard). DOOR_NEED = 6.

**0.35.0 (small fix round after 0.34.0, Prompts no. 177).** The Report page's 'Same on all systems' became 'Include on all systems' = ADD ONLY (sameAll: every line included on ANY system is included on every system, systems not opened yet too; nothing removed, order untouched). The '+N hidden' chip no longer goes into the systems strip (it took the system buttons' room): with a frozen strip, a Section's chip under the frozen rows shows in the header's view cell (Slot 'view-line' now holds .proof-viewtxt + a .proof-chip-pin; the view text steps aside while the chip is there). The lone 'Filter' comment line (f:inspFilter, a duplicate of Filter condition) left the test sheet everywhere (tools/convert-to-0350.js = tools/sheet-0350.js: Fields row, Items row, Structure line 'Inspection 3', Comments column, Visits column after moving its values into an empty Filter condition); the page code never named it.

**0.36.0 (round C7e stage 1, Prompts no. 179): the condo picker.** Find lists a site with buildings (by its name; only on a sheet with a 'condo-grid' Slot) as well as the buildings and units. A site picked in Find shows its buildings (skipped when it has one); a building (picked there, or in Find when it has Place rules) shows its floor grid on the sheet's 'condo' screen (Structure 'Condo 1-3', Items condo.title / condo.back (condo-back) / condo.grid (Slot condo-grid) / condo.hint (named condo.*: 'cd.title' is already Condition & Departure's)): floors top first, each unit = Prefix + floor + each Unit number (no Unit numbers: 01 .. Units per floor), the special rooms (Kind special: Lobby, Elevator room ...) in a 'Rooms' row with their floor, units on file but not on the grid in an 'On file' row. Teal = on file: it loads like any pick (its equipment too). A new unit or room is a place in waiting (call.__newUnit, Place Id 'NU-<building>-<label>'): exactly like a unit of its building (the building's address + ' #label', the site + building codes, Parent Id = the building), same call flow; its Places row is made by the door on the call's first save (newPlace Level unit / special: 'U-<visit>', Unit label, Floor, Address key = building key + ' #label', only the unit's OWN typed facts, never an Address; found again by Address key / label, so nothing doubles), then unitMade() points the call's records at it and sends nothing twice. Another pick drops the unit in waiting. A sheet with no condo screen picks as before. The test sheet got the screen, C01-B3 'Test Oceana Clubhouse' (1815), rules R04-R07 (Elevator room North 12, Pump room / Electrical room South 1, Clubhouse 1), unit C01-U1 label 404, and the Place rules number cells in the Automatic format (tools/convert-to-0360.js = tools/sheet-0360.js; undo copies 'undo 0.36.0 ...' 9980-9983).

**0.37.0 (round C7e stage 2, Prompts no. 179): the site builder.** On a sheet with a 'site-builder' Slot (screen 'newsite': Structure New site 1-3, Items ns.title / ns.back (site-back) / ns.form (Slot site-builder) / ns.save (save-site)), Find's New customer first asks 'A house, or a condo / multi-building site?'. A house = the New customer screen as before. A condo / site = one screen: the site name (from Find's Name box), site access codes, the buildings (each: name, address, floors from / to, units per floor OR its own unit numbers, prefix; + Add building / Remove; uneven buildings allowed; no floors = a building with rooms only), the special rooms (name, building, floor), and a summary 'This makes: 1 site, N buildings, M rules (units, rooms)' with each building's first and last unit. The draft lives on this phone (proof-containers.sitedraft.v1, survives a reload and Back); NOTHING is written before Save site. Save site checks first on the phone (names, house numbers, the same address twice, an address already on file = refused by name, floors / units), then sends ONE 'newSite' request (test-door-7 part 2, all or nothing, checked again there: Places site 'S-<stamp>', buildings 'S-<stamp>-B<n>' under it with Address key, Place rules 'S-<stamp>-R<n>' (floors as numbers, unit numbers as text) and one special rule per room; sent again = nothing doubled; a building address already on Places refused by name). Then the new site opens in the condo picker. Needs the script and signal; with neither, nothing is saved and the draft stays. A sheet with no builder screen asks nothing (New customer as before).

**0.38.0 (round C7e stage 3, Prompts no. 179): location.** Find's line 'Find location 1' (under the Phone line; Items find.loc use-location / find.locmenu location-menu / find.near near-me). Use my location = the phone's location -> the test script's whereAmI (test-door-7 part 3: Maps reverse geocode, parts number / street (short name) / city / state / ZIP, a cap of 100 a day per tech, nothing stored; run authorizeLocation once) -> ONLY the Find Address box: 'Street + city' (default; no house number, the part GPS gets wrong) or 'Full address' (number, street, city, state ZIP; never the country). Find's address match also takes the part before a comma ('Test Ocean Dr, Testville' finds 1805 / 1815 / 1825 Test Ocean Dr). The ⋯ menu: Street + city / Full address (kept PER TECH on this phone, proof-containers.location.v1 by the Settings 'Tech name'; switching refills from the last lookup, no new lookup) and 'Location at save…'. Near me = the phone's location (no lookup): Find sorted nearest first with miles; places with no Lat / Lng after; typing or Cancel leaves it. Location at save (Settings row 'Location at save' = the default; a per-tech switch in the ⋯ menu): 'Only when I used GPS on the call' (default: a fix from Use my location / Near me on this call, 30 min, 100 m or better, dropped by a pick of another place) / 'Silent read at save if I did not use GPS' (a read at save only when the phone already allows location: never a question on screen) / 'Off'. A save that carries a location writes the Visits Lat / Lng and (the script) fills the place's Lat / Lng ONLY when both are empty (a unit / special: its building's); never an address, never over a value.

**0.38.1 + test-door-8 (no. 179 follow-up, Danny's rule).** EVERY edit to test-script/Code.gs gets the next door number (SCRIPT_VERSION 'test-door-N' and DOOR_NEED in proof.js), even between stages of one round and even for a one-line fix, so the badge's D part always tells which copy is pasted. No. 179 broke this: test-door-7 was published 3 times (stages 1, 2, 3) under one name. test-door-8 = the final test-door-7 code, renamed.

**0.34.0 (fix round after C7d, Prompts no. 175, stage 2 of 2: Danny's 0.33.0 phone test).** B1 each system keeps its OWN report choices and report order (sysBag / sysUnbag carry callView.included for non-shared lines and callView.order); a shared house / call line has one choice for all systems; a system kept by 0.32.0-0.33.1 (no own choices) starts from the shared ones. The line's \u22ef menu has 'Include on all systems' / 'Remove from all systems' (2+ systems; includeAll, s.preView for a system not opened yet); the Report page's strip has 'Same on all systems' (sameAll: the selected system's choices and order for every system). B2 = R1 (Scope 'call' shared). B3 no 'Call type: ...' note after a pick (the Call type line and the view line show it); 'N systems on file; System 1 loaded' only on a sheet with no systems strip. B4 with a frozen systems strip, the '+N hidden' chip stays on its Section's title line; while that Section is under the frozen rows the chip shows IN the strip (.proof-chip-pin, same taps), never over a line or a button (pinChips); a sheet with no strip keeps the old pinning. B5 the strip = a sideways-scrolling list (.proof-sys-list) + an end group that never scrolls (.proof-sys-end: '+ Add system' on Entry, 'Same on all systems' on Report, the chip); the selected system is scrolled into view. B6 the test sheet (tools/convert-to-0340.js = tools/sheet-0340.js): every Entry line on ONE grid 3 | 7 | 1 (Cell widths), an empty 'spacer' in the button column of a line with no button; Phone / Email 3 | 3 | 4 | 1 (name 3 | number 4: with name 2 | number 5 the name box was ~23 px); Filter condition and Drain line are comment pickers (Kind comment, 'label, value, plus', Comments columns L / M). fitContacts(): on a Phone / Email line the name and the number shrink their text to fit (down to 10 px); the name box has less side padding. At 375 px a 10-digit number and a name of up to about 11 letters show whole; a longer name (e.g. 'Manager (fake)', 14) is still cut.

**Proven on the desktop (0.33.0):** test-proof-door5.js (4 checks; A1, A2, A4 fail on test-door-4) and test-proof-r47.js (7 checks; A1-A5 fail on 0.32.0) plus the files whose code changed (r39, r40, r42, r45 now walk the flow: Replacement > System 1 > Only the Condenser).
**Proven on the desktop (0.32.0):** test-proof-r46.js (9 checks; S1-S7 and UPG fail on 0.31.0, G passes) plus the files whose code changed (Start here rule: no full set; the suite tester runs it).
**Proven on the desktop (0.31.0):** test-proof-r45.js (9 checks; M1-M3, K1, L1, F1 fail on 0.30.2; K2 (Tab) already worked; UPG, G pass) plus every proof file in 3 lanes.
**Proven on the desktop (0.30.2):** test-proof-door4.js (3 checks of Code.gs in Node; all fail on test-door-3) and test-proof-r44.js (8 checks; I1, I2, S1, B1, T1 fail on 0.30.1) plus every proof file in 3 lanes.
**Proven on the desktop (0.30.1):** test-proof-r43.js (21 checks; R6-1, R6-2, R6-3, R6-4, R6-5, R6-5b, R6-6, R6-7, R7a, R7b, R8a, R8b, R9 fail on 0.30.0; the sanity pairs, UPG and G pass on both) plus every proof file in 3 lanes.
**Proven on the desktop (0.30.0):** test-proof-door3.js (7 checks of Code.gs in Node; all fail on test-door-2) and test-proof-r42.js (10 checks; P1-P5 and B1-B3 fail on 0.29.0) plus every proof file in 3 lanes.
**Proven on the desktop (0.29.0):** test-proof-r41.js (7 checks with the REAL Code.gs in Node; all but G fail on 0.28.0) plus every proof file in 3 lanes.
**Proven on the desktop (0.28.0):** test-proof-r40.js (10 checks with the REAL Code.gs in Node; 9 fail on 0.27.0, G passes on both) and test-proof-door2.js (12 checks of the FILE CHANGES block; fail on test-door-1) plus every proof file in 3 lanes. The real Apps Script is proven only after Danny deploys test-door-2.
**Proven on the desktop (0.27.0):** test-proof-r39.js (16 checks incl. 59 rule cases; all but UPG and G fail on 0.26.1) plus every proof file in 3 lanes.
**Proven on the desktop (0.26.1):** test-proof-r38.js (L1 fails on 0.26.0: the phone / email lines are missing) plus every proof file in 3 lanes with Google's typing rule on.
**Proven on the desktop (0.26.0):** test-proof-r37.js (27 checks; the 21 page checks fail on 0.25.0, the 6 sheet checks are on the converted tabs) plus every proof file in 3 lanes.
**Proven on the desktop (0.25.0):** test-proof-r36.js (17 checks: row once, lost reply = same row, Done kept, text / numbers, ratings, outbox in order across a closed page, chip, timer, New, UPG 0.20.0 to 0.24.0, Report as 0.24.0; all fail on 0.24.0 except G, which passes on both) and test-proof-door.js (16 checks of Code.gs alone in Node; fail on proof-test-2) plus the touched files in 3 lanes. The real Apps Script (notes, number formats, cache) is proven only after Danny deploys the New version.

**Proven on the desktop (0.22.2):** test-proof-r31.js (13 checks; on 0.22.1 nine fix checks fail; F20 cannot be shown on a desktop browser (the flash happens on the phone), UPG and G pass on both) plus the touched files in 3 lanes (see the report in Prompts K152). Changed on purpose: the shared geometry helper ignores the badge's view line and the old switch symbol; r14b RB2-09 checks the reveal reset in the Template view (a new call starts in All); r28 reads the capacitor tab marks from data-mark.

**Proven on the desktop (0.22.1):** test-proof-r30.js (14 checks: one per finding, each FAILS on 0.22.0; UPG (0.20.0 / 0.21.0 / 0.22.0 data in the same browser) and G pass on both) plus every file that saves or loads and the touched ones: r29 to r3 and test-proof.js, 30 files in 3 lanes, 576 PASS, 0 FAIL.

**Proven on the desktop (0.22.0):** test-proof-r29.js (6 checks; on 0.21.0 the 4 new checks fail, the 2 G checks (Find, Report, Long test page) pass on both) plus r28, r27, r26, r25, r24, r23, r22, r20, r18, r16, r14a, r14b, r14c, r13a, r13b, r13c, r10b, test-proof.js, r3, r7 in 3 lanes (21 files, 368 PASS, 0 FAIL).

**Proven on the desktop (0.21.0):** test-proof-r28.js (7 checks; on 0.20.0 the 5 new checks fail, the 2 G checks (Find, Report, Long test page) pass on both) plus r27, r26, r25, r24, r23, r22, r20, r18, r16, r14a, r14b, r14c, r13b, r10b, test-proof.js, r3, r7 in 3 lanes, all green.

**Proven on the desktop (0.20.0):** test-proof-r27.js (8 checks; on 0.19.0 the 6 storage checks fail, the 2 G checks pass on both) plus every file that saves or loads: r26, r25, r24, r22, r21, r20, r19, r18, r17, r16, r15, r14a, r14b, r14c, r13a, r13b, r13c, r11, r10a, r10b, r9, r5, r4, r3, test-proof.js, in 3 lanes (26 files, 542 PASS, 0 FAIL after r13a's badge check learned two-digit middle numbers).

**Proven on the desktop (0.19.0):** test-proof-r26.js (8 checks; on 0.18.0 the 6 new checks fail, the 2 G checks pass on both) plus r25 (opens the pick list with the ▾ button now), r24, r23, r22, r20, r18, r16, r14b, r13b, r10b, test-proof.js, r3, r7 in 3 lanes (312 PASS, 0 FAIL).

**Proven on the desktop (0.18.0):** test-proof-r25.js (12 checks; on 0.17.0 the CM and PD blocks throw (no pick list, no Report controls), NEW and G pass on both), plus r24, r23, r22, r21, r20, r19, r18, r14b, r16, r13b, test-proof.js, r3, r7 in 3 lanes (306 PASS, 0 FAIL). r23 / r24 read the report lines from their text now (the body has buttons).

**Proven on the desktop (0.17.0):** test-proof-r24.js (9 checks; on 0.16.0 3 PASS (unpin and G), 5 FAIL), plus r23, r22, r21, r20, r19, r18, r14b, r14c, r16, r10b, test-proof.js, r3, r7 in 3 lanes (302 PASS; r22 CALC-1 changed on purpose, then 8 PASS).

**Proven on the desktop (0.16.0):** test-proof-r23.js (7 checks; every report / copy check fails on 0.15.0 (the CP block throws: no Copy button), G passes on both), plus r22, r21, r20, r19, r18, r15, r16, test-proof.js, r3 in 3 lanes (207 PASS; r15 G needed the 0.12.0 build on disk, then 15 PASS).

**Proven on the desktop (0.15.0):** test-proof-r22.js (8 checks; the 6 fold / calc checks fail on 0.14.1, G passes on both), plus r21, r20, r19, r18, r14b, r14c, r17, r13b, r10b, test-proof.js, r3 in 3 lanes (225 PASS; r17 G needed the 0.12.2 build on disk, then 8 PASS).

**Proven on the desktop (0.14.1):** test-proof-r21.js (8 checks; all 6 fix checks fail on 0.14.0, G passes on both), plus r20, r19, r18, r8, r9, r4, test-proof.js, r3 (341 PASS) and r5, r6, r7 (225 PASS; the tap guard touches every screen change) in 3 lanes.

**Proven on the desktop (0.14.0):** test-proof-r20.js (RC1-09 to RC1-16, F9, F10, no tab, G: 15 checks; 10 failed on 0.13.1; F9 is a sheet-row fix, so it passes on 0.13.1 with the new rows; no-tab and G pass on both), plus r19, r18, r8, r9, r14b, r14c, r17, test-proof.js, r3 in 3 lanes (288 PASS).

**Proven on the desktop (0.13.1):** test-proof-r19.js (15 checks; the 10 fix checks fail on 0.13.0, the R11 gap checks and G pass on both), plus r18, r8, r9, r14b, r17, r14c, test-proof.js, r3 in 3 lanes (273 PASS).

**Proven on the desktop (0.13.0):** test-proof-r18.js (RC1-01 to RC1-08 and guard G, 16 checks; 11 failed on 0.12.3, RC1-02's no-tab check and G pass on both), plus r8, r9, test-proof.js, r3, r14c, r16, r17 in 3 lanes (269 PASS).

**Proven on the desktop (0.12.3):** test-proof-r17.js (8 checks; F3 and F4 failed on 0.12.2, T3 and G pass on both), plus r14b, r14c, r16, r10b, test-proof.js in 3 lanes (123 PASS).

**Proven on the desktop (0.12.2):** test-proof-r16.js (22 checks; 19 failed on 0.12.1, guard G passes on both), plus r14a, r14b, r14c, r13b, r10b, r8, r15, test-proof.js, r3, r4 in 3 lanes (334 PASS).

**Proven on the desktop (0.12.1):** test-proof-r15.js (15 checks; 12 failed on 0.12.0), plus r4, r12, r13, r14, test-proof.js, r3 in 3 lanes.

**Tests split by area (2026-11-22, Prompts no. 128; no page change).** test-proof-r10 became r10a / r10b, r13 became r13a / r13b / r13c, r14 became r14a / r14b / r14c; every check and its ID kept word for word; the shared start code of each family lives in test-lib-ra.js, test-lib-b1.js, test-lib-b2.js (moved, not copied). test-areas.txt names each area, its files and the proof.js parts it covers; run-lanes.sh runs all, a list or an area in 3 lanes (summary with START / DONE, a failing file rerun alone, LOAD FLAKE named).

**Not proven yet:** the bar on a real phone keyboard (iOS and Android place the keyboard differently; the test only shrinks the window), the real Google read of the new columns, the redeployed script, the autofill fix C on the real Entry / Find boxes on Danny's phone, the one-time-code box on iPhone, the Find list and box scrolling with the real iPhone keyboard, the neutral Find hints against the iPhone's saved names / addresses, the live Google read of Structure + Items, the last good copy in real airplane mode, Done on lift with a real phone keyboard, the live Google read of Fields / Profile sizes / Items (Round A), how Google sends a date or fraction in the new Plain text columns., the wheel with a real finger and the real iPhone keyboard, the in-place hiding on a real phone.

**0.39.0 (no. 180 stage 1, Danny's phone test of 0.38.1, no script change).**
- Another place on a saved call: when the call has a Visit Id (it was saved) and the tech picks a DIFFERENT place (Find, the floor grid, a new customer), the page asks 'This call is saved for unit 401. Start a new call for Elevator room?'. Start a new call = the old call is queued as it is, a new call (new Visit Id + Call token, today's date) starts at the new place; Stay on this call = nothing changes. Never a silent switch (Danny's test: one visit spread over 404, 401 and the Elevator room, and the door tied the Elevator room to 401's row because 'U-<visit>' was taken). A door answer that names a unit row with another label is said on screen.
- The unit row's values: 'on file' after the first save = what that save SENT (the body's newPlace), not what the box holds when the answer comes back; a box that differs is sent on the next save as a quiet Correction (call.__mine: this call's own text, no card). Danny's cut ')' came from that race.
- Smart unit numbers (expandNums): Units per floor N alone = 01..N; ONE entry = where the numbering starts and its style ('01' -> 01..N, '1' -> 1..N, 'A' -> A..); 2+ entries = the list as typed. The builder sends the full list to the sheet; a list that is not Units per floor long is said in the summary and asked at Save site. The grid reads old one-entry rules the same way.
- Units are shown and stored WITHOUT the rule's Prefix (Danny 2026-11-26: the building name is above the grid; '#404' in the address is the postal form and matches work orders). The Prefix stays on the rule. A unit on file typed with the prefix (N-404) still matches its cell.
- Every floor is ONE line with all its units side by side (4, 6 or 10); the numbers shrink to fit (CSS from the grid's width, then fitCondo() shrinks until nothing is cut); bigger in landscape. Rooms and 'On file' rows still wrap.
- Site builder: a draft remembers its name; another name in Find asks 'Continue the X draft, or start new for Y?'. Back from the builder = Find. 'Site saved' ONLY when the door's answer lists rows made; an answer with no rows made = the id was on the sheet already: the same site name = 'Already on the sheet' (an earlier answer was lost), another = 'Nothing was written', and the draft gets a new id (an id is never reused for other content). The phone adds only the rows made, then reads the sheet again (and keeps the new rows if the read is a little behind).
- Reload also pings the script (the D badge refreshes).
- Test sheet (one batch, undo 0.39.0 Place rules / Places / Structure hidden): Oceana like the live Site layouts (floors 2-10, 6 per floor, Prefix N- / S-; Lobby floor 1 and Elevator room floor 11 in each building; Pump room + Electrical room kept for testing); C01-U2 1102 -> 1002 floor 10; U-20261126-RKTTZU Customer 'Unit C Owner (fake)'; every section starts folded except Job details (Structure Fold).
- Known, for test-door-9: a newPlace sent again to a unit row that already exists fills nothing (an answer lost after the first save, e.g. the page closed): door-9 fills its EMPTY cells from newPlace.

**0.40.0 + test-door-9 (no. 180 stage 2).**
- Edit site (a button on the condo screen, site or building level) opens the site builder FILLED from Places + Place rules (d.edit = the site's Place Id; kept in its own key 'proof-containers.siteedit.v1', so a new site's draft is never touched; 'proof-containers.sitemode.v1' says which one the builder shows). Change the site name / codes, a building's name, address, floors, units, numbering, prefix; + Add building / room; Remove a saved building or room = 'will be removed' with Undo (Active no; a building's rooms go with it and come back with Undo). The summary lists the changes; nothing is written until Save site; Back = the site's condo screen. A building with 2+ floor rules (Paramount's floor 10) shows and changes only its first rule (said on the card).
- Save site on an edit = ONE 'editSite' request (test-door-9): all or nothing, Changes rows 'Site edited' (Old -> New), nothing ever deleted (Active no); new buildings 'S-..-B<n>' / rules 'S-..-R<n>' (or 'C01-B4'), Address key kept. The answer carries the site's Places and Place rules rows as they are now; the phone takes those (no waiting for a sheet read). Remove this site (asked first) = the site, its buildings and its rules Active no; units and visits stay.
- test-door-9 also: newSite refuses a site id already used by ANOTHER site ('taken', never 'ok' with nothing written); a unit / special whose 'U-<visit>' id is another label's row gets 'U-<visit>-2'; a unit row found again fills its EMPTY cells from the call (Changes 'Added'), never over a value.
- THE STICKY DRAFT (Danny's Test Osprey / River Palm): a saved draft was removed from localStorage only, so the phone's memory / IndexedDB copy came back in the same session. lsDrop() removes a key from all three. And no full sheet read right after Save site any more (it redrew the screen under the next tap); the rows the sheet made are added from the answer.

**0.41.0 + test-door-10 (no. 183: 'Review 0.40.0 Task' R1-R8 + Danny's 0.40.0 phone findings).**
- Units are matched alike on the page and in the script: leading zeros ('0405' = '405'), the building's rule Prefix ('N-404' = '404'), and a row set Active no is never the unit (unitNorm_ in Code.gs = condoNorm + prefix).
- A later save of the SAME visit updates the unit / room row it made itself (Changes 'Correction'); rows made by other visits only get their EMPTY cells filled. That covers a call that left the screen (New) while its first save was on its way.
- Page, the ')' fix on inherited lines too (a unit's Access codes / Site notes = the building's part + the unit's own part): on file = the own part SENT; a difference found when the answer comes back is sent at once (a follow-up save), as a quiet Correction of the own part (call.__mine, ownOnly()).
- Addresses: a place set Active no keeps no address (a removed site's street can be used again); a building's new address moves its units' / rooms' Address keys (Changes rows).
- Room floors that are not numbers ('G', 'PH', 'Roof') stay text and show as 'Floor PH'; newSite logs its Place rules rows in Changes. Clearing Floors from on a building with 2+ floor rules turns off only the first one (the one the phone shows).
- Grid: Units per floor 0 = no empty floor lines; a building ALWAYS opens the condo screen (with 'No floors for this building yet: tap Edit site to add them.'), never loads as a house.
- Edit site: the title reads 'Edit site: <site>'; Units per floor shows the list's count when the rule holds a list; a list typed into an empty Units per floor fills it; the rooms' Building list leaves out buildings marked for removal.
- GPS: a fix taken before the pick belongs to the FIRST place picked (call.__loc.place set at the pick); another place drops it. The script's 100 lookups a day per tech = a date-keyed script property (CacheService forgot after 6 h), counted only after Google Maps answered; old days' counters are cleared.
- The 'Start a new call?' ask also comes when the call has typed entries but has not been saved ('This call has entries for unit 403 (not saved yet) ...'). The call type picked is not an entry.
- AUTOSAVE: the 30 s timer never sends the box being typed in (its value from when the box was entered goes instead, and its file change waits too); leaving the box sends it at once ('left box' save), as do the chip, New / Find (they leave the box) and the app going to the background. Every letter is on the phone at once (K.call), so a page killed mid-box sends it on the next open. Changes gets ONE 'Added' with the final text.
- Test sheet: Places H14 (C01-U2 Floor) = text '10' like the other Floor cells (undo 0.41.0 Places hidden).

**0.42.0 + test-door-11 (no. 185 stage 1, round C7f: HISTORY, read only).**
- Three ways in: a 'History' button on each place line in Find (a house, a unit / room; a building = its own visits + all its units'; a site = everything under it), 'History' beside 'Edit site' on the condo screen (that building, or the whole site), and 'History' at the end of the systems strip on Entry (this place, filtered to the SELECTED system). Tapping History never picks the place.
- The History screen is sheet rows like the condo screen: Structure 'History 1-3' (Screen history), Items hist.title / hist.back (button history-back) / hist.list (Slot history) / hist.hint. Two modes in the one slot: the list (newest first; one line per visit 'date · call type · tech · system' + the follow-up if any, else the first 3 readings by their Fields short label; a system filter All / System 1 / ...) and one visit (Report = the 'Report text' the customer got; an older visit's report is rebuilt from its values with the Fields 'In report' lines and says 'Rebuilt'; Everything = every filled cell grouped Job / Customer and place / Readings and checks (Fields order) / Other). Nothing on it can be typed into or saved.
- Back from one visit = the list; Back from the list = exactly where the tech was (the screen, the scroll, the typed text, the selected system). The History place / mode is kept on the phone (a reload stays on History and looks again).
- Data: test-door-11 op 'history' (places, optional system, limit 50, at most 100): reads only the Place Id / System Id / Date / Time columns to find the rows, then each found row whole (filled cells only), newest first; a tab 'Visits (legacy)', if there is one, is read the same way and its rows come marked _legacy (shown grey, 'Legacy (read only)'). Writes nothing. The rows are passed through unchanged (numbers stay numbers on Visits) so charts later need no rework (CT-21).
- Offline: every row the phone has seen and this phone's OWN saved calls (put in at queue time) stay on the phone (proof-containers.history.v1, the newest 300, memory + localStorage + IndexedDB). With no answer History shows those, with 'Saved on this phone, as of <time>'. Online, this phone's calls not on the sheet yet show 'on this phone, not on the sheet yet'.
- 'Report text': every save now sends the system's report text (reportBody() per system row) as a fixed value; test-door-11 makes the column once at the end of Visits if missing and fills it.
- Room Floor box (new site / Edit site): the normal keyboard (G, PH, Roof), CARRY 43.
- Test sheet (undo 0.42.0 Structure / Items / Visits hidden): Structure History 1-3, Items hist.*, Visits heading 'Report text' (column EV) and 8 FAKE visits: Test House 1 (P01) System 1 x5 (2025-07-15, 2025-11-20, 2026-06-10 with the old condenser TC-99X; 2026-11-26 Repair and 2026-11-27 with TC-11A; one Follow-up), unit 404 (C01-U1) x2, unit 401 x1.

**0.43.0 (no. 185 stage 2: COMPARE + the equipment of that day; no script change).**
- Each History line has a tick box (right side). Tick up to 3 visits of ONE system (same Place Id + System Id; a 4th: 'Up to 3 visits side by side.'; another unit's / system's: 'Compare visits of one system ...'), then 'Compare N visits' (top of the list; 'Clear' empties the ticks).
- Compare = a table that fits 375 px: columns = the visits, newest first (date, call type, tech); rows = 'Equipment that day' (per slot with a replacement), the key equipment columns found on the rows (Condenser Model / Serial, Air handler Model / Serial, Furnace, Rated RLA / FLA, Target SC), the readings (Fields with a Visits column, number or calculated, in Fields order, with units) + Area temp; when none of the visits has a saved ΔT, a computed 'Delta T (return − supply)' (Return Dry Bulb − Supply Dry Bulb, or Return temp (PM) − Supply temp (PM)). A cell different from the newest visit's is amber. Back = the list with the ticks kept.
- Equipment of that day (I-215): from Equipment Since / Until of the place's pieces of that system and slot, only where the slot has had more than one piece: the piece whose dates cover the visit date (a dated piece beats an undated one; Active beats Replaced), shown as 'Condenser TC-99X (old)' or 'Condenser TC-11A (new since 2026-11-25)' on the list line, the visit's header and the top of the Compare columns. A system keeps its System Id across a replacement, so before / after visits list together.

**0.44.0 (no. 189 stage 1 = the no. 188 fix round folded in; no script change).**
- iPhone (IC-2..IC-9, Task R1 / R2): the Structure line that holds the History slot is built with an AUTO height (row.isAutoHeight), its cell top-aligned with wrapping on, and CSS lets that partition grow (overflow visible) and keeps the other lines of the History section at their own height; so the list, a visit (Report / Everything) and Compare grow with their content and the WHOLE PAGE scrolls by touch (#viewport-outer-scroller), nothing cut at the top or bottom. .proof-hist is full width (width 100%, min-width 0); list lines and readings wrap inside the card; the tick box sits inside the card; Everything values reach the right edge. No sheet row is needed for this (the page does it for any sheet).
- History LEFT the systems strip (Danny, no. 189 Q2): the top-row History button comes in 0.45.0.
- R3: no save from History (the strip tap is gone; the 30 s tick skips saveCall while History shows; window.__proofTimerTick for the tests). Test sheet: Visits V-20261127-CDHWNP Status 'Test junk' (undo 0.44.0 Visits); History shows such rows greyed 'Test junk'.
- R4: 'Equipment that day' matches the visit row's own Condenser / Air handler / Furnace Model or Serial to a piece first; Since / Until only when the row has none; a row whose model matches no piece shows no mark.
- R5: a blank report text is never sent (a saved one stays); over 49,000 characters it is cut.
- R6: History titles read Places 'Customer'.
- R7: History sends the filter's system to the script; a filter change asks again when the answer was for one system or cut; 'Showing newest N of M' when cut.
- R8: a System filter change drops the ticks of other systems. R9: Compare amber only for real differences (never a blank cell; 10.0 = 10); Delta T filled per visit when that visit has no saved ΔT.
- R10: not reproduced (the save after the sheet's reply already re-files this phone's own call under its real Place Id); r60 R10 guards it.
- PART 6: Compression Ratio = (Liquid psig + 14.7) / (Suction psig + 14.7); an older sheet's Calc 'compressionRatio: f:dischargePressure, ...' is read as the liquid pressure field (no fallback to discharge). Test sheet Fields f:compressionRatio Calc = 'compressionRatio: f:liquidPressure, f:suctionPressure' (undo 0.44.0 Fields).
- Tests: r59 (iPhone 13 390 x 844 + 375 x 667, touch swipes via Input.dispatchTouchEvent; WebKit when PROOF_BROWSER=webkit and WebKit is installed), r60 (R3-R10 + P6).

**0.45.0 (no. 189 stage 2: PART 2 + PART 3; no script change).**
- HISTORY HEADER BUTTON: sheet Item hdr.history (Line Header 2, Cell 5, button, Content 'open-history', Label 'History', Font size 11, Pad X 2, Pad Y 2, Min / Max size 6 / 48); Structure Header 2 Cells 4 -> 5, Line height 2 -> 4 (40 px, so a button fits). Header 1 as a 7th cell was tried first: at 375 px it cut 'Report', 'Reload' and 'History' to 'Rep...', so it went to the second row (Danny's Q1 fallback). Everything about it (word, place, size) is on the sheet.
- Tap with a place in the call: ask 'History of <customer from f:customer, #unit>' (this place, the SELECTED system) / 'Look up another place' / Cancel. An empty call (or a unit still waiting for its row): straight to FIND (HISTORY). Back always returns to where Danny was; nothing is saved.
- FIND (HISTORY): the same Find screen; findHist = true; the Find title (Item find.title) and the condo title (condo.title) read 'Find (history)' / 'Which unit? (history)' while it lasts (the sheet's words come back after); a teal bar on the results 'Find (history): tap a place to see its past visits. [Cancel history]'. A tap on a result opens that place's history (never a call, no 'What kind of call is this?'); a site / building opens the condo grid in history mode: a unit on file = its history (titled with its Customer and #unit), a unit not on file = 'not on file yet', nothing started. Back from History = Find (history) / the grid. The top-row Find, New, Entry (any set-view / new-call cell) and 'Cancel history' end the mode.
- Test sheet (undo 0.45.0 Structure / Items hidden): Items hdr.history (row 197); Structure Header 2 Cells 5, Line height 4.
- Tests: r61 (F1-F6 + UPG; iPhone 390 x 844 + 375 x 667 with touch swipes, inner lists swiped from inside).

**0.46.0 (no. 189 stage 3: PART 4 + PART 5; no script change).**
- VIEW CHIPS in one visit: 'Equipment & specs' / 'Readings' / 'Report' / 'Everything'. New Fields column 'History view' (specs / readings; blank = Everything only), read by name; with no such column (an older sheet): specs = a Field with an Equipment link, readings = a number / calculated Field. Test sheet Fields U 'History view' (undo 0.46.0 Fields): specs = Condenser / Air handler / Furnace Model, Serial, Mfg date, Filter size (both), Max fuse / breaker; readings = the number / calculated readings.
- USE IN THIS CALL (only while a call is open and the history is of ANOTHER place): a visit opens on 'Equipment & specs' with a tick box on each line except serial numbers (readings never); 'Tick all equipment' + 'Use in this call (N)'. The ticked values go into the call's SELECTED system: an empty box is filled (source 'history', the Different-from-file check runs as for typed text), the same value is left, a DIFFERENT value is never overwritten silently: a question shows both ('Keep the call's' / 'Use the ticked ones'). Each filled box gets a small amber tag 'from #404, 2026-09-01' on Entry (call.__from, per system; gone once the value changes; never in the report). 'Undo' in the bar for 10 s puts every box back (and drops the tags). Nothing is saved from History; the call saves when back on Entry.
- Tests: r62 (U1-U6; iPhone 390 x 844 + 375 x 667 swipes).

**0.47.0 + test-door-12 (no. 192 stage 1: PARTS A, D, E, F).**
- PART A (Task R1): ONE guard inside saveCall: histQuiet() = History shows, or Find (history) / the grid in history mode shows; then NOTHING is saved (the 30 s tick, page hidden / closed, the chip, a follow-up save all go through saveCall). test-door-12: saveVisit keeps a row whose Status is 'Test junk' like 'Done' (an older phone can never turn it back). A 'Test junk' visit is greyed and has no Compare tick box. Test sheet Visits K25 (V-20261127-CDHWNP) 'Test junk' again (undo 0.47.0 Visits).
- PART D (Task R3, CARRY 45): pinChips no longer copies the chip into the header's view cell: the chip stays on its Section's title and scrolls away with it (hidden under the frozen header; it never slides down over the lines). Settings 'Reveal chip' = On / Off (blank = On): Off = no '+N hidden' / 'Hide N' chip anywhere. Test sheet: Settings row 9 'Reveal chip' Off; Structure Header 2 Cell widths '2 3 3 1 2' (the badge cell wider, so 'v0.47.0 · D12' stays whole at 375 px on WebKit fonts).
- PART E: Compare 'Equipment that day' no longer amber on every cell (only td.diff); the Compare title names the system once; history mode: no 'Edit site' on the grid, the grid's hint reads 'Tap a unit to see its past visits. Grey = not on file (no visits).', 'New customer' hidden in Find (history) (class proof-fh-hide), the bar 'Find (history). Tap a place to see its past visits.'; the mode also ends on New customer / Follow-ups; the 'Used ...' message is short ('Used 2 in System 2.'); this phone's own call is kept in the history copy even with no Place Id yet and gets the real one when the reply comes (Task R7).
- PART F: tray button tools.tplpm Label 'PMI' (action still set-template:PM); test-sheet Places phones 772-555-01xx (10 digits, fake).
- Tests: door12, r63 (A1, A2, D1, D2, E1-E3, F1, P1 x2); test-touch.js = the one swipe for Chromium (CDP touch) and WebKit (the same scroll, never mouse.wheel), used by r59 / r61 / r62 / r63; r49 B4 and r50 A2 now check the chip never enters the header.

**0.48.0 (no. 192 stage 2: PARTS B, C; no script change, no sheet change).**
- Use in this call: the ticks show when the OPENED visit's Place Id is not the call's (a new unit NU-... counts as a call; a building's history holds the call's own unit, so the old 'places' check is only the fallback). Planned first, changed only when a button is picked: closing the clash question changes nothing. Undo (10 s) remembers the system and the old sources: on another system it says 'Switch back to System N to undo' and writes nothing. Values brought in are not ticked for the report.
- Ratings: Equipment & specs lists the visit's Visits rating columns (RATING_HEAD: Rated RLA, Rated ODF FLA, Rated IDF FLA, Rated LRA, Rated ODF HP, Herm / ODF / IDF cap rated, Target SC, Rated filter size, Max fuse, Max breaker) under 'Ratings'. A rating whose column belongs to a Field with Pre-fill spec gets a tick; used, it goes into call.__file.spec of the selected system ('rated 7.4 A' beside the measured box, saved to the Visits Rated column), never into the box. A different rating already there = the clash question. No place from the sheet = 'Ratings need a place from the sheet.'
- The tag stays short ('from #404, 2026-09-01'); __from now also keeps vid, place, where (site · building · #unit), date, call type, tech. Tapping the tag = a card 'From ... · date · type · tech' with 'Open that visit' (History on that visit, report view, no tick boxes; hist.only: Back = straight back to Entry) and 'Close'. An older tag (no facts) gets Close only.
- Fields 'History view': a word other than specs / readings / blank = a footer note, read as blank. Everything: Job / Customer and place / Equipment (the specs Fields, the rating columns, any model / serial / mfg column) / Readings and checks / Other.
- Tests: r64 (B1-B6, C1-C3, P1 x2, UPG; fails on 0.47.0: 10 of 11).

**0.49.0 (no. 195 stage 1: Review 0.48.0 R1-R4, PARTS M, F, D; no script, no sheet change).**
- R1: openHistory / startFindHist first call saveBeforeHist() (blur + saveCall('left box') while the Entry still shows), so an edit still in its box is never lost; History itself still never saves. proof-cancel and goView to any screen but find / grid / History end history mode. A tap on the save chip while histQuiet() says 'History is read only'.
- R2: no rating tick boxes (and a note) when the call has no place from the sheet (no call.__file); a rating brought in is written to call.__from with rate: <col> (tag + card like a value, checked against call.__file.spec); sysHasEntries() counts it, so that system's row saves.
- R3: hist.mode 'one' with the visit not loaded yet = 'Looking up the visit...' (then the visit), not the list; not on the sheet / no signal = a plain line.
- PART M (CARRY 47): tagLine() = 'DATE · <prefix><unit> <building name>' (prefix = the building's floors rule Prefix without its trailing '-'; no building name = the site's), a house = 'DATE · <place name>'; a 0.46 / 0.47 tag's text is turned the same way. The tag is NOT tappable (pointer-events none). The card is in the line's ⋯ menu ('Brought in' + 'Open that visit'); that ⋯ is yellow (proof-fb-from). A line with no ⋯ but a 'spacer' piece in its Recipe gets one there while it holds a brought-in value (new Field slot f-spacer, empty otherwise). A line with neither shows the tag only: add 'menu' or 'spacer' to its Recipe to reach the card.
- PART F: the badge (version) is green when version.json says it is current (class cur), amber glow when older (stale); the D part green when the script is current, amber when older, grey before it answers.
- PART D: press and hold (520 ms) any button = a bubble (#proof-hold) with its name (the Item's Label, else the action's plain name); the click after the hold is swallowed; buttons have no select / callout menu.
- Tests: r65 (R1a, R1b, R1c, R2a, R2b, R3, M1, M2, F1, D1, P1 x2, UPG); r63 A1 now expects the Entry edit saved at the switch.

**0.50.0 (no. 195 stage 2: PARTS A, B, C, E, L; no script change).**
- PART A: a new tab 'Icons' (Name | SVG text | Notes), read with the layout (gviz, like the other tabs) and kept in the saved copy (K.bundle .icons). Items 'Icon' may name a built-in icon (pencil, report, copy, bell, mic, help, undo, settings, fullscreen, eye, grid-borders, sun, moon) or any Icons-tab Name (letters, digits, - _); a tab icon with a built-in name wins while the tab is read. The engine draws built-in icons; paintIcons() draws tab icons after each render (cell.icon 'proof-sheet' so the engine draws no words). No tab / no such icon = the built-in one, else the Label shows. cleanSvg(): one <svg> up to 20000 letters, no script / foreignObject / a / animate, no on* attributes, no outside href / src, no url() styles. A bad Icons row = a footer note.
- PART B: Items Type 'picture' (Slot picture): Content = a small SVG (cleaned) or a picture link: a Drive file link becomes https://drive.google.com/thumbnail?id=<id>&sz=w600 (the file must be shared 'Anyone with the link'; the phone's browser keeps it after the first view), any other https link as is. The picture fits its cell (height of the Line, Align from Align). Neither = the row is refused.
- PART C: the lightning bolt is an ordinary Items row (Type button, Content toggle-live, Icon bolt); in edit mode a tap on its cell still switches back (the engine runs control actions on select).
- PART E: Content toggle-theme (the engine's toggleEngineTheme, kept in localStorage cb_layout_engine_theme): its icon = sun in dark, moon in light (tab icons when there). Light rules added for Find hits, History cards, the ⋯ menu, questions and the Find (history) bar.
- PART L: Visible when 'history' = the item shows only while History shows; a Line holding only such items folds away elsewhere (visPlan). New action hist-copy ('Copy visit': the open visit's report text; no visit open = 'Open a visit first').
- Fixed: the Fields column 'History view' was missing from the known-columns list (the footer said 'This page may be out of date').
- Test sheet: tab Icons (7 test icons), Header 1 = logo + Entry, Report, Reload, Tools, New, Find + bolt + theme (Cells 9, widths '3 4 4 2 2 2 2 2 2'), Reload / New / Find / History icon only, new Line Header 3 with 'Copy visit' (Visible when history). Fixture: tools/convert-to-0500.js, S50.
- Tests: r66 (A1-A3, B1, C1, E1, L1, P1 x2, UPG; fails on 0.49.0: 10 of 10); r3 (an Icon name that is not a name, 'rocket!', is still refused).

**0.51.0 (no. 195 stage 3: PARTS G, H, I, J, K; no script change).**
- PART G: Settings 'Section gear' On / Off (blank = On): a small gear (paintGears) at the right of each Entry Section whose first line is a title only (no Field, slot or button there; never over a line's own buttons). Its menu (#proof-gmenu): Text size - / + (every cell of the Section, within its Min / Max size), Label width - / + (the label pieces' weight 1-20), Value width - / + (the value boxes' weight), 'One item...' (today's Adjust), 'Back to the sheet' (the Section's fontSize / weight from base). The changes are ordinary tweaks (changedFrom: Save tweaks keeps them). The fold's 'N of M filled' moves left of the gear; a tap on the gear never folds the Section.
- PART H: Structure column 'Widths like' = take another Line's Cell widths (same Cells count; a Line with its own Cell widths keeps them; a missing Line or other Cells = a footer note). The gear's widths = this phone.
- PART I: Settings 'Placeholder lightness' 0-100 (steps of 10, blank = 50); CSS var --ph-a = 1 - L / 100 x 0.9 on the value boxes' placeholder; the tray's ph-minus / ph-plus step it by 10 on this phone (localStorage proof-containers.phlight.v1, wins over the sheet).
- PART J: Fields column 'Fit text' (yes): fitOne() shrinks the value (0.5 px steps, down to the Item's Min size) until it is whole; never while the box is typed in (16 px then); after leaving the box and after each draw.
- PART K: Settings 'Find card main' / 'Find card lines' = Places columns (with the inherited building / site values), 'History card lines' = Visits columns (Field short names; a follow-up still first). Blank = as before.
- Test sheet: Settings rows 10-14; Structure 'Widths like' (Contact 1-6 = Job details 7, the same widths), Line Tools 7 (Placeholder lightness - / +); Fields 'Fit text' yes on Customer Name, Address. Fixture tools/convert-to-0510.js, S51.
- Tests: r67 (G1, G3, G2, H1, I1, J1, K1, K2, P1 x2, UPG; fails on 0.50.0: 9 of 10, G2 passes there as there is no gear at all).

## 1.41.0: SCAN SAFETY, stage 2 (Smart PMI Prompts no. 374 B, F, G), released 2026-12-21
- G1 (Danny 06:46: 'I'd rather just have the RLA there. LRA should be in the inrush field'): the Compressor box no longer repeats a rating another box SHOWS
  (Fields Save to 'show: Equipment.LRA' on the Inrush box): it says 'rated 23.7 A'. The LRA is still read, saved to Equipment.LRA and shown beside Inrush.
  No sheet change, no Setting: the live rows already say it. A sheet with no box that shows the LRA keeps 'rated .. · LRA ..'.
- G2: the Inrush box showed no LRA on Danny's call because a 'show:' box read only the piece ON FILE; a rating scanned on THIS call is shown too.
- G3 INVERTER: a tag line whose label / printed words hold Settings 'Scan inverter words' (mrc, max rated current, maximum rated current) never takes the LRA
  column. With an MRC column on the sheet (Fields f:compressor Save to 'Equipment.RLA, LRA, MRC', Equipment column MRC, f:compInrush 'show: Equipment.LRA, MRC')
  it is saved as MRC and the Inrush box says 'inverter: no LRA (MRC 35.0)' (Labels spec.inverter). Without the column the line has no box.
- F: Settings 'Library never fills' (start: heat kit): what was installed in THIS unit never comes from a library row. Capacity (tons), the HEAT PACKAGE
  sticker and the thermostat are sheet rows (tested); the thermostat is two visit Fields: a Thermostat PIECE would need a 4th Equipment slot (not built).
- B: already so since 0.95.1 (tag photo against screenshot, another value = both unticked 'two values: pick one'); now a test guards it.
- CODE-ONLY: 'MRC' in the Equipment tab's known columns list (the page checks Save to against that list).
- Tests: test-proof-safety2.js G1-G3, B1, F1.

## 1.40.0: SCAN SAFETY, stage 1 (Smart PMI Prompts no. 374 A, C, D, E; Danny's field test 2026-12-21), released 2026-12-21
- WHY: a Carrier FE5 air handler's model was read FE6BNBD60 (the product no. FE5BNBD60L00EAAA was right); the library's look-alike row FE4BNBD60 (the older
  R-410A unit) then offered 410A / MCA; the maker line CAC/BDP was offered in place of the brand Carrier; the Mfg date showed Aug 2026 for a tag AUG 2025.
- A. MODEL vs PRODUCT NO.: when the model and the start of the product no. are a misread apart (the 1.38.0 rule, Settings 'Scan model check differences'), the
  Model row shows 'two values: pick one' with BOTH as taps (the read model, the product no.'s start), unticked. A tap puts it in and settles the product no. too.
  The library now looks up both candidates: one that IS a library row is used ('check the model first', unticked).
- C. NEAR MATCH ONLY IN THE SAME FAMILY: the library row's 'Model family' cell (Danny), or the first N characters of its model when blank (Settings 'Library
  family characters', 6). Another family = ONE note 'near match <model>: different family, nothing offered', no values. A same-family near row never offers
  Settings 'Library near match never offers' (refrigerant, fla, rla, lra, mca, mocp, fuse, breaker, volt, phase, charge).
- D. MFG DATE: every printed form tested (AUG 2025, 08/25, 8-2025, 2025-08, AUG 25 ...) gives Aug 2025: the 'Aug 2026' could NOT be reproduced from the date
  code. The one path that gives it: the serial read 3126F12241 (the same 5 -> 6 misread as the model) and the date taken from the serial. Now the printed date
  against the serial's date = 'two values: pick one (tag / serial)', both as taps, unticked.
- E. BRAND ALIASES: Settings 'Brand aliases' ('CAC/BDP=Carrier; Carrier Corporation=Carrier'; no code list). An alias of the brand on file = the same brand,
  never 'Replaces'; a tag's or a library row's alias fills as the brand's own name; also used by the serial-date brand match.
- FIX of 1.39.0: the label of the library look-alike check ('check: library has <model>') never showed: its key was the same as the 1.22.0 'near match' label.
  It is now scan.plaus.libalt.
- CODE-ONLY: 'the start of the product no., as long as the model' (A).
- Tests: test-proof-safety1.js A1, A2, C1, C2, D1, E1.

## 1.39.1: a breaker (or fuse) filled from the tag's ONE printed value comes in UNTICKED (Smart PMI Prompts no. 373), released 2026-12-19
- Round2 (no. 371): Max breaker was the most common wrong-and-ticked box (12 of 52), mostly the 1.38.0 rule 'one fuse value fills both'.
- Settings 'Tag one fuse value fills both' = yes / no / unticked. NEW value unticked: the box the tag labelled keeps its tick, the copied box comes in
  unticked 'check: copied from Max fuse' (Labels scan.plaus.copied). yes = both ticked (1.38.0), no = one box. No door change. No code-only value.
- THE START VALUE STAYS yes (not the plan's unticked): rescoring round2's saved reads, unticked takes only 2 wrong breakers off the ticks (12 -> 10) and unticks
  31 right ones (right-and-ticked 91.0% -> 89.7%, under the 90% target). The other 10 wrong breakers do not come from the copy. Danny / 03C decide the live value.
- Tests: test-proof-breakertwin.js T1-T3 (fail on 1.39.0); test-proof-tagrules.js pinned to 'yes'.

## 1.39.0 + DOOR 50: ONE SCAN PER TAG, round 2 (Smart PMI Prompts no. 371), released 2026-12-19
- WHY: rules2 (no. 367) reached 90.4% right-and-ticked on the first read but 3.0% WRONG-and-ticked (target 1.5%); 37 of the 73 were model / product numbers.
- SECOND READ ONLY FOR THE ID LINES: Settings 'Scan tag second read' = ids (yes / no as before). The second request asks only for model / product no. / serial (door 50
  'ids': true, a short answer) and is compared only with those lines (Settings 'Scan second read lines'): the two differ = unticked 'two reads differ (a / b)', not in
  it = 'not in the second read'. Every number is the first read's. NOT asked at all when the first read's model is a library row with nothing to check
  (Settings 'Scan second read skip on library match'; never skipped on a row with 'Needs check' or 'Verify note' model NOT found online - Danny 2026-12-19).
- LIBRARY CHECK (no reader call): a model / product no. ONE look-alike character from a library model (Settings 'Scan look-alike characters': O0, I1, S5, B8, Z2, XY,
  G6, D0, UV; 'any' = any character) = unticked 'check: library has <model>' with the library's model as a one-tap chip. No row near = as before. Rows 'model NOT found
  online' never count. Settings 'Scan library near check'.
- SERIAL DATE CHECK (no reader call): the build date decoded from the serial by the new 'Serial dates' tab (Brand words | Pattern | Year digits | Week digits | Month
  digits | Notes; the code's 6 rows only when the tab is missing). More than Settings 'Scan serial date months' (1) from the tag's Mfg date = the date AND the serial
  unticked 'check: serial says YYYY-MM'; no Mfg date on the tag = filled from the serial, unticked. Brand not in the table / no brand read = no check.
  Settings 'Scan serial date check'.
- DOOR 50: the letter-O sentence now says copy what is printed, never change a character by a rule, unsure when the print does not tell. 'spell' dropped (caught 0 of
  116). 'ids' second read. Server bench: the request's "second": "ids".
- CODE-ONLY (named): the reader's prompt sentences; 'one character away'; week -> month; a 2-digit year = this century unless in the future; the fallback serial rows.
- Tests: test-proof-oneread2.js I1-I3, L1-L2, S1-S4, D1 (8 of 10 fail on 1.38.0 / door 49; I2 and S1 are 'stays as before' guards). Harness: the ID prompt counts as a row call.

## 1.38.0 + DOOR 49: TAG READER RULES ROUND, goal ONE scan per tag (Smart PMI Prompts no. 367; found by the server bench run1 on 303 real tags), released 2026-12-18
- PAGE (core/07-scan.js; no AI, no extra time). On run1's own answers the first read alone goes from 79.6% to 86.8% right-and-ticked (88.5% with the Fields rows below); wrong-and-ticked 2.2% -> 2.6%.
  1. 'model and product no. differ' flagged two different numbering schemes (83 right values unticked against 10 wrong). Now only a few characters apart (Settings 'Scan model check differences', 1; 0 = off, 99 = the old rule) or apart before the model's last 3 characters.
  2. 'which voltage?': rated lines given once per voltage with the same number, a heater table and a 'Line Voltage' line are no sign of two columns (72 right against 2 wrong). The sign is another unit MCA / fuse / breaker line with a 208 / 230 mark. Settings 'Tag one voltage column' = check = the old caution.
  3. ONE printed fuse / breaker value fills both Max fuse and Max breaker (Settings 'Tag one fuse value fills both', yes).
  4. The same number for both voltages ('96/96') is one number.
  5. A bare 'Model' / 'Model No.' / 'Serial' / 'Serial No.' / 'M/N' / 'S/N' on a tag or work order = the scanned unit's own box.
  6. 'spell' (door 49): the reader gives a model / product no. / serial a second time in the same read, one character at a time; when the two differ the line is unticked 'check: read two ways (..)' (Labels scan.plaus.spell).
  7. A rating moved to the scanned piece's own box now names that box in the review.
- DOOR 49 (prompt rules only + the 'spell' field in the schema and the answer): one voltage column or two; the unit's own MCA / fuse are always wanted; the NO HEAT row of a heater table is the unit's; model / product / serial character by character (O / 0, S / 5, I / 1 ...; models do use the letter O) + spell; factory charge in LB not KG; the Furnace / Air handler / Condenser labels by unit.
- SHEET rows for 03C (tested on the test fixture): Fields 'Air handler Max fuse', 'Air handler Max breaker', 'Furnace Max fuse', 'Furnace Max breaker', 'Furnace Product no.', 'Furnace MCA' (+ the no. 363 rows still missing).
- CODE-ONLY (named): the sentences of the reader's prompt (door); the list of bare labels (Model, Model No., Model Number, M/N, Serial, Serial No., Serial Number, S/N); 'the model's last 3 characters' and 'start alike on 4+ characters' in the model check.
- Tests: test-proof-tagrules.js R1-R7 + D1 (all fail on 1.37.2 / door 48).

## Door 48 (no page change, the page stays 1.37.2) THE SERVER BENCH (Smart PMI Prompts no. 366, Danny 2026-12-18), released 2026-12-18
- benchServerStart / benchServerStep / benchServerStop in test-script/Code.gs, run from the Apps Script EDITOR only (no op, no request can start it). A 1-minute timer reads every photo of Settings 'Bench server folder' with the door's own reader (actionAi_: the same prompt, schema, model, fallback as a field scan): first read, and for a tag the second row-by-row read. One raw row per photo to the tab 'App reader raw' of the spreadsheet in Settings 'Bench server sheet' (never this door's sheet), with the photo's facts from Drive (date taken, GPS latitude / longitude / altitude, camera make / model, Drive created; no AI read). The request (labels, tag words, model) comes from that spreadsheet's 'App reader setup' B1 (B2 run name, B3 only these file ids, B4 status line).
- Not counted on anyone's daily AI reads (BSRV_ON_, set only inside benchServerStep). Own cap: Settings 'Bench server max reads' (800) per Start. Stops when done, at the cap, after 12 failures in a row, or by benchServerStop; Start goes on where it stopped.
- A home Google account may run timers 90 minutes a day: the first 24 photos are read one by one with each read timed; the rest 6 at a time (UrlFetchApp.fetchAll, same requests and answers, batch seconds in 'Timing').
- The reader's code changed by ONE expression (aiCall_: BSRV_FETCH_ ? BSRV_FETCH_(u, o) : UrlFetchApp.fetch(u, o); null for every request).
- Code-only (run mechanics, Danny OK): 1-minute timer, 2 workers, 4 minutes per step, 24 timed photos, 6 per batch, 12 failures.
- Tests: test-proof-benchserver.js S1-S9 (fails on door 47); harness: ScriptApp triggers, UrlFetchApp.fetchAll, insertSheet on another book, Drive file facts.

## 0.52.0 (Prompts no. 198 stage 1: the 0.51.0 review + iPhone-check fixes)
- A: icon and picture SVG is an ALLOWLIST (cleanSvg): only plain shapes (svg, g, path, circle, ellipse, rect, line, polyline, polygon, title, defs, gradients, stop, clipPath, text, tspan) and plain shape attributes stay; style, animate*, image, use, filters, foreignObject, url(...), javascript:, data:, backslash escapes, expression and @import are dropped and named in the footer. A picture link is kept only for Drive or *.googleusercontent.com.
- B: a box left a moment before Find (history) starts is saved first (pendLeft, flushed by saveBeforeHist). Each rating keeps its own source: call.__from['sk:id#col'] (old one-key sources still read).
- C: the section gear: 40 x 40, fixed (no press jump, no flash), title space reserved (proof-head-title, ellipsis); Text size touches the Section's labels and boxes only; Value width skips the small name box.
- D: Widths like follows a chain (max 8); a loop, a Line with no widths, other Cells = footer notes.
- F: press and hold: the bubble shows above the button (just below it on the top row, never on it); only the held button's release is swallowed; a cancelled hold clears it.
- G: a busy button with an icon / small name keeps them (no 'Reloading' text swap).
- H: 'rated N' sits left of the box's unit (sub label).
- I: Fit text works on multi-line boxes (textarea: scrollHeight vs clientHeight).
- Test sheet: the NEW header (Header 1 Entry / Report / New / Find / History; Header 2 Reload / Tools / Edit / Theme; Header 3 logo / save chip / badge / view text / check; Header 4 Copy visit). Fixture tools/convert-to-0520.js, S52.
- Tests: r68 (A1, B1, B2, C1, C3, D1, F1, G1, H1, I1, P1 x2, UPG; fails on 0.51.0: all 10 new checks; P1 and UPG pass there).

## 0.53.0 (Prompts no. 198 stage 2)
- E: the light theme is MADE at build time (lightgen.py): every dark rule of the page's own CSS gets a 'body.light-theme' copy with
  !important colours (dark backgrounds -> very light of the same hue; text under 4.5 : 1 on white -> dark of the same hue; dark frames ->
  light grey-blue; shadows softer). Hand-set ones in lightgen.TUNE ('html body.light-theme ...' wins). Test r69 E1 reads every visible text
  on 12 screens (test-contrast.js).
- J: Fields 'Card label' = the name on History cards (SH / SC / SUC); blank = Short label, else Name.
- K: Visible when 'history' is kept also in edit mode (histOnlyPlan); the test sheet's Copy visit + Header 4 are gone.
- L: 'Placeholder boldness' (0 faint ... 100 bold; + = bolder); --ph-a = 0.1 + B x 0.9 / 100; old 'Placeholder lightness' rows and the old phone
  value (phlight.v1) are read as 100 - value (the phone value moves to phbold.v1).
- M: Settings 'System label' (SYS) shortens the pills at display time (sysShow); the strip scrolls sideways (touch-action pan-x) and fades
  (mask) on the side with more.
- N: tplName(): 'PM' reads as PMI everywhere a template name comes in (Call types, Templates lists via sameName, set-template, the phone's
  callView.tpl, phone defaults); the test sheet says PMI.
- O: Compare title = the compared visits' system (cmpTitle); the empty Capacitor box's placeholder shows (-webkit-text-fill-color);
  r16 R3, r66 L1 (WebKit), r57 (test-touch launch) updated. R7: an unknown card column = a footer note (lateNote).
- Test sheet: Fields 'Card label'; Settings Placeholder boldness 40, System label SYS; Items tools.phlabel; hist.copyvisit + Header 4
  removed; PM -> PMI. Fixture tools/convert-to-0530.js, S53. Tests: r69 (fails on 0.52.0: all 11).

## 0.54.0 (Prompts no. 202 stage 1: Task 0.53 R1-R5 + Danny's 0.53 notes)
- A: History card columns are checked against the Visits header (fixed columns + Fields Visits columns / Names + ratings + any column on a
  loaded visit), never one row (the script leaves blank cells out).
- B: report pins saved under 't:PM' move to 't:PMI' (merged) in pinsAll().
- C: SVG: no 'id'; <svg> only as the root; only the SVG namespace (none given = SVG; another = refused); parts in another namespace dropped.
- D: old placeholder key dropped with lsDrop (also once the phone store is up); 'hist-copy' action removed (an old row = refused: unknown
  action); lightgen keeps @media / @supports wrappers; __pycache__ out of git (.gitignore).
- E: light theme: the box inside .proof-face has no background (one frame); History title follows the filter (All = '... · All systems',
  a system = '... · SYS n'); the bolt (toggle-live) is lit only in edit mode (markActive; the engine lit it while live).
- Tests: r70 (10 checks; all fail on 0.53.0); r66 L1 / P1 and r69 K1 use a copy-report History-only button now.

## 0.55.0 (Prompts no. 202 stage 2: card patterns, Compare tolerance)
- H1: 'History card lines', 'Find card main', 'Find card lines' items may be PATTERNS (cardPat): {field} = a Field Id without 'f:' or a
  Field's Name (Find cards: also a Places column), {field:unit} adds the Fields Unit, ~text~ = <small>; an item whose values are all missing
  is dropped; an unknown {name} = a footer note. Plain names as before. History cards are built as HTML (histCardHtml).
- H8: Fields 'Compare tolerance' (amber only when |difference| >= it; a bad value = note, any difference); Settings 'Compare equipment
  columns' (blank = CMP_EQ).
- Tests: r71 (8 checks; the 7 new ones fail on 0.54.0). Fixture tools/convert-to-0550.js, S55.

## 0.56.0 (Prompts no. 202 stage 3: report wording, capacitor, filter, equipment types from Settings)
- H3: 'Report bullet' (blank = ►; the cell is trimmed), 'Report section style' (UPPER / As typed: the system heading), 'Report empty text'
  (the Report page + the Copy message), 'Capacitor in range word' (capReport). Report format unchanged.
- H9: 'Capacitor default method' (Under load / Bench test), 'Capacitor default tolerance' (1-50, else note), 'Capacitor tolerances' (the
  choices; a saved other value still shows), 'Capacitor report details' (yes / no).
- H10: 'Filter default size' (after the file's spec and the phone's last pick), 'Filter widths' (6-40 or a list), 'Filter thicknesses'.
- H5: 'Outdoor types', 'Indoor 1 types', 'Indoor 2 types' (first = default; EQUIP_TYPES is a Proxy over the Settings); a saved / file type
  not in the list still shows (equipNow keeps it; the next tap goes to the list's first).
- Free-text settings checked by SETTING_CHECK (a bad value = note + built-in value).
- Tests: r72 (9 checks; the new ones fail on 0.55.0; T0 = the test sheet's own rows change nothing). r31 F12 updated (PMI since 0.53.0).

## 0.57.0 (Prompts no. 202 stage 4: the Labels tab)
- LB = { key: [built-in text, where] } (95 keys); T(key, vars) = the Labels tab's Text, else the built-in; {n} {name} {sys} {place} {v}
  {t} {max} {choice} filled by the page. parseLabels: an unknown key / a key twice = footer note; blank Text = built-in. The tab is read by
  gviz like Icons (missing = built-in words) and kept in the cached sheet copy (K.bundle.labels). Internal choice keys (later, typo,
  newCust, ...) never change. Screens: Find (count, empty, hints, card words, History pill), Find (history) bar + Cancel, condo grid
  (history title / hint, on file / new, floor), History (question, empty states, view chips, legacy / phone tags, All, All systems),
  Compare (buttons, hints, note, equipment row), Use in this call (bar, ratings group, messages, clash question), call-type messages,
  the new-call question, the different-from-file choices + messages, the ⋯ menu pin, the Report page buttons.
- tools/convert-to-0570.js reads LB from proof.js (the fixture / test sheet list never goes stale). window.__proofLabels() = the list.
- Tests: r73 (8 checks; the new ones fail on 0.56.0).

## 0.57.1 (Prompts no. 202 stage 5: suite tester no. 200, CARRY 54)
- T1: a band with a section gear gets .proof-has-gear; its reveal chip sits left of the gear (right: 46px).
- T2: stale tests updated (PM now PMI): r14b RB2-21, r31 F12, r32 check 2.
- T3: light theme: the header's small names #155e75 (lightgen TUNE); the engine's live / edit emoji (⚡ / 🛠) is replaced by a drawn bolt
  (.proof-bolt, the text colour) in markActive. The look guards compare both as 'bolt' (test-lib-b2 geometry, r15).
- T4: fitSubs(): a header small name that does not fit drops its letter spacing, then shrinks (down to 7 px) instead of '...'.
- T5: nextSysLabel(): + Add system = the next free 'System N' (highest number among the call's systems and the place's pieces + 1).
- Tests: r74 (6 checks; all fail on 0.57.0).

## 0.58.0 (Prompts no. 206 stage 1: saved systems are always remembered; Task 0.57.1 R1, CARRY 55)
- An ADDED system counts as having entries only when something is typed in it (sysHasEntries: an 'add' plan alone no longer does); an empty
  one is not saved (no Visits row, no Equipment row): a footer note 'Systems: SYS n had nothing typed: not saved' (emptySysNote).
- An added system saved with no equipment typed sends ONE bare piece (addPiece, col Type, Slot Outdoor, key '__bare:<sys>'), Piece Id
  EQ-<visit>-<sys>-outdoor = the id a model typed later uses (the script sets that row's cell in place; sent again = 'already'); the answer
  sets plan.done.outdoor (+ plan.bare). No script change.
- nextSysId / nextSysLabel also read the place's saved visits (placeVisits: the phone's History copy); visitsInBackground() asks the script
  for the place's visits after a pick (setTimeout, never awaited; offline / no script = not asked, the copy is used).
- Mary Jones' two 'System 5' visits on the test sheet stay (forward-only fix).
- Tests: r75 (8 checks; all fail on 0.57.1); r70 E2 types a reading in the added system (an empty one is not saved any more).

## 0.58.1 (Prompts no. 206 stage 2: Task 0.57.1 R2-R9 + CARRY 56)
- B: openCard buttons (Typo on file, New customer / equipment, Later, Leave as is, Follow up, Keep mine, Take the sheet's, Back, Photo) and the
  pre-choice tags (preWord) read the Labels tab; new keys diff.leave / diff.follow / diff.keepmine / diff.takesheet / diff.back /
  diff.photo / use.clash.many (the plural, no appended 's'). Card button words are escaped.
- C: filterCheck() checks 'Filter default size' against the sheet's Filter widths / thicknesses after parseSettings.
- D: Find card patterns: a Places Field ({customer} {phone} {email}) reads its Save to column (saveCols[0]).
- E: capacitor settings summary: '<method> · ±N % · Settings', no ICON.caret (the browser's fold marker only).
- F: cmp.note = 'Amber = differs from the newest visit by at least its tolerance.'; 'Compare equipment columns': unknown names = note,
  a column never twice; the made-up Delta T row uses f:deltaT's tolerance; Settings 'Area temp compare tolerance'.
- G: card patterns take fixed Visits columns on History cards; ':modifier' other than unit = note; fitSubs on resize / orientation /
  fonts ready.
- Tests: r76 (9 checks; the new ones fail on 0.58.0). Fixture tools/convert-to-0581.js, S58.

## 0.58.2 (Prompts no. 206 stage 3: Gemini suite tester B, no. 205, 'iPhone checks' B1-B4)
- B1: paintFolds sets the title's padding-right with !important (the engine's '.grid-split-partition { padding: 0 !important }' had
  beaten the plain style since 0.52.0); the title's flex wrappers get min-width 0 / overflow hidden, so a title is cut with ... before
  'N of M filled' with the Reveal chip and the section gear on.
- B2: fitSubs also re-runs when #viewport-canvas-frame changes width with no window resize (ResizeObserver, watchFrame()).
- B3: light TUNE: Compare units (.proof-hi-tab small) #475569 (#64748b was 4.43 : 1 on the #f4f7fa tint).
- B4: test-proof-r72.js turn() scrolls the wheel in steps (scrollTop + a scroll event) instead of mouse.wheel (mobile WebKit refuses it).
- Tests: r77 (8 checks; B1-B3 + P1 fail on 0.58.1; B4 failed before r72 was changed).

## 0.58.3 (Prompts no. 209: Task no. 207 R1-R3, all PROVEN by tester no. 208)
- R1: visitsInBackground keeps the pending lookup (visitsInfl); doAdditional waits for it (at most 2 s, footer 'Checking this place's
  visits...') before nextSysId / nextSysLabel; offline / no script = nothing asked, no wait. Slower than 2 s (Q1): lateSysCheck() renumbers
  the added system to the next free Id / label when the answer shows a clash and nothing is typed in it yet (footer note).
- R2: (1) same call (Q3): the bare Outdoor row is reused for the first Indoor piece typed while nothing is typed for Outdoor (changes
  '__bareSlot:<sys>:<slot>' col Slot, '__type:<sys>:<slot>' col Type, the piece's lines on the same Piece Id); an Outdoor piece after that
  = '-outdoor2'. (2) pl.types: a piece this call made (the bare one too) follows its Type when it is changed later ('__type:' change, the
  script's old-value guard). No script change (Slot / Type are in PIECE_IDENT).
- R3: light TUNE: .proof-hi-tab td.diff #fde68a, text #78350f, inset 3 px #d97706 bar (Q2).
- Tests: r78 (9 checks; fail on 0.58.2 except R1c, an offline guard).

## 0.59.0 (Prompts no. 210 stage 1: the Theme tab, Task H4)
- A: tab 'Theme' (Role | Dark | Light | Notes), read with the bundle (cached = offline). TH_ROLES: 34 roles, each a FAMILY of shades of one
  kind found in the page's own CSS (proof + engine + Tailwind) by thRole() (selector hints first, then hue / luminance). A row holding today's
  main shade (or blank) makes NO override (the page is exactly 0.58.3). A changed row: themeScan() reads the dark rules once; applyTheme()
  writes '#proof-theme' with 'html:root body:not(.light-theme) <sel>' (dark) and 'html:root body.light-theme <sel>' (light) rules, every
  shade moved by the same hue / lightness / saturation shift (thShift, Q1); Light blank or today's = made from the new Dark (thLight = the
  lightgen.py maths in JS, Q2). Header names (a shared Tailwind class) and the Compare bar (light only) are set by their own selectors.
  A bad value / unknown role = today's + a footer note. Fixture tools/convert-to-0590.js (reads TH_ROLES), S59.
- B: TH_PAIRS: a text role on its background under 4.5 : 1 (frames 3 : 1), dark or light, only for changed rows = a footer note (kept, Q3).
- Tests: r79 (10 checks; A1 + UPG are guards, the rest fail on 0.58.3).

## 0.59.1 (Prompts no. 210 stage 2)
- C: fitSubs also shrinks a live button's own label (button.rounded-lg > span, not the small name) until it fits, down to 10 px ('New
  customer' on Find at 375), never '...'.
- Theme fixes found on the 390 walk: the override prefix carries ':not(#th-a):not(#th-b)' (two ids of weight) so the engine's id-based light
  rules never win over a changed role; Section background is the navy below luminance .011 (the engine's #0e1c31 header buttons are Button
  background). The 0.59.0 build (f851d93) still showed 'v0.58.3' (PROOF_VERSION not bumped); 0.59.1 shows its own.
- Tests: r80 (4 checks; C1 375 fails on 0.59.0).

## 0.60.0 (Prompts no. 212 stage 1: the Colors tab)
- A: tab 'Colors' (Name | Hex | Notes), read with the bundle (cached = offline): parseColors() = name (case / spaces ignored) -> #hex. A Theme
  Dark / Light cell may hold a NAME (the sheet's dropdown from Colors!A, other values allowed) or a #hex as before; an unknown name = today's +
  a note ('... or a name on the Colors tab'; no Colors tab = '... and there is no Colors tab'). The Theme tab's helper columns 'Dark hex' /
  'Light hex' (formulas) are ignored by the page. Fixture tools/convert-to-0600.js (palette FIRST, then 'Today: <role>' / 'Today light:
  <role>'), S60.
- Tests: r81 (9 checks; A1 + UPG guards, the rest fail on 0.59.1).

## 0.60.1 (Prompts no. 212 stage 2: H7, H11, H12)
- B: Settings 'History default view' (a chip name, today's or the Labels one; blank = Report; checked in show() with the Labels names; a bad
  one = a note + Report): a visit opens on it (not in 'Use in this call', which opens on specs). Fields column 'Everything group' (Job /
  Customer and place / Equipment / Readings and checks / Other, or their Labels words; blank = today's group; unknown = Other + a note) moves a
  Field's column in histEverything(); the headings are Labels hist.g.*. window.__proofEvGroups() = today's groups (the sheet fill,
  tools/evgroups-0601.json).
- C: Settings 'Source tag pattern' ({date} {mmdd} {prefix} {unit} {building} {site} {place}); blank = today's tagLine0(); an unknown
  placeholder = a note + today's.
- D: Settings 'Gear text step' (0.5-4 px) and 'Gear width step' (1-5, whole); outside = clamped + a note.
- LBT(): T() under another name, for show() (its own T is the tweaks). Fixture tools/convert-to-0601.js, S61.
- Tests: r82 (7 checks; fail on 0.60.0).

## 0.61.0 (Prompts no. 213 S1 + S2: SCAN, the AI round) + test-door-13
- The Scan button (Items 'hdr.scan', Content proof-scan, Header 2 cell 4; Theme moves to cell 5) opens #proof-scan: What is it (Data tag /
  Job Link screen / Other + a hint, remembered), Take photo / From album (up to 6) / Speak (MediaRecorder, 2 min) / Paste text (Use as is =
  no AI; Tidy up = mode text). A picture is shrunk to 1600 px JPEG 0.8 (+ a 240 px thumbnail). scanAi() posts op 'ai' (mode, labels, hint,
  Settings 'AI model', tech) to the door script; 30 s + one retry; offline / no script = 'Scan needs signal'.
- scanVocab(): the labels sent: the capacitor-test names (Capacitor Rated / Variation / Volts / Amps / Under Test), the main app's rating
  names (Compressor RLA Rated ... Max Fuse / Max Breaker, + the Visits 'Rated ...' heads) for a spec Field that saves that column,
  'Manufactured date', then every Field's Name / Short label / Aliases (not calculated / readonly / mfg). First match wins.
- scanRows(): one review row per line; no box = unticked; a TYPED / brought-in value it would replace = unticked ('was ...'); a FILE value
  (pre-filled, not typed) = ticked ('file: ...'; the different-from-file card asks on save); same = unticked; the capacitor lines of one read
  = ONE row (side said = ticked; guessed by size (< 15 = FAN, 35/5 = HERM) = unticked until HERM / FAN / IDF is tapped); Manufactured date
  = the mfg Field of the unit whose model / serial is on the same read (else Outdoor).
- scanFill(): Field = the value + setSrc 'history' + __from 'photo hh:mm' (refreshDiff); rating = f.spec cols + its own tag; capacitor =
  call.__cap side (rating; volts + amps = under load; else rated x (1 + % / 100) = direct µF) + capReport text; Undo 10 s (one snapshot).
- test-door-13: op 'ai' before the sheet is opened (reads only); the main app's aiPrompt_ (copied) + a capacitor volts / amps line + Max Fuse
  / Max Breaker allowed; GEMINI_KEY Script property; models gemini-2.5-flash / gemini-3.5-flash (the page's first, the other the fallback);
  150 a day per tech; an 'ai' body up to 7.5 MB (others still 80 000). test-harness: UrlFetchApp faked (o.ai), o.props, aiCalls.
- Fixtures: tools/convert-to-0610.js (S62: Header 2 5 cells, hdr.scan, Icons 'camera', Settings 'AI model'), fixtures/ai-answers.json
  (recorded FAKE answers; replace with the library's Photos values later). Tests r83 (10) + r84 (9). r28 / r29 G: 'New customer' may shrink
  since 0.59.1 (guard updated).

## 0.61.1 (Prompts no. 217 stage 1: the AI fix round, Task no. 215 R1-R6, R8, R9) + test-door-14
- Door (test-door-14): reads counted in Script properties by the Eastern day, 150 per tech AND 300 for the door (AI_DAILY_TOTAL; the tech name
  comes from the page, so the total is the real ceiling); a read is reserved under the script lock for a moment (never during the Gemini call)
  and given back when it fails. Each read carries a read id: the same id again = the stored answer (CacheService 'aiid-<id>', 10 min; no 2nd
  Gemini call, not counted); a running id waits up to 25 s, else 'Still reading'. The 2nd model only after 404 / 500 / 503. book_() first
  for op 'ai' too. authorizeAi() (run once from the editor). Prompt: Model = MODEL / CATALOG line only, never PRODUCT / P/N ('Product No.'
  is its own line); MCA, the installed heat kit, Motor type / Blower HP rules only when the page lists those labels (0.62.0 Fields).
- Page: read id per read; AbortController 60 s (localStorage 'proofc-scan-wait' shortens it in the tests); one automatic repeat with the
  SAME id after a network error; a time-out = Try again (same id). The review belongs to the call (call.__scan: kept through the x and a
  reload; Cancel discards and aborts). 0.92.1 (no. 306 C1): ONE REVIEW PER SYSTEM (call.__scans[sys]; the old call.__scan moves to its
  system): a review waiting on SYS 1 never blocks a scan on SYS 2; an answer goes to the review (system) that asked; the line above the
  rows says '<system> review - from <time>' + Discard (that system only) + Rescan (scan.revline / scan.discard / scan.rescan).
  0.92.1 (C3): a 'busy' answer = the app asks again BY ITSELF with the same read id every 15 s (countdown 'scan.stillread'), up to 120 s
  from the first busy, then Try again; any read that arrives clears it. 0.92.1 (C5): Rescan = the same picture(s) (kept in memory only,
  gone after a reload) read with a NEW read id; that picture's lines are replaced; never saved to Photos again.
  One read at a time (the buttons are off while one runs).
- Old unit (C, Task R4): pre-fill records which piece each rating came from (__file.specFrom; a 0.61.0 call uses the file's pieces, then
  IDF* / Filter size = Indoor 1, the rest = Outdoor). A ticked row that changes a unit's Model (or Serial) lists that unit's ratings on file
  that the scan did not read: Model changed = ticked (clear from this visit), Serial only = unticked (keep). Fill removes them from __file.spec
  (and the untested capacitor side's pre-picked rated µF); Undo puts them back. The Equipment row is not changed (New equipment on the card).
- Pictures: a bad one is listed ('IMG_1.HEIC could not be opened ...', '2 of 3 pictures read'); canvases set to 0 x 0 after use.
- Settings 'Undo seconds' (30; 5-120, whole) for Scan and Use in this call; after Fill an Undo chip (bottom right, 44 px) stays while the
  Scan sheet is closed. R9: a dual 35/5 shows the side's own rated µF. Labels scan.retry / wrongsys / oldunit / clear / keep / badphoto /
  badread / photosdone / waiting / undofoot. Test r85 (15; fails on 0.61.0); test-harness: lockBusy, noNet, onSleep, cache.remove, run().

## 0.62.0 (Prompts no. 217 stage 2, F: Task no. 215 R7 + Danny's scan test (3)) (script unchanged: test-door-14)
- 13 equipment Fields (tools/convert-to-0620.js, fixture S63), names from the equipment library: Condenser Product no., Condenser MCA,
  Factory charge (lb), Refrigerant (Outdoor); Air handler Product no., Air handler MCA, Metering device, Blower HP, Motor type, Heat kit,
  Heat kit kW, Heat kit MCA, Heat kit MOCP (Indoor 1). Pre-fill yes, File check alert, Save to Equipment.<col>, a Visits column of the same
  name, History 'specs', Everything group Equipment, NO Items box (Scan fills them; the visit row saves them). EQUIP_COLS knows the 7 new
  Equipment columns (Product no., Blower HP, Motor type, Heat kit, Heat kit kW / MCA / MOCP).
- Generic labels go to ONE unit: 'Manufactured date', 'Product No.', 'MCA' = the unit whose Model / Serial came just before on the read
  (else the read's first unit, else Outdoor); the per-unit names (Condenser Mfg date ...) are sent too. Two units on one photo keep both.
- The Lists tab (sheet dropdowns, Task no. 214): Motor type (PSC, ECM, Unknown) and Metering device (TXV, EXV, Piston, Fixed) on Equipment
  Motor type / Metering and the Visits columns. The page snaps a read value to those words (TXU = TXV, X13 = ECM ...).
- Old unit: the unit's equipment boxes still holding the FILE value (Mfg date, Product no., MCA ...) that the scan did not read are offered
  with its ratings ('Air handler MCA 9.5'); Fill empties the box (Undo puts it back).
- Known gap (door): 'New equipment' on the card makes the new piece with the identity columns only (PIECE_IDENT): Product no., MCA, Blower HP,
  Motor type, Heat kit ... of a NEW piece reach Visits but not the Equipment row (a next door number can add them).
- Test r86 (8; fails on 0.61.1 except the touch guards).

## 0.63.0 (Prompts no. 216, Task inventory H2: PANELS) (no script change)
- New test-sheet tab 'Panels' (tools/convert-to-0630.js, fixture S64), one row per pop-up: gear, field menu, pick list, file card, capacitor,
  filter, call type wheel, number wheel, question, add system, scan. Columns: Drag (title bar / grip / off), Start at (top / middle / bottom
  / last place), Height % (normal; blank = today; a set height always scrolls inside), Remember place, Collapse, Expand, Height % expanded
  (100 = full screen), Height % collapsed (30), Scroll inside, Snap to edge, Dim behind, Close on outside tap, Notes. Filled with TODAY's
  behaviour = nothing changes; blank = today; a bad value / unknown panel = today + a footer note; no tab = today. Cached offline (bundle).
- The bar (only when Drag is not off or Collapse / Expand yes): grip + empty middle + collapse / expand buttons, 44 px. Drag: 'title bar' =
  the grip or the empty bar, 'grip' = only the grip; a long press (0.45 s) on the bar or the panel's first row (never a button / box / review
  row) also drags (touchmove is held so the page does not scroll). Clamped to the visible screen (visualViewport + safe areas; again on
  resize / keyboard). Snap: within 40 px of the top / bottom. Dim: #proof-pdim one z-index under the panel (a tap = an outside tap).
- Places: localStorage 'proofc-panels.v1' per profile + panel, as % of the screen (x, y) + mode (normal / collapsed / expanded); kept only
  with Remember place (else for this session). A place / state counts only while the row allows it (Drag off = today's place again).
- Outside taps: the existing listeners (pick, field menu, capacitor / filter, call-type wheel, gear, question, number wheel) read the tab;
  file card / add system / scan get a listener that closes them only when the tab says yes.
- Inspector + phone Adjust bar (the engine's own window and drag handle) join the tab with the inspector overhaul (not this round).
- Test r87 (12; fails on 0.62.0 except the P0 / UPG guards). r21 / r26 / r34 G guards: 'New customer' may shrink since 0.59.1 (as r28 / r29).

## 0.63.1 (Prompts no. 220 stage 1, Task no. 219) + test-door-15
- Door: the read-id store key is 'aiid-<tech>-<read id>' (R1: another tech never gets the answer or skips the count; not fixed: a crash in
  the middle of a read keeps that one read counted for the day). PIECE_IDENT + Product no., MCA, Factory charge, Blower HP, Motor type,
  Heat kit, Heat kit kW / MCA / MOCP (R3: New equipment / addPiece write them on the new piece; still never a rating).
- Panels (R5): while open a panel keeps its dragged place / state (pOpen[k].cur / .mode); when it opens again Start at decides; only
  'last place' uses a kept place, and only with Remember place = yes; a kept place carries the row's signature (pSig) and is dropped when
  that Panels row changes. R4: the panel watcher also follows class / hidden (the dim layer clears). R4 part 1 (the long-press wait blocks
  a scroll) NOT REPRODUCED in Chromium (r88 D3 guard): unchanged (holding it keeps the iPhone long-press drag working).
- Scan: R6 Motor type 'constant speed' / Metering 'TX123' no longer snapped; R7 a kept review re-checks rows against the boxes (a box changed
  by hand = unticked 'was ...') and is dropped after 18 h (call.__scan.at). R2 NOT REPRODUCED (f.spec is {} not missing; a box with a tag
  is never offered): unchanged (r88 B1 guard).
- Tests: test-proof-door15.js (2), r88 (7: B1 / D3 guards); r85 A2 uses the scoped key; r87 P4 sets Start at last place.

## 0.64.0 (Prompts no. 220 E, CARRY 59: push a panel off screen, tuck) (script unchanged: test-door-15)
- Panels tab columns 'Off screen' (yes / no) and 'Keep visible px' (24-200, blank = 48), before Notes (tools/convert-to-0640.js, fixture
  S65; the test sheet has Off screen = yes on every row: it only acts when that row's Drag is on, so Drag off = today).
- pBounds(): Off screen yes + Drag on = a dragged panel may go partly off the left / right (Keep visible px stay on screen; same width) and
  down to where only its bar shows; never above the top. Dropped at the bottom (bar only) = mode 'tucked' (back = where it was before the
  drag); a tap on the bar of a tucked panel (any part, grip-only too) = back there. pClamp keeps the loose bounds on resize / keyboard.
- Test r89 (9; fails on 0.63.1 except the G0 / E3 / UPG guards).

## 0.64.1 (Prompts no. 223 part 1, CARRY 61 = Task no. 221 R1-R4) (script: test-door-16)
- R1 pGet(): 'tucked' only with a place (cur); a panel opened at its Start at is never tucked (no jump on a bar tap). pGeom(): a tucked
  panel with a place sits with its bar on the bottom of the CURRENT screen (a Reload on a smaller phone keeps it tucked, not lost).
- R2 pBounds(): width capped at the screen, Keep visible px capped at half the panel (no inverted bounds); pClamp() writes the clamped width.
- R3 door-16: Equipment Heat kit kW / Heat kit MCA / Heat kit MOCP are number columns (NUM_COLS), written as numbers.
- R4 scanRecheck() checks rating rows (call.__file.spec) and the capacitor row too (cap never 'same'; empty + guessed side = 'guess');
  the 18 h review count runs from the LAST read (scanS.lastRead).
- Tests: test-proof-r90.js (7; R1b guard), test-proof-door16.js (2).

## 0.65.0 (Prompts no. 224 S1, plan L225: templates by call type) (script unchanged: test-door-16)
- New sheet tab **Templates**: Field Id | Name | Section | one column per template | Notes. Cell pin / show / hide (blank = show; Lists
  'Template cell'). A template = the Fields SHOWN; its pins = the Fields that START TICKED for the report on a call of that template.
  tools/convert-to-0650.js makes it from Items / Structure 'Templates' (same look), drops the tray template buttons and Settings 'Reveal
  chip'. No tab = 0.64.1 exactly (Items / Structure Templates + the phone's pins.v1).
- The phone keeps its own changes on top (localStorage proofc-tpl.v1: per template only what differs from the sheet; a copy lives
  there whole until saved). movePins(): the old pins.v1 move once into it (only Fields the sheet template shows; pins.v1 is left).
- isIncluded = a hand tick / untick on this call, else (pinned AND shown in the template): A6, no 'Pending' for a Field the template
  hides (also without the tab). switchTpl(): a mid-call switch keeps a Field that was in through the old pin and has a value (a hand
  tick is written), an empty one follows the new template; hand ticks stay. A filled Field never hides (as before); with the tab an
  untouched default comment does not count as filled. A Section whose Field Lines are all hidden hides its title too (with the tab).
- Structure 'Templates' still hides Lines with no Field; with the tab, a Line with a Field follows the tab.
- No '+N hidden' / 'Hide N' chip any more (the Reveal chip setting is ignored, no note); Show All on one call adds lines (New resets).
- Tester no. 222: N5 dark Compare units / empty Report text / Find hint #94a3b8 (the 'Faint text' role, 7.4 : 1); N6 an invisible
  44 x 44 tap ring on the History tick + pill, field buttons (their cell lets it out), Scan tick, system pills (the list has 6 px room),
  History chips / bars; capacitor + filter buttons 40 tall; N7 the Scan status counts the whole review ('1 line read', 'N lines read').
- Tests: r91 (16); N1-N4 stale tests updated (r22-r25, r27, r30-r33 find.newcust, r63 D2 any door, r87 P1 / P8 35 %, r87-r90 SKIP on
  WebKit (no CDP finger; test-lib safe() prints SKIP), r79 A2 visible only); the old chip checks (r14b RB2-05 / 09, r16 R2 / R3, r17
  F3 / F4 / G chip, r20 RC1-15) SKIP from 0.65.0 on (r91 X1 checks no chip shows).

## 0.66.0 (Prompts no. 224 S2, plan D: the Templates screen) (script: test-door-17)
- Tools > Templates (Items tools.templates, action open-templates; tools/convert-to-0660.js; Settings 'Template owner'): pick a
  template; every Field by Section with Hide / Show / Pin (Pin disabled for In report = no); a row that differs from the sheet is lit
  'mine'. Use on this call (switchTpl), Copy template (a new name, kept on this phone), Reset to sheet default / Delete this copy
  (asks), Save to sheet (only a phone named in Settings 'Template owner'; others see their phone name + 'Copy this phone's name').
- test-door-17 op 'tplSave' {device, tpl, cells, names}: the script checks the device against Settings 'Template owner', writes that
  template's column (a new name = a new column before Notes; a missing Field Id = a new row), text format. The page then takes the
  column into its copy of the tab (memory + the bundle cache) and clears the phone's changes for it. Unknown op = 'needs test-door-17'.
- The one-time question after the pins moved (owner only): 'Save them to the sheet?' / Keep on this phone.
- Tests: r92 (12), door17 (4).

## 0.67.0 (Prompts no. 226 S1: C7 CARRY 63 + Task no. 225) (script unchanged: test-door-17)
- Templates screen: Fields in ENTRY order (tplFields: the Entry rows in Structure order, each box in Items order; a Field's Section is
  the one it sits in on Entry, so Email is under Job details; then the other screens; then Fields the tab / Fields list that are on no
  screen = Other). Fields the Templates tab lacks are listed too (from the Fields tab). The tab's own row order is not used.
- Section headings are buttons: closed by default, tap = open / close (proofc-tplsec.v1, per phone); a heading says '1 pinned · 2 hidden'
  (or 'N fields') and is lit with 'mine' when a row under it differs from the sheet. The top (title, x, chips, status, buttons) is a
  sticky .pt-top (CSS only; the Panels tab does not drive this screen).
- R1 In report = no is never pinned: hold-to-pin says why, the field menu has no Pin, movePins skips it. R2 reportItems never lists a
  Field the template hides as an empty Pending line (Show All excepted). R3 pinsAsk checks the owner before it clears the question.
  R4 Save to sheet sends only this phone's changed cells + their sheet value as 'base' (door-17 keeps every cell it is not sent; door-18
  refuses when the base no longer matches). R5 new rows carry their Section. R7 deleting the copy the call uses puts the call back on
  its call type's template.
- Test r93 (9; fails on 0.66.0); r92 opens every Section first.

## 0.68.0 (Prompts no. 226 S2: Google sign-in) (script: test-door-18)
- As the main app (22-sheet-sync.js + 22b-session.js, PMI-sheet-door.gs v4 + v15): Tools > Sign in (Items tools.signin, action
  google-signin; tools/convert-to-0680.js) shows who is signed in, the 30-day pass date (or why there is none), 'This device: iPhone /
  Android / Desktop', the Google button (google.accounts.id, the main app's public Client ID, loaded only there), 'Ask for the 30-day pass
  again' and 'Sign out on this phone'. Google's one-hour token stays in memory; proofc-auth.v1 keeps the email, the Person and the pass.
- getPass(): right after a Google sign-in the page asks the door (op 'session') for the 30-day pass (email|expiry|HMAC; again when under 7
  days are left). authB(): every door call carries the pass (else the token); background calls (the outbox) never ask Google.
- Settings 'Sign-in required for writes' (yes / no; a sheet without the row = no): yes = saves wait in the outbox ('Sign in with Google
  first (N waiting)' on the save chip) and go by themselves after a sign-in; a Scan read, a site save and Save to sheet say 'Sign in with
  Google first'. A door answer needSignIn keeps the save on the phone.
- The tech is the signed-in Person (Visits Tech, scan counts, location prefs); not signed in = Settings Tech name, else the device label,
  and the footer says 'not signed in (tech ...)'. The footer shows the device label (iPhone / Android / Desktop) and the Person; the old
  random device name stays only as the hidden key of the Tweaks rows and the comment defaults.
- Template owner: the email or the Person of the signed-in user (the phone name still works this round).
- test-door-18: ident_() (session or idToken; tokeninfo aud / iss / email_verified / exp, cached 1 h by SHA-256; the email must be on
  the Access tab every call), op 'session', WRITE_OPS gate when Settings says yes, b.tech / fixed Tech = the Person; tplSave R1 (In report
  = no pin -> show), R4 (base check: { changed }, 'The sheet changed: Reload first', nothing written), R5 (a new column copies the first
  template column's dropdown + format; a new row gets its Section), R6 (Field Id with . -; the column read once).
- Tests r94 (14; stubbed google.accounts.id + fake JWT, test-harness fakeJwt / fake tokeninfo), door18 (10).
- Task no. 227 (review of 0.67.0), folded in: N1 the Templates screen is 92dvh high with the safe-area bottom padding, and under 500 px
  of height (a phone on its side) its top scrolls away (not sticky, smaller buttons); N2 door-18 reads the column once (R6); N3 a newly
  saved row goes into the phone's copy of the tab (TPLTAB.list + the bundle's Templates rows); N4 a stale phone pin on an In report = no
  Field is sent as show. door-18 reads the Settings switch once a minute (script cache). Test r95 (3).

## 0.69.0 (Prompts no. 229 S1: security + identity = the email; Task no. 228, CARRY 66 (4) (5), CARRY 67) (script: test-door-19)
- test-door-19: every POST op except 'session' and 'history' is a write (READ_OPS_) and goes through the sign-in gate (Tweaks replace /
  clear and whereAmI too; tplSave always needs a sign-in). The verified EMAIL is the only identity: Template owner = emails only (no
  Person, no phone name); scan counts + the read-id store keyed by the email (b.techKey); Visits 'Tech email' and Changes 'Who email'
  (made when missing; Tech / Who stay the Access Person = the label). An idToken always mints a fresh 30-day pass; a pass that fails falls
  back to the token sent with it; the pass signature compared in constant time (sameStr_).
- Page: getPass sends only Google's token; authRefused(): a needSignIn answer (save, scan, Save to sheet, tweaks) drops the pass and the
  token (chip 'Sign in with Google first (N waiting)', no retries); a refused pass drops them too. isOwner() = the signed-in email in
  Settings 'Template owner'. Save tweaks / Clear mine carry the sign-in and wait for it. techName() in newSite / editSite; gWait gone.
  The Sign in box shows the Access Person (never the Google name). A layout read that failed while online is tried again (4 s, 15 s).
- Tests r96 (7), door19 (5); door17 / door18 / r92 / r93 / r94 / r95 owner checks now sign in (stubbed Google) as danny@example.com.

## 0.70.0 (Prompts no. 229 S2: one message line at the top; the top space; landscape Templates)
- #proof-msg: ONE fixed message line at the very top (safe area + 2 px, z-index above every pop-up). say() writes there. Up to Settings
  'Message lines' (1-3, start 2) lines, wrapped (no '...'); longer = ▾ and a tap opens all of it (a tap again closes). The page starts below
  the line's slot (frame padding-top = --pmsg; the frozen header rows stack from it): one line when empty, it grows while a longer message
  shows, so the line never covers the page. Bottom pop-ups (Templates, Scan, Sign in) and Follow-up stay below it. Settings 'Message line'
  = off = the 0.69.0 line under the top buttons. #proof-status stays one round as a hidden mirror (same text, class, display).
- The top space: the frame's 20 px top margin is gone (the header starts at 27 px, was 35).
- Templates: two blocks, .pt-top (title, x, chips: sticky) and .pt-mid (status + buttons: sticky under it upright, scroll away under
  max-height 500 px). Test r97 (7); r95 N1 reads .pt-mid.

## 0.71.0 (Prompts no. 229 S3: the Pending look; the Theme 'Animation' column; Settings Animations / speed)
- Report Pending = the main app look (bridge/02-styles.js 46-48, 67; 14-reports.js 59): the row light amber rgba(245,158,11,.09) (light
  #fffbeb), a solid amber tag #f59e0b with text #1c1203, bold mono 10 px, upper case. The tag is a span inside the line's text, so the text
  is still '►Label: Pending' (copy, old readers).
- Theme rows 'Pending tag' (bg), 'Pending tag text' (fg), 'Pending row' (bg; dark = 9 % of the colour, light = the colour itself); the pair
  Pending tag text / Pending tag is contrast-checked.
- Theme 'Animation' column (Lists 'Animation': none, pulse, glow, blink, shake once, bounce once, fade in). Roles with an element of their
  own (Pending tag, Pending row, Save chip, Version badge, Header names, Header background, Footer background, Button on, Pop-up
  background, Compare amber) animate it; the others: 'Animation not used for this row' (sheet Notes + a footer note when set). Start:
  Pending tag = pulse (1.6 s, forever). <style id="proof-anim">. Settings 'Animations' = follow phone (start; inside
  prefers-reduced-motion: no-preference) / always / never; 'Animation speed' 0.5-3 (duration / speed; a bad value = a footer note, 1).
- tools/convert-to-0710.js (fixture S69): Settings Message line / Message lines / Animations / Animation speed, Theme Animation column
  (Pending tag pulse) + the 3 rows, Colors 'Today: ...' names. A sheet not converted works (start values).
- S2 follow-up: the storage banner sits under the message line; the geometry test helpers (test-lib-b1 / b2 / ra, r3, r15) measure from
  the page's own top (frame top + padding), so the 8 px top trim is not a layout change in the old-build comparisons. Test r98 (7).

## 0.72.0 (Prompts no. 235 S1: ROLES + Who can see) (script: test-door-20)
- Access 'Role' (owner > admin > tech > viewer; blank = tech). test-door-20 decides every write by the verified email's Role: tplSave =
  owner (Settings 'Template owner' emails also count as owner for ONE round); saveVisit, newSite, editSite, ai, whereAmI, Tweaks replace /
  clear = tech and up; a viewer writes nothing ({ needRole, role }). Not signed in + Sign-in required no = as before (no Role asked).
- The session answer adds role + look (the person's OWN extra Access columns with a value). The page asks it quietly on every open /
  Reload with the pass (roleRefresh, a read; offline = the last answer). K_AUTH gains role / look; signed in but not told yet = tech.
  The Sign in box: '(Danny, owner)'. isOwner() = Role owner or the Template owner emails.
- Items 'Who can see' (blank / everyone, tech and up, admin and up, owner only) and Structure 'Who can see' (a value on one Line = the
  whole Section). cell.proofSee at build; paintSee() at the start of applyVis: .proof-nosee (space kept, Q3), a band with nothing left to
  see = .proof-nosee-band (display none). Never hidden: the badge, Tools, Sign in (footer note). A bad value = a footer note, everyone.
- A refused write (needRole): the outbox keeps it, chip '<Role>: cannot save (N waiting)', no retries until Reload / a new sign-in.
- tools/convert-to-0720.js (fixture S70: Access Role, Items Who can see on Templates / Edit, Settings Logo / Accent color / Theme / Header
  height). Tests r99 (7), door20 (7); door17 / door18 / r94 / r96 read the Role refusal and '(Danny, role)'.

## 0.73.0 (Prompts no. 235 S2: the PERSONAL LOOK)
- Every Access column that is not Email / Person / Role / Notes is personal (test-door-20 sends only the signed-in person's own row). A
  header that matches a Settings row overrides it for that person (lookSettings; the value checked like the sheet's; a bad value = a
  note); a header that matches a Theme row overrides its Dark colour, '<row> light' its Light (lookTheme; Colors names, plain names like
  cyan, #hex). Never personal: Sign-in required for writes, Template owner, Script url. No match = a note. Blank = the normal tab.
- New Settings rows (sheet-wide and personal): Logo (the Items cell with Id *.logo: text, a Drive picture link or <svg>), Accent color
  (drives Theme Highlight only, Q4), Theme (phone / dark / light: at each draw; the theme button switches until Reload, Q6), Header height
  (70-150 % of the frozen top rows' heightPx).
- A new look (sign-in as another person, the Role / look answer on open) redraws from the same read (show(..., 'look'), no network).
  The Sign in box: 'Your look: Accent color cyan, Logo DALTON.' + the notes. Test r100 (7).

## 0.73.1 (C7 CARRY 69: the sheet reads after a Google sign-in) (script: test-door-21)
- Cause (confirmed by Danny 11:38, a Safari Private tab reads fine): since his first Sign in with Google (08:21) Safari is logged in to
  Google (2 accounts) and sends those cookies with the page's gviz script tags; Google answers with an account page, not data, so every
  read failed ('could not load') while saves (the door) worked. Signing out of the page does not log Safari out of Google.
- gvizCall now tries the ways in order: fetch (credentials omit, tqx=out:json: no cookies), the door (test-door-21 op readTabs: one batched
  call, every tab but Access / 'undo ...' copies, display text -> gridTable() = Google's table shape for headers=N / range), the old script
  tag last. The way that worked is kept on the phone (proofc-readvia.v1) and tried first next time. Every failed way's error is kept: the
  footer / Reload message say 'sheet not read (online; fetch: ...; door: ...; gviz: ...)', 'offline' only when the phone is offline.
- Sign in box: signed in = a 'Switch account' button; Google's own button (its text cannot be changed) shows after a tap.
- Harness: gvizDown / cookieBlock options, readAll (every fixture tab for readTabs), CORS header on fetch reads. Tests r101 (5), door21 (4).
- Task no. 234 (folded in): R1 the 'Who email' column on a Changes tab with no spare column gets a column first (insertColumnAfter); R2
  op session checks a sent token with Google before minting a pass (a valid pass + a dummy token = refused); R3 the Template owner emails
  count only for Save to sheet (roleOk_ / tplSave_), never as the Role; S4 / R4 newSite, editSite, whereAmI, tplSave and Scan drop a
  refused pass and keep a Role refusal; R5 a viewer stays refused after Reload (no doomed retry); R6 a one-shot Save chip animation plays
  again when the chip text changes. Tests door21 T1-T3; door20 R4 (the session says tech).

## 0.74.0 (Prompts no. 236 S1: the WORK ORDER reader) (script: test-door-22)
- Scan kinds: Data tag / Job Link / Work order / Day list / Other. Work order and Day list send kind to the door; test-door-22 adds their
  prompt rules (labels as printed, phones with their names, the problem code, the RSA badge, [covered] items, every line kept).
- Page cleaning (woFix, before the ticks): 'Last, First' flipped (a company never: built-in words LLC / Inc / Realty ... + Settings
  'Company words'), a '-101' suffix and a condo unit moved to Unit, phones de-duplicated and renumbered (Phone 1, 2 ... with the name),
  joined e-mails split, city words from the new Aliases tab (Kind city | Short | Long), the problem code -> a Call type (Call types
  Aliases), our own company (Settings 'Our company', default Platt's AC) never the customer, [covered] rows unticked.
- After Fill: the place match (On file / Maybe / New) with Find / New place buttons; never automatic.
- Scan extras: the whole read is kept on the call and saved to the Visits column 'Scan extras' (never in the report). 'Copy the read'.
- New columns Places Agreement, Visits WO number, Equipment Location + Fields f:agreement / f:woNumber / f:outdoorLocation
  (converter tools/convert-to-0740.js). Tests r102 (7), door22 (5).

## 0.75.0 (Prompts no. 236 S2: the Day list CHECK screen)
- A Day list scan opens the Check screen (parseDay: List date year, 'Card: N', the same cleaning as a work order). Buckets: New (Add
  place / Add all new), Already on file (Skip / Start call), Maybe (Same place / New place), our own company (skipped).
- Nothing is saved without a tap. Add = test-door-22 op addPlaces (tech; statuses added / already / refused; Changes 'New customer from
  Day list'), then Places re-read. Test r103 (5).

## 0.76.0 (Prompts no. 238 S1: the 0.75.0 phone-test fixes + Task no. 239 R1-R5, R7) (script: test-door-23)
- F3 / R2 (serious): Fill now finds the place match FIRST, from the scanned values only (never the open call's). A work order of another
  customer (Not on file / Maybe / another place) fills the boxes for this visit, but every box that Saves to Places is marked: no quiet add,
  no 'different from file' card, no new place, no Scan extras for this place. The match line says 'Not saved to this place (another
  customer)' with Same place (= unmark: the normal compare runs, the read goes to Scan extras), Find it, New place. Undo restores the mark.
  The match = the open place: 'This is the open place: ... Saved as usual.'
- F1 / R5: the call type line uses the (edited) value; it counts only when the switch took; the message says 'Call type now X' or 'Call
  type not changed (X: why)'; pickCallType errors are reported, never swallowed; the re-check reads the call type (not call[undefined]).
  Not reproduced on the fixtures (PMI -> Repair switched); the message makes any repeat visible.
- F2: PLACES_COLS + Agreement, EQUIP_COLS + Location (r104 P1 checks the footer now; r102 never did).
- R3: Scan extras only at Fill, only for the call they belong to (Cancel keeps nothing; a Day list read never goes into the call).
- R7: ONE budget for the whole save (76,000 of the door's 80,000): Scan extras cut first at a line ('(older lines cut)'), then the Report end.
- F4 TEST MODE (per phone, Tools > Sign in > Test mode): an amber strip 'TEST MODE: not saving' at the top (tap = turn off), the Save chip
  'Test mode · not saving'. A call touched in test mode is marked and never queued (even after test mode is off; New starts clean);
  Add place / new site / edit site refused. Rows queued before test mode still send. Scan reads still go to the door (op ai).
- test-door-23: readTabs = an allowlist (layout / look / Fields / place tabs; never Access, Changes, Visits, Lists, undo copies), 5,000 rows
  a tab, 400,000 cells; a big body refused before session / readTabs (R11); PIECE_IDENT + Location, UNIT_COLS_ + Agreement (R4); addPlaces:
  a unit under its building on file (0405 = 405, the building's Prefix), a unit inside the address, no building = a house + note, cards past
  30 refused by name, a null card refused, no WO / problem into Site notes (F6, R6).
- Tests r104 (7), r105 (5), door23 (6); r102 O5 taps Same place (another customer); door21 D1 the private tabs refused; r83 A1 the 5 kinds.

## 0.76.1 (Prompts no. 238 S2: F6-F8 + Task no. 239 R6, R8-R10)
- F6 / R8: Day list cards take the unit from the address too ('#1205', ', Suite 200'), shown with the address, stored as Address + Unit;
  City / ZIP kept when the address has a comma; the city word goes through the Aliases. F7: a city 1-2 letters off ONE known city (Aliases
  Long + the cities on Places) is fixed and the card says 'spelling: X -> Y'. Test sheet Aliases + 11 misspellings (converter 0761).
- R6: Add place sends the whole address (City + ZIP) + the unit, never WO / problem; Add all = every card, 30 a call; a 2nd screenshot
  ADDS its cards (same name + street + unit once).
- R9: a tab the sheet does not have is 'missing' (the door says so): it never flips the read way nor counts as an error; a fresh load clears
  old read errors; a Reload tries the cookie-free read first again; column ids past Z (AA, AB ...).
- R10: suffixes (Jr., Sr., II ...) kept at the end; '7-11' is a name; '-PH1' a unit; more company words (Associates, Services, Apartments,
  Medical, Hotel, Resort, PA, PC ...); Settings 'Our company' may list several names, 'X AC' also matches 'X Air Conditioning', whole
  words only ('Platt, Robert' is a customer); phone extensions kept apart from the 10 digits; a wrapped email joined only when the halves make
  one valid address (a wrap before or after the @).
- F8: the test sheet's Call types = the main app's 31 names (37b CT_NAMES) with the work-order problem codes as Aliases on their own rows;
  Template PMI for PMI / Agreement inspection, NoCool for No cool, Repair for the rest; the old fake 'Repair' row Active no. Fixture S72.
- Test r106 (7); r103 D3 (the whole address, no WO in the place).

## 0.76.2 (Prompts no. 242: Danny's 0.76.1 phone test + Suite B no. 233)
- P1: saveCall updates the phone's Follow-ups list (syncFollow) BEFORE the test-mode return, so a reopened follow-up settled in test mode
  leaves the list. Tools > Follow-ups: a 'Remove' button beside each entry asks once ('this phone only; the sheet keeps its Follow-up').
- P2: the test strip has its own row under the message line (--pline = the line's bottom; the page moves down 24 px while test mode is on).
- P3: a unit comes from '#301' first; a unit WORD (Unit / Apt / Suite) only before a number, so a street with 'Unit' in its name is not a
  unit (unitOf, woUnitOf, addrParts); a blank Unit line of a read takes the address's unit. The Day list arrow is hidden only when the
  problem text and the type differ only in capitals (by design).
- Suite B: B1 the message-line arrows (a Python octal escape in make.py: now '\\25BE' / '\\25B4'); B2 Report row buttons in the 44 x 44
  tap-ring list, gap 14 px; B3 Scan 'no box' rows: no opacity, #9aa8bc (light #475569); B4 the hidden #proof-status mirror sits off screen
  (no clip / opacity: WebKit gives innerText); B5 the header small names are watched themselves (ResizeObserver) and fitted again; B6 r92 U8
  / r93 R3 wait for the read and the question; B7 r78 limits x3 in WebKit; B8 r87 P6 taps a spot found free at run time.
- Test r107 (8); r105 T1 (the strip under the line).

## 0.77.0 (Prompts no. 246: Sign in box + Task no. 245 S2-S8) (script: test-door-24)
- S1: every test-mode change repaints the Sign in box too. A question (#proof-ask) now sits above the Sign in box and Templates (it was under).
- S2: Sign in, Templates, Follow-ups and the Day list are Panels rows ('sign in', 'templates' close on an outside tap by default; 'follow-ups',
  'day list' do not). A screen change (goView) closes Sign in, Templates and the Day list; opening a bottom box closes the others (one at a
  time). An outside tap on Sign in / Templates closes it and the tapped button still works. Scan keeps its review (unchanged).
- C1: the Scan sheet shows 'Day list (N cards)' while a Day list is on the phone (until the page reloads): it opens the Check screen again.
- Task 245 S2: any change of a call while test mode is on marks it a test call (in lsSet of the call), so Fill / a typed box / Use before the
  save tick can never leak after test mode is off. S3: Save tweaks / Clear mine (post) and Templates Save to sheet refuse in test mode; the
  door write ops are saveVisit (+ file changes / newPlace), replace / clear, tplSave, newSite, editSite, addPlaces: all guarded now. S4: another
  customer's EQUIPMENT lines are held too (no piece change / card / quiet add), and the unit newPlace path skips held boxes. S5: a REAL
  follow-up reopened in test mode stays in the list ('Test mode: this follow-up stays open ...'); a test call's follow-up shows '(test call)'.
  S6: the door's 'too big' is an error (the next read way is tried), a cut tab says 'only the first 5,000 rows were read' in the footer.
  S7: Day list cards keep street + unit + city apart (sent as 'street, city' + unit); a comma-less city typo after the street type is fixed;
  test-door-24: the same street in another city is another place (a blank city on either side = the same). S8: Remove deletes that one entry.
- Tests r108 (9), door24 (2); r107 P1 = the real follow-up stays (S5). Harness: makeScript o.ctxSet (a door constant for a test).

## 0.77.1 (Prompts no. 248 Stage 1: Suite B no. 244 C4-C8)
- C4 the work-order match buttons are in the 44 x 44 tap-ring list (10 px apart, 4 px above / below). C5 the test strip has a 44 px tall
  ::before tap area (still 22 px to look at); Follow-ups closes the Tools tray. C6 the floating Undo chip sits under the bottom boxes and hides
  while Sign in / Day list / Follow-ups / Templates is open (back within 1 s after). C7 the match list adds the unit only when the address
  does not already carry it. C8 'Call type now MISC.' (no double period). C1-C3 were fixed in 0.77.0. Test r109 (5).

## 0.78.0 (Prompts no. 248 Stage 2: go-live privacy, the main app's way + Task no. 247 T1-T5) (script: test-door-25)
- No sheet id in the page (or in any public file: README, Code.gs keeps only its SHA-256 as the guard). The hosted page reads ONLY through
  the door: the door link is kept on the phone (Tools > Sign in > Door link, or a one-time '#door=<link>' that is wiped from the address bar);
  a phone that already knew the door (Settings 'Script url' / Tweaks H2) keeps it by itself. A new phone without a link: 'Paste the door link
  once ...' and the Sign in box opens. The browser read ways (fetch / gviz) run only when the TEST harness gives a sheet id
  (window.__PROOF_TEST_SHEET, test-sheetid.js / harness noSheetId).
- test-door-25 readTabs tiers: layout / look tabs for anyone; Places, Place rules, Equipment, Sites only with a valid pass / Google token of
  an Access email ('X (sign in)'); Settings without one: Template owner, Script url and any row with email / key / token / secret blank.
- No pass: the customer tabs keep the phone's LAST READ copy (dated, bundle placesAt) so Find is never empty; message + footer 'Sign in to see
  places (Tools > Sign in). Places shown are this phone's copy from hh:mm.'; a new pass reads them at once (load('signin')).
- The readTabs call carries the pass (authB). One call per read, as before.
- Task 247: T1 any change of the call (also only __ parts) marks it a test call in test mode; T2 a test call never settles a follow-up (the
  list is left alone, 'this follow-up stays open'); T3 door: the building lookup matches the city, cityOf_ keeps the city after '#unit';
  T4 an outside tap while typing in Sign in / Templates only closes the keyboard; T5 doorMiss: a refused tab is never 'missing'.
- Tests r110 (6), r111 (4), door25 (6); door21 D1 signs in, door23 A1 Places '(sign in)'; r3 ctx + Utilities digest.

## 0.79.0 + test-door-26 (Prompts no. 250, Task no. 249 P1-P6): security fixes before the test sheet goes Restricted
- Door op table (TOKEN is public, it is not a lock): GET ping, GET tweaks read (one device's layout tweaks), session (it is the sign-in),
  readTabs layout tabs = open. Settings without a pass: private rows keep only their name. Places / Place rules / Equipment / Sites (readTabs)
  and History = a valid pass of an Access email, any role. Every write (saveVisit, newSite, editSite, addPlaces, ai, whereAmI, Save tweaks /
  Clear mine = replace / clear) = a pass + tech; tplSave = a pass + owner. An unknown op is refused for sign-in first.
- P1 history left READ_OPS_ (NEED_ history = viewer). P2 signRequired_ is gone: the Settings row 'Sign-in required for writes' does nothing
  (door and page; it may be deleted). The page's needSign() is always true: saves wait on the phone until a sign-in.
- P3 the red 'Sign in to see places ... phone copy from hh:mm' note: signNote() = a refused read OR (no sheet id and no valid pass), so Sign
  out without Reload, an offline start signed out and an expired pass all show it (date = placesFrom or the bundle's placesAt).
- P4 a '#door=' link that differs from the saved link waits (DOOR_PENDING) for 'Use the new door link? ... Use / Keep' (asked once; a tap
  outside = Keep). No saved link = saved at once, as before. Same link = nothing asked.
- P5 the door serves the customer tabs FIRST in its 400,000-cell budget. A customer tab refused '(too big)' or failed (hosted page) is
  readCut[tab] = 'big' / the error: the phone keeps its copy of that tab, the footer says '<tab> not read (too big ...): Find may be
  incomplete', Find's top line 'The place list may be incomplete (see the footer)'. A cut at 5,000 rows counts too.
- P6 privateSetting_ = owner, url, link, email, mail, key, token, secret, pass, admin, webhook, sheet (none of the 49 Settings names the page
  knows match); no Setting / Value header = Settings answered empty without a pass. Layout tabs: only Layout phone / wide / android / iphone.
- History without a pass: no door call; History shows the phone's copy + 'Sign in to see past visits on the sheet (Tools > Sign in).'
- Tests (harness, Q3): a fixture with no Access tab gets a harness tester (Access row per tech name, 30-day pass sent with posts that carry
  none; pages get 'harness-tester|...' via SEED_PASS / test-sheetid.js, swapped for a real pass in makeScript). The door code has no test door.
  test-proof.js's own fake answers 'unknown op' to anything but replace / clear; r3 signs its fake door in with ident_ in its own vm.
- Tests door26 (15), r112 (7); door / door15 / door19 / door20 / door21 / door23 updated for the new rules.

## 0.80.0 + test-door-27 (Prompts no. 255, Task no. 251 Q1-Q3): small hardening
- Q1 setDoor(u): a door link that CHANGES (Save link with another link, Use on the '#door=' question) signs the phone out first (gSignOut:
  the pass and the Google token belong to the old door), then reads the new door with no pass: 'New door link saved. Signed out: sign in
  again for this door.' The same link again = nothing changes. No link before = nothing to clear.
- Q2 the door's key lookups are own-key lookups (has_): READ_OPS_, READ_ALLOW_, READ_CUSTOMER_, NEED_, the Access map. 'toString',
  'constructor', '__proto__' as an op = needSignIn like any unknown op; as a tab = refused.
- Q3 Access Role: blank = tech (old rows); owner / admin / tech / viewer (any case, spaces); anything else = viewer + roleBad (the text as
  typed) in ident_ and the session answers. The page keeps a.roleBad: the Sign in box 'Role not understood: viewr (treated as viewer). Fix
  the Role on the Access tab.' (red) and the footer 'role not understood: viewr'.
- Tests door27 (7), r113 (4).

## 0.81.0 + door-28 (Prompts no. 258, go-live lite R5a): the LIVE door, prepareLive, TEST places
- ONE Code.gs: bound to the test sheet = 'test-door-28'; a standalone project with Script property LIVE_SHEET_ID = 'live-door-28' (ss_()
  opens that sheet by id; every former getActiveSpreadsheet() goes through ss_(); book_ accepts the test hash or LIVE_SHEET_ID only).
  Pasting door-28 into the test door may ask to Authorize once (openById needs the full Sheets permission).
- prepareLiveDry() / prepareLiveRun() (Run menu, live door): refused on the test sheet / without LIVE_SHEET_ID / once prepared and a real
  (not Test) call exists. Deletes data rows (Places, Place rules, Equipment, Sites, Visits, Visits (legacy), Changes; headers kept) and every
  'undo ...' tab, blanks Settings 'Script url', keeps every other tab (Tweaks, Access ...). 'Prepare report' tab: what it did / would do,
  the Access rows ('check this' when Person / Notes says fake / test). Adds the TEST places (Place Id T-..., Places 'Test' = yes): T-H1 house
  1 system (000 Test St), T-H3 house 3 systems (heat pump; furnace; split), T-C1 condo site + T-C1-B1 / B2 buildings + Place rules floors
  1-3 x 2 + T-C1-U1 (2 systems) / T-C1-U2, T-K1 company (2 named contacts, package unit), T-N1 / T-S1 (100 N / 100 S Test Ave); fake
  TESTCO equipment; 2 fake past visits (Test = yes).
- Page: the badge says L28 (live door) or D28 (test door); a TEST tag on Find hits; 'TEST · ' before the call title (History title too);
  'TEST place ...' message on pick; a call at a TEST place saves fixed Test = yes (the door makes the Visits 'Test' column). Find on an
  empty sheet: 'No places on this sheet yet: Tools > Day list > Add all, or New customer.' The later merge and any export skip Test rows.
- Tests door28 (9), r118 (3).

## 0.81.1 (Prompts no. 259): iPhone go-live fixes (no door change)
- F1 the Sign in box never repaints under a typing finger (paintSignin defers to blur: a repaint had closed the keyboard and dropped the box);
  a text box in the Sign in / Templates box FREEZES the box (p-frozen: pinned by its top, resize / visualViewport handlers skip it) until
  blur; the door link input is 16px (iOS Safari zooms into smaller boxes, which moved the view); 'Paste' next to Save link =
  navigator.clipboard.readText then setDoor (refused = 'Press and hold the box > Paste, then Save link.').
- F2 '?door=<link>' (query) works like '#door=' but stays in the address, so Add to Home Screen keeps it (a Home Screen app has its own
  storage). No link yet = saved at once; a different link = Use / Keep, asked once per address (proofc-doorq.v1).
- F3 the blue 'TEST' chip = the sheet's Items row hdr.logo (a fake test logo picture); not code. On the live sheet: delete that row or put
  your logo in its Content.
- Harness: the fake door route matches the script host only (a page address carrying ?door=<script link> is not the door).
- Tests r119 (6).

## 0.82.0 + door-29 (Prompts no. 260 S1): PHOTOS TO DRIVE
- Photos button = sheet action 'proof-photos' (authorizePhotos adds it once: a new last cell on the line that holds Scan, Items row
  hdr.photos copied from Scan, Icons row 'image'). It opens the Photos box (#proof-photosbox, a Panels row 'photos'): Take photo (camera)
  / From album (several), status line, this system's photos (All systems / This system when the call has several), newest first, each:
  thumbnail, system + state (waiting / sent / not sent: why / test mode), label chips (Settings 'Photo labels', default Data tag, Before,
  After, Problem, Other; the first is the default), Note, Delete (only before it is sent). The button shows a count ('2 · 1…' = waiting).
- Each picture: shrunk on the phone (2048 px long side, JPEG 0.85), kept in IndexedDB 'proofc-photos' with the call token, the open
  system's row Visit Id (rowVid), place, label, note; 30 at most on the phone (the oldest SENT copy goes first; 30 waiting = refused).
  Sent one at a time (op photo) when signed in, with a place, out of test mode; retried every 30 s, on 'online', on return to the app.
  A label / note change after sending = op photoEdit. A new call = the earlier call's SENT copies leave the phone (waiting never).
- Full screen: a tap on a thumbnail (#proof-photoview): photo fit, double-tap zoom, swipe / ‹ › for the next, × closes, label + note +
  system + time under it; the phone copy, else the file through op photoGet. Arrows never use transform (the tap flash animates it).
- Visits 'Photos' = the count (saveVisit fixed + the door after each photo). Door: see door-29 in Code.gs. Root 'PMI Photos (test)' /
  '(live)' in the door's Drive (Script property PHOTOS_FOLDER_ID), never shared; the main app's 'PMI Calls' is never touched.
- S2 (next): History thumbnails + full view, Report line, scan 'Keep this photo', delete a sent photo (to a 'Removed' folder).
- Tests door29 (12), r120 (6); harness fake DriveApp + Utilities blobs.

## 0.82.1 + door-30 (Prompts no. 262, Task no. 261 T1-T6): photo fixes
- T1 post() (photo, photoEdit, photoGet, Save tweaks, Clear mine) and the Tweaks read use scriptUrl() = the phone's door link first; the
  Tweaks 'Save address' (H2) only for a phone with NO door link and never overwrites anything when one is set; setDoor() clears it; the
  door's prepareLiveRun blanks it. No op can reach another door than the phone's link.
- T2 phPurge does nothing before the call is restored; phLoad runs after call = lsGet(K.call) at boot.
- T3 op photo waits 90 s; 'too large' / 'not a picture' / Visit Id = failed (reason kept) + Retry; 'too big' / 'unknown op' (a door
  without the photo op) = waiting 'the door needs the new script', pumping stops until a Reload; a refused sign-in / role stops it until
  a sign-in.
- T4 door: saveVisit takes Visits 'Photos' from the Photos tab when it has rows; photoEdit_ under the script lock.
- T5 createImageBitmap first (Image fallback), 150 ms between album files; a photo of a new unit (NU-) waits for the real Place Id.
- T6 two taps on the full-screen photo = zoom (touchend), dblclick kept without a double toggle.
- Tests door30 (4), r121 (4).

## 0.83.0 + door-31 (Prompts no. 266, Task no. 265 Round 1): PARITY MIGRATION (sheet only)
- door-31 adds migrateParityDry() / migrateParity() (Run menu, works on the door's own sheet: test or LIVE). Dry = the 'Parity report' tab
  only (every row it would add / change / delete). Run = undo copies 'undo door-31 <Tab>' of each tab it changes (Fields, Items, Structure,
  Templates, Comments; 'undo door-31 Visits header'), then:
  - Fields: 24 new fields (main app 01.12.00 names, units, Hard min / max): Run Before Readings, Target Superheat, Target Subcooling,
    Subcooling Finding, Indoor suction line temp, Indoor Superheat (calc), Indoor liquid line temp, Indoor Subcooling (calc), Evap TD (calc),
    Condenser TD (calc), Return / Supply Enthalpy, Delta Dew Point (calc), Static Pressure, Airflow, Capacity, ΔT Finding, Indoor Blower
    Amps (Equipment IDF FLA rating), Line Voltage, Condenser condition, Departure, Reported by, Service area, Furnace Mfg date.
    Outcome = a comment list (only while it still has the shipped 4-choice wheel). Hard min / max from the main app only where BOTH are
    blank. Unit PSIG -> psig.
  - Items + Structure: 29 boxes, each on a NEW line inserted right under the box it follows (line names = next number of that prefix, old
    names never change, so Tweaks 'Line/cell' keys stay); look copied from a box of its kind (rd.suctionLine, rd.superheat, insp.coil,
    job.site, eq.outdoorMfg, el.ofm). Refrigerant / Metering: 'both' + a list wheel (they stay Equipment text fields).
  - Wheels 'both' + main range on the 13 temperature / RH / dew point boxes (only a box still typed with no Wheel); Liquid pressure typed
    again (only the shipped 100..450 wheel).
  - Templates: 'show' rows on every template for each new box (Danny: everything shown, he trims); Liquid pressure 'show' where 'hide'; no pins.
  - Comments: rewritten as Section / Field rows + the main app's 17 lists word for word (container names); sample blocks gone.
  - Long test page removed (Structure lines, Items, the Fields / Templates rows only it used, the Tools button; Follow-ups moves to cell 1).
  - Visits: new columns at the END only. A second run changes nothing. Formulas on a tab = refused. New rows get row 2's drop-downs.
- Page 0.83.0: the grey hint beside Subcooling / Superheat = 'target N' from the call's Target Subcooling / Target Superheat box when filled
  (the file's rating otherwise).
- Tests door31 (21), r122 (7). Harness: grid fixtures as tabs (o.grids), copyTo, insertRowsAfter.

## 0.83.1 + door-32 (Prompts no. 267): fix round after parity Round 1
- door-32 parWrite_: every TEXT value is written as plain text ('@'); door-31 kept each cell's old Automatic format and Sheets read the
  Structure 'Cell widths' text '3 7 1' as a date (lines refused on the live sheet; 03B fixed it by hand). Harness: o.googleParse = Google's
  habit (a text like '3 7 1' / '1/2' into a non-text cell becomes a date).
- door-32 migrateFix32Dry / migrateFix32 (after migrateParity): Fields 'Short label' (box + Report label, only where blank) SC, Target SC,
  SH, Target SH, Indoor SC, Indoor SH, SC Finding; the file's Target SC (Equipment.Target SC) moves from Subcooling (rating) to Target
  Subcooling (Pre-fill yes, File check add); Target SC / SH In report no; Visits 'Target SC' keeps its data + note 'retired (door-32)',
  copied only into EMPTY 'Target Subcooling' cells (each listed in the report). Undo 'undo door-32 Fields'. 2nd run nothing.
- Page: 'Needs ...' uses the Short label; the Report line of SC / SH = 'SC: target 10 °F, measured 12.0 °F' (hintOf); a scan never ticks a
  Target SC / SH that already has a value; units drawn as written (the engine's sub label 'uppercase' off inside value boxes); the grey hint
  goes to the top-right corner when the box has a source tag; the engine's 'Open Inspector' floating button only in Edit mode.
- Photos (no. 263): pictures kept as bytes (ArrayBuffer + type), 0.82.x Blob records converted on load (unreadable = no phone copy); a
  picture that fails to show falls back to photoGet (thumbnail, then the file when the thumbnail fails); no copy anywhere = 'Picture not
  on this phone (it is in Drive)', never a bare '?'.
- Tests door32 (10), r123 (6).

## 0.84.0 (Prompts no. 268, Task no. 265 items 2.1 + 13.2): parity Round 2 (no door change)
- One-tap contact (main app 38b-contact-boxes): by the Fields 'Compare as' (phone / email / address), only with a value. Phone = Call
  (tel:+1<10 digits>, 'ext' dropped, a bad number = none) + Text (sms:); Email = Mail (mailto:); Address = Maps. Q-268-1 (Danny: A): Maps
  INSIDE the Address box (right edge); Phone / Email in a thin row UNDER the box (the Line grows 42 px, its cells keep their look in the
  top part: growActs, undone and redone on every draw). 36 px round buttons. Maps: Settings 'Maps app' = Google (default:
  google.com/maps/search) or Apple (maps.apple.com on an iPhone / Mac); Android geo:; a new window (target _blank) so the Home Screen app
  stays. The call is written to the phone on the tap.
- Share (EngineActions 'share-report'): navigator.share({ text }) with the Copy text; the same rules as Copy (empty, Pending = tap again,
  every-system question, Done once shared); cancel = nothing; no share = copy + 'Share is not on this phone: copied instead'. A sheet with a
  Copy button and no 'share-report' row gets the Share cell in memory (shareDefault in bundleRows: the Copy line + 1 cell as wide as Copy,
  Items Id report.share); a sheet row with Content 'share-report' wins.
- The grey placeholder of an empty box = Short label || Name (Target SC, Target SH).
- Test r124 (9).

## 0.85.0 (Prompts no. 269): scan tag off, SC / SH within range, scanned photos saved (no door change)
- Settings 'Scan tag' off (default) / on: paintFromTags skips a tag whose entry has .scan (a History 'Use in this call' tag is drawn as
  before); the yellow '...' (drawn with the line) and its menu 'Brought in' stay.
- SC / SH report line (targetLine, before specLine): with Target SC / SH filled, ONE line from Settings 'SC report line' / 'SH report
  line' (blank = 'SC: {measured} (target {target} {tol}), {result}'), placeholders {measured} {target} {tol} {result} {finding} {label};
  result = Labels sc.within / sc.high / sc.low by |measured - target| <= tolerance; tolerance = the call's own (call.__tol, the '±N' chip
  in the Target box, 1-5, a new call starts from Settings) or Settings 'SC tolerance' 3 / 'SH tolerance' 5. {finding} = SC Finding,
  folded (reportItems leaves its own line out). SH has no finding field.
- SC out of range: a 'High: pick a comment' / 'Low: pick a comment' chip under SC Finding (Labels sc.chip.*; the under-row of 0.84.0)
  opens the same comment list with that direction first (openPick(F, dir)); never filled by itself. Direction of a comment: 'High: ' /
  'Low: ' at the start on the Comments tab (not shown, not inserted), else its words (above / high / over, below / low / under).
- Scanned photos: Settings 'Save scanned photos' yes (default): scanPhotos -> scanSave -> phAdd(files, { label from the kind (Labels
  ph.scanlab.*), noPlace for a day list, keys }) before the read; a day list photo has no Place Id and its own V-<date>-DL<id> (the door's
  'no place' folder), never tied to the open call. The review shows every picked picture (S0.pics, read or not); tap = the PHOTOS viewer
  (phTemp list; the saved full picture when there is one, else the scan thumbnail).
- Test r125 (11).

## 0.85.1 (Prompts no. 270, URGENT): fixes from Danny's phone test of 0.85.0 (no door change)
- Page jump while typing (since 0.83.1, worse in 0.85.0): applyVis kept the focused box still BEFORE fitBoxLines / growActs changed the
  heights, so each key moved it 4 px (more on the keyboard switch). Now the anchor is saved (visAnchor) and corrected after fitBoxLines +
  growActs. The input handler calls paintChips (only the '±N' text and the High / Low chip text) instead of paintActs.
- SC not calculating after a wheel pick (since door-31 wheels, 0.83.0): pickWheel now runs runCalcs (+ lsSet), then paintLimit /
  applyVis / paintNotes / paintSpec. Keyboard typing already did.
- Grey 'target N °F' hint over the 'Needs ...' placeholder: paintSpec sets the box padding-right to leave the hint room (data-specpad,
  text ends with '...'); cleared when there is no hint.
- Photo viewer under the TEST MODE bar: z-index 2147483647. Two-finger pinch zoom + pan in the viewer (phPinch, reset per photo; swipe
  to the next photo only when not zoomed). Scan review thumbnails 110 px.
- Wheel (Danny's added items): rows 52 px, numbers 26 px bold; the whole open wheel is the swipe area (a swipe on the top bar or beside
  the numbers rolls them, snap on release); the page under an open wheel never scrolls (touchmove outside the list is blocked);
  visualViewport changes under 60 px are ignored (no wheel bounce).
- Test r126 (9, iPhone 390 x 664, touch). Fail-first on 0.85.0: 7 of 9 failed (J2 and C2 already held there; kept as guards).

## 0.85.2 (Prompts no. 271): the number wheel on the iPhone (no door change)
- Danny's screen recording (0.85.1, Home Screen app): swiping the wheel dragged the WHOLE app down (black gap, snap back). html / body
  already had overscroll-behavior none and the list 'contain', so iOS let the list's own native bounce reach the app. Now iOS scrolls
  nothing in or under the open wheel: #proof-wheel and .pw-list touch-action none + overscroll-behavior none (no scroll-snap); the page
  scroller overscroll none while open; every touchmove anywhere is cancelled while the wheel is open (document, passive: false).
- Our code rolls the numbers (wheelT / wheelFling / wheelSnap): the finger moves them 1:1 anywhere on the wheel; a flick (> 0.25 px/ms,
  lifted within 80 ms) keeps rolling and slows (0.994 per ms), then snaps to a row (160 ms); the ends stop hard. A tap still picks a
  number; the end of a swipe (moved > 8 px, 400 ms) does not. A mouse wheel / trackpad still scrolls natively and settles on a row.
- The ~100 px shift when the wheel opens is the 0.12.2 lift (the box the wheel would cover moves just above it). Kept (Q1 = A), now ONE
  move (the second pass at 120 ms is gone); on close the lift's spacer shrinks only to what keeps the page still (padKeep: no shift).
- Test r127 (8, iPhone 390 x 664, touch). Fail-first on 0.85.1: 6 of 8 failed (K6a / K6b already held in the test browser; guards).
  The rubber-band itself can only be proven on Danny's iPhone.

## 0.85.3 + door-33 (Prompts no. 273): fixes for Task no. 272's blind review (door-33 built, NO paste until a migration runs again)
- #1 A WORK ORDER photo picked while a place is open is held on the phone (x.hold 'wo', no token: not in this call's PHOTOS, never sent)
  until we know whose it is: Fill on the open place (or no address read) / Same place -> the open call (phClaim); another customer ->
  hold 'next' (the next call at ANOTHER place takes it, phHolds in phPump and on a view change); the review cancelled -> 'no place'
  (phNoPlace); 12 hours -> 'no place'. A decision made before a photo is stored waits for it (woDec). Other kinds unchanged.
- #3 numIn: the first number of a target or measured value ('10°F', '10 F', 'target 10', '8-12' -> 8) for rangeOf, targetLine and the
  hint ('target 10 °F'); the report shows the target as typed.
- #6 the ± per system (sysBag / sysUnbag carry call.__tol; a new system starts from Settings); tolNext steps through 1-5 plus the Settings
  value (sorted), so a 1.5 or 6 always comes back.
- #7 History Use / History Undo repaint the hint, chips and one-tap links (paintSpec). Scan Fill / Undo already did (refreshEd).
- #9 {finding} folds only when SC is High / Low; within range the SC Finding keeps its own line.
- #4 the photo viewer forgets the zoom on close; a touch that pinched (back to 1x too) never turns the page.
- #5 every bottom box closes the wheel first (openPick / Cap / Filter / FMenu / Card / ask / Scan / Photos / Follow-ups); the touch guard
  acts only while the wheel is on screen; Cancel / Done never start a swipe (the rest of the top bar still does, no. 270); the lift's
  left-over spacer (data-wk) goes once it is below the screen (scrolling up), so nothing moves.
- #8 a day list photo is never Test = yes.
- #2 door-33: migrateParity / migrateFix32 (+ Dry) under the script lock (busy = nothing changed); a second migrateParity MERGES Comments
  (a missing list = a new column at the end, a missing phrase at the end of its list; Danny's own phrases / lists / order stay); the first
  run on a sheet without the lists still replaces (undo copy); migrateFix32 writes 'undo door-33 Visits Target Subcooling' (row, Visit Id,
  before, copied) before it writes Visits cells.
- Tests r128 (14, iPhone 390 x 664, touch; fail-first on 0.85.2: 12 of 14 failed, D1 and F2 already held there and stay as guards;
  H1 failed on 0.85.2 partly because its photo list had no 'test' field) and door33 (6, all failed on door-32).

## 0.86.0 (parity stage 1, Prompts no. 275; unpublished): modules + the multi-system Report
- Modules (Prompts no. 274, Danny 09:18): new code in proof-containers/modules/NN-name.js, each starting with a CONTRACT comment (does /
  reads / exposes / never). PROOF_MODULES.define(name, core => api); make.py puts the registry + modules (sorted) in a script before
  proof.js; startModules() (boot, before the first draw) builds the frozen core and starts them; M(name) gets a module's api ({} when
  missing, so a hook falls back to the old path). The core lists every door by name; a module never reaches proof.js insides nor another
  module's.
- report-systems: reportHtml / reportBody / repPending ask the module first (null = do as before). sections() walks core.sysIds() (the
  open system and every stored one, in s.order) with core.withSystem (swapTo there and back, pure), so each system's report choices,
  values, ± and findings are its own. The open system's rows keep today's buttons; another system's lines are plain with an 'Open' button
  by its heading (switchSystem). Scope in call.__repScope ('this' or absent = all). visitBody keeps reportBodyOne (its own system).

## 0.87.0 (parity stage 2, Prompts no. 276; unpublished): last-visit hints (modules/20-last-hints.js)
- visits(): the phone's History copy (core.histRows), rows of THIS place (callPid) and THIS system (System Id, blank = A), never this
  call's own Visit Id(s), newest first (Date + Time); memo 3 s. The first row with a value in the field's Visits column (else its Name)
  wins. Fields: number / calculated / with a comment list; never Places / Equipment saves nor Job details / Contact / Equipment / New
  customer sections. No copy for the place = one quiet core.histQuiet(pid) (the 'history' op, signed in) then paint again.
- paint() after every paintSpec: span.proof-last in the box's label cell (else the cell), absolute bottom right; tap = the date
  (window-capture click / pointerdown, so the label's include / pin never fires). Wheel: div.pw-last under the top bar. '...' menu:
  'Last visit' + value (date). Hooks: paintSpec end, openFMenu, openWheel.

## 0.88.0 (parity stage 3, Prompts no. 277; unpublished): pause / resume (modules/30-paused-calls.js)
- Paused entries in lsSet('proof-containers.paused.v1'): { id, at, title, type, systems, tok, snap: { call, view } } (the whole call:
  __sys bags, __file, __visit, __tol ... and the call view). pause(): core.saveCall('pause') then park then core.clearCall() (today's
  New reset without its 'tap again'). resume(id): the open call is parked first when it has entries (the main app), then core.loadCall.
- new-call is wrapped by the module (outermost): no entries or open lines (core.openCount) -> as before; else today's first tap runs
  (save, 'Tap New again') and the question Pause / Finish comes with it; New again while it is up = Finish (old two-tap tests keep
  passing). Finish = core.armNew + the previous action. MAX_PAUSED 5.
- Photos: phPump skips a waiting photo of a paused token with no real place (hasTok), so it neither takes the open call's place nor goes
  to 'no place'; phMine already lists only the open token.
- Close / reopen (main app 33c / 34k: closeVisit, reviseVisit, myCalls with a hold id, door v37 / v42): needs new door ops = hard stop;
  plan in Prompts no. 277.

## 0.89.0 (parity stage 4, Prompts no. 278; unpublished): hidden Sections, Values note, PMI notes
modules/40-template-sections.js (main app 37j + 37h ttAutoOn, 34c):
- state(ri): '' unless Template view, a template, the Templates tab, one Column and every Field of the Section hidden by the template
  (fieldShown false); 'closed' when no Line is revealed and no Field has a real value (not an untouched default); else 'open'.
- proof.js plan B (0.65.0) no longer hides the title when the module is there (keepTitles). Closed: the title's arrow is turned (CSS
  .proof-ts-fold) and paintFolds writes foldText(ri) ('Hidden in {t} · tap to open', Labels ts.closed) where 'N of M filled' was;
  open: ts.open 'Not in {t} · fill to add to report'. The tap (document capture click on the title Line) = revealSection(ri) +
  openFold(ri) (callView.revealed, kept per call; a new call clears it).
- autoOn(): in an open Section's revealed Lines, a Field with an OWN value (typed / picked: not an untouched default, not the file's
  value), not ticked or unticked by hand (callView.included has no entry) and In report not 'no' gets included. Runs at the top of
  reportItems and in beforeFolds (every paintFolds: typing, wheel, picks, redraws), then paintInc.
- Values note: div.proof-values-note, a direct child of the frame just before the first visible non-frozen band, position sticky, top =
  the bottom of the frozen bands (their 'top' + height). Only live mode, Values view, Entry page (ts.values).
modules/45-pmi-notes.js (main app 37k + 37e):
- on(): the call has a template and it HIDES f:recap (PMI). Notes = the lines of f:recap (one note per line, the Visits 'Recap'
  column; no new column). items(list) (end of reportItems): the f:recap item is dropped and each note not in call.__notesOff becomes
  { id 'note:i', note, noteLine: BUL + ' ' + text, pending false } at the END. lineOf uses noteLine; reportHtmlOne gives a note row
  data-note and only its X (no arrows). The module's capture click on that X adds the note's text to call.__notesOff (core.setMeta).
- The button: span.proof-mod-chip.proof-pn-chip (a span: the page's press flash would move a button) on the title Line of the Section
  holding f:recap (core.rowOfField), right of centre, left of the gear; paintFolds moves 'N of M filled' left of it. '+ Note' / 'Notes N'.
- The Notes box #proof-pnotes: one input per note (16 px), × deletes, '+ Add a note' / Enter adds one, Done closes (only Done; a tap
  outside does nothing). Every input writes f:recap at once (core.setVal; the normal save sends it).
- f:recap's Scope is 'visit', so on a 2-system call each system has its own notes, at the bottom of that system's lines.

## 0.89.1 (parity fix round, Prompts no. 283; unpublished)
- Module EVENTS (proof.js MEV / mEmit; core.on): 'ready' after startModules (now inside the boot's Promise.all(STORE_READY, TAB_READY)
  then, after the call / view are read), 'call' (freshCall, loadSiteNow, core.clearCall / loadCall), 'view' (the setView wrapper).
  core.action(name, fn) / core.wrapAction(name, wrap) are the only ways a module adds or wraps an EngineAction.
- closeAllBoxes(): blur + closeWheel / closeFMenu / closePick / closeAsk / closeCap / closeFilter / closeScan (hides; scanS kept) /
  closePhotos; core.closeBoxes = it; clearCall / loadCall run it first.
- phPurge: gone(x) = sent, another token, NOT a paused call's token (M('paused-calls').hasTok); the same test for the memory list.
- Held work order: phDecide keeps x.holdFor (the scan's woQuery address); phHolds claims a 'next' hold only when holdFits: no holdFor
  (0.89.0 photos), or woPickAt (set by woGoFind / woNewPlace, 10 min, cleared once used, by loadCall and clearCall), or
  placeMatch(holdFor) is 'file' with the open place's id.
- rangeIn(v) = { lo, hi } for 'A-B' / 'A – B' / 'A to B'; hintOf, rangeOf and targetLine use it (target text 'lo-hi unit', tol '').
- report-systems: core.sysIds keeps another system only when sysHasEntries (the save's own test); getMeta('repOff') = unticked systems.
- pmi-notes: getMeta('notesOff') = { systemId: [text] } (a 0.89.0 array = system A); place() sets bottom from visualViewport.

## 0.89.2 (parity fix round 2, Prompts no. 285; unpublished)
- MEV gets 'system': mEmit('system', id) in switchSystem BEFORE swapTo (then closeAllBoxes unless quiet). pmi-notes closes on it and
  keeps el.dataset.sys (the system the box was opened on); write() does nothing when the open system differs.
- core.action(name, fn) also sets ACTIONS[name] = 1 (bundleRows allows a sheet button with that Content).
- paused-calls: closeList on 'view', 'call', 'system'.
- core.sysIds: the systems with something TYPED (bagTouched; the open one through sysBag); none typed = [open system]. report-systems
  multi() = more than one, or one that is not the open system.

## 0.90.0 (previous visits, Prompts no. 286; unpublished)
- previous-visits.visits(): histRows filtered by Place Id + System Id (blank = A), minus Visit Id = ownVisitId or ownVisitId-*, sorted
  Date + Time desc, one per Visit Id; memo 3 s; histQuiet once per place when the copy has no earlier row (retry 60 s).
- paint() (end of applyVis + paintSpec): unGrow (band.style.height -= data-pv-add when it still equals data-pv-set), banner (frame
  child .proof-pv-banner.proof-mod-top before the first visible non-frozen band), then per single-container band, per visible stack
  row with ribbon Fields: a sibling div.proof-pv-rib right after the stack row (kept when its html is the same), k strips x 24 px; the
  band height += the strips. getMeta('pvShow') 0-3, getMeta('pvOpen') = the Line names stacked to 3.
- compare-visits.open(): core.use('previous-visits').visits / valOf / date; rows = core.layoutFields() that pass 'Compare', numbers then
  comments, a row only when some cell has a value; #proof-compare z 2147483647 (as #proof-photoview).

## 0.90.1 (fix round, Prompts no. 288; unpublished)
- #proof-ask z-index 2147483002 for every question (make.py; the 0.75.0 '~' rule stays, now the same value).
- MEV 'close': mEmit('close') at the end of closeAllBoxes and at the start of openScan / openPhotos; paused-calls closeList on it.
- compare-visits: .cv-wrap (up-down) > .cv-grid (flex) > .cv-names (7.5em, never scrolls sideways) + .cv-cols (overflow-x auto, scrollLeft 0
  at open); each .cv-row in both sides gets the same px height (level(), again after a tap); .cv-c 126 px, left; .cv-t 2-line clamp.

## 0.90.1 split stage 1 (Prompts no. 289): CODE MAP (proof.js is now core/NN-name.js)
proof.js (6,616 lines, 864 KB) is cut, at its own section borders only, into 17 part files. They are still ONE function (the wrapper
opens in core/01 and closes in core/17), so a name declared in one part is used by others exactly as before. make.py (core_src) joins
them in name order and drops each part's '//@part' header lines: the joined text is byte-for-byte the 0.90.1 proof.js (sha256
decba1a5...9391) and index.html is the 0.90.1 page except the build stamp. Edit a part, run make.py, then check-parts.py (fails when
index.html does not hold the joined parts, a part name / number is wrong, the wrapper is broken, or core-src.js joins differently;
warns over 800 lines). Tests / tools that read the code as text use core-src.js. Who uses whom: python3 tools/parts-xref.py [NN].
New features still go in modules/ (no. 274); the parts are the old core, to be moved out one feature at a time (no. 289 Stage 2+).

| Part | Lines | Size | Holds |
|---|---|---|---|
| core/01-start.js | 290 | 42 KB | round notes, wrapper opens, PROOF_VERSION, sheet / door / token constants, labels (LB, T) |
| core/02-theme-settings.js | 486 | 64 KB | Theme tab, storage (lsGet / lsSet / big store), Settings tab (SETTINGS, setOf), esc / num / cap |
| core/03-tabs-slots.js | 331 | 39 KB | two-tabs rule, device name, profile, the slots (call, find, out ...), calc / fold, Comments / pick lists / defaults |
| core/04-tools-menus.js | 380 | 50 KB | capacitor, filter size, field menu, equip cycle, include / pin, Templates tab (TPLTAB, report items) |
| core/05-signin-templates-report.js | 311 | 45 KB | Google sign-in, test mode, Templates screen, report body / copy |
| core/06-call-types.js | 419 | 53 KB | Call types tab + question, History data (hist), condo / site pickers, place titles |
| core/07-scan.js | 387 | 59 KB | Scan (review, Fill, Undo), work-order reads, read ids / retries, scanned photos, place match |
| core/08-daylist-history.js | 296 | 47 KB | Day list + Check screen, Fill Undo chip, tags, History page, section gear, placeholder, fit text, press-and-hold |
| core/09-site-builder-nav.js | 449 | 57 KB | site builder, ask / closeAsk, tap guard, goView, clearFind, box kept in view |
| core/10-layout.js | 601 | 72 KB | rows -> layout (build), Structure / Items / Fields, Templates / Input style / Wheel rows, formula errors |
| core/11-places-reading-tweaks.js | 521 | 63 KB | Places / Place rules / Equipment, gviz reading, text Google hides, Tweaks tab |
| core/12-state-actions-ui.js | 626 | 60 KB | page state (load / reload), actions, Adjust bar, button feedback, message line (say), version badge |
| core/13-file-check.js | 292 | 41 KB | different from file (cards, close question) |
| core/14-systems-followups.js | 328 | 42 KB | systems strip, switchSystem / swapTo, + Add system, follow-ups, module events (MEV, mEmit) |
| core/15-photos-visits.js | 311 | 47 KB | Photos (box, sender, purge, tokens), Visits saver (saveCall, outbox) |
| core/16-panels-names-autofill.js | 231 | 29 KB | Panels, plain names, ?autofill=1 test page |
| core/17-views-wheel-end.js | 357 | 43 KB | Views (callView, applyVis, visPlan), the wheel, the bottom line (start-up), wrapper closes |

## 0.90.2 (fix round, Prompts no. 291; unpublished)
- core/07 openScan, core/15 openPhotos: closeAsk() at the start (marked 0.90.2). Code map unchanged (same parts, +1 line each).
- paused-calls: remove() closes the list when empty; askEl = its own Delete question, closed by closeList() when still showing.
- compare-visits: #proof-compare > .cv-top, .cv-hgrid (.cv-hn 7.5em border-box + .cv-hc sideways, scrollbar hidden), .cv-wrap (rows).
  Rows width max-content / min-width 100%. Scroll copy: 'lead' = the part last touched (touchstart / pointerdown / wheel); only the
  lead's scroll is copied to the other. level() pairs the strip rows too and pads the strip by the desktop scrollbar width.
  resize / orientationchange -> level() (rAF) while open; close() removes them.

## 0.91.0 split STAGE 2 (Prompts no. 292): CODE MAP now
Moved out of core/ into modules (code unchanged but for the names through core): plain names (60), the autofill test page (90, started ALONE
on ?autofill=1: registry start(core, only)), follow-ups (50). core/16 is now 16-panels.js, core/14 is 14-systems-doors.js. Module hooks in
core use MC(name, fn, ...args) = call it if the module is there. New doors (follow-ups): liveCall, liveView, reopenCall, paintDiffs,
openDiffs, askAtClose, openCard, closeFor, toggleTray.

| Part | Lines | Holds |
|---|---|---|
| core/01-start.js | 291 | round notes, wrapper opens, PROOF_VERSION, constants, labels (LB, T), M / MC (module hooks) |
| core/02-theme-settings.js | 486 | Theme tab, storage, Settings tab, esc / num / cap |
| core/03-tabs-slots.js | 331 | two-tabs rule, device name, profile, the slots (call, find, out ...), calc / fold, Comments / pick lists |
| core/04-tools-menus.js | 380 | capacitor, filter size, field menu, equip cycle, include / pin, Templates tab |
| core/05-signin-templates-report.js | 311 | Google sign-in, test mode, Templates screen, report body / copy |
| core/06-call-types.js | 419 | Call types, History data, condo / site pickers |
| core/07-scan.js | 387 | Scan, work-order reads, place match |
| core/08-daylist-history.js | 296 | Day list + Check, Undo chip, tags, History page, gear, placeholder, fit text, press-and-hold |
| core/09-site-builder-nav.js | 449 | site builder, ask / closeAsk, tap guard, goView |
| core/10-layout.js | 601 | rows -> layout (build), Structure / Items / Fields, round B2 rows |
| core/11-places-reading-tweaks.js | 521 | Places / Equipment, gviz reading, hidden text, Tweaks tab |
| core/12-state-actions-ui.js | 626 | page state, actions, Adjust bar, feedback, message line, version badge |
| core/13-file-check.js | 292 | different from file |
| core/14-systems-doors.js | 298 | systems strip, + Add system, MEV / mEmit, startModules + the core doors, the follow-up cell |
| core/15-photos-visits.js | 288 | Photos, Visits saver |
| core/16-panels.js | 191 | Panels, the AUTOFILL switch |
| core/17-views-wheel-end.js | 357 | Views, the wheel, start-up, wrapper closes |

| Module | Lines |
|---|---|
| modules/10-report-systems.js | 56 |
| modules/20-previous-visits.js | 102 |
| modules/22-compare-visits.js | 81 |
| modules/30-paused-calls.js | 80 |
| modules/40-template-sections.js | 65 |
| modules/45-pmi-notes.js | 84 |
| modules/50-follow-ups.js | 83 |
| modules/60-plain-names.js | 27 |
| modules/90-autofill-test.js | 38 |

## 0.92.0 CALL LIFECYCLE (Prompts no. 298; revised plan O301), unpublished
States: EMPTY, OPEN (live-saved), PAUSED (phone, max 5, saved first), cleared by New / Finish (no 'finished' state on the phone), SITE
DRAFTS (one new + one edit, phone only, with 'at'), TEST MODE (per phone). Rules now:
- Test ON: blurNow; a REAL call with content is paused FIRST (test mode still off), then test mode starts; list full -> ask. Test OFF:
  an empty screen loses __test; a test call with content asks Clear / Keep (the strip: one 3-button question).
- A __test call: never paused (New: Clear / Stay); never sends a photo (phAdd state, phPump skip); its test photos are purged later.
- Resume / follow-up reopen of a REAL call while test mode is on: ask to turn it off (and clear a test call on screen).
- Follow-up reopen with entries on screen: Pause / Finish / Cancel.
- Site drafts: never discarded without a question; review module 55 (setting 'Draft review').
- 'settle' event (core/13 settleAway) -> paused copy gets settleOn.
- #proof-topband (core/12 paintBand): the message line's slot, solid, page column only, z 6.
- New core doors: testMode, setTest, siteDrafts, dropSiteDraft, settleOn; clearCallNow (core/14) is the clearCall body.
- check-parts.py also runs node --check on the joined parts and every module.

## 0.93.0 + test-door-34 SCAN ROUND (Prompts no. 310)
- Door op 'ai' (test-door-34): JSON reply {kind, unit, lines[{label, value, sure, unit, volts}]} (responseSchema; thinkingBudget 1024 on
  gemini-2.5-*); aiParse_ -> items + the old text (sure, no volts) + kind / unit; facts {finish, thoughts, out, json}. fmt 'json2' (0.93.0
  pages) + no kind + no hint = auto: the work-order rules ride along ('IF the picture is a work order'), and kind 'daylist' = a 2nd read with
  aiDayList_. A 400 with the schema = once more without it. Rules: CUT-OFF LABELS (sure false, never invented), VOLTAGE COLUMNS (marked
  column only with its whole row; none marked = both, sure false), FIELDPIECE screens. MCA / heat kit follow the voltage rule (no 230 default).
- Page core/07: scanLinesOf (items or plain lines); scanRows routes by the line's unit, else the read's unit (scanSlotOfUnit; Furnace =
  indoor2 when a Field of Indoor 2 starts with 'Furnace'); a Field of the other unit goes to its twin (scanTwin by role: model, serial,
  product no., mfg, MCA, refrigerant, brand, ton) or nowhere ('wrongunit'); a generic line with no unit = pick (scanPickUnit). Unsure / volts
  rows unticked; one of the 208 / 230 rows per box. scanAi sends fmt 'json2', kind only when picked (Read as / Rescan as); the reader's kind
  goes on the read. scanShrink 2048 / 0.85. The kind buttons sit in the '...' menu (ps-more); proofc-scan-kind is removed at open.
- core/15: a scan photo with kind 'auto' is held 'kind' (phAdd) until phKindDone (the read's kind; kindDec for a shrink that is slower than
  the read): wo = held 'wo', daylist = phNoPlace, else released + labelled; phHolds releases a 'kind' hold after 5 min.
- modules/65-scan-history.js (CONTRACT in the file): add / fill / discard from core/07 (MC), open from the sheet, capFor from the Photos
  viewer; storage 'proof-containers.scanlog.v1' keyed by the call's own id (call.__scanlog via setMeta). Core doors scanPhoto, scanFrom.

## 0.94.0 REPORT STYLE (Prompts no. 316 S1)
- modules/12-report-style.js: text() / html() / rowText() hooks in core/05 reportBody, core/04 reportHtml, core/15 the Visits 'Report text'
  (null = Lines = the old path: modules/10 + core). Summary per system inside core.withSystem: header (rep.head), AH group, CU group (amps
  RLA / FLA from core.specRated, the capacitor from core.capSides: failed > over-rated > within), comments, other ticked lines, notes.
  Repair (not 'Report PMI types'): Date / Reason for Call / Unit / models / Recap lines / Outcome / Recommended next step. Style: this phone
  (proofc-rep-style) > Settings 'Report style'. core/04 BUL() keeps the bullet's space. modules/10 Lines: Scope call / house lines once.
## 0.95.0 START-UP (Prompts no. 316 S2)
- core/12 load('start'): savedBundle drawn first (show(..., 'saved'), info.readAt untouched, no offline retry), then readLayout +
  readTweaks; the late show waits while isTyping() or an overlay (UI_OPEN) is open. MEV 'shown' (reason) after every draw.
- modules/06-same-spot.js: proofc-spot {view, sys, y, tok, at}; restore on the first 'shown' (and the late one if the tech has not moved).

## 0.95.1 SCAN FIXES + REFUSED CELLS (Prompts no. 320 items 1-10)
- core/07: S0.pends[readId] (one slot per busy read), scanUnread, the rk chooser ('Let it decide' = auto); SCAN_FP_ALIAS / SCAN_SHSC
  (calculated SH / SC = 'chk' lines, never a box); scanAmpsRoute (by size); scanSanity (dup / check / chk calc); scanGotoHtml / scanMoveTo.
- core/07 lists: scanListOf(name) = SCAN_LISTS' values; scanListFix(r, name, [box, file]) matches 'A/B' to one list value (the box's
  own wins), else r.notlist (unticked, tick disabled, chips data-lv). scanListOk at tick, typing and Fill. scanRepl(r) = the box holds a
  different value: '.ps-repl' banner, Label scan.fillrep counts the ticked ones.
- Door test-door-35: REFUSED_ / LAST_REFUSED_; t.set / t.append / the Visits row fall back cell by cell on a data-validation error
  (isRefusal_); a change answers status 'refused' (+ reason); no Changes line for it; out_ adds refused: [{ tab, row, col, value, msg, key }].
- modules/66-save-refused.js: call meta 'refused' { key: { v, msg, sys } } from the answer (changes 'refused' + Visits cells by
  core.fieldByCol); .proof-cell.proof-refused + data-refused on Entry; cleared when the value changes or the change goes in.

## 0.95.2 (Prompts no. 322)
- modules/12-report-style: opOn = the visit token whose box the chip opened; the box shows when opening() or opOn === token; a focusout
  with an empty box clears opOn and repaints (the chip again). Chip: button[data-ropadd] .proof-rp-opadd.

## 0.96.0 (Prompts no. 324 stage 0): installable
- manifest.webmanifest (start_url / id ./index.html, scope ./, standalone), icons/, sw.js (network-first page, cache-first icons, never
  version.json), modules/05-install.js (registers on https; removes the manifest link on iPhone; EngineActions['install-app']).
- The public release copies index.html, version.json, DESIGN.md, manifest.webmanifest, sw.js, icons/ (+ test-script/Code.gs when the door changed).

## 0.97.0 (Prompts no. 324 stage 1)
- modules/24-history-compare.js; hooks MC('history-compare', 'html' | 'bar') in core/08 histHtml, 'label' | 'dec' in core/06 histView2.
- Doors: core.history() (rows / state / hg / sysName / paint / keep / open / fields / numOf / cmpDiff / callPid / callSys / callTitle / spec / net),
  core.realVal (untickedDefault = a pinned default not ticked; NOT the auto date).
- FCTL gets compare, cmpOrder, dec, cmpWith, section, calc (Fields 'Compare order', 'Decimals', 'Compare with').
- core/11 prefillSystem + core/13 ensureRecords: onePiece(list) = the only piece when its Type is package / RTU / rooftop (PIECE_ID_COL never crosses slots).
- core/15 save: untickedDefault -> ''.

## 0.97.1 (Prompts no. 324 stage 2)
- module 24: calcOf(F, r) (F.calc inputs by their Visits columns), specsOnFile(r) (core.history().pieces); hooks MC('history-compare', 'calc' | 'specsOnFile') in core/06 histView2.
- core/06 histReport: Entry order (eachCell), job lines left out. core/11 paintSpec: the Field's other rating columns. core/07 SCAN_FP_ALIAS: CTOA.

## 0.99.0 (Prompts no. 326 stages 1-3)
- core/03: call.__dok (ticked by the page) / call.__off (unticked by the tech); startTicked() from Settings 'defaults start ticked'. core/04 reportItems skips only a default the tech unticked; Settings 'report empty readings' = hide drops empty lines.
- core/07: a Fieldpiece check row is a tickable target (chk); hook MC('mfg-date', 'scanVal'). core/12 fitBoxLinesAll() = fit + growActs + ribbons (never a fit alone). core/09 keepInView skips read-only boxes. core/14 door setValChecked (refreshDiff).
- module 06-same-spot: moved on touch / wheel / key; keepAnchor (top visible partition + offset) corrected on DOM changes and 'shown' (Settings 'keep rows steady'). module 20: last good ribbon list kept 10 min.
- module 24: date pop-up, fixed X, width Settings, derive() via core.use('pt').sat, text columns read whole. module 26-mfg-date: norm / fromSerial by Brand / pass / tidyNow / scanVal. module 27-pt: tables from tools/pt-table-no329.txt, linear between 5 psig steps.

## 0.99.1 (Prompts no. 330)
- Two layers: callView.included (the line, label tap) and call.__ok (the answer, box tap). core/03 unapprovedAnswer(id) = a comment Field not approved; core/15 save and core/14 realVal blank it. core/04 reportItems: an unapproved answer is Pending; 'report empty readings' = hide drops every Pending line.

## 1.00.0 (Prompts no. 331 stage 1: capacitor)
- core/04: capInit(Fid) = the sides from the Field's Save to columns (lists, 'none', a dual); capPut(Fid, d) = the ONE write path (call.__cap, the Capacitor text, include, capMirror = the first side into the one-box Fields). Door core.cap (init / get / put / result / name / label / kind / report / vals / refresh / open).
- module 28-cap-split: overlays one input per side on the volts / amps rows and a result cell per side on the µF row, inside the box's partition (the box and its .proof-face hidden); repainted on call / shown / system / view and on any redraw of the Entry frame (MutationObserver). reportItems hook MC('cap-split', 'repSkip').
- 1.01.0 (stage 2): capResult uses a side's own c.tol; openCap(F, { side, key }) opens on a side and a wheel (door core.cap.open); a .pc-type box beside each wheel; core capLineV (volts with no amps -> an empty Line Voltage, call.__capLineV per system).
- 1.02.0 (stage 3): capBenchRes (c.bench), c.replaced, capHalfAsk (d.none), capCols() -> the save's values (per-side main-app columns); door capSides adds replaced / bench.
- 1.03.0 (stage 4): capPickSide(d, kind, rated) = a blank side of that kind (rating match first); core/07 review capSim (in-order side assignment, 'capfull') and apply via capPut (snapshot of the mirrored Fields for Undo).

## 1.04.0 (Prompts no. 334 stage 1: capacitor tester polish)
- core/04 openCap: no draft; commit() = capPut on every change (Entry repaint batched 120 ms); a snapshot on open for Undo (cap, the mirrored Fields, Line Voltage meta, include). capMigrate (direct -> bench), capChoice (the report choice per side, Settings default auto), capFill (Labels patterns with [optional] parts), capCols writes every result always.
- 1.05.0 (stage 2): SCAN_CAP bench keys; capPickSide(d, kind, rated, 'bench'); capFullSide / capNextId; r.capMode replace / add (review buttons data-capr); r.capKept -> the scan-history fill ('kept'); history 'partcap' for the single capacitor lines.

## 1.06.0 (Prompts no. 335: capacitor tester layout + results)
- core/04: capDec / capRDec / capFmt / capRng / capUfOf (Settings 'Capacitor decimals', 'Capacitor range decimals'); capIcon (CAP_ICON, SHEET_ICONS override); openCap layout rewritten (pop-over wheels: popAt + Close; capRowsAbove puts the Entry rows above the sheet, again at 250 / 600 ms unless the tech scrolls); capResult computes µF at full precision. core/07: a lone µF value = bench; the volts lines of a capacitor read are dropped (r.dropped -> history 'partcap'). Door core.cap: icon / fmt / rng / ufOf.

## 1.06.1 (Prompts no. 336)
- core/04 openCap: renders into .pc-body (the Panels bar and the footer stay); popAt measures the footer's top and the visual viewport; el.__go (an Entry capacitor box = that side, in place). core/09 keepInView: nothing for Entry boxes while #proof-cap is open. core/14 switchSystem closes the tester. core/16 Panels: Drag 'top edge' (pDrag.resize; kept hh as % of the screen); capFit (the tester above the keyboard while a Type box has focus).

## 1.07.0 (Prompts no. 338)
- modules/28-cap-split.js: the split box sizes are CSS variables (--pcs-fs / --pcs-f2 / --pcs-sm) set from Settings each paint (blank = the hidden box's computed size, i.e. the Items row / gear); fitCell / fitInput shrink to 10, hide that cell's hints, then shrink to the min. place() reaches the row's edge (the unit's room); the unit sub label gets .pcs-uhid. core.cap.choice for 'Capacitor box shows'. addSettings takes a 3rd argument: value checks.
- core/16 Panels: Drag 'move + stretch' (grip = pStart, the rest of the bar = resize; a moved panel keeps x / y + hh); a bar rebuild keeps its .pg-keep children and calls el.__intoBar (core/04 openCap puts .pc-tabs in the bar).
- tools/sheet-first-scan.js + tools/sheet-first-allow.json: the SHEET FIRST guard (test-proof-sheetfirst.js).

## 1.07.1 (Prompts no. 339)
- modules/28 paint: a focused split box is redrawn when the store value differs from its own last typing (input.dataset.mine); typed() calls #proof-cap.__sync. core/04: capBlurEntry() on openCap / openNum / openRating; el.__sync merges call.__cap into the tester's copy IN PLACE (an open wheel's side object stays); pick.__flush applies the wheel's shown value on check / Done / outside tap / closePicks.

## 1.08.0 (Prompts no. 340 stage 1)
- modules/32-entry-ui.js: the long-text pop-up (Fields Edit in = pop-up; FCTL carries editIn / find), the round's Labels / Settings. core/04 openFMenu: lineName (equipLabel), fileHead, menuExtra (pop.edit, contact links). core/11: contactPlace(), fillPlaceLines() / placeLineVals() (call.__autoFill keeps what was filled). core/14 paintStrip: the Add system size from Settings; switchSystem fills the lines. core/13 the card title with the Type.

## 1.09.0 (Prompts no. 340 stage 2)
- modules/45-pmi-notes.js: a note line '[<Visits column>] text' = under that Field's report item (items() places it after the line and its earlier notes; ids 'note:<hash of the line>'); core.reportOrder (callView.order) re-sorts when a note was moved with the arrows. canNote(F) / open(true, fid) from core/04 menuExtra. A Recap-shown call: only the [ ] lines become notes; the Recap item keeps the rest. modules/12 Repair: the [ ] prefix dropped from the recap lines.

## 1.10.0 (Prompts no. 343)
- modules/32-entry-ui.js: the contact menu (Settings Contact buttons = tap the value; core.actLinks / contactPlace doors; reuses #proof-fmenu with class pp-contact). modules/45-pmi-notes.js: hideBox (core/17 visPlan), view / merge (core/03 boxValOf, core/09 input, core.boxView / boxMerge for the pop-up). core/01 noTags (History hg, Compare). modules/12: Summary notes placed by each Field's line (mark) or its equipment head; Repair notes under the model / serial line. core/14 paintStrip: the two-line Add system.

## 1.10.1 (Prompts no. 344)
- core/02 themeVars(): <style id="proof-theme-vars"> = --th-<role> for every TH_ROLES row, dark (body:not(.light-theme)) and light (body.light-theme), from THEME or the defaults; written at start and on every applyTheme. Module CSS uses var(--th-<role>, #hex) (the scan skips var() declarations). New roles pass / fail / lit / ontext. tools/sheet-first-scan.js: only var(--th-*, #hex) fallbacks are sheet-backed; the TH_ROLES block is skipped.

## 1.11.0 (Prompts no. 346)
- core/11 placeLineVals: a Level house place = site / building / unit from its Address (Settings 'House as its own site', 'House building name'); fillPlaceLines returns whether it changed; core.fillLines() (door) fills + redraws, called by entry-ui on 'shown'.

## 1.12.0 (Prompts no. 348)
- core/02 setNum(key, default, lo, hi) + numChk; the limits read it where they are used (core/03 LIST_MAX_, 07 scan, 08 HOLD_MS_ / compare, 15 PH_* / the auto-save loop; modules 06, 30, 50). core/14 modSizes(): the module <style> elements (those added by startModules) are rewritten from their original text with Module font scale and Min touch target px; run after the modules start and after each sheet read.

## 1.13.0 (Prompts no. 350 stage 1)
- core/07: scanMinLines(kind) + the 'short' second read inside scanAi (again.short keeps the first answer; the longer one wins); scanPlaus(rows, lines, read) after the review rows are built (r.plaus = range / volts / same; unticked). FCTL carries hmin / hmax. tools/scan-bench/fixtures.json + test-proof-scanbench.js = the mapping bench.

## 1.14.0 (Prompts no. 350 stage 2) + door 36
- test-script/Code.gs: benchFolder_ / benchList_ / benchPhoto_ / benchSave_ (NEED_ owner; photoInRoot_ keeps benchPhoto inside the folder;
  BENCH_TAB_ 'Bench reads', BENCH_COLS_). READ_ALLOW_ + 'bench', 'bench reads'. Prompt line 'EVERY VALUE'. test-harness fake folder getFiles.
- core/14: doorPost(op, body, ms), scanLabels(kind), scanModel(), scanBenchRows(items, kind, unit) (the review mapping without a page
  system: scanRows on a 'BENCH' system), mod(name). modules/67-scan-bench.js: load / run / judge (label contains, box contains or '-' =
  skip, value numeric equal) / save; Settings 'Bench folder'; Labels bench.*. modules/65: the 'Scan bench' button (data-h bench).

## 1.15.0 (Prompts no. 351 stage 1) + door 37 (held)
- Code.gs: doPost 'empty request'; benchPhoto_ -> drivePreview_(id, px) (Drive v3 thumbnailLink with ScriptApp.getOAuthToken, '=s<px>')
  for non jpeg / png / webp or > PHOTO_MAX_; benchSave_ writes by the tab's header and appends missing BENCH_COLS_. Harness: ScriptApp,
  fake preview link (file.preview / previewMime; drive.px).
- core/14: doorPost lost / needSignIn -> authRefused; scanShrink(blob); scanBenchRows val never undefined. modules/67: fresh(), readPic /
  one (retry once, save each), run (Stop, skip done, summary), doneGet / doneSet (localStorage 'proofc-bench-done' per version + folder),
  wake lock (Settings 'Bench keep screen on'), closeFor(['scan']) on open.

## 1.16.0 (Prompts no. 351 stage 2) + door 37
- core/07: scanTidy(lines, read) inside scanLinesOf (g, j, i, b via scanCharge + CHG_LB); scanRows: Delta T / P guard, tag-only (a),
  cap row 'meas' (the meter µF when volts > 0); scanPlaus: scanCapPlaus (e: scanCapNums m1 / m2 / calc, Settings 'Capacitor check percent')
  and scanPlaus2 (c, d, f); empty read = min lines 1 + T('scan.empty'); scanFill: meter result -> sd.uf + sd.meter { v, a }.
- core/04 capResult: a side whose meter { v, a } still equals its volts / amps uses its uf (the meter result), else 2652 x A / V.
- core/02 Settings: factory charge unit / decimals, capacitor check percent. core/01 Labels scan.plaus.cap / modelpn / air / deltat / unit,
  scan.printed, scan.tagonly, scan.capmeter, scan.empty, scan.cap.*. core/14 scanBenchRows carries the check text. modules/67 empty reads.
- Code.gs door 37: prompt lines, AI_SCHEMA_ reason, aiParse_ / aiCall_ pass reason.

## 1.17.0 (Prompts no. 352 stage 1; Task no. 353) + door 38
- Code.gs: aiPrompt_(…, words) LABELS / printed / uom / listed / legible rules; AI_ROWS_PROMPT_ + b.rows (plain text, res.rows); AI_SCHEMA_
  printed / uom / listed / legible; aiLimits_() (Settings first); benchFolder_ = settingOf_(book_(), 'Bench folder'); benchList url;
  BENCH_COLS_ + Mapped; READ_ALLOW_ + 'tag words'. Harness: o.aiRows + script.rowCalls (the transcript never eats an o.ai answer), getUrl.
- core/07: scanBlank, UOM, TAGWORDS_START / tagWords / tagWordOf, inrushField; scanLinesOf carries printed / uom / listed / raw; scanRows
  per line: list -> listed false -> inrush -> unit misfit -> 0 V -> amps by printed words (scanAmpsRoute returns { motor, guess });
  scanTagFix (file slot, unit2, circuit2, transcript compare + not placed); scanPlaus2 air by printed + the order check; scanAi wantRows /
  fin() (the second read), no stacked reads. core/03: TAGWORDS, percentOf, calcIn ('rated:<col>'). core/10: gviz('Tag words') +
  parseTagWords (kept in the phone's bundle). core/02 Settings: scan blank words, inrush amps field, scan amps by size, scan tag second read.
- modules/67: words + second read + Mapped + the limit stop (Labels bench.limit).

## 1.18.0 (Prompts no. 352 stage 2)
- modules/67: #proof-bench = .bn-top (flex none) + .bn-list (the only scroller; scrollTop kept over paint); a.bn-pic (f.url); bad(x) =
  plaus / aside / unsure -> span.bn-flag + .bn-nflag (Labels bench.flags); why() (Labels bench.needsignin / bench.owneronly).
  core/14: signedIn(), roleKnown(). modules/65: .sh-benchwhy.

## 1.19.0 (Prompts no. 354) + door 39
- core/07: scanTidy nonum; cap lines by printed words (rated / variation / voltage across / start winding), cap.__top (the top tile) ->
  aside 'toptile' or a lone bench (r.lone; capSim -> plaus 'toptile'); legible only without read.rows; scanTagFix(…, V) transcript rows:
  mine (on its line, plausWith both values) / placed by Tag words (second) / shown rating-like / fine; scanPlaus2 free checks (mcalow,
  fusesize, lra); review .ps-row.fine + .ps-finebtn (scanS.showFine; CSS in make.py). modules/67: bModel() (Settings 'Bench AI model'),
  fine rows folded. Code.gs door 39: two prompt sentences only.

## 1.20.0 (Prompts no. 355) + door 40
- core/07: isHeatW, tagTol (Settings 'Tag check tolerance amps'); scanTidy: fuse-or-breaker line -> two lines (l.fb), heat kW watts; scanRows
  per line: isHeat (no twin, no gen, no Tag words), Delta T, the Tag words cover rule (60 %), number box / number rating (aside notnum),
  capHint + 'Capacitor Rated MFD', tag-photo capacitor volts; after the loop: bench vs rated (+ variation) -> aside notuf / capOff; the
  same amps twice; heat table fold (noteOnly row); scanPlaus: L0 (no heat lines) for multiV, 'same' not for fuse / breaker / heat;
  scanPlaus2: own() rows, swap, order with tol; scanTagFix: rows cleaned ('WORDS PRINTED', '?'), no-colon pairs.
- Code.gs door 40: AI_ROWS_PROMPT_ reworded; four reader sentences.

## 1.37.2 SMALL FIX ROUND ON 1.37.1 (Container Engine Prompts no. 90; Antigravity M89 #1 + minor, Task M90 7b; Danny 2026-12-13 16:29 'Go ahead.'), released 2026-12-13; no door change (door 47)

- Panels 'Who can see' with the Engine popup box switch off: the photo viewer (which only hides itself) is now removed when it is refused, so a 2nd open is refused too (1.37.1 let the 2nd open through).
- Version badge: before the script has ever answered on a phone, a tap says 'this page needs door 47' (not 'test-door-47': live or test is not known yet). When the script does not answer, the message says when this phone last heard it ('... last answer this phone heard (at hh:mm)'); the time is kept on the phone ('proof-containers.doorat.v1'). Label door.last takes {at}.
- Tests: test-proof-people3.js (port 12830) F1, W1 (both fail on 1.37.1). Small round: no Task / Antigravity rows (Danny 08:27).

## 1.37.1 FIX ROUND ON 1.37.0 (Container Engine Prompts no. 88; Antigravity M85 fix-first 1-5, Task M87 blocker, no. 87 badge; Danny 2026-12-13 15:27 'Proceed.'), released 2026-12-13; DOOR 47

- Clear mine, signed in: clears ONLY your own look for this device type (Person + Device type rows). This phone's old rows and the group looks stay on the sheet, and the old phone rows no longer come back in their place (kept on the phone, 'proofc-twmig.v1'). Before: it deleted the phone's old rows and left yours.
- Settings 'Who can adjust' now also hides / blocks Live / edit, Advanced (the inspector), Clear mine and the section gear menu; door 47 checks it too for every save and clear (a refusal never holds this phone's call saves).
- Panels 'Who can see' also works for the 9 pop-ups behind the 'Engine popup box' switch while the switch is OFF (e.g. the Paused list). The two-tabs cover is never hidden.
- Old-door safety: a look by person, or for a group, is sent only when the door answering is 46 or newer AND the Tweaks tab has columns G Person, H Device type (the page learns this from the sheet read; door 47 also says it). Otherwise Save / Clear mine work by this phone's name as before, and 'For: everyone' says 'Not saved (newer door needed)'. Door 47 refuses a person / group save without the columns (door 46 wrote it by device). The one-time copy also runs on the quick start (the phone's saved copy).
- A group's piece looks (e.g. a label's own size) are no longer counted as your changes (they were copied into your own look on Save).
- Version badge: this page needs door 47 (was 12, so door 45 said 'up to date'). A tap on the badge asks the door again first; when it does not answer it says 'did NOT answer just now; the last answer this phone heard: ...'. The amber message says to use the pencil on the EXISTING deployment (a new deployment gets a new link). A Reload whose door ping failed adds 'script NOT answering'. Words: Labels door.asking / door.last / door.none / door.old / door.ok / door.how / door.noanswer.
- Small: Save for also offers viewers; door 47 refuses a group look with an unknown device type.
- Door 47 (test-script/Code.gs, line 1 '// DOOR 47'): Who can adjust check (needAdjust), no person / group save without columns G/H (noPeople), Tweaks GET answers people true / false, bad group type refused. Paste needed.
- Tests: test-proof-people2.js (port 12820) D5, D6, C1, C2, A1, V1, O1, Q1, B1 (all fail on 1.37.0); test-proof-people1.js D2 now expects the door-47 refusal.

## 1.37.0 LOOKS PER PERSON + DEVICE TYPE, ACCESS LEVELS FROM THE SHEET (Container Engine Prompts no. 84; Danny 2026-12-13 13:05 'linked to the phone', 13:22 'Proceed.'), released 2026-12-13; DOOR 46

- A saved look (Tools > Save tweaks, the gear box's Save) belongs to the signed-in PERSON + the DEVICE TYPE (iPhone, Android, iPad, Mac, Windows, ChromeOS, Linux): an iPhone look and an Android look are kept apart; a new phone of the same type gets the person's look. Not signed in = this phone's name as before.
- Tweaks tab: new columns G 'Person' and H 'Device type' (the 'Save address' moves right of them). Person = the Access Person (the door takes it from the sign-in, never from the page), or a group word: everyone / viewer / tech / admin / owner. Both blank = an old phone-name row. Without the 2 columns everything works as today.
- Layers, one order: the sheet -> group looks (everyone, then the person's role) -> the person's look for this device type (or, until they have one, this phone's old rows) -> unsaved changes on this phone.
- The first signed-in open on a phone COPIES that phone's old rows to the person + type, once (the old rows stay; undo = delete the Person rows).
- Save for: the owner (or the roles in Settings 'Who can save looks for a group') gets a 'For: me (iPhone)' button next to Save: tap = everyone / techs / admins / owners; that saves the look on screen for that group (all device types).
- Settings 'Who can adjust' (blank = everyone = today): below it, no Adjust in the tray, no section / pop-up gears, Tools > Adjust and Save tweaks say it is not open to your role.
- Panels column 'Who can see' (blank = everyone): a role below it never gets that pop-up (it closes at once with a note).
- DOOR 46: Tweaks read (GET) also sends the person's rows and the group rows; Tweaks write takes scope person (Person from the sign-in) / group (role checked against 'Who can save looks for a group', blank = owner only) / device (as door 45); the copy is skipped when the person already has rows for that type.
- Values with no sheet key: the device-type words (from the browser), the group words, the Save for order (me, everyone, tech, admin, owner).
- Tests: test-proof-people1.js D1-D4 (door) + P1-P7 (page); 10 of 11 fail on 1.36.1 (D2 = the no-columns case, same as door 45 on purpose). test-harness.js: option tweaksExt / tweaksRows, Tweaks read uses the tab's own headings.

## 1.36.1 FIX ROUND ON THE LAST GRID BOXES (Container Engine Prompts no. 85; Antigravity M83 + Task M84 + Danny's 'Label bar under the keyboard'), released 2026-12-13; no door change (door 45)

- The gear box on the full-screen photo viewer and Compare visits opens IN FRONT of them (they step under it while it is open; before, it opened hidden behind and the X stopped working).
- The grid-drawn Compare visits and Scan bench scroll up and down with a long list; their top Section stays pinned (Compare visits' title no longer sits 12 px off the top).
- Tools > Adjust open: a tap on a button of the grid-drawn Sign in, Templates or file card picks its cell instead of running the button (the Adjust pick runs first, window capture).
- The gear box's Label text box: when the phone keyboard comes up, the gear box moves up just enough to sit above it; after Done (keyboard down) it goes back where it was. The page never moves.
- A typo in the Scan sheet's Panels Inside warns once (as the other boxes do); today's Scan sheet is used.
- Starter rows (fixtures/pop-more-rows.json): Sign in, Templates and Day list get a pinned top Section of their own ('Sign in top', 'Templates top', 'Day list top'); the rest scrolls. Live rows change only on Danny's OK.
- Values with no sheet key: layout CSS only (stacking order, the 44 px title-bar offset in Compare visits).
- Tests: test-proof-gridpop16.js F1-F6 (all 6 fail on 1.36.0).

## 1.36.0 THE LAST BOXES DRAWN BY THE GRID, ROUND 2 OF 2 (Container Engine Prompts no. 82; Danny 2026-12-13 11:22 'Let's get the stuff going'), released 2026-12-13; no door change (door 45)
- The Scan bench, Compare visits and the Scan sheet can be drawn by the grid (Panels 'Inside' = 'pop scan bench' / 'pop compare visits' /
  'pop scan'). Inside blank = today's boxes exactly. With this, every Panels pop-up can come from the grid.
- New parts: bench title / status / summary / again / run / stop / save / close / list; cv title / x / dates / table (the dates strip and the
  table still slide together); scan title / history / x / photo / album / speak / menu / menu list / read next / hint / paste text / paste buttons
  / status / review / read as / retry / photos / lines / questions / copy / day list / other / undo / cancel / fill. 'scan other' holds anything
  the Scan sheet shows that has no part of its own yet (nothing is ever lost); the read lines, photos and questions are one part each.
- The Scan sheet repaints often (each read): every paint goes back through the grid; its two hidden file inputs stay in the box; when the grid
  cannot draw it (a button left out) it paints today's sheet plainly once, with a note naming the part.
- CSS (make.py): the Scan / bench button rows and the footer lose their own frame inside cells (the pinned bottom Section is the footer now).
- Starter rows: fixtures/pop-more-rows.json now 67 Structure, 95 Items, 10 Panels Inside (Scan: top Freeze yes, footer Freeze bottom).
- Tests: new test-proof-gridpop15.js (port 12790) T1-T6: Inside blank = today's 3 boxes; all 3 grid, no warning; Scan: … menu, Paste text, As is
  -> lines in their cell, Fill pinned, X; bench Read again + Close, Compare visits table + X; Album left out = today's sheet + note (also after a
  repaint); Gear yes on Scan = the gear box picks Close without closing. Lanes gridpop15 / 14 / 4, enginebox1 / 2, compare3, r83 pass (r83 UPG
  needs an old build not here); scanbench hangs here on 1.34.1 too (the browser closes), not this round.

## 1.35.0 THE LAST BOXES DRAWN BY THE GRID, ROUND 1 OF 2 (Container Engine Prompts no. 82; Danny 2026-12-13 11:22 'Yeah, let's proceed... Let's get the stuff going'), released 2026-12-13; no door change (door 45)
- 7 boxes can now be drawn by the grid, like Long text / Filter / Capacitor (1.30.0-1.31.0): the file card ('different from file'), Sign in,
  Templates, the Day list, the History compare date pop-up, the full-size photo viewer and the two-tabs cover. Panels 'Inside' = 'pop <name>'
  + Structure Screen 'pop <name>' rows + Items Slot 'pop-part' (Content = the part). Inside blank = today's box exactly. Each box still builds
  its own pieces (buttons, the door link input, Google's button, the pinch / swipe photo, the template field list); the grid only places them.
  A list that flows is one part (the template field list, a day-list group of cards, the compare lines), like 'photos list'.
- New parts (core/01 POP_PARTS; today's sizes in POP_FS): card title / file / entered / hint / conflict / photo view / keep / take / typo / new /
  leave / follow / later / photo / back; signin title / x / who / role / look / device / message / switch / google / pass / out / door / test;
  tpl title / x / pick / info / use / copy / reset / save / owner / new name / list; day title / x / info / new / file / maybe / own;
  hcdate title / x / lines; viewer count / x / photo / caption / prev / next; tabs text / button. A button the rows leave out = today's box + a note.
- One helper core/16 popKids(el, k, parts) (also core.popKids / core.popOn for modules): the grid could not draw it = the box's own children
  go back exactly as they were. popRepaint knows the 7 boxes (a main redraw redraws them). FUNNEL: no new block; the existing popGrid way.
- Once grid-drawn, Panels 'Gear' yes gives the box its gear on the title bar (1.34.0). Sign in / Templates no longer close on a tap in their own
  gear box or the Adjust bar (core/05 outside tap + popHold).
- CSS (make.py): the two covers keep their dim backdrop and the grid takes the card look; the photo viewer's arrows sit in their own cells;
  list buttons inside one part keep their own sizes. Layout only, no sheet key needed.
- Starter rows (made-up layout = today's order): fixtures/pop-more-rows.json (41 Structure, 57 Items, 7 Panels Inside).
- Tests: new test-proof-gridpop14.js (port 12780) S1-S7 + S1b: Inside blank = today's 7 boxes (with or without the rows); Inside set = all 7 grid;
  file card buttons in cells + Later; Sign in door input / Google box / Test mode + Templates X; Day list Skip + X; photo viewer › + X, two tabs,
  compare date X; Copy left out = today's box + note; Gear yes on Sign in = gear box picks a line, Size + works. S1b / S2 fail on 1.34.1.
  Lanes gridpop14 / 12 / 6 / 5 / 1, enginebox1 / 2, entryui = all pass; r92 (old builds missing here) and r103 D1 / D2 / D4 fail on 1.34.1 too.

## 1.34.2 ADJUST: PAGE STAYS STILL, TRAY BUTTONS ADJUSTABLE, FASTER POP-UPS + PLANNER TESTS (Container Engine Prompts no. 81; Danny 2026-12-13 10:41 'keep moving forward', 10:42 tray 'we'll try that', 10:43 Pop-up parts tab 'Yeah, okay'), released 2026-12-13; no door change (door 45)
- Tools > Adjust opening / closing keeps the box in the middle of the screen where it was (core/12 pageAnchor / pageRestore; Edit shows hidden
  Lines above it, the page moved down 120 px). Not the Tools tray or pinned top rows as anchor. A box picked since wins (its own scroll).
- Edit mode gets 60 vh of scroll room under the page (make.py CSS) so a box near the end can be brought above the bar. No sheet key (layout room only).
- The Tools tray stays open when Adjust opens (1.27.2 closed it); with Adjust open a tap on a tray button (Save, Reload, Profile, Clear...) PICKS it
  to adjust; Adjust and Tools still act.
- Adjust over a grid pop-up: the redraw skips the main rows (empty stand-ins while the pop-up draws; same DOM). Measured 36 ms -> 20 ms a redraw.
- LIVE sheet (Danny 10:43): new read-only tab 'Pop-up parts' (Pop-up | Part | Kind | Where it goes | Notes | Read only note), 118 rows; undo = delete the tab.
- Tests: gridpop12 N13 (fails on 1.34.1) no shift when Adjust opens scrolled down; N14 tray stays open + tray buttons picked; N15 pop-up in Adjust
  draws only its own cells. gridpop3 R1 rewritten: scroll FIRST, then Adjust (fails on 1.34.1); tray stays open. New test-proof-gridpop13.js
  (port 12770): O1 piece Position + D-pad saved and still there after Reload; O2 Back to the sheet (2 taps) clears piece looks; O3 gear box X then
  Tools > Adjust = normal bar; O4 gear box reopens scoped; O5 D-pad in the bottom bar. Lanes gridpop13/12/11/10/3/2, r3, r4, r5, r6, r13a =
  347 PASS / 2 FAIL (r3 6g at 360 + 390 px, keyboard up: fails on 1.33.7 and 1.34.1 too, not this round).

## 1.34.1 POP-UP GEAR BOX: NO 'SELECT SEVERAL' + 6 MORE TESTS (Task M80; Danny 2026-12-13 10:30 'Go ahead'), released 2026-12-13; no door change (door 45)
- A pop-up's gear box hides 'Select several' (it picked nothing there and stalled the edits until tapped off); a section's gear box shows it as before.
- Tests (test-proof-gridpop12.js): N7 (fails on 1.34.0) Select several hidden in a pop-up gear box; N8 the comments list stays open while its
  gear box changes a cell; N9 a pop-up change survives Reload; N10 Gear yes on the Tools tray and Report (closes back on Entry); N11 Gear on a
  Section's 2nd Line = footer note; N12 Dim behind tap + the gear box's own X. Lanes gridpop12 / 11 / 10 / 2 = 45 PASS / 0 FAIL.

## 1.34.0 THE GEAR BOX ON EVERY SECTION AND EVERY GRID POP-UP (Container Engine Prompts no. 77, Danny 2026-12-13 09:51 'Okay, go ahead'), released 2026-12-13; no door change (door 45)
- New Structure column 'Gear' (first Line of a Section; blank = today): yes = that Section gets the gear on any screen (2+ columns, no title
  Line, the header rows, the Tools tray, Report ...); no = never a gear. A Section with no title Line gets the gear in its top-right corner.
  A bad value = a footer note and today's rule.
- New Panels column 'Gear' (blank / no = today): yes = a gear on that pop-up's title bar, left of the X (only a pop-up drawn by the grid,
  Inside set; never on the gear box itself). It opens THE gear box (same rows 'pop gear a' / 'pop gear b', same Adjust parts), titled
  '<Pop-up>: whole box' (Labels 'gear.whole.pop'), floating above the pop-up. A tap in the pop-up picks that cell (its buttons do not act);
  a tap on the main page does nothing; Size / Position / Save tweaks work as on a section. The same gear again closes it; closing the
  pop-up closes the gear box and gives the Adjust parts back to the Adjust bar.
- One scope for every place: the whole-box steps (Text size / widths / Back to the sheet) act on the Section's or the pop-up's cells.
- The gear box closes when its Section is no longer shown (any screen), not only off the Entry screen.
- A picked pop-up cell is named by its part ('paused 1: resume'), not its id.
- Labels 'gear.whole.pop' ('{name}: whole box') and 'gear.bar' ('{name} settings', read aloud).
- Not in this round: pop-ups still drawn by code (Compare visits, Day list, Sign in, Templates, file card, Scan sheet, photo viewer ...).
- Values with no sheet key: the corner gear's 32 px size; the gear box over a pop-up sits above it (z-index).
- Tests: test-proof-gridpop12.js (port 12760) N1-N6 (N2-N5 fail on 1.33.7); lanes with gridpop11 / 10 / 9 / 5 / 4 / 2: 64 PASS / 0 FAIL.

## 1.33.7 ANTIGRAVITY M77 FIXES: VALUES REALLY MOVE UP / DOWN (+ gear box leftovers) (Danny 2026-12-13 09:51 'Okay, go ahead'), released 2026-12-13; no door change (door 45)
- Capacitor volts / amps values (typing boxes): iPhone keeps a typing box's words centred, so 1.33.6's padding did nothing there. Now a lined-up
  typing box shrinks to its words (no native look, line height 1.1, height auto) and the BOX moves inside its square (top / middle / bottom).
  A tap anywhere in the square still types in it.
- Capacitor uF value: its own top gap is dropped while lined up; at the bottom it takes the last place (its % line goes above it).
- Regular value boxes (inside a form drawn as display: contents) now line up too (the real holder is found). A piece in a line of text (the
  last-visit line) has no room: only the middle row of squares works for it.
- Door 44 save: only a piece's vAlign rows stay on the phone; its other looks still save (before, every piece row was held back).
- Gear box: the line-up squares and the D-pad are 24 px rows in the gear box, so all 9 fit between the pinned rows at Height % 40.
- Leftovers: a whole-section step (text size, widths, Back to the sheet) updates the 'not saved' count at once; design B (no note line) says
  the step on the Save row; tapping the same gear again closes the box; a pop-up cell's Label = its small label (Tools > Adjust).
- Tests (fail on 1.33.6): gridpop11 M7 (at 40 %, 3 taps per square), M9 (screenshot pixels move), M11 (uF with a real reading), M12 (regular
  box + last-visit line), M13 (door 44 holds only vAlign), M14 (leftovers); gridpop2 Q6 (pop-up cell small label). Lanes 6 files 60 PASS / 0 FAIL.
  WebKit is not installed here, so the iPhone engine was not run; the fix avoids the native typing-box look on purpose.

## 1.33.6 UP / DOWN REALLY MOVES THE VALUE; NO ROW HALF UNDER THE PINNED GROUPS (Danny 2026-12-13 09:14, IMG_5639-5641), released 2026-12-13; no door change (door 45)
- Bug: a capacitor value (its typing box) fills its box, so top / bottom had no room and nothing moved. Now a piece that fills what holds it
  moves its WORDS inside it: top = words at the top of the box, bottom = at the bottom (the box keeps its size and border).
- A grid pop-up with pinned rows (Freeze yes / bottom) snaps when a scroll stops, so the next row sits fully below the pinned top (no chip row
  half under the groups row). The snap line is measured where the pinned rows really sit (again on each scroll).
- Values with no sheet key: the words' own height (font size x 1.1) used to work out the room; the 4 px gap under the pinned row.
- Tests: test-proof-gridpop11.js + M9 (Select several, both capacitor values: top / bottom / middle) + M10 (40 % box scrolled 12 / 30 / 50 px:
  no row half under the pinned groups). Both fail on 1.33.5. Lanes gridpop11 / 10 / 9 / 2 / 6 = 51 PASS / 0 FAIL.

## 1.33.5 ALL 9 LINE-UP SQUARES WORK, PIECES TOO (Danny 2026-12-13 09:02, IMG_5638), released 2026-12-13; DOOR 45 (only for saving a piece's up / down)
- Bug: in the gear box the line-up squares were 44 px tall in 34 px rows (the bar's 44 px button rule won), so the middle row covered the top
  and bottom rows and only left / center / right could be tapped. Now every square is 34 px and takes its own tap.
- A piece (and Select several with pieces) now lines up top / middle / bottom too (was the middle row only). Its look p.pieces[id].vAlign is
  drawn after each redraw (a piece held by a column = its top / bottom margins, by a row = align-self, a floating one = top / bottom).
  Horizontal line-up of a piece in a row now uses its margins (align-self moves it up / down there).
- Door 45: Save tweaks takes a piece's vAlign ('<Id>#<piece>' rows). With door 44 those rows stay on this phone (the note says so); the rest saves.
- The two half-hidden buttons above Save in IMG_5638 are 'Back to the sheet' and 'Close' (the last middle Line); scrolled to the bottom they show in full.
- Tests: test-proof-gridpop11.js + M7 (squares full size, each tappable), M8 (Select several, two pieces: top-left / bottom-right + Save rows);
  M3 now expects all 9 for a piece. M3 / M7 / M8 fail on 1.33.4. Lanes gridpop11 / 10 / 9 / 2 + r4 = 105 PASS / 0 FAIL.

## 1.33.4 POSITION = LINE UP + MOVE IN ONE GROUP; GROUPS AND SAVE ALWAYS SEEN (Danny 2026-12-13 08:39 + 08:40 'go ahead'; IMG_5637), released 2026-12-13; no door change (door 44)
- Align and Nudge are ONE group, Position. Left half: a 3 x 3 line-up grid (top / middle / bottom x left / center / right), so a box can now be
  lined up to the top or bottom too (the cell's vAlign, already a Tweaks property). Right half: the D-pad. Every button sits in a fixed cell.
  A cell with a small label gets a Text / Label switch above the D-pad. A piece (and the version badge) lines up left / center / right only
  (the other 6 squares are grey): a piece's up / down line-up would need a door change; the badge's tweaks take no move.
- The groups row is now 8 buttons + Select several (2 across) = exactly 2 rows of 5.
- Settings 'Adjust groups box / label / button / title / badge / piece': 'position' is the new name; old lists with 'align' or 'nudge' still work
  (read as position), no warning.
- Sheet (not code): the gear box rows 'pop gear a' are split in 3 Sections: 'Gear A top' (title + groups, Freeze yes = stays at the top),
  'Gear A' (chips + controls first, then the rest, scrolls), 'Gear A foot' (Save, Freeze bottom = stays at the bottom). Same in fixtures.
- Values with no sheet key: the line-up squares' size (34 px rows) and the Text / Label switch look (CSS, like the rest of the gear box).
- Tests: test-proof-gridpop11.js M1-M6 (port 12750); M1-M6 fail on 1.33.3. gridpop2 / 9 / 10 and r3 / r4 / r5 / r6 / r15 point at Position.

## 1.33.3 CHIPS IN A GRID, AMBER ON EVERY PICKED PIECE (Danny 2026-12-13 08:25-08:27 'go on both of them'; Antigravity M71), released 2026-12-13; no door change (door 44)
- No sideways chip strip any more: the chips sit in a grid (4 across, uniform size, smaller text, each with its own border), all on screen
  at once. The groups and Select several sit in a 5-across grid (2 rows). Shorter chip names ('Herm V value', 'Visit date').
- The colour swatches sit in fixed cells (4 across) inside the controls area, so Save never moves (Antigravity M71: at 390 px they wrapped
  to 5 rows and pushed Save down 46 px). The D-pad is a little shorter in the gear box.
- Select several: every picked piece on the page shows the amber outline. A value inside a capacitor box (its typing box) is drawn with
  the outline inside its edge (outside it was cut off by the box, so only the small numbers showed it).
- The chips are only redrawn when they really change (a redraw under the finger stopped the box scrolling on iPhone).
- No checker prompts this round (Danny 08:27: small fix rounds skip Task / Antigravity; his own test).
- Tests: test-proof-gridpop10.js K12 extended (every chip / group inside the box, no sideways scroll, own border, Nudge / Colour / Size
  switches never move Save, amber on both picked values, inside the edge) = fails on 1.33.2. Engine unchanged.

## 1.33.2 GEAR BOX IN FIXED ROWS (Danny 2026-12-13 08:12 'go ahead. Let's get this fixed'; Antigravity M69), released 2026-12-13; no door change (door 44)
- The section gear box's Adjust parts sit in fixed rows that never move when the pick changes: the groups row (all 9 groups always there:
  one that does not apply is GREY, never hidden, so Width no longer comes and goes; a Settings 'Adjust groups ...' list greys the others),
  Select several on its own row, the chips as ONE strip (swipe sideways for more; always there, empty when nothing is picked), the
  controls with a fixed minimum height (the D-pad fits), the Revert / Save row one line; the title, selected and field lines one line.
- The check mark of a picked chip is drawn ON the chip (a small purple dot with a tick), so a chip never gets wider (Antigravity M69:
  the '✓ ' text widened the chips and wrapped the strip, +38 px jump at 390 px).
- Select several: the selected line names the field ('Chips: Capacitor volts').
- Tests: test-proof-gridpop10.js K12 (fixed rows, no growth, grey groups, page not redrawn, chip un-pick, Whole, chips follow the 2nd box)
  + K13 (390 x 664: the box keeps its scroll place); K8 hold 1200 ms; gridpop9 / gridpop10 count enabled groups. Engine unchanged.

## 1.33.1 SELECT SEVERAL WITH THE CHIPS, NO JUMPING (Danny 2026-12-13 07:52 test + 'Go: build 1.33.1'), released 2026-12-13; no door change (door 44)
- Select several keeps the piece chips: each chip tap adds or removes that piece (check mark, purple), Whole adds / removes the whole box. The
  chips follow the box tapped last. So: pick Herm V value, Select several, tap the Fan V value chip, then L / C / R once = both.
- No jumping: the gear box's status line is one line (a long note made the Revert / Save row three lines tall, so the box grew and its
  contents moved); turning Select several on / off no longer redraws the page (the engine's toggle redrew the cap boxes); the box keeps its
  own scroll place when its options are redrawn; the chips stay when a module redraws a box.
- The title says how many are picked ('Electrical · 2 picked (Select several)') instead of the first box (Task M68).
- Task M68: Width's middle (back to default) never clears a piece's size; reopening the gear box shows a hidden piece faint at once.
- Tests: test-proof-gridpop10.js K10 + K11 (fail on 1.33.0, pass now). Engine unchanged.

## 1.33.0 PIECES INSIDE A CELL + SELECT SEVERAL (Container Engine Prompts no. 66; Danny 2026-12-13 07:11 'Yeah, proceed'), released 2026-12-13; DOOR 44
- Adjust (the section gear box and Tools > Adjust): the 1st tap on a box picks the whole box, a 2nd tap on the same box picks the PIECE under
  the finger: on the capacitor boxes each side's name ('Herm V'), value, high / low hints, % and icon; on a value box its value and its unit;
  the last-visit line under a Line ('Nov 27' and '74 °F', tap the line itself). Chips under the groups name them all (Whole + each piece).
- A piece has its own groups: Size, Nudge (D-pad), Align, Colour (Theme roles: Text, Faint, Bright, Highlight, Info, Amber, Warning, OK,
  Pass, Fail, or As drawn), Bold, Hide (faint while adjusting, hidden after). Only that piece changes (the other side and the box stay).
- SELECT SEVERAL (button after the groups): the engine's own multi-select. Tap each box (2nd tap = its piece), then one change goes to
  all of them (each box keeps its own size limits). Purple outline on the picked boxes, amber on picked pieces. Off / Close = cleared.
- Saved by Save tweaks as rows '<Id>#<piece>' (Property fontSize, nudgeX, nudgeY, align, pzColor, pzBold, pzHide). DOOR 44 takes them (and
  the small-label nudge that 1.27.1 added but door 43 refused). With door 43 the other tweaks are saved and the piece looks stay on the
  phone (it says so).
- Settings (sheet first, blank = today): 'Adjust groups piece' (e.g. 'size, colour'), 'Adjust piece colours' (a list of Theme roles).
- Hold-to-repeat (Task M66, Antigravity M65): stops on any release (anywhere on the page), a slide off the arrow, a blur, or the box closing.
  The slide-off check measured the arrow after the redraw (0 x 0), so it never fired: fixed.
- Tests: test-proof-gridpop10.js K1-K9 (fail on 1.32.2, pass now); gridpop9 H9 holds 1200 ms. Engine unchanged.

## 1.32.2 NUDGE = D-PAD (Danny 2026-12-13 06:45 'go ahead and proceed'), released 2026-12-13; no door change (door 43)
- Adjust > Nudge (the bar and the section gear box) is a D-pad: up, down, left, right arrows and a centre 0 (back to none), the same layout as
  the engine inspector's Micro-nudge pad. Up moves the text UP (before, '+' on the up / down row moved it down). Hold an arrow to keep moving.
  The readout shows right and up as plus (→ 2 · ↑ 3). The small label gets its own pad when the cell has one. Saved values unchanged
  (Nudge X / Nudge Y on the sheet: Y minus = up, as before).
- Checkers: Antigravity M61 #2 the title-bar X closes the section gear box (test added; 1.32.1 already fixed it by staying live);
  #1 and #3 were fixed in 1.32.1. Task M64: the gear box gets the change-only look on its first open; the section gear button always takes taps.
- Tests: test-proof-gridpop9.js H9 (D-pad directions, 0, hold) + H10 (title-bar X) ; gridpop2 Q4 counts the pad. Engine unchanged.

## 1.32.1 SECTION GEAR BOX: FLOATS, NOTHING MOVES (Danny 2026-12-13 05:38 'Fix whatever I'm talking about'), released 2026-12-13; no door change (door 43)
- The section gear box floats over the page like the other pop-ups: no gap, the section's fields are not pushed down. Start at 'section' places
  it under the section's heading ONCE when it opens; it does not follow the page, so a drag keeps it where Danny puts it.
- Nothing on the page moves while it is open: the page stays live (it no longer switches into Edit, which showed hidden Lines, other
  screens' rows and dropped the visits strip), and picking or changing a piece never scrolls the page (keepSelectedVisible is off while the
  box is open). A tap reaches only the piece itself (no box focus, no keyboard, no menu); the section has a dashed outline, the picked piece
  an amber one. Another screen closes the box (Task M62).
- The yellow 'gear one not in its rows' warning: when the box cannot be drawn it now says the real reason once, and rows made for the Adjust
  parts never fall back to a grid that asks for 'gear one' (today's gear box instead).
- Checkers (Task M62): the Adjust bar's change-only look stays change-only in the box; a redraw that fails puts the parts back in the bar.
- LIVE (sheet only): Panels N2 (gear, Off screen) yes -> no, so a dragged box stays fully on screen (Save and X not cut off).
- Tests: test-proof-gridpop9.js H1 rewritten (floats, no gap) + H8 (a real tap, Size +, Close: same scroll, rows, height; page live; box
  stays put) = fail on 1.32.0, pass now; H2-H4 tap by script (the box floats over the section). Engine unchanged.

## 1.32.0 SECTION GEAR BOX = ITS OWN SETTINGS POP-UP (Container Engine Prompts no. 60; Danny 2026-12-13 04:59 'Let's give it a shot'), released 2026-12-13; no door change (door 43)
- Panels 'Start at' takes 'section': the box opens right under the heading of the section it belongs to (the gear box), the section's
  fields move down by the box's height (nothing covered) and the box follows the section when the page scrolls.
- Panels gear Inside = a Screen that holds the new parts 'gear selected', 'gear groups', 'gear options', 'gear save', 'gear mapping'
  (fixtures/pop-gear2-rows.json: 'pop gear a' and a 2nd order 'pop gear b'): the gear opens the Adjust tools INSIDE that box, scoped to that
  section. Its title says '<Section>: whole section' or '<Section> · <piece>'; the mapping line says Field / Label / Action of the piece.
  Taps outside the section do nothing ('Only <Section> while this is open'); the box never selects its own cells; Save = Adjust's Save.
  Close puts the Adjust parts back. Old 'pop gear' rows (no 'gear options') = today's gear menu ('One item...').
- New Settings keys 'Adjust groups box' / 'label' / 'button' / 'title' / 'badge' (blank = today's groups): the option groups shown for that
  kind of piece (width, size, align, wrap, label, nudge). Groups not listed are hidden.
- 'Back to the sheet' in the gear asks once more (2nd tap within 4 s).
- Fix: a hidden 2nd design of a grid pop-up no longer takes the box's own elements.
- Tests: test-proof-gridpop9.js H1-H7 (fail 6/7 on 1.31.4; H7 = old rows unchanged); gridpop1 P3 taps Back to the sheet twice. Engine unchanged.

## 1.31.4 CAPACITOR 0 V SCREEN + SAME ROWS ONCE (Danny 2026-12-13 04:34 'go ahead'), released 2026-12-13; no door change (door 43)
- A capacitor screen whose Voltage Across Capacitor reads 0 (0.0 VAC) is no capacitor test: its rated / variation / µF are leftovers of the
  last test and make no capacitor row. Its amps (Amperage of Motor Start Winding) = one 'which motor?' line (Compressor / Outdoor fan / other),
  as before. The reader is told to always give Voltage Across Capacitor (also 0.0) and the start-winding amps on that box.
- Capacitor rows with the same numbers are one row (two identical bench reads = one). A 'bench' row with a variation whose rated / variation /
  µF match an under-load test in the same review (a leftover screen read without its volts) is dropped.
- Checkers' small fixes: ticking a 'pick one' row directly = the same as tapping its value (Task M56); picking a value also sets aside a row
  moved there with '-> box' (Antigravity M55 3A); 'Evaporator' no longer counts as a refrigerant screen word (\bvapor\b, Antigravity M55 2A);
  a real business name removed from a code comment (Task M56).
- Tests: test-proof-scan5.js X6-X7 (fail 2/2 on 1.31.3). Engine unchanged.

## 1.31.3 SCAN FIXES FROM DANNY'S DRY RUN 2 (Danny 2026-12-13 04:10 'Go ahead. Proceed'), released 2026-12-13; no door change (door 43)
- Air side: one read that gives BOTH a Return and a Supply Dry Bulb (a Fieldpiece Air Side table with RETURN / SUPPLY columns, printed
  'Dry Bulb' under each) is trusted: ticked, no 'check: which air? (a refrigerant screen)', even with the refrigerant side on the same photo.
  A lone air dry bulb off a refrigerant screen, or printed words naming the OTHER side, still get the check.
- A photo read that comes back with no lines ('Read as: ? · 0 lines') now marks that photo 'Not read' + 'Read again' (and Scan history
  'not read'); the status says 'Nothing read from that photo: tap Read again on it.' New label keys scan.zero, scan.zerotap.
- Capacitor box with Under load picked: SHEET ONLY, no code. Live Settings 'Capacitor box shows' both -> report choice (1.06 setting):
  the main-screen uF box shows the Bench / Under load / Both pick; the other reading stays saved (switching back to Both brings it back).
- Tests: test-proof-scan5.js X4-X5 (fail 2/2 on 1.31.2). Engine unchanged.

## 1.31.2 SCAN FIXES FROM DANNY'S DRY RUN (Danny 2026-12-13 03:40 'Go ahead and fix this thing if you can'), released 2026-12-13; no door change (door 43)
- Work order: a 1-2 digit number after a dash stays in the customer name ('Made-up Financial-2' = their 2nd site, not Unit 2, and no '#2'
  in the address). '-101', '-PH1', '-12A' are still units. (Code rule, no sheet key yet: no Settings row says which suffixes are units.)
- Job Link Air Side Diagnostics: 'Target Dry Bulb' (and 'Target Evaporator Exit Dry Bulb') is never a scan row. The box's own 'Dry Bulb'
  (read as 'Diagnostics Dry Bulb') goes to Supply Dry Bulb only when the Air Side table gave no Supply Dry Bulb; otherwise it is set aside.
  The reader is told to skip a number cut off at the top or bottom edge. (Code lists SCAN_SKIP / SCAN_DIAG_DB, no sheet key yet: the scan
  label lists come from the Fields names, these are Fieldpiece screen words.)
- 'two values: pick one': each value is now a button with its photo number ('58.2' 'photo 1' '78.2' 'photo 2'). Tap a value = it is picked,
  the others are set aside; tick a set-aside one = swap. Tap 'photo n' = that photo full screen. New label key scan.dupphoto ('photo {n}').
- Tests: test-proof-scan5.js X1-X3 (port 12720; fail 3/3 on 1.31.1). Engine unchanged.

## 1.31.1 FIX ROUND ON 1.31.0 (Antigravity no. 50 M51 + no. 48 M49, Task no. 51 M52), released 2026-12-13; no door change (door 43)
- Tools > Adjust no longer closes a number wheel drawn by the grid (opening Adjust, a redraw and a tap on the Adjust bar all kept closing
  it), so its cells can be adjusted (M51 4A).
- Capacitor editor with a title bar: when the side tabs move into the bar, their empty Line at the top of the grid goes (a 49 px blank
  strip stayed until the next redraw; the cell's hidden engine badges fooled the empty check) (M51 1B).
- A typo Panels Inside on the capacitor editor / number wheel now says so (today's box + message), like the other pop-ups (M51 #3).
- Capacitor: if the grid fails later in the same opening, Undo / Done go back into today's footer (Task M52).
- Close X = yes with today's box (Inside blank) on Photos / Scan history: their own X hides, so there is one X (M49 caveat).
- Tests: test-proof-gridpop8.js W6-W9 (fail 4/4 on 1.31.0). Engine unchanged.

## 1.31.0 CAPACITOR EDITOR + NUMBER WHEEL SPLIT INTO PIECES THE GRID PLACES (Danny 2026-12-13 00:00 'Go ahead'), released 2026-12-13; no door change (door 43)
- Capacitor editor: Panels Inside 'pop capacitor' = the grid places its pieces: cap tabs / add / summary / rated (Rated + tolerance chips +
  Same for all) / load (volts + amps) / load result / bench / bench result / pick how / tools (Replaced, Remove, Settings) / report / undo / done.
  The math, the live writes (every wheel stop / typed value goes straight to the call) and the wheels stay in code: the wheels open on the box
  itself over the rows, as today; the side tabs still go into the Panels title bar. Pieces the rows leave out stay hidden in the box (the
  results still repaint). Rows missing a button = today's box + a message.
- Number wheel: Panels Inside 'pop number wheel' = wheel cancel / title / done / last (the last-visit line) / dial. The dial = the numbers + the
  selection mark in one box, so the mark sits on the dial wherever the sheet puts it. The spin stays in code.
- Starter rows: fixtures/pop-capwheel-rows.json (made-up layout close to today's). Panels Inside stays BLANK on the live sheet.
- Tests: test-proof-gridpop8.js W1-W5 (port 12710; fail on 1.30.2, where the new test hooks __proofBoxes.cap / wheel and the parts do not
  exist). Engine unchanged.

## 1.30.2 FIX ROUND ON 1.30.0 (Antigravity no. 43 M44 fix-first + Task no. 44 M45), released 2026-12-13; no door change (door 43)
- PMI Notes on the grid: X on a note now rebuilds the box, so a later redraw can no longer bring the deleted note back (it was also saved
  back onto the call) or leave an empty Line (M44 2A).
- Tools > Adjust: a tap on the Adjust bar no longer closes the filter size editor or the call-type wheel (M44 2B).
- A sheet that leaves out 'filter read' or 'filter list' = today's box + a message (the box's code looks them up later) (M45).
- PMI Notes / + Add system with NO numbered Lines in the rows = today's box + a message (was silent) (M45).
- A redraw keeps focus on a button / select inside a grid pop-up; inline handlers of the box's own elements are no longer stripped (M45).
- Tests: test-proof-gridpop7.js V4 / V5 now check the call type / filter size really landed on the call (test hook __proofBoxes.val /
  callType); new V8 (notes X + redraw), V9 (Adjust bar tap keeps filter / call-type wheel), V10 (missing 'filter read', no numbered Lines):
  V8-V10 fail on 1.30.1. V2 header says 10 notes. Engine unchanged.

## 1.30.1 ONE X ON THE TITLE BAR, ALWAYS AT THE TOP (Danny 2026-12-12 23:34: 'the X scrolls away ... keep it uniform'), released 2026-12-12; no door change (door 43)
- Every Panels box's title bar (the bar with the grip / X) now stays at the top of the box while its insides scroll, switch on or off
  (before: only Scan history, and Follow-ups / Photos with the switch on).
- With Panels 'Close X' = yes, a grid pop-up's own X part ('photos x', 'history x') drops out, so there is ONE X, on the title bar, in the
  same place on every pop-up. Close X blank = today's X stays where it was.
- Tests: test-proof-gridpop7.js V6 (Photos: one X on the bar, stays at the top scrolled, closes) + V7 (Paused calls, tall Lines, scrolled:
  X stays at the top); both fail on 1.30.0. Short set 11 files 122/0. Engine unchanged.

## 1.30.0 LIVE BOXES DRAWN BY THE GRID: LONG TEXT, PMI NOTES, ADD SYSTEM, CALL-TYPE WHEEL, FILTER SIZE (Container Engine, Sheet controls Part D), released 2026-12-12; no door change (door 43)
- New reusable block: a grid pop-up part may be one of the box's OWN elements (a wheel, a textarea, a note row, a button). It is MOVED into
  its cell, not copied, so its handlers, typed words and a wheel's place survive every redraw; an element that sat in a wrapper (two
  buttons in .pc-btns / .pn-btns) gets a wrapper of the same class, so today's look rules still reach it. An element part holding a
  button / input / textarea that the rows do not show = today's box + a message (never lost).
- With it, five boxes can be drawn by the grid (Panels Inside; blank = today's box exactly): Long text (long title / text / cancel /
  done), PMI Notes (notes title / sub / add / done + one Line per note 'note 3: row' with 'note 3: under' above; more notes than Lines =
  today's box), + Add system / New equipment (addsys title / cancel + one Line per choice 'addsys 2: choice'), the call-type wheel (ctw
  title / wheel / cancel / use), the filter size editor (filter title / read / list / wheels / fractions / typing / add / type / cancel /
  clear / done). Starter rows: fixtures/pop-live-rows.json (made-up layout). Not on the live sheet until Danny OKs.
- NOT in this round: the capacitor editor (its tabs, wheels and result lines repaint inside the box many times a second) and the number
  wheel (its selection mark is placed against the whole box): both need their own pieces split first.
- Tests: test-proof-gridpop7.js V1-V5 (port 12700; 5/5 fail on 1.29.1). Short set 11 files + gridpop6 rerun, 0 fail. Engine unchanged.

## 1.29.1 FIX ROUND ON 1.29.0 (Antigravity no. 40 M41 fix-first + Task no. 41 M42), released 2026-12-12; no door change (door 43)
- Grid pop-up Lines no longer stretch when one Line holds tall words (3 photos made the Photos title / Take / status / Close Lines
  180-200 px tall above the photos; many scan lines stretched Scan history's < > / photo / facts Lines). Each Line's sheet share is now
  measured before any words can stretch it (M41 #1).
- A redraw of the page never redraws a pop-up while you type in it: a photo note being typed is kept, keyboard stays (M41 #2, M42).
- Photo label chips keep 13 px centred; the Photos X is centred; the call line under the title is dim and cut with ... (M41 #3).
- Tests: gridpop6 U7 now checks the cell's own div (fails on 1.28.1); new U11-U13 (fail on 1.29.0). Short set 10 files 89/0. Engine unchanged.

## 1.29.0 PHOTOS BOX + SCAN HISTORY DRAWN BY THE GRID (Container Engine, Sheet controls Part D + Prompts row 40 leftovers + Antigravity no. 37 M38 + Task no. 38 M39), released 2026-12-12; no door change (door 43)
- The Photos box and Scan history can now be drawn by the main-screen grid (Panels Inside = 'pop photos' / 'pop scan history'; blank =
  today's box exactly). Photos parts: photos title / call / x / take / album / all / status / list (the photo tiles, one part; no photos =
  its Line drops out) / close. Scan history: history title / bench / x / empty / more + one Line per read ('history 3: item', 10 Lines,
  more reads = the more line + Show all = today's list) + one read's parts (history back / prev / of / next / photo / facts / lines / msg /
  buttons), shown only while a read is open. Every button keeps today's taps (Take, Album, label chips, notes, Retry, Delete, Back, < >,
  swipe, zoom, re-scan). Starter rows: fixtures/pop-media-rows.json (made-up layout). Not on the live sheet (Inside blank) until Danny OKs.
- Freeze 'yes' on a pop-up Section = it stays at the top while the box scrolls (Scan history's title row, as today).
- Lines are measured with the pop-up's own gaps (no few-pixel shrink on the first redraw) (Antigravity M38).
- With Adjust open, Close X still closes a box the grid does not draw (only a grid box ignores it) (Task M39 #3).
- No-shading rule no longer hides a cell's own inline background (Task M39 #1).
- Tests: test-proof-gridpop6.js U1-U10 (port 12690; U1-U6 + U8 fail on 1.28.1, U7 / U9 / U10 guard earlier fixes: Follow-ups Remove +
  missing-more fallback, hidden box not redrawn, scroll place kept). Short set 12 files 137/0. Engine unchanged.
- Known look: in a box taller than its content the Lines spread out to fill it (as Paused calls today); live Photos / Scan history are
  50 % framed boxes, so little spread.

## 1.28.1 FIX ROUND ON 1.28.0 + CLOSE X + LINES GROW TO FIT (Container Engine Brain, Prompts no. 37 row 38 + Antigravity no. 35 M36 + Task no. 36 M37), released 2026-12-12; no door change (door 43)
- New Panels column 'Close X' (yes / blank = no): yes puts an X at the right of the pop-up's title bar; it closes the box exactly like
  its own Close button (blank = today, no X). Works on any Panels row (paused calls, follow-ups, gear ...).
- A pop-up Line grows to fit its words: the sheet's Line height is now the LEAST the Line takes, so a wrapped name never runs into the
  next Line or its buttons (no. 37 #1, Danny's iPhone screenshot).
- No shaded bands / cells inside grid pop-ups on phones (sticky hover / tap highlight) unless Adjust is open (no. 37 #2).
- Comments pick list drawn by the grid scrolls as a whole when it is taller than the screen; Done can always be reached (M36 #1).
- Adjust with a grid list open (pick list, paused calls, follow-ups): the list stays open, a tap on the Adjust bar never closes it, a tap
  on its cell selects it (M36 #2, #3).
- Follow-ups: after Show all, Close and open again = the grid list again (M36 #4, M37). Lists keep their scroll place on a redraw (M37).
- Pop-ups that are not shown are not redrawn (M36 #5). Field menu's small grey lines keep 12 / 13 px with Inside set (M36 #6).
- 'paused 02: title' (leading zero) = a footer note (M37). Engine unchanged.
- Tests: test-proof-gridpop5.js T1-T8 (port 12680; 8/8 fail on 1.28.0, pass now); gridpop4 S7 tightened (real list parts = no note;
  fails on 1.27.2). Short set 10 files 102/0 + mod-paused-calls 16/0.

## 1.28.0 LIST POP-UPS DRAWN BY THE GRID, STAGE B (Container Engine Brain, Prompts no. 26 row 27, stage B + no. 34 row 35 leftovers), released 2026-12-12; no door change (door 43)
- The Paused calls list, the Follow-ups list and the comments pick list can now be drawn by the main-screen grid, the Entry-screen way:
  Structure Screen 'pop paused calls' / 'pop follow-ups' / 'pop pick list', one Line per list item, Items Slot 'pop-part' with Content
  '<prefix> <n>: <part>' (paused 3: title / when / resume / delete; follow 3: item / remove; pick 3: item). Item n's Lines show only when
  item n exists (hidden in place, no gap); Resume / Delete / Remove / a comment tap act on THAT item, exactly as today's buttons.
- More items than numbered Lines = the '<prefix> more' part: 'N more not shown (T in all)' + Show all (today's whole list); if the rows
  hold no 'more' part the box falls back to today's list with a message (an item is never lost in silence).
- Fixed parts: paused title / more / close; follow title / none / more / close; pick title / who / more / new / save / default / clear /
  cancel / done. Panels 'Inside' = 'pop paused calls' etc. (blank = today's list exactly). Starter rows: fixtures/pop-list-rows.json
  (5 paused Lines, 5 follow-up Lines, 12 comment Lines). Typed words in the pick list's box are kept when it redraws.
- Leftovers (no. 34): every pop-up part's words follow its cell's Font size (blank = today's size per part, e.g. gear note 12 px, pick who
  11 px); a typo in Inside shows its message again after the sheet is read again; the pinned bottom keeps the Panels frame edge visible
  (Frame px); test R6 now needs the pinned Section itself.
- Not yet: adjusting inside the pick list / question while Adjust is open (the page redraw closes them, as today); Edit mode still builds
  the main rows while drawing a pop-up (removed after); the Tools tray while adjusting (checkers disagree; left as is).
- Engine (app/src/engine) unchanged; the PMI main app unchanged.
- Tests: new test-proof-gridpop4.js S1-S7 (all 7 fail on 1.27.2, pass now). Short lanes (9 files: gridpop1-4, r11, enginebox1/2,
  mod-follow-ups, r122): 94 pass, 0 fail (4 min).

## 1.27.2 FIX ROUND ON 1.27.1: NO JUMP IN ADJUST, SIZE / ALIGN SHOW IN POP-UPS, NO LOST BUTTON (Container Engine Brain, Prompts no. 32 row 33; Danny 20:17 + Task row 32 M + Antigravity rows 27 / 31 M), released 2026-12-12; no door change (door 43)
- No jump (Danny 20:17): Adjust now shows the same rows as the page (Edit showed every screen's rows + the Tools tray, so the page grew above the
  cell and the scroll place was lost); opening Adjust closes the Tools tray; the keep-in-view step ignores a tall sticky block. Tapping
  Width / Size / Nudge says 'Tap - / + to change it'. The first Adjust hint names Nudge too.
- Size / Align show in grid pop-ups: a pop-part cell takes the Items Font size / Align (blank = today's look: 15 px; the question's buttons
  centred, the rest left); the box's buttons / words follow it.
- No lost button: the parts a grid pop-up holds are counted from what the box SHOWS (a hidden 2nd design never counts). A button or the
  question's words ('ask text') not shown = today's box + a message naming the part.
- Only the pop-up's rows are drawn into it (other rows draw nothing there); a Line hides only when all its cells are empty parts (a fixed label
  next to an empty part stays); empty lines / Sections leave no gap.
- Notes: Inside naming a pop Screen with no Structure rows = a message (today's box); Inside on a panel the grid can't draw yet = footer note
  'this pop-up can't be drawn by the grid yet (only question, gear, field menu)'.
- The gear menu's note keeps its latest words when the box redraws. No strip of the list shows under a pinned bottom (Freeze bottom).
- Small: button check case-insensitive; stale 'Inside = grid' comments fixed. Closing Adjust already clears the selection (checked).
- Tests: new test-proof-gridpop3.js R1-R6 (all 6 fail on 1.27.1, pass now); gridpop2 Q3 now asserts Size + makes the button bigger; gridpop1
  P8 fixed (it passed on 1.27.1 only because design b silently lost ask 3; now design b holds all 3 buttons). Not added (left to the checkers'
  wider runs): Q2 reload round-trip / subNudgeY / 0 reset, Q1 at other scroll places, field menu list clicks, more than 6 choices, P7 hash.
  Short lanes (6 files): all pass except r15 G (needs the old 0.12.0 build, known).

## 1.27.1 ADJUST INSIDE GRID POP-UPS + PINNED BOTTOM + SUB LABEL NUDGE KEPT (Container Engine Brain, Prompts no. 26 row 27, stage A part 2; Task row 29 M fixes 1 + 2), released 2026-12-12; no door change (door 43)
- Freeze bottom (Task M29 fix 1): Structure Freeze = bottom on a pop-up Screen's Section (first Line, like Freeze yes) keeps that Section at the
  box's bottom while the box scrolls (e.g. a Close line). Done Container-side (row.proofPin + CSS); the engine is not changed. Freeze bottom
  on a main-screen Section = the row is refused with a footer note (today's rule: yes / no).
- Save tweaks keeps the small label's nudge (Task M29 fix 2): new Tweaks props subNudgeX / subNudgeY (and optional Items columns 'Sub label
  nudge X' / 'Sub label nudge Y'). Old Tweaks rows are unchanged. Moving a cell left / right is still a sheet edit (not a Tweak).
- Adjust bar: new group Nudge (plan rev. 4 point 5): Text left / right and up / down 1 px at a time, the small label too when the cell has
  one, 0 = back to none. Nothing else added to the bar (the cell-type groups come with no. 27).
- Adjust inside grid pop-ups: the grid gear menu's 'One item...' opens the Adjust bar and the menu STAYS open; with the bar open the field's
  ... opens the grid field menu. A tap on a pop-up cell selects it (its button does not act), the bar changes it like any cell, and every
  redraw of the page redraws the open grid pop-ups (the Panels bar / resize handle stay). Taps on the bar never close the pop-up; the bar
  sits above pop-ups while adjusting. The yes / no question can't be opened while adjusting yet (its actions don't run in Adjust).
- Tests: test-proof-gridpop2.js Q1-Q5 (fail on 1.27.0). Lanes (5 closest files, 3 min): 40 pass; r67 UPG needs old builds (known).

## 1.27.0 POP-UPS DRAWN BY THE GRID, STAGE A (Container Engine Brain, Prompts no. 26 row 27, stage A; Task row 29 M fixes 3 + 4), released 2026-12-12; no door change (door 43)
- A pop-up's insides can now be drawn by the SAME grid as the main screen: Structure rows with Screen 'pop <panel>' (Sections = rows,
  Columns = columns, Lines = stacks, Cells / Cell widths / Line height as on the main screen) and Items with Slot 'pop-part' (Content =
  the part's name). First three: the yes / no question ('pop question': ask text, ask 1..ask 6), the section gear menu ('pop gear': gear
  title, gear text size, gear label width, gear value width, gear note, gear one, gear reset, gear close) and the field menu ('pop field
  menu': fmenu title, fmenu list, fmenu pin, fmenu systems, fmenu close).
- Turned on per pop-up by the new Panels column 'Inside' (U): the Screen to draw it with ('pop question', or a second design such as
  'pop question b'). Blank = today's box (start value: blank everywhere; the live sheet is not changed).
- The parts are today's own buttons, so every tap works as today. An empty part hides its cell (a Line with only empty parts hides).
  Safety: a part with a button that the rows do not hold = today's box + a message (no button is ever lost). Unknown part names, a pop
  Screen the page does not know, or an Inside value for another pop-up = footer notes.
- The engine (app/src/engine, shared with the PMI main app) is NOT changed: the Container calls the engine's own renderCanvas into the box
  (core/16 popGrid) and keeps the pop rows off the main screen (a Container-side rowIsVisible wrapper).
- Starter rows that redo today's look: fixtures/pop-starter-rows.json (Line names start with the pop-up's name, e.g. 'pop gear · close').
- Later (1.27.1): tap-to-adjust / Nudge inside pop-ups, options by cell type, a pinned bottom Line (Container-side), Tweaks keep label nudges.
- Tests: test-proof-gridpop1.js P1-P8 (fail on 1.26.9).

## 1.26.9 FOOTER / MESSAGE-LINE FIXES + STRONGER TESTS (Container Engine Brain, Prompts no. 22 row 23; Antigravity row 21 M + Task row 22 M), released 2026-12-12; no door change (door 43)
- Long text with the switch on and no Panels row sits 8 px above the footer line (1.26.8: 10 px over it on desktop). Switch off = 1.26.7.
- A row behind the switch is never placed or dragged under the top message line, and is never taller than the room between the message
  line and the footer line (Start at bottom + Height % 98 slid 18 px under the line; a very tall box could reach over the footer).
- pEng = switch on and behind the switch (same result, simpler). Two tabs with a Panels bar: the bar on the top edge, screen-wide (was
  mid-screen, 402 px on 390). The sticky bar of Follow-ups / Photos uses the box's own top padding (no fixed -14 / -12 px).
- Tests: G3 uses the real follow-ups line, G4 checks Photos too, G5 runs the compare date row's close action (closePop) and checks the
  two-tabs bar on the top edge; new G11 (Long text above the footer), G12 (Height % 98 under message line / over footer). G5 / G11 / G12 fail
  on 1.26.8 (bb3f66f). Test hook window.__proofPanels.close(k).

## 1.26.8 STAGE 2: FOLLOW-UPS + PHOTOS IN THE ENGINE BOX, + THE 9 QUEUED FIXES (Container Engine Brain, Prompts no. 20 row 21; fixes = row 20 J), released 2026-12-12; no door change (door 43)
- Stage 2: Panels rows 'follow-ups' (#proof-follow) and 'photos' (#proof-photosbox) get the engine rules when Settings 'Engine popup box' = on
  (6th PANEL_DEFS value 'engine': used with the switch off too, exactly as 1.26.7): start under the message line, keep their height when
  dragged / placed (the whole-screen 'leftover size' fix of 1.26.1), never dragged over the footer line, placed again on a keyboard; their
  openers (the Photos button; the follow-ups line / note / Tools > Follow-ups) are never an outside tap. Start values = today's look (whole
  screen, no outside-tap close). With the switch on and a Panels bar, the bar stays at the top while the list scrolls (as Scan history).
- Fix 1: Compare date (#proof-hc-pop) and Two tabs (#proof-tabcover) with a Panels bar: a title bar across the top, the box under it (was a
  thin strip beside the box).
- Fix 2: Long text keeps its Panels place when the keyboard opens / closes (its own placing waits for the frame; the frame runs it first,
  so it is the same size every time it is placed again).
- Fix 3 + 8: Snap to edge and the on-screen check (pClamp) stop on the footer line for rows behind the switch (pClamp uses the bounds).
- Fix 4: the plain Paused list (no Height %) moves above the keyboard and back.
- Fix 6: Scan bench and Compare date close through their own module (scan-bench close, history-compare closePop), not a button click / remove.
- Fix 7: one footer measure (pBotB uses pFootH). Fix 9: stale comments; tests E28 (the Photos chips show the sheet's labels), E29 (the REAL
  pop-ups), E30 (computed shadow).
- Tests: test-proof-enginebox2.js G1-G10 (fail on 1.26.7 7e71d0a: 10 of 10), E28 / E29 / E30 updated in test-proof-enginebox1.js; helper test-png.js.

## 1.26.7 SHEET GAPS CLOSED: 6 MORE POP-UPS ON PANELS, SETTINGS FIXES, FOOTER / OUTSIDE-TAP FIXES (Container Engine Brain, Prompts no. 17 row 18), released 2026-12-12; no door change (door 43)
- Antigravity's sheet map (row 15 M) gap 1: the 6 pop-ups that had no Panels row are Panels rows behind 'Engine popup box': 'long text'
  (#proof-longtext), 'scan bench' (#proof-bench), 'compare visits' (#proof-compare), 'compare date' (#proof-hc-pop), 'photo viewer'
  (#proof-photoview), 'two tabs' (#proof-tabcover). Start values = today's look and closing (no outside-tap close); 'two tabs' cannot be
  closed by the frame (its button decides).
- Gap 3: Settings 'Photo labels' was in the start values but not in the known list (a sheet row was refused): now accepted. Start values for
  'Sign-in required for writes' and 'Template owner' (blank = today's). Dead 'Reveal chip' removed (unused since 0.65.0).
- Antigravity row 11 M: Corner px alone no longer wipes the box's own shadow; with the switch on the Paused list opens 8 px above the footer
  line and a row behind the switch is never dragged over it; scan Close on outside tap = yes: a tap inside Scan history no longer closes the
  Scan sheet hidden behind it.
- Tests: test-proof-enginebox1.js E28-E32 (fail on 1.26.6); E3: on, the Paused list sits above the footer line.

## 1.26.6 SCAN HISTORY AS A NORMAL WINDOW: TITLE ROW STAYS, CORNER RESIZE (Container Engine Brain, Prompts no. 12 row 13), released 2026-12-12; no door change (door 43)
- Danny (15:22, iPhone): 'I can't drag it ... like a normal window'. Live sheet: Panels row 15 (scan history) Drag off -> title bar (E01
  Builder, Danny's OK; undo on Brain Project facts row 16).
- With the switch on, Scan history's Panels bar and its title row (Scan bench, x) stay at the top of the box while the list scrolls (make.py,
  sticky; -12 px = the box's padding so nothing shows above them).
- Panels column 'Resize' (yes / no; start no = no handle, today). The 'scan history' row starts yes: a corner handle at the bottom-right
  (fixed on the screen at the box's corner, put back when the box redraws). Drag it = wider / narrower and taller / shorter, the top-left
  corner stays (min 200 x 140, kept on the screen); the size is kept while open and, with Remember place = yes, next time. Label 'pan.resize'.
  Fixed values (named): handle 28 px, min 200 x 140.
- Tests: test-proof-enginebox1.js E25, E26 (fail on 1.26.5).

## 1.26.5 OWN-WINDOW LOOK, SQUARE JOINED CORNERS, NOTES ABOVE FOOTER WITH PANELS, SCAN SHEET KEEPS ITS SIZE (Container Engine Brain, Prompts no. 10 row 11), released 2026-12-12; no door change (door 43)
- Danny's iPhone (14:45): the small gaps at the SYS strip = the round corners of the top rows. Scrolled, the header card and the SYS strip
  touch and their round corners left little triangles the page showed through (a blue highlighted line peeked). core/12 joinFrozen (from
  stackFrozen and on scroll): two top rows that touch get square corners where they meet (make.py .proof-join-t / .proof-join-b); apart (top
  of the page) they keep their round corners.
- Danny (14:44, 'like it was packaged as a different window'): Panels tab columns 'Frame px' (0-6, a line inside the edge in the Theme's
  Frame colour), 'Corner px' (0-24) and 'Shadow' (none / soft / strong). Blank = the box's own CSS look. The 'scan history' row (behind the
  switch) starts as its own window: 2 / 12 / strong; 0 / 0 / none = the 1.26.4 look. The 2 shadow strengths are fixed values (the sheet picks).
- Antigravity row 9 M item 4: switch on + a PMI notes row Start at bottom with a Height % (or Collapse): the box dropped to bottom 8 px over the
  footer line. core/16 pBotB: a row behind the switch whose CSS sits on the bottom stays 8 px above the footer line and the keyboard; a plain
  row calls the box's own placing again (el.__place, PMI notes).
- Antigravity row 9 M item 1: the Scan sheet hidden behind Scan history lost its collapsed / dragged size. Now hidden by opacity 0 + no taps
  (the Panels frame still sees it open), so it comes back as it was.
- Tests: test-proof-enginebox1.js E21-E24 (fail on 1.26.4); E20 reads 'hidden' as opacity 0 + no taps too.

## 1.26.4 SCAN SHEET STEPS ASIDE, TOP ROWS RE-STACK, TEST BADGE, NOTES ABOVE FOOTER (Container Engine Brain, Prompts no. 8 row 9), released 2026-12-12; no door change (door 43)
- Danny's iPhone (14:02): with the switch on and Scan history at middle / 50 %, its bottom ended right where the Scan sheet ("Scan into this
  call") began, so the list looked covered. It was not under it (history z 2147483003 > Scan sheet z 2147483001); the two just met. make.py:
  switch on, the Scan sheet is hidden while Scan history is open (body:has(#proof-scanhist[data-panel])) and back when it closes. Switch
  off = untouched. No sheet key: a fixed rule that only acts with Settings 'Engine popup box' on.
- Task's hands-on test (row 6 col M item 1, SYS strip gap when scrolled): could NOT be reproduced on the test sheet (the rows touch). One
  real cause found and fixed: a top row that changes height with no element changed (a late font, a window resize, a style) left the rows
  under it at the old place (gap or overlap). core/12 stackFrozen: a ResizeObserver on the frozen rows re-stacks them. Task to re-check live.
- Task item 2: the orange TEST MODE badge covered the Advanced inspector's buttons. make.py: hidden (and not tappable) while the inspector
  is open (not closed, not the pill); back when it closes.
- Task item 3: the PMI notes box (bottom 8 px) sat over the footer status line. modules/45-pmi-notes place(): 8 px above the footer line
  when it shows and no keyboard is up (switch off, and switch on with no Panels place).
- Tests: test-proof-enginebox1.js E17-E20 (fail on 1.26.3 / 1.26.2); E1 expects the notes box above the footer line.

## 1.26.3 SCAN HISTORY UNDER THE MESSAGE LINE (Container Engine Brain, Prompts no. 6 row 7), released 2026-12-12; no door change (door 43)
- Danny's iPhone (13:35): Scan history's title row (Scan bench, x) sat UNDER the message line at the top. make.py: with Settings 'Message
  line' = top, #proof-scanhist starts at the line's bottom (var(--pmsg), like Follow-ups). Acts with the switch OFF too (a pre-existing gap
  since 0.93.0). With the switch on, Start at top / middle never start under that line (core/16 pMsgB; rows behind the switch only).
- The phone and the Panels row: on a phone-sized touch browser (390 x 844, iPhone UA) the frame works (middle + 50 % = centred, 50 % high;
  E16). Danny's phone screenshot shows the switch-off look and no line under the SYS strip (Settings row 113), so that phone was most likely
  still on its sheet copy from before the rows were added (the sheet is read again by Reload, and in the background only when no box is open).
- Tests: test-proof-enginebox1.js E16 (fails on 1.26.2); E1 / E9 / E14 expect Scan history under the message line now.

## 1.26.2 ENGINE POP-UP BOX FIX + SYSTEMS STRIP LINE (Container Engine Brain, Prompts no. 4 row 5), released 2026-12-12; no door change (door 43)
- Scan history (its CSS fills the screen) with a Height % and Start at middle or top now keeps that height (it shrank to its list) and
  middle is centred (it sat above the middle). pKeepH in the 'top' and 'middle' branches of pGeom; rows behind the switch only (Antigravity
  row 4 col M point 9; Danny saw it on the live page on a desktop). Checked on a phone (390 x 844) and a desktop window (1600 x 900).
- Tests: test-proof-enginebox1.js E14 (fails on 1.26.1). No new fixed px; switch start value still off.
- NEW Settings 'Systems strip border px' (0 to 6; start 0 = no line = today): a line of that width in the Theme's Frame colour under the
  sticky row that holds the systems strip (SYS 1 ...), so its reserved spot reads as one (Danny 2026-12-12, desktop). !important because the
  engine's clean view makes every section frame transparent (!important). Not behind the 'Engine popup box' switch (its own row).
- Tests: test-proof-enginebox1.js E15 (fails on 1.26.1).

## 1.26.1 ENGINE POP-UP BOX FIXES (Container Engine Brain, Prompts no. 3 row 4), released 2026-12-12; no door change (door 43)
- (a) Scan history (its CSS fills the screen): Start at bottom with Height % or Collapse now sits at the BOTTOM (was pinned to the top).
- (b) Dragging Scan history never shrinks it: a box its CSS stretches keeps its height when it is moved (pKeepH; rows behind the switch only).
- (c) PMI notes and the keyboard: a frame-placed box (moved / Start at / Height %) goes back to its place when the keyboard closes (the
  visual-viewport resize places rows behind the switch again from their row / kept place instead of only clamping).
- (d) Close on outside tap = yes: pressing the box's own opener (the paused chip, the + Note chip) is not an outside tap (no close-then-reopen).
- (e) core/12 UI_OPEN has 'proof-paused': a background sheet read waits while the Paused list is open (was missing since 0.88.0; acts with the switch off too).
- core/16: PANEL_DEFS 7th value = the opener; pEng(k); pKeepH(el, k, h) in pGeom (moved + Start at bottom with a height) and pStart.
- (a)-(d) act only with Settings 'Engine popup box' = on and only on its 3 rows; the other Panels rows are as in 1.25.0 (follow-ups / photos
  have the same inset-0 gap as (a): left for a later round).
- Tests: test-proof-enginebox1.js E7-E13 (E7-E9, E11-E13 fail on 1.26.0; E10 on -> off cleanup is a guard). No new fixed px; no new sheet key.

## 1.26.0 ENGINE POP-UP BOX, STAGE 1 (Container Engine Brain, Prompts no. 2 row 3), released 2026-12-12; no door change (door 43)
- SWITCH: Settings 'Engine popup box' (off / on; start value off). Off = today's code path: the 3 boxes below are never touched by the Panels frame.
- ON: 3 pop-ups that skipped the Panels frame are Panels rows (core/16 PANEL_DEFS, 6th value true = behind the switch): 'pmi notes' (#proof-pnotes,
  modules/45), 'paused calls' (#proof-paused, modules/30; the chip #proof-pausedchip is unchanged), 'scan history' (#proof-scanhist, modules/65,
  CSS in make.py). Close through MC(module, 'close') (paused-calls now exposes close()). Start values = today's look: Start at bottom, Scroll inside
  yes, Close on outside tap no, Drag off, Dim no. A Panels row turns on drag / collapse / expand / dim / remember place / outside tap.
- The 3 names are always known to the Panels tab (no 'not a panel this page knows' note when the rows are pasted before the switch is on).
- Outside tap: the 3 join the frame's own outside-tap list (only with the switch on and the row = yes); a tap on a question (#proof-ask) is never outside.
- PMI notes' keyboard lift (place()) leaves the box alone once the frame has placed it (dragged / sized; dataset.pg) with the switch on.
- A sheet read that changes the switch re-scans the panels (panelsRefresh); switched off while open = the frame's bar / inline sizes are taken off.
- SHEET FIRST: no new fixed px; every frame value comes from the Panels row, the code's start values only when the cell is blank. No value without a sheet key.
- MIGRATIONS: no stored key changed; saved Panels places (proofc-panels.v1) and Tweaks are kept as they are (new rows only add entries).
- KNOWN: Scan history fills the screen (inset 0), so Drag only helps once its row sets Height % or Collapse; collapsed, it sits at the top (fixed in 1.26.1: at the bottom).
- Tests: test-proof-enginebox1.js E1-E6 (E2-E6 fail on 1.25.0; E1 = the off guard).

## 1.25.0 LIVE-CALL ROUND 2, STAGE 2 (Prompts no. 363 items 3-7), released 2026-12-09; no door change (door 43 from stage 1)
- COMPANY + PERSON (item 3, Danny Q3): two name lines on a work order: the company (a line the read calls Company / Business / Bill to, else a company word: the code list + Settings 'Company words') = Customer; no company = the TOP line. The other name = Phone 1 name (Phone 2 name when the read already names phone 1; no free name box = set aside unticked). The same name twice = one line. Never 'pick one' in the work-order flow.
- AIR HANDLER TAG (item 4; the real read was not available, built on a fake read of that shape): (a) cause of the unticked MCA / breaker: a tag that only PRINTS '208/230' as its voltage was treated as a two-column tag ('which voltage?'); now two columns are needed in the read itself (a 208 / 230 mark or an 'X/Y' pair). Settings 'Tag one voltage column' = check brings the old caution back. (b) a column of the Equipment tab that more than one piece has a Field for (Brand, Voltage, Phase ...) is a generic line: the bare word goes to the scanned unit's own box. (c) on a data tag a line aimed at another piece's box moves to the scanned piece's box of the same column when the sheet has one (Air handler Max breaker / Refrigerant); with no such box an indoor tag's number aimed at the condenser's box comes in unticked ('check: this box belongs to the outdoor unit').
- FLOOR (item 5, Danny Q1 a): a new unit made from a work order gets its Floor from the building's Place rules only when exactly one floor + listed unit number makes the label; else blank and a 'Floor ?' box in the scan sheet (typed = kept on the unit; left = blank).
- WO BRAND / MODEL YEAR (item 6): sheet rows only (Fields: '<unit> Brand' -> Equipment.Brand; Aliases 'Model year, Year' on the Mfg date Fields) + (b) above.
- MODEL + PRODUCT SUFFIX (item 7): a model line is split by the LIBRARY first (the text is a library Product no., or starts with a library Model of that slot's tabs), else by Settings 'Product suffix rules' ('shape | model length | suffix length; ...': N digit, A letter, * anything). Model box = the model, the unit's Product no. box = the whole number. Nothing fits = left whole. The rule's start value in the code is BLANK (nothing guessed without the sheet row).
- Settings: Tag one voltage column (tick / check), Product suffix rules. Labels: wo.floor, wo.floorq, scan.split.library, scan.split.rule, scan.plaus.piece.
- On door 42 everything saves except Voltage / Phase on a NEW piece (they wait for door 43).
- Tests: test-proof-livecall2.js C1-C6 (all fail on 1.24.0).

## 1.24.0 LIVE-CALL ROUND 2, STAGE 1 + DOOR 43 (Prompts no. 363 items 1 + 2; Danny's real test 2026-12-09), released 2026-12-09
- STREET NAMES (item 1): the Aliases tab's Kind 'street' rows (Short = Long: A1A = Hwy A1A, SR A1A, Highway A1A, the memorial name) are read everywhere an address is compared (core/03 addrParts: work-order match, FIND, the unit-under-building check, the day list, the file check), both ways. FIND while typing knows them too. Same street + another unit is still never a match; still no list from a work order.
- STREET TYPES (Danny Q2: on the sheet): Aliases Kind 'street type' (St = Street, Av = Avenue, Way = Way). The code list is ONLY the fallback when the tab has no such rows (never merged).
- STARTER LAYOUT (item 2): cause found and reproduced: when Structure + Items could not be read ('could not load' / 'no answer', weak signal) the page skipped the copy on the phone and read the OLD 'Layout phone' tab live; when that one small read got through, the small old layout (no Scan / History) was drawn. Now a sheet layout kept on the phone always wins over an old Layout tab, layout-profiles.csv and the built-in copy; a background read never swaps the sheet layout for one of those.
- DOOR 43: a new house whose street is spelled another way (Aliases Kind 'street') is the same Places row, not a second house (the Address key on file is not rewritten); a new piece may carry Voltage and Phase (for stage 2). The page works fully on door 42; only that same-house check waits for door 43.
- CODE-ONLY: the direction words (N = North ...) stay in the code (03C / Danny: allowed). The door's own street-word list (STREET_WORDS, used for the Address key on file) is unchanged.
- Tests: test-proof-livecall2.js A1-A6, B1 (all fail on 1.23.0); harness option tabDown (only some reads fail).

## 1.23.0 (Prompts no. 360) + door 42: the live-call flow
Task's pre-release review (Prompts no. 361, K364) fixed before the release (Danny 2026-12-07 19:12, still 1.23.0 / door 42, never published before):
- woAttach: a place attached AFTER a tag scan / typed values keeps EVERY non-blank value already on the call (model, serial, MCA, charge, readings, capacitor entries, sources), not only this Fill's ids. Undo right after a Fill that attached a place puts the whole call back (no place yet).
- core/13 settleOn: a scanned rating the door answers 'changed' is never marked applied: the normal conflict card opens (Keep mine / Take the sheet's / Later) and it counts in 'N to check'. Card title 'Rated <column>' is code-only (the column name comes from the sheet).
- Door 42: the rating a new piece is made with is logged to Changes; a new piece is written only to the call's own place (the place this save made, else the visit's Place Id).
- Tests: test-proof-livecall.js T11-T13, test-proof-door6.js B9.
- core/07 scanFill: `other` (the 0.76.0 'another customer' hold) is gone; with a place open and a foreign work order the review carries
  `woAsk` (two buttons in the sheet: newcall / sameplace). After the fill, with NO place: woSettle() -> woView(match) { exact, bld, also } ->
  woAttach(place, keptIds) (loadSiteNow with the scanned values as `extra`, then the held ratings and call.__from put back) or a unit in
  waiting (NU-<building>-<label>, as condoPick) or nothing (the door makes the house at Save). woMatchHtml = one status line (+ 'Also on file').
- Ratings: specBag() (core/11) = call.__file.spec, or call.__spec[<system>] while the call has no place; specOf / the tick pass / Fill / the
  Visits rating values read it. call.__from[sys:Fid#col] keeps `was` (the file's value before this call's scans).
- core/14 sysChanges: a save that will make a place (newPlaceOf()) gets an 'add' plan { np: true }: addPiece changes for the typed identity lines
  and for every held rating (rating: true), with NO Place Id (door 42 uses the place the save made). No bare piece for an np plan.
- core/13 fileChanges: + one change per scanned rating on a piece ON FILE (key Fid#col; add / typo with the old-value guard); settleOn marks it.
- Door 42 (test-script/Code.gs oneChange_ addPiece): PIECE_RATING_ columns when c.rating === true; a blank / NU- / PH- Place Id = out.placeId.
- core/09: start-new-customer skips the house-or-condo question when the typed address answers it; openSiteBuilder parks a draft of another name
  (K_SITEPARK) instead of asking.
- Target SC: the 1.21.1 'no tag line on a reading box' rule now needs Pre-fill 'spec' (a measured box); Pre-fill 'yes' = a tag box.

## 1.22.0 (Prompts no. 358) + door 41: the Equipment library lookup (read only)
Where: the end of core/07-scan.js (one section); door: library_() in test-script/Code.gs; harness: o.books (other spreadsheets openById may open).
- Data: LIB (the door's answer, kept under 'proofc-library.v1') -> libParse() -> LIBX { rows: [{ tab, id, model, prod, verified, needs, cells }],
  map: [{ tab, cols, eq, how }] }. libBoot() runs after every applied sheet copy (core/12), libFetch() at most once a minute.
- libHits(model, prod): exact on letters + digits (the product no. first), else near (one character off / the same start, 6+ characters).
- libTarget(slot, column): the Field with Save to Equipment.<column> AND Equipment = the model box's slot; a 'spec' Field = its rated column
  ({ k: 'r' }), else the box ({ k: 'f' }). No such Field = the value is not offered (Brand, Tons, Voltage, Phase have no Field today).
- libLines(): review rows shaped as scan rows (read id 'LIB...', mode 'library', r.lib = the library Row Id), so the review sheet, the tick rules,
  the list check, Fill, Undo and the Save path are the scan's own. plaus codes: libnv, libfile, libnear, libtwo, libneeds, libmodel, libcheck.
- paintLibChips() (called from paintFromTags): the chip; libOpen(fieldId): the review; libAfterScan(): the row joins a tag read's review.
- paintSrcColours(): the bar (box-shadow, Theme roles Faint / Accent cyan / Amber) from call.__from[..].scan ('library' / a scan mode) or the value on file.
- Danny 09:46 / Task no. 359: libTabsOf(slot) (Settings 'Library tabs by slot') limits the search; a map row's Slot sends a value to another
  piece (Metering -> Indoor 1, How 'indoor part'); no Field for the column on that piece = an aside row 'nofield' (shown, never filled);
  blank words (unknown / NA / none); 'by voltage' takes the volts from the column names; LIB_MAP_START only when LIB.map is null (no tab).
Code-only: the match rule; the How kinds; 'near' = one character off or the same start; the chip's box shape (its font size = Settings 'Library
chip font size', its colours = Theme roles).

## 1.21.1 (Prompts no. 357), door 40 unchanged
Scan round 7 (bench run 7: no wrong value ticked; this round removes taps). core/07-scan.js only, plus two Settings and one Label.
- scanTagFix, the second read: rows are cleaned first (two 'number word' pairs in one row split; 'MODEL X' with no colon; a row that starts with its
  value kept whole; a refrigerant name is not a number). `same(line)` decides: numbers, the charge in lb / oz / kg (CHG_X), deg C against deg F, a
  model / serial held anywhere in the row. A 'differ' needs: not an 'a/b' row, not a value another placed line carries, not a line another row
  confirmed (`conf2`), and for a key-word-only match one rating word + one plain value. TAGROW_KEYS are whole words (+ 'part').
- Circuits: Settings 'Scan circuit words' / 'Scan circuit boxes' (sheet first; fallbacks in core/02).
- A tag line on a reading box with Equipment (History view 'readings') -> that Field's rated column by its words, else `tagonly`.
- `plaus: 'nosecond'` (Labels scan.plaus.nosecond): a model / serial left pending by the second read.
- scanRows(text, read, V) -> scanRows0(..., call): `read.bench` gives a clean call with an empty place (the Scan bench).
Code-only: the lb / oz / kg / deg C factors (physics), the refrigerant pattern R-<digits><letter>, the second read's key words (as 1.21.0).

## 1.21.0 (Prompts no. 356), door 40 unchanged
- core/07: scanTagFix: same key + different values -> plaus 'twovals' (both); volts groups -> plaus 'volts2' (Settings 'Tag supply
  voltage'); TAGROW_KEYS / keysOf, value-first rows, cand / byKey, r.pend -> tworeads (both values) or r.skip2 (clear) / faint;
  scanPlaus2 'fusemca'; scanCharge colon + 'n (m) OZ (KG)'; scanCapText '(= x uF by rated + %)'; the same amps twice also for a motor row.
- core/10: Save to 'show: Equipment.<cols>' -> F.showCols (saveTab '', saveCols []); core/11: f.specShow, specOf falls back to it;
  window.__proofFctl (tests). modules/67 + core/14: skip2 in Mapped.
