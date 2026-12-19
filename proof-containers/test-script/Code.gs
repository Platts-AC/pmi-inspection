// DOOR 50 - 2026-12-19 - ONE SCAN round 2 (no. 371): the second read of a tag can ask ONLY for model / product no. / serial (ids: true); the letter-O rule softened (copy what is printed, never change O / 0 by rule); 'spell' dropped; the server bench takes 'second': 'ids'
// =====================================================================================================
// PMI container proof (TEST) - Apps Script web app for the TEST sheet 'PMI container proof (test)' ONLY.
// door-35 (proof 0.95.1, Prompts no. 320 item 8; PASTE NEEDED): a cell the sheet's DATA VALIDATION refuses (e.g. Equipment Metering 'TXV/EXV'
//   when the list is TXV / EXV / Piston / Fixed) no longer fails the whole save: that cell is left as it was, the rest is written, and the
//   answer lists it (refused: [{ tab, row, col, value, msg }]) so the page can show it on its box. Before, the save answered an error and the
//   page dropped the row.
// door-34 (proof 0.93.0, Prompts no. 310, the SCAN round; PASTE NEEDED, deployed by Danny 2026-12-02 20:04): op 'ai' only. The reader answers
//   JSON (kind, unit, per line sure / unit / volts; schema + a thinking budget of 1024 on gemini-2.5); cut-off labels = unsure, never invented;
//   voltage columns: the marked one with its whole row, none marked = both 208 V and 230 V unsure (no 230 V default); Fieldpiece screens by
//   name; a page that picks no kind gets the reader's kind (a day list = a 2nd read with the day-list reader); the old 'Label: value' text is
//   still returned (sure lines only) for pages before 0.93.0. (This note added 2026-12-02 at the 0.93.0 release: a comment only, the code is the
//   one deployed as door 34.)
// door-33 (proof 0.85.3, Prompts no. 273, Task no. 272 #2; built, NO paste needed until a migration runs again): migrateParity /
//   migrateFix32 run under the script lock (never at the same moment as a save); a second migrateParity MERGES Comments (missing lists and
//   phrases are added, nothing of yours is removed); migrateFix32 copies the Visits cells it writes to an undo tab first.
// door-32 (proof 0.83.1, Prompts no. 267): migrations write text as plain text (the door-31 'Cell widths' date bug); migrateFix32Dry() /
//   migrateFix32(): SC / SH short labels, the file's Target SC moves from Subcooling to Target Subcooling, old Visits 'Target SC' retired.
// door-31 (proof 0.83.0, Prompts no. 266, Task no. 265 Round 1): migrateParityDry() / migrateParity() (Run menu): the main app's missing
//   Entry boxes, 5 calcs, comment lists, wheels and Hard min / max onto this door's sheet; the Long test page removed. See the block at the end.
// door-30 (proof 0.82.1, Prompts no. 262, Task no. 261): a save takes the Visits 'Photos' count from the Photos tab (another phone's lower
//   count never wins); photoEdit_ under the script lock; prepareLiveRun blanks the Tweaks 'Save address' (it pointed at the test door).
// door-29 (proof 0.82.0, Prompts no. 260 S1): PHOTOS. op 'photo' (a pass + tech) files one picture (JPEG / PNG / HEIC / WebP by its first
//   bytes, 4 MB at most) in this door's own private Drive root ('PMI Photos (test)' / '(live)', made once, id in Script property
//   PHOTOS_FOLDER_ID) > a folder per place ('<name> - <Place Id>') > a folder per visit ('<date> <hhmm> - <name> - <system> - <Visit Id>');
//   a Photos tab row each (made if missing) and the Visits 'Photos' count; the same Photo Id again adds nothing. op 'photoEdit' (label,
//   note). op 'photoGet' (a pass, any role): a thumbnail or the file (base64), only from inside the root. Nothing is ever shared or deleted.
//   Run authorizePhotos once per door (it asks for the Drive permission and makes the root folder).
// door-28 (proof 0.81.0, Prompts no. 258, go-live lite): ONE Code.gs for both doors. Bound to the test sheet = the TEST door
//   ('test-door-28'). A STANDALONE project with the Script property LIVE_SHEET_ID = the LIVE door ('live-door-28'): it opens that sheet by
//   id and nothing else. prepareLiveDry() / prepareLiveRun() (Run menu, live door only): clear the data rows + undo copies of a fresh copy of
//   the test sheet, keep the layout tabs, Settings, Tweaks, Access, and add the TEST places (Places 'Test' = yes) for troubleshooting;
//   refused on the test sheet and once a real (not Test) call is saved. A visit sent with Test = yes gets the Visits 'Test' column.
// test-door-27 (proof 0.80.0, Prompts no. 255, Task no. 251 Q2, Q3): every allowlist / op lookup is an own-key lookup (has_), so 'toString',
//   'constructor', '__proto__' never skip the sign-in or the allowlist; an Access Role that is not blank and not owner / admin / tech / viewer
//   (a typo like 'viewr') counts as VIEWER and the answers carry roleBad (the text as typed); blank Role = tech as before.
// test-door-26 (proof 0.79.0, Prompts no. 250, Task no. 249): History needs a pass (any role); EVERY write needs a pass whatever Settings
//   'Sign-in required for writes' says (that row does nothing now); readTabs serves the customer tabs first in the cell budget; Settings
//   private rows keep only their name without a pass (owner / url / link / email / mail / key / token / secret / pass / admin / webhook /
//   sheet; no Setting / Value header = empty); only the 4 profile Layout tabs.
// test-door-25 (proof 0.78.0, Prompts no. 248 Stage 2): readTabs in two tiers (customer tabs only with a sign-in; Settings private rows blanked
//   without one); no sheet id in this file (a hash guards the test sheet).
// test-door-24 (proof 0.77.0, Prompts no. 246 + Task no. 245 S7): addPlaces: the same street in ANOTHER city is another place (city kept in the key check).
// test-door-23 (proof 0.76.0, Prompts no. 238 + Task no. 239): readTabs = an ALLOWLIST of the tabs the page reads (never Access, Changes, Visits,
//   undo copies) with row / cell caps; a big body refused before session / readTabs; a new piece takes Location, a new unit Agreement; addPlaces puts
//   a unit under its building on file, compares units as 0405 = 405, refuses (never drops) cards past 30, never writes WO / problem into the place.
// test-door-22 (proof 0.74.0, Prompts no. 236): WORK ORDERS. op 'ai' takes a kind: 'wo' (a work-order screen) adds the work-order rules
// (contacts paired with their names, wrapped emails joined, problem code, WO number, agreement, equipment cards, text under the status pill
// marked [covered], our own company never the customer); 'daylist' (a day list / customer list) answers card by card. Every other kind reads
// exactly as before. Visits 'Scan extras' (the raw reads of the call, made when missing). op 'addPlaces' (tech and up): houses from a day
// list into Places (an address already there = 'already', nothing written twice). No new permission: paste + deploy.
// test-door-21 (proof 0.73.1, C7 CARRY 69): op 'readTabs' (a read, no sign-in): the layout tabs as display text, for the page when its quick
// reads from Google fail (Danny's iPhone after his first Google sign-in). Never the Access tab or an 'undo ...' copy; at most 40 tabs per
// call. Task no. 234: the 'Who email' column on an old Changes tab (R1), a token sent to op session is always checked with Google (R2),
// the Template owner emails count only for Save to sheet (R3). No new permission: paste + deploy.
// test-door-20 (proof 0.72.0, Prompts no. 235): ROLES. The Access tab gets 'Role' (owner / admin / tech / viewer; blank = tech). Every write
// is decided by the verified email's Role: tplSave = owner (Settings 'Template owner' emails also count as owner for ONE round); saveVisit,
// newSite, editSite, ai, whereAmI, Tweaks replace / clear = tech and up; a viewer writes nothing ({ needRole }). The session answer (op
// 'session', a read) also gives the Role and the person's LOOK: every other Access column (not Email / Person / Role / Notes) with a value,
// for that person only. No new permission: paste + deploy.
// test-door-19 (proof 0.69.0, Prompts no. 229 S1, Task no. 228 S1-S7, CARRY 67): the verified EMAIL is the only identity. Every POST op but
// 'session' and 'history' is a write and goes through the sign-in gate (Tweaks replace / clear and whereAmI too). Template owner = emails
// only (no Person, no phone name). Scan counts and the read-id store are keyed by the email; Visits get 'Tech email' and Changes 'Who email'
// (columns made when missing; Tech / Who stay the Access Person as the label). An idToken always mints a fresh 30-day pass; a pass that
// fails falls back to the idToken sent with it; the signature is compared in constant time. No new permission: paste + deploy.
// test-door-18 (proof 0.68.0, Prompts no. 226 S2): GOOGLE SIGN-IN like the main app (PMI-sheet-door.gs v4 + v15): a request may carry
// idToken (Google's one-hour proof, checked with tokeninfo: aud / iss / email_verified / exp, cached 1 h by its SHA-256) or session (a
// 30-day pass from op 'session': email|expiry|HMAC, secret PMI_SESSION_SECRET made in Script properties the first time); the email must be
// on the ACCESS tab (A Email, B Person) every time. The signed-in Person is the tech (scan counts, read ids, Visits Tech, Changes Who,
// new / edited sites). (test-door-26: every write and History need a signed-in person, 'Sign in with Google first.';
// the Settings row 'Sign-in required for writes' no longer does anything.) tplSave: the Template owner may be an email or a Person (the phone name
// still works this round); a 'pin' on a Field with In report = no is written as show (Task no. 225 R1); a 'base' that no longer matches
// the sheet = nothing written, { changed } (R4); a new column takes the dropdown + format of the first template column, a new row its
// Section (R5); Field Ids may hold . and - and the column is read once (R6). No new permission (UrlFetch is already allowed): paste +
// deploy a new version.
// test-door-17 (proof 0.66.0, Prompts no. 224 S2): op 'tplSave' = write ONE template's column on the Templates tab (pin / show / hide per Field
// Id; a new template name = a new column before Notes; a Field Id the tab lacks = a new row). Only a phone named in Settings 'Template owner'
// (comma list) may; anything else is refused. No new permission: paste + deploy a new version.
// test-door-16 (proof 0.64.1, Prompts no. 223, Task no. 221 R3): Heat kit kW / MCA / MOCP are number columns (written as numbers, not text).
// test-door-15 (proof 0.63.1, Prompts no. 220, Task no. 219 R1 + R3): the read-id store is keyed by tech + read id (one tech can never get
// another's answer or skip the count); a new piece (New equipment / a new system) also takes Product no., MCA, Factory charge, Blower HP,
// Motor type, Heat kit, Heat kit kW / MCA / MOCP from the page (PIECE_IDENT). No new permission: paste + deploy a new version.
// test-door-14 (proof 0.61.1, Prompts no. 217, the AI fix round, Task no. 215 R1-R5): (R1) the daily reads are counted in Script properties
// keyed by the Eastern day: 150 per tech AND 300 for the whole door (the tech name comes from the page, so the total is the real ceiling);
// a read is reserved under the lock for a moment (never during the Gemini call) and given back when the call fails (failed reads do not
// count). (R3) every read carries a read id: the same id again gets the stored answer (no 2nd Gemini call, not counted); while the first
// is still running it waits up to 25 s for it. The 2nd model is tried only when the 1st answers 404 / 500 / 503 (never after a 200).
// (R2) the prompt: Model = the MODEL / CATALOG line only, never the PRODUCT line; the product number is its own 'Product No.' line.
// (F) the prompt gives MCA, the installed heat kit, Motor type / Blower HP when the page lists those labels (proof 0.62.0 Fields).
// (R5) authorizeAi(): run once from the editor so Google asks for the internet permission; op 'ai' checks the sheet (book_) first like
// every other op and never holds the save lock while Gemini reads.
// test-door-13 (proof 0.61.0, Prompts no. 213, the AI round): op 'ai' = read a photo / a recording / typed text into 'Label: value' lines
// (the main app's actionAi_ + aiPrompt_, copied; photo / voice / text). The key is the Script property GEMINI_KEY of THIS project (set it in
// Project settings > Script properties; it never reaches the page). The model comes from the page's Settings 'AI model' (only the ones in
// AI_MODELS; the other one is the fallback); 150 reads a day per person (AI_DAILY_LIMIT); a picture up to about 5 MB. Nothing is written.
// test-door-12 (proof 0.47.0, Prompts no. 192): saveVisit keeps a Visits row whose Status is 'Test junk' (like 'Done'): a phone save never
// turns it back to 'In progress'.
// test-door-11 (proof 0.42.0, Prompts no. 185, round C7f: HISTORY): op 'history' = the newest visits of some places (a house, a unit, a
// building and all its units), every filled cell of each row, read only; it reads the Place Id / Date / Time columns to find them and
// then only those rows, so it stays quick as Visits grows; a tab named 'Visits (legacy)', if there is one, is read the same way and its
// rows are marked legacy (read only). saveVisit writes the report text into a 'Report text' column (made if missing).
// test-door-10 (proof 0.41.0, Prompts no. 183: the C7e review R1-R7): a unit is matched like the page matches it (leading zeros '0405' = '405',
// the building's rule Prefix 'N-404' = '404', Active no rows never); a later save of the SAME visit updates the unit row it made itself
// (Changes 'Correction'; other visits' rows still only fill empty cells); newSite / editSite ignore Active no rows when an address is checked;
// a building's new address moves its units' Address keys; room floors that are not numbers ('G', 'PH', 'Roof') stay text (never NaN);
// newSite logs its Place rules rows; clearing a building's floors turns off only its first floor rule; Use my location's 100 a day is a real
// day (date-keyed script properties) and counts only real Maps lookups.
// test-door-9 (proof 0.40.0, Prompts no. 180 stage 2): op editSite (change a saved site: its name / codes, a building's name, address,
// floors, units, numbering, prefix; add or remove (Active no) a building or room; remove the site; all or nothing, Changes rows 'Site edited',
// nothing ever deleted); newSite refuses a site id already used with ANOTHER name (never 'ok' with nothing written); a new unit / special whose
// 'U-<visit>' id is already another label's row gets its own id ('U-<visit>-2'); a unit row found again takes the call's values into its EMPTY
// cells only.
// test-door-8 (proof 0.38.1, Prompts no. 179 follow-up): the SAME code as the final test-door-7, renamed so the badge tells it apart from the
// earlier test-door-7 copies published at stages 1 and 2 (Danny's rule: every script edit gets the next door number).
// test-door-7 (proof 0.36.0-0.38.0, Prompts no. 179, round C7e; grows over the 3 stages, pasted once): part 1 = a new UNIT or SPECIAL place
// (b.newPlace with Level unit / special: one Places row under its building, made on the call's first save, found again by its Address key);
// part 2 = op newSite (the site builder); part 3 = op whereAmI (Use my location, Maps geocoder; run authorizeLocation once) and the
// phone's location at save into EMPTY Places Lat / Lng only (placeLoc_).
// test-door-6 (proof 0.33.1, Prompts no. 175, fix round after C7d: a new piece logs EVERY field it is made with in Changes (R3); an addPiece
// update in place keeps the old-value guard (R3); a new or replacement piece takes only identity columns, never ratings (R9, CT-19)).
// test-door-5 (proof 0.33.0, Prompts no. 172, round C7d: the change 'addPiece' = a NEW piece for a system (an Additional system, or a slot
// that had none); never a 2nd Active piece in one slot). test-door-4 (proof 0.30.2, Prompts no. 169: phone-test fixes: number cells in the Automatic format 'General' (0.#### showed '35.'), every written
// value trimmed). test-door-3 = proof 0.30.0 (fix round after C7c, Review 0.28.0 R1-R5 / R10). test-door-2 = proof 0.28.0 (C7c-2: FILE CHANGES). test-door-1 = proof 0.25.0 (C7b, Visits). proof-test-2 = rounds 2 / 3 (Tweaks only).
// NOT the live PMI script; never paste this into the Smart PMI sheet (it refuses any other spreadsheet).
//
// What it can do, and nothing else:
//   - Tweaks saver: replace (or clear) the rows of ONE Device name + ONE Profile on the tab 'Tweaks'; read them back.
//   - Visits saver (op saveVisit): write ONE row of the tab 'Visits' (one call + one system + one tech), found by Visit Id.
//   - File changes (inside saveVisit, test-door-2): the choices made on the different-from-file card change Places / Equipment, only where
//     the cell still holds the value the phone saw (else 'changed meanwhile'); a phone customer gets a real Places row; every change is
//     written to the tab 'Changes'.
//   - ping: the version.
// It never writes any other tab. The sheet holds fake data only, so the web app is open ("Anyone"); the token below is in
// the public proof page too, so it only keeps out random callers. Writes are capped (size and count).
// The file is in 4 blocks: SETTINGS, SHARED HELPERS, TWEAKS SAVER, VISITS SAVER; doGet / doPost at the end only send to them.
// =====================================================================================================

// ===================================== SETTINGS =====================================================
// test-door-25 (proof 0.78.0, Prompts no. 248): no sheet id in this public file: only its SHA-256 (the door still refuses any other sheet)
var TEST_SHEET_HASH = '6f0a9d4274b398599dc904a5e3af1ddc5870f95b59b953eed3f406a7a616af93';
function sheetHash_(id) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(id)).map(function (b) { return ('0' + ((b + 256) % 256).toString(16)).slice(-2); }).join(''); }
var TOKEN = 'd8a44855c9e7e7f923a3bfcf4d753fd66e3040b1';
var TAB = 'Tweaks';
var HEAD = ['Device name', 'Profile', 'Cell id', 'Property', 'Value', 'Saved at'];
var PROFILES = { phone: 1, wide: 1, android: 1, iphone: 1 };
var PROPS = { weight: 1, fontSize: 1, label: 1, align: 1, wrap: 1, padX: 1, padY: 1, vAlign: 1, nudgeX: 1, nudgeY: 1, accent: 1, subLabel: 1, subLabelSize: 1, subLabelPlace: 1, subNudgeX: 1, subNudgeY: 1 };
var PIECE_PROPS_ = { fontSize: 1, nudgeX: 1, nudgeY: 1, align: 1, vAlign: 1, pzColor: 1, pzBold: 1, pzHide: 1 };   // door-45 (Container 1.33.5): + vAlign (a piece's up / down line-up)
//   door-44 (Container 1.33.0, Container Engine no. 66): a piece inside a cell ('<Id>#<piece>'); + the small-label nudge (page 1.27.1)
var PLACES = { 'top-left': 1, 'top-center': 1, 'top-right': 1, 'middle-left': 1, 'middle': 1, 'middle-right': 1, 'bottom-left': 1, 'bottom-center': 1, 'bottom-right': 1 };
var ACCENTS = { '': 1, cyan: 1, emerald: 1, amber: 1, purple: 1, rose: 1 };
var MAX_BODY = 20000;          // characters in one save
var MAX_ROWS_PER_SAVE = 100;   // tweak rows in one save
var MAX_TOTAL_ROWS = 2000;     // tweak rows on the whole tab
var SCRIPT_VERSION = 'test-door-50', DOOR_NO_ = 50;   // door-28: 'live-door-28' when this code runs as the LIVE door (see ss_)
var NUM_FMT = 'General';   // test-door-4: the Automatic number format ('35', '2.5'); 0.#### shows a bare dot ('35.')
var VISITS_TAB = 'Visits';
var VISITS_FIXED = ['Visit Id', 'Call token', 'Date', 'Time', 'Tech', 'Call type', 'Template', 'Place Id', 'System Id', 'System label', 'Status', 'Team tag', 'Merged into', 'Revision of', 'Follow-up', 'Area temp', 'Lat', 'Lng', 'Created', 'Last saved', 'Report text', 'Tech email', 'Scan extras', 'Test', 'Photos'];   // test-door-11: + Report text; door-28: + Test
var LEGACY_TAB = 'Visits (legacy)', HISTORY_MAX = 100;
var MAX_VISIT_BODY = 80000;    // characters in one Visits save
var MAX_AI_BODY = 7500000;     // test-door-13: an 'ai' request (a picture or a recording, base64)
var AI_KEY_PROPERTY = 'GEMINI_KEY', AI_MODELS = ['gemini-2.5-flash', 'gemini-3.5-flash'], AI_DAILY_LIMIT = 400, AI_DAILY_TOTAL = 800 /* door-38 (Danny 2026-12-06 10:17): the FALLBACKS; Settings 'AI reads a day per person' / 'AI reads a day total' are read first (aiLimits_) */, AI_ID_KEEP = 600, AI_ID_WAIT = 25;   // test-door-14: the door's total a day; an answer kept 10 min under its read id; a repeat waits up to 25 s
var MAX_VISIT_VALUES = 400;    // Field + rating values in one Visits save
var CLIENT_ID_HOURS = 6;       // a repeated save (same client id) within this time = the same row, nothing new
var CHANGE_TABS = { 'Places': 'Place Id', 'Equipment': 'Piece Id' };   // the tabs a file change may touch, and their id column
var CHANGES_TAB = 'Changes';
var MAX_CHANGES = 60;          // file changes in one save
var PIECE_COPY = ['Place Id', 'System Id', 'System label', 'Service area', 'Slot', 'Type'];   // a new piece keeps these from the one it replaces; ratings start BLANK (CT-19)
var PIECE_IDENT = ['Brand', 'Model', 'Serial', 'Mfg date', 'Refrigerant', 'Metering', 'Notes', 'Place Id', 'System Id', 'System label', 'Service area', 'Slot', 'Type',
  'Product no.', 'MCA', 'Factory charge', 'Blower HP', 'Motor type', 'Heat kit', 'Heat kit kW', 'Heat kit MCA', 'Heat kit MOCP', 'Location', 'Voltage', 'Phase'];   // door-43: + Voltage, Phase (data-tag facts, not ratings)   // test-door-23 (Task no. 239 R4): + Location   // test-door-15 (Task no. 219 R3): the data-tag facts of a piece (proof 0.62.0 Fields) too; still never a rating   // test-door-6 (R9): the ONLY columns a new piece takes from the page (never ratings)
// door-42 (proof 1.23.0, Prompts no. 360; Danny's live call 2026-12-07): the rating columns a NEW piece may take, and only when the change says
// rating: true (the page sends that for a rating the tech ticked in a scan / library review; R9 stays for everything else: no old unit's ratings)
var PIECE_RATING_ = ['RLA', 'LRA', 'ODF FLA', 'ODF HP', 'IDF FLA', 'Herm cap', 'ODF cap', 'IDF cap', 'Target SC', 'Filter size', 'Rated static', 'Max fuse', 'Max breaker', 'Tons'];
var FOLLOW_COLOR = '#fde68a';  // the Visits 'Follow-up' column's color when it holds a question
// test-door-3 (R5): the ONLY columns of Places / Equipment that hold numbers; every other column is Plain text, whatever its old cell held
// (so '0405', '0012345', '1/12' keep their form). A number column gets a number only when the value is a plain number.
var NUM_COLS = { 'Places': ['Lat', 'Lng'], 'Place rules': ['Floor from', 'Floor to', 'Units per floor'], 'Equipment': ['Tons', 'RLA', 'LRA', 'ODF FLA', 'IDF FLA', 'Herm cap', 'ODF cap', 'IDF cap', 'Target SC', 'Rated static', 'Factory charge', 'MCA', 'Max breaker', 'Max fuse', 'Heat kit kW', 'Heat kit MCA', 'Heat kit MOCP'] };   // the last 3: test-door-16 (Task no. 221 R3)
var STREET_WORDS = { st: 1, street: 1, dr: 1, drive: 1, ave: 1, avenue: 1, rd: 1, road: 1, blvd: 1, ln: 1, lane: 1, ct: 1, court: 1, way: 1, pl: 1, place: 1, cir: 1, circle: 1, ter: 1, pkwy: 1, hwy: 1, trl: 1 };

// ===================================== SHARED HELPERS ===============================================

function out_(o) { if (o && typeof o === 'object' && REFUSED_.length && o.refused == null) o.refused = REFUSED_.slice(0, 40); return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
// test-door-35: cells refused by the sheet's data validation in this answer; isRefusal_ = Google's 'violates the data validation' error
var REFUSED_ = [], LAST_REFUSED_ = false;
function isRefusal_(e) { return /violat|data validation/i.test(String((e && e.message) || e)); }
// test-door-35: one row written cell by cell after a refusal: each refused cell is skipped (kept as it was) and listed
function writeRowCells_(sh, tab, r, c0, xs, fs, head) { for (var j = 0; j < xs.length; j++) { var rg = sh.getRange(r, c0 + j); try { if (fs) rg.setNumberFormat(fs[j]); rg.setValues([[xs[j]]]); }
  catch (e) { if (!isRefusal_(e)) throw e; REFUSED_.push({ tab: tab, row: r, col: head ? String(head[c0 - 1 + j] || '') : '', value: String(xs[j]), msg: String((e && e.message) || e).slice(0, 200) }); } } }
function now_() { return Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd HH:mm:ss'); }
function okDevice_(d) { return typeof d === 'string' && /^[A-Za-z0-9 ._-]{3,40}$/.test(d); }
// door-28: the sheet this door works on. Bound to the test sheet = that sheet. Else the Script property LIVE_SHEET_ID (opened by id).
var LIVE_PROP_ = 'LIVE_SHEET_ID';
function liveId_() { try { return String(PropertiesService.getScriptProperties().getProperty(LIVE_PROP_) || '').trim(); } catch (e) { return ''; } }
function bound_() { try { return SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { return null; } }
function isTestBook_(ss) { return !!ss && sheetHash_(ss.getId()) === TEST_SHEET_HASH; }
var SS_CACHE_ = null;
function ss_() { if (SS_CACHE_) return SS_CACHE_; var a = bound_(); if (isTestBook_(a)) return (SS_CACHE_ = a); var id = liveId_(); if (!id) return a;
  if (a && a.getId() === id) return (SS_CACHE_ = a); return (SS_CACHE_ = SpreadsheetApp.openById(id)); }
function isLive_() { return !isTestBook_(bound_()) && !!liveId_(); }
function verNow_() { try { return (isLive_() ? 'live-door-' : 'test-door-') + DOOR_NO_; } catch (e) { return 'test-door-' + DOOR_NO_; } }
function book_() {   // the TEST sheet or the LIVE_SHEET_ID sheet, or an error (this door never works on another spreadsheet)
  var ss = null; try { ss = ss_(); } catch (e) { ss = null; }
  if (!ss || !(isTestBook_(ss) || (liveId_() && ss.getId() === liveId_()))) throw new Error('this door only works on the test sheet or its LIVE_SHEET_ID sheet');
  return ss;
}
function noFormula_(v, num) {   // a typed '=' never becomes a formula; test-door-3 (R5): nor a leading '-' unless it is a plain negative number in a number column
  var t = String(v == null ? '' : v);
  return /^[=+@]/.test(t) || (/^-/.test(t) && !(num && /^-\d+(\.\d+)?$/.test(t.trim()))) ? "'" + t : t;
}
function cityOf_(a) {   // test-door-24: '123 Test St, Indian Harbour Beach FL 32937' -> 'indian harbour beach' ('' when there is no city)
  var t = String(a == null ? '' : a); var i = t.indexOf(','); if (i < 0) return ''; t = t.slice(i + 1).replace(/,/g, ' ').replace(/\b(fl|florida)\b/ig, ' ').replace(/\d{5}(-\d{4})?/g, ' ').replace(/^\s*(?:#\s*\S+|(?:apt|unit|ste|suite)\.?\s+\S+)/i, ' ');   // test-door-25 (Task no. 247 T3): only the unit token, never the city after it
  return t.replace(/\s+/g, ' ').trim().toLowerCase(); }
function addrKey_(a) {   // test-door-3 (R4): '123 Test St' -> '123 test', '400 Sample Ave #12' -> '400 sample #12' (the sheet's Address key)
  var s = String(a == null ? '' : a).toLowerCase().replace(/,\s*(?=(?:#|apt\b|unit\b|ste\b|suite\b))/, ' ').split(',')[0], unit = '';   // test-door-23 (R8): '123 Main St, Suite 200' keeps its unit
  var m = s.match(/(?:#|\b(?:apt|unit|ste|suite)\.?\s*#?)\s*([a-z0-9-]+)/); if (m) { unit = m[1]; s = s.slice(0, m.index); }
  var w = s.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function (x) { return x; });
  while (w.length > 2 && STREET_WORDS[w[w.length - 1]]) w.pop();
  return (w.join(' ') + (unit ? ' #' + unit : '')).trim();
}
// door-43 (Prompts no. 363 item 1): street names that are the same street (Aliases tab: Kind 'street', Short = Long; 'A1A' = 'Hwy A1A').
// Used ONLY to compare (is this new house already on file?); the Address key written on file is never changed by it.
function streetAliases_(ss) { var m = {}; try { var A = tabOf_(ss, 'Aliases'); if (!A) return m; var kc = A.col('Kind'), sc = A.col('Short'), lc = A.col('Long'); if (kc < 0 || sc < 0 || lc < 0) return m;
    A.all().forEach(function (x) { if (String(x[kc]).trim().toLowerCase() !== 'street') return; var s = addrKey_('1 ' + x[sc]).slice(2), l = addrKey_('1 ' + x[lc]).slice(2); if (s && l && s !== l) m[s] = l; }); } catch (e) {} return m; }
function aliasKey_(key, m) { var k = String(key == null ? '' : key).trim().toLowerCase(), u = '', i = k.indexOf(' #'); if (i >= 0) { u = k.slice(i); k = k.slice(0, i); }
  var sp = k.indexOf(' '); if (sp < 0) return k + u; var num = k.slice(0, sp), rest = k.slice(sp + 1), n = 0; while (m[rest] && n++ < 3) rest = m[rest]; return num + ' ' + rest + u; }
var digits_ = function (v) { var d = String(v == null ? '' : v).replace(/\D/g, ''); return d.length === 11 && d[0] === '1' ? d.slice(1) : d; };   // R10

// ===================================== TWEAKS SAVER =================================================

function tab_() {
  var sh = book_().getSheetByName(TAB);
  if (!sh) throw new Error('the tab Tweaks is missing');
  var h = sh.getRange(1, 1, 1, HEAD.length).getDisplayValues()[0];
  for (var i = 0; i < HEAD.length; i++) if (String(h[i]).trim() !== HEAD[i]) throw new Error('the Tweaks headings changed (column ' + (i + 1) + ' should be ' + HEAD[i] + ')');
  return sh;
}
// door-46 (Container 1.37.0, Container Engine no. 84): a saved look belongs to a PERSON + DEVICE TYPE. Optional Tweaks columns G 'Person' and
// H 'Device type' (the 'Save address' moves right of them). Person = the Access Person (from the sign-in, never from the page), or a group
// word (everyone / viewer / tech / admin / owner); Device type = iPhone, Android, iPad, Mac, Windows, ChromeOS, Linux, Device, or blank (= every type,
// group looks only). Both blank = an old Device name row (as before). Without the 2 columns the tab works exactly as door 45.
var EXT_HEAD_ = ['Person', 'Device type'], TW_GROUPS_ = { everyone: 1, viewer: 1, tech: 1, admin: 1, owner: 1 };
var TW_TYPES_ = { iphone: 'iPhone', android: 'Android', ipad: 'iPad', mac: 'Mac', windows: 'Windows', chromeos: 'ChromeOS', linux: 'Linux', device: 'Device' };
function twExt_(sh) { var w = Math.max(HEAD.length + EXT_HEAD_.length, Math.min(sh.getLastColumn ? sh.getLastColumn() : 8, 30)), h = sh.getRange(1, 1, 1, w).getDisplayValues()[0].map(function (x) { return String(x).trim(); });
  var ip = h.indexOf(EXT_HEAD_[0]), it = h.indexOf(EXT_HEAD_[1]); if (ip < 0 && it < 0) return false;
  if (ip !== HEAD.length || it !== HEAD.length + 1) throw new Error('Tweaks: put Person in column G and Device type in column H');
  return true; }
function twWidth_(sh) { return HEAD.length + (twExt_(sh) ? EXT_HEAD_.length : 0); }
function readRows_(sh, w) {
  var n = sh.getLastRow() - 1; w = w || HEAD.length;
  if (n <= 0) return [];
  return sh.getRange(2, 1, n, w).getDisplayValues().filter(function (r) { return r.slice(0, HEAD.length).some(function (x) { return String(x).trim() !== ''; }); }).map(function (r) { while (r.length < HEAD.length + EXT_HEAD_.length) r.push(''); return r; });
}
function twType_(v) { var k = String(v || '').trim().toLowerCase(); return has_(TW_TYPES_, k) ? TW_TYPES_[k] : ''; }
function seeRank_(v) { var k = String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); return k === '' || k === 'everyone' ? 0 : k === 'tech and up' ? 1 : k === 'admin and up' ? 2 : k === 'owner only' ? 3 : 3; }

function checkRow_(r) {   // returns an error text, or '' when the row is fine
  if (!r || typeof r !== 'object') return 'a row is not an object';
  var cell = String(r.cell || ''), prop = String(r.prop || ''), v = String(r.value == null ? '' : r.value);
  if (!/^[A-Za-z0-9 ._\/-]{1,80}(#[a-z0-9]+(\.[a-z0-9]+)*)?$/.test(cell) || cell.length > 120) return 'bad Cell id "' + cell.slice(0, 40) + '"';   // door-44: + '#<piece>'
  var piece = cell.indexOf('#') > 0;
  if (piece ? !PIECE_PROPS_[prop] : !PROPS[prop]) return 'unknown Property "' + prop.slice(0, 20) + '"';
  if (v.length > 120) return 'Value too long for ' + cell;
  if (/^[=+@]/.test(v)) return 'Value may not start with = + or @ (' + cell + ')';
  if (prop === 'weight' && !(Number(v) > 0 && Number(v) <= 100)) return 'weight must be more than 0 and at most 100 (' + cell + ')';
  if (prop === 'fontSize' && !(Number(v) >= 6 && Number(v) <= 48)) return 'font size must be 6 to 48 (' + cell + ')';
  if (prop === 'align' && !/^(left|center|right)$/.test(v)) return 'align must be left, center or right (' + cell + ')';
  var inRange = function (lo, hi) { var n = Number(v); return v.trim() !== '' && isFinite(n) && n >= lo && n <= hi; };
  if (prop === 'wrap' && !/^(yes|no)$/.test(v)) return 'wrap must be yes or no (' + cell + ')';
  if ((prop === 'padX' || prop === 'padY') && !inRange(0, 40)) return prop + ' must be 0 to 40 (' + cell + ')';
  if ((prop === 'nudgeX' || prop === 'nudgeY' || prop === 'subNudgeX' || prop === 'subNudgeY') && !inRange(-60, 60)) return prop + ' must be -60 to 60 (' + cell + ')';   // door-44: + the small-label nudge
  if (prop === 'pzColor' && !/^[a-z0-9]{1,20}$/.test(v)) return 'colour must be a Theme role (' + cell + ')';   // door-44
  if ((prop === 'pzBold' || prop === 'pzHide') && !/^(yes|no)$/.test(v)) return prop + ' must be yes or no (' + cell + ')';
  if (prop === 'vAlign' && !/^(top|middle|bottom)$/.test(v)) return 'vAlign must be top, middle or bottom (' + cell + ')';
  if (prop === 'accent' && !ACCENTS[v]) return 'accent must be cyan, emerald, amber, purple, rose or empty (' + cell + ')';
  if (prop === 'subLabel' && v.length > 40) return 'sub label longer than 40 letters (' + cell + ')';
  if (prop === 'subLabelSize' && !inRange(6, 24)) return 'sub label size must be 6 to 24 (' + cell + ')';
  if (prop === 'subLabelPlace' && !PLACES[v]) return 'unknown sub label place (' + cell + ')';
  return '';
}

function tweaksGet_(p) {
  try {
    var dev = String(p.device || '');
    if (!okDevice_(dev)) return out_({ ok: false, error: 'bad device name' });
    var sh = tab_(), ext = twExt_(sh), me = String(p.person || '').trim().toLowerCase().slice(0, 80);   // door-46: + this person's rows (all their device types) + the group rows
    var rows = readRows_(sh, twWidth_(sh)).filter(function (r) { var pe = ext ? String(r[6]).trim().toLowerCase() : ''; return (r[0] === dev && !pe) || (ext && pe && ((me && pe === me) || has_(TW_GROUPS_, pe))); })
      .map(function (r) { return { device: r[0], profile: r[1], cell: r[2], prop: r[3], value: r[4], savedAt: r[5], person: ext ? r[6] : '', type: ext ? r[7] : '' }; });
    return out_({ ok: true, version: SCRIPT_VERSION, device: dev, rows: rows, people: ext, at: now_() });   // door-47: people = the Person / Device type columns are there
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
}

function tweaksPost_(b, body) {
  var lock = LockService.getScriptLock();
  try {
    if (body.length > MAX_BODY) return out_({ ok: false, error: 'too big' });
    if (b.op !== 'replace' && b.op !== 'clear') return out_({ ok: false, error: 'unknown op' });
    var dev = String(b.device || ''), prof = String(b.profile || '');
    if (!okDevice_(dev)) return out_({ ok: false, error: 'bad device name' });
    if (!PROFILES[prof]) return out_({ ok: false, error: 'unknown profile' });
    var add = b.op === 'clear' ? [] : (Array.isArray(b.rows) ? b.rows : null);
    if (!add) return out_({ ok: false, error: 'rows missing' });
    if (add.length > MAX_ROWS_PER_SAVE) return out_({ ok: false, error: 'too many rows (' + add.length + ')' });
    for (var i = 0; i < add.length; i++) { var why = checkRow_(add[i]); if (why) return out_({ ok: false, error: why }); }
    lock.waitLock(10000);
    var sh = tab_(), at = now_(), ext = twExt_(sh), W = ext ? HEAD.length + EXT_HEAD_.length : HEAD.length;
    var who = b.who || {}, pe = '', ty = '', rank = has_(ROLE_RANK_, who.role) ? ROLE_RANK_[who.role] : -1;
    // door-47 (Container 1.37.1, Antigravity M85 #4): a look by person or for a group is REFUSED without the 2 columns (door 46 saved it by device:
    // a group look then overwrote this phone's own rows). No scope = by device, as door 45.
    if ((b.scope === 'person' || b.scope === 'group') && !ext) return out_({ ok: false, version: SCRIPT_VERSION, error: 'the Tweaks tab has no Person / Device type columns (G, H): nothing saved', noPeople: true });
    var scope = b.scope === 'person' || b.scope === 'group' ? b.scope : 'device';
    // door-47 (Antigravity M85 #2): Settings 'Who can adjust' (blank / everyone = all) is checked here too, for every save and clear
    var adj = settingOf_(ss_(), 'Who can adjust'), need = adj ? seeRank_(adj) : 0;
    if (need > 0 && rank < need) return out_({ ok: false, version: SCRIPT_VERSION, error: (who.email || 'you') + ' (' + (who.role || '?') + ') may not adjust (Settings: Who can adjust = ' + adj.slice(0, 20) + ').', needAdjust: true, role: who.role });   // not needRole: a tech may still save calls
    if (scope === 'person') { pe = String(who.person || who.email || '').trim().slice(0, 80); ty = twType_(b.type); if (!pe) return out_({ ok: false, error: 'no person (sign in first)' }); if (!ty) return out_({ ok: false, error: 'unknown device type' }); }
    if (scope === 'group') { pe = String(b.group || '').trim().toLowerCase(); ty = b.type ? twType_(b.type) : ''; if (!has_(TW_GROUPS_, pe)) return out_({ ok: false, error: 'unknown group "' + pe.slice(0, 20) + '"' });
      if (b.type && !ty) return out_({ ok: false, error: 'unknown device type' });   // door-47 (Antigravity M85 minor): a bad type is refused, not made 'every type'
      if (rank < seeRank_(settingOf_(ss_(), 'Who can save looks for a group') || 'owner only')) return out_({ ok: false, version: SCRIPT_VERSION, error: (who.email || 'you') + ' (' + (who.role || '?') + ') may not save a look for a group.', needAdjust: true, role: who.role }); }   // door-47: needAdjust, not needRole (that would hold this phone's call saves)
    var old = readRows_(sh, W), low = pe.toLowerCase();
    var mineRow = function (r) { var rp = String(r[6] || '').trim().toLowerCase(), rt = String(r[7] || '').trim().toLowerCase();
      return scope === 'device' ? (r[0] === dev && r[1] === prof && !rp) : (rp === low && rt === ty.toLowerCase() && r[1] === prof); };   // other devices / people / types / profiles stay
    if (scope === 'person' && b.migrate && old.some(mineRow)) return out_({ ok: true, version: SCRIPT_VERSION, scope: scope, person: pe, type: ty, profile: prof, saved: 0, skipped: 'this person already has rows for this device type' });   // the copy happens once
    var keep = old.filter(function (r) { return !mineRow(r); });
    var fresh = add.map(function (r) { var x = [dev, prof, String(r.cell), String(r.prop), String(r.value), at]; if (ext) x.push(scope === 'device' ? '' : (scope === 'group' ? low : pe), ty); return x; });
    var all = keep.map(function (r) { return r.slice(0, W); }).concat(fresh);
    if (all.length > MAX_TOTAL_ROWS) return out_({ ok: false, error: 'the Tweaks tab is full' });
    var last = sh.getLastRow();
    if (last > 1) sh.getRange(2, 1, last - 1, W).clearContent();   // only columns A to F (A to H with Person + Device type); the Save address right of them stays
    if (all.length) { var rg = sh.getRange(2, 1, all.length, W); rg.setNumberFormat('@'); rg.setValues(all); }
    SpreadsheetApp.flush();
    return out_({ ok: true, version: SCRIPT_VERSION, device: dev, profile: prof, scope: scope, person: pe, type: ty, saved: fresh.length, removed: old.length - keep.length, at: at });
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// ---------- test-door-18 (proof 0.68.0, no. 226 S2): who is asking (Google sign-in / 30-day pass + the Access tab) ----------
var GOOGLE_CLIENT_ID = '749216554812-9ilhkbahknb1b9eiil025ao27mb1n6u7.apps.googleusercontent.com', SESSION_DAYS = 30, SESSION_PROP = 'PMI_SESSION_SECRET';
var READ_OPS_ = { session: 1, readTabs: 1 }, CUR_EMAIL_ = '';   // test-door-19: every other POST op is a write; test-door-26 (Task no. 249 P1): history is NOT open (it needs a pass, any role)
// test-door-20: email -> { person, role, look } (look = the person's own extra Access columns with a value)
function has_(o, k) { return Object.prototype.hasOwnProperty.call(o, String(k)); }   // test-door-27 (Q2)
var ROLE_RANK_ = { viewer: 0, tech: 1, admin: 2, owner: 3 }, ACCESS_FIXED_ = { email: 1, person: 1, role: 1, notes: 1 };
function accessMap_() { var T = tabOf_(ss_(), 'Access'), out = {}; if (!T) return out; var ce = T.col('Email'), cp = T.col('Person'), cr = T.col('Role'); if (ce < 0) return out;
  T.all().forEach(function (r) { var e = normC_(r[ce]); if (e.indexOf('@') <= 0 || has_(out, e)) return; var ro = normC_(cr >= 0 ? r[cr] : ''), look = {};
    T.head.forEach(function (h, j) { var v = String(r[j] == null ? '' : r[j]).trim(); if (h && !ACCESS_FIXED_[normC_(h)] && v) look[h] = v.slice(0, 2000); });
    var known = !ro || has_(ROLE_RANK_, ro);   // test-door-27 (Q3): blank = tech (old rows); a typo = viewer, never tech
    out[e] = { person: String(cp >= 0 ? r[cp] : '').trim() || String(r[ce]).trim(), role: !ro ? 'tech' : known ? ro : 'viewer', roleBad: known ? '' : String(cr >= 0 ? r[cr] : '').trim().slice(0, 40), look: look }; }); return out; }
function ownerFallback_(email) { var o = settingOf_(ss_(), 'Template owner').split(',').map(normC_).filter(function (x) { return x; }); return o.indexOf(normC_(email)) >= 0; }   // test-door-20: one round only
var NEED_ = { library: 'viewer', /* door-41: read only, equipment specs only */ benchList: 'owner', benchPhoto: 'owner', benchSave: 'owner', /* door-36 */ history: 'viewer', photoGet: 'viewer', tplSave: 'owner', addPlaces: 'tech', saveVisit: 'tech', newSite: 'tech', editSite: 'tech', ai: 'tech', whereAmI: 'tech', replace: 'tech', clear: 'tech' };
function roleOk_(who, op) { var need = has_(NEED_, op) ? NEED_[op] : 'tech'; if (op === 'tplSave' && who.role !== 'viewer' && ownerFallback_(who.email)) return true;   // test-door-21 (R3): B37 here only
  return ROLE_RANK_[who.role] >= ROLE_RANK_[need]; }
function verifyGoogleToken_(tok) {
  var cache = CacheService.getScriptCache(), ck = 'tok_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, tok)), hit = cache.get(ck);
  if (hit) return { email: hit };
  var res; try { res = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(tok), { muteHttpExceptions: true }); } catch (err) { return { error: 'Could not ask Google to check the sign-in. Try again.' }; }
  if (res.getResponseCode() !== 200) return { error: 'Google did not accept the sign-in. Sign in again.' };
  var d; try { d = JSON.parse(res.getContentText()); } catch (err) { return { error: 'Google did not accept the sign-in. Sign in again.' }; }
  if (d.aud !== GOOGLE_CLIENT_ID) return { error: 'This sign-in was made for a different app.' };
  if (d.iss !== 'https://accounts.google.com' && d.iss !== 'accounts.google.com') return { error: 'This sign-in did not come from Google.' };
  if (String(d.email_verified) !== 'true' || !d.email) return { error: 'Your Google email is not verified.' };
  var left = Number(d.exp) - Math.floor(Date.now() / 1000); if (!(left > 0)) return { error: 'The sign-in has expired. Sign in again.' };
  cache.put(ck, String(d.email), Math.max(1, Math.min(left, 3600))); return { email: String(d.email) }; }
function sessionSecret_(make) { var pr = PropertiesService.getScriptProperties(), k = pr.getProperty(SESSION_PROP); if (!k && make) { k = Utilities.getUuid() + Utilities.getUuid() + Utilities.getUuid(); pr.setProperty(SESSION_PROP, k); } return k || ''; }
function sessionSig_(email, exp, secret) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(String(email).toLowerCase() + '|' + exp, secret)); }
function checkSession_(tok) { var parts = String(tok).split('|'), secret = sessionSecret_(false);
  if (parts.length !== 3 || !secret) return { error: 'The saved sign-in is not valid. Sign in with Google again.' };
  var exp = Number(parts[1]); if (!(exp > Date.now())) return { error: 'The saved sign-in has expired. Sign in with Google again.' };
  if (!sameStr_(sessionSig_(parts[0], exp, secret), parts[2])) return { error: 'The saved sign-in is not valid. Sign in with Google again.' }; return { email: parts[0] }; }
function sameStr_(a, b) { a = String(a); b = String(b); var d = a.length ^ b.length; for (var i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i % (a.length || 1)) || 0) ^ (b.charCodeAt(i % (b.length || 1)) || 0); return d === 0; }   // test-door-19 (Task S5): constant time
// null = nothing sent; { error } = sent but refused; { email, person, viaSession } = signed in and on the Access tab
function ident_(b) { var ses = String(b.session || '').trim(), tok = String(b.idToken || '').trim(), v = null, via = false;
  if (ses) { v = checkSession_(ses); via = !v.error; } if ((!v || v.error) && tok) { v = verifyGoogleToken_(tok); via = false; } if (!v) return null;   // test-door-19 (Task S3): a failed pass falls back to the token
  if (v.error) return v; var A = accessMap_(), e = normC_(v.email); if (!has_(A, e)) return { error: 'The Google account ' + v.email + ' is not on the Access tab.' };
  var role = A[e].role;   // test-door-21 (Task no. 234 R3): the Template owner emails count as owner ONLY for tplSave (tplSave_), never for the Role
  return { email: v.email, person: A[e].person, role: role, roleBad: A[e].roleBad || '', look: A[e].look, viaSession: via }; }
// test-door-26 (Task no. 249 P2): signRequired_ is gone: every op but ping, the GET tweaks read, session and readTabs needs a pass, whatever
// Settings 'Sign-in required for writes' says (that row does nothing now).
function actionSession_(b) { var tok = String(b.idToken || '').trim();
  var who = tok ? ident_({ idToken: tok }) : ident_({ session: b.session });   // test-door-21 (Task no. 234 R2): a token is always checked with Google before a new pass (a valid pass + a dummy token mints nothing)
  if (!who) return { ok: false, error: 'Sign in with Google first.', needSignIn: true }; if (who.error) return { ok: false, error: who.error, needSignIn: true };
  if (who.viaSession && !tok) return { ok: true, version: SCRIPT_VERSION, email: who.email, person: who.person, role: who.role, roleBad: who.roleBad || undefined, look: who.look, session: String(b.session), expires: Number(String(b.session).split('|')[1]) };
  var secret = sessionSecret_(true), exp = Date.now() + SESSION_DAYS * 86400000;
  return { ok: true, version: SCRIPT_VERSION, email: who.email, person: who.person, role: who.role, roleBad: who.roleBad || undefined, look: who.look, session: who.email + '|' + exp + '|' + sessionSig_(who.email, exp, secret), expires: exp, days: SESSION_DAYS }; }

// test-door-23 (Task no. 239 R1): an ALLOWLIST: only the tabs the page reads (layout, look, Fields, the place tabs Find needs before a sign-in),
// never Access, Changes, Visits, Visits (legacy), Lists or an 'undo ...' copy. Caps: 40 tabs, 5,000 rows a tab, 400,000 cells in one answer.
var READ_ALLOW_ = { 'serial dates': 1, /* door-50 (proof 1.39.0): the serial date patterns */ 'tag words': 1, /* door-38 */ 'bench': 1, 'bench reads': 1, /* door-36 (proof 1.14.0, no. 350): the scan bench */ 'structure': 1, 'items': 1, 'items (round a)': 1, 'fields': 1, 'profile sizes': 1, 'settings': 1, 'sites': 1, 'call types': 1, 'places': 1, 'place rules': 1,
  'equipment': 1, 'templates': 1, 'theme': 1, 'colors': 1, 'labels': 1, 'icons': 1, 'comments': 1, 'panels': 1, 'aliases': 1, 'tweaks': 1 };
var READ_MAX_ROWS_ = 5000, READ_MAX_CELLS_ = 400000;
function readOk_(n) { var k = normC_(n), m = /^layout ([a-z]+)$/.exec(k); return has_(READ_ALLOW_, k) || !!(m && PROFILES.hasOwnProperty(m[1])); }   // test-door-26 (P6): only the 4 profile Layout tabs
// test-door-25 (Prompts no. 248 Stage 2): two tiers. LAYOUT tabs for anyone with the page; CUSTOMER tabs (Places, Place rules, Equipment,
// Sites) only with a valid pass / Google token of an Access email ('X (sign in)' otherwise); Settings without a sign-in has its private rows
// blanked (Template owner, Script url, and any row whose name has email / key / token / secret).
var READ_CUSTOMER_ = { 'places': 1, 'place rules': 1, 'equipment': 1, 'sites': 1 };
// test-door-26 (Task no. 249 P6): wider words; a private row keeps ONLY its Setting name (Value, Notes, every other cell blank); no Setting / Value header = Settings empty
function privateSetting_(n) { n = normC_(n); return /owner|url|link|email|mail|key|token|secret|pass|admin|webhook|sheet/.test(n); }
function readTabs_(b) { var ss = ss_(), L = Array.isArray(b.tabs) ? b.tabs.slice(0, 40) : [], out = {}, refused = [], missing = [], cells = 0, cut = [];
  var who = null; if (b.session || b.idToken) { try { who = ident_(b); } catch (e) { who = null; } } var signed = !!(who && !who.error && who.email);
  L = L.filter(function (n) { return has_(READ_CUSTOMER_, normC_(n)); }).concat(L.filter(function (n) { return !has_(READ_CUSTOMER_, normC_(n)); }));   // test-door-26 (P5): the customer tabs first in the cell budget
  L.forEach(function (n) { n = String(n || '').trim(); if (!n) return; if (!readOk_(n)) { refused.push(n); return; } if (has_(READ_CUSTOMER_, normC_(n)) && !signed) { refused.push(n + ' (sign in)'); return; }
    var sh = ss.getSheetByName(n); if (!sh) { missing.push(n); return; }
    var lr = Math.min(sh.getLastRow(), READ_MAX_ROWS_), lc = sh.getLastColumn(); if (sh.getLastRow() > READ_MAX_ROWS_) cut.push(n);
    if (lr && lc && cells + lr * lc > READ_MAX_CELLS_) { refused.push(n + ' (too big)'); return; } cells += lr * lc; out[n] = lr && lc ? sh.getRange(1, 1, lr, lc).getDisplayValues() : [];
    if (!signed && normC_(n) === 'settings' && out[n].length) { var h = out[n][0].map(normC_), cs = h.indexOf('setting'), cv = h.indexOf('value'); if (cs < 0 || cv < 0) out[n] = []; else out[n] = out[n].map(function (r, i) { if (i && privateSetting_(r[cs])) return r.map(function (x, j) { return j === cs ? x : ''; }); return r; }); } });
  return { ok: true, version: SCRIPT_VERSION, tabs: out, refused: refused, missing: missing, cut: cut, signedIn: signed }; }

// ---------- test-door-17 (proof 0.66.0, no. 224 S2): Templates tab, one column per template ----------
var TPL_FIXED_ = ['field id', 'name', 'section', 'notes'], TPL_MODES_ = { pin: 1, show: 1, hide: 1 };
function settingOf_(ss, name) { var S = tabOf_(ss, 'Settings'); if (!S) return ''; var cs = S.col('Setting'), cv = S.col('Value'); if (cs < 0 || cv < 0) return '';
  var rows = S.all(); for (var i = 0; i < rows.length; i++) if (normC_(rows[i][cs]) === normC_(name)) return String(rows[i][cv] || '').trim(); return ''; }
function tplSave_(b) {
  var lock = LockService.getScriptLock(); try { lock.waitLock(15000); } catch (e) { return out_({ ok: false, error: 'busy, try again' }); }
  try {
    var ss = ss_(), dev = String(b.device || '').trim(), owners = settingOf_(ss, 'Template owner').split(',').map(normC_).filter(function (x) { return x; }), w = b.who || null;
    var isOwner = !!(w && (w.role === 'owner' || owners.indexOf(normC_(w.email)) >= 0));   // test-door-19 (CARRY 67): the verified email only; test-door-20: Role owner
    if (!w) return out_({ ok: false, error: 'Sign in with Google first.', needSignIn: true });
    if (!isOwner) return out_({ ok: false, error: w.email + ' is not the template owner (Settings Template owner)' });
    var name = String(b.tpl || '').trim(); if (!/^[A-Za-z0-9][A-Za-z0-9 _.-]{0,29}$/.test(name) || TPL_FIXED_.indexOf(normC_(name)) >= 0) return out_({ ok: false, error: 'not a template name' });
    var cells = b.cells && typeof b.cells === 'object' ? b.cells : null, names = b.names && typeof b.names === 'object' ? b.names : {}, secs = b.sections && typeof b.sections === 'object' ? b.sections : {}, base = b.base && typeof b.base === 'object' ? b.base : null; if (!cells) return out_({ ok: false, error: 'cells missing' });
    var ids = Object.keys(cells); if (!ids.length || ids.length > 800) return out_({ ok: false, error: 'from 1 to 800 Fields' });
    for (var i = 0; i < ids.length; i++) { if (!/^f:[A-Za-z0-9_.-]{1,60}$/.test(ids[i])) return out_({ ok: false, error: 'bad Field Id ' + ids[i] }); if (!TPL_MODES_[String(cells[ids[i]])]) return out_({ ok: false, error: ids[i] + ' must be pin, show or hide' }); }
    var F = tabOf_(ss, 'Fields'), noRep = {}; if (F && F.col('Field Id') >= 0 && F.col('In report') >= 0) F.all().forEach(function (r) { if (normC_(r[F.col('In report')]) === 'no') noRep[String(r[F.col('Field Id')]).trim()] = 1; });
    ids.forEach(function (id) { if (noRep[id] && cells[id] === 'pin') cells[id] = 'show'; });   // test-door-18 (R1): In report = no is never pinned
    var T = tabOf_(ss, 'Templates'); if (!T) return out_({ ok: false, error: 'the sheet has no Templates tab' });
    var cid = T.col('Field Id'); if (cid < 0) return out_({ ok: false, error: 'the Templates tab has no Field Id column' });
    var c = -1; T.head.forEach(function (h, j) { if (c < 0 && normC_(h) === normC_(name)) c = j; });
    var lr0 = T.sh.getLastRow(), idv0 = lr0 > 1 ? T.sh.getRange(2, cid + 1, lr0 - 1, 1).getDisplayValues() : [];
    if (base && c >= 0) { var cur0 = lr0 > 1 ? T.sh.getRange(2, c + 1, lr0 - 1, 1).getDisplayValues() : [], changed = [];   // test-door-18 (R4): what the phone read must still be there
      idv0.forEach(function (r, k) { var id = String(r[0]).trim(); if (id in base && (normC_(cur0[k][0]) || 'show') !== normC_(base[id] || 'show')) changed.push(id); });
      if (changed.length) return out_({ ok: false, version: SCRIPT_VERSION, error: 'The sheet changed: Reload first', changed: changed }); }
    var added = false, ref = -1; T.head.forEach(function (h, j) { if (ref < 0 && TPL_FIXED_.indexOf(normC_(h)) < 0 && String(h).trim()) ref = j; });
    if (c < 0) { var cn = T.col('Notes'); if (cn >= 0) { T.sh.insertColumnBefore(cn + 1); c = cn; if (ref >= cn) ref++; } else c = T.head.length; T.sh.getRange(1, c + 1).setValues([[name]]); added = true;
      if (ref >= 0) { var lrr = Math.max(T.sh.getLastRow(), 2); try { var src = T.sh.getRange(1, ref + 1, lrr, 1); src.copyFormatToRange(T.sh, c + 1, c + 1, 1, lrr); if (src.getDataValidations) T.sh.getRange(1, c + 1, lrr, 1).setDataValidations(src.getDataValidations()); } catch (e) {} }   // test-door-18 (R5): the dropdown + the header look
      T = tabOf_(ss, 'Templates'); cid = T.col('Field Id'); }
    var lr = T.sh.getLastRow(), have = {}, col = [];
    if (lr > 1) { var idv = T.sh.getRange(2, cid + 1, lr - 1, 1).getDisplayValues(), old = T.sh.getRange(2, c + 1, lr - 1, 1).getDisplayValues();   // test-door-18 (R6): read once
      for (var r = 0; r < idv.length; r++) { var id = String(idv[r][0]).trim(); have[id] = 1; col.push([id && (id in cells) ? String(cells[id]) : old[r][0]]); }
      var rg = T.sh.getRange(2, c + 1, lr - 1, 1); rg.setNumberFormat('@'); rg.setValues(col); }
    var nNew = 0; ids.forEach(function (id) { if (have[id]) return; var o = { 'Field Id': id, 'Name': String(names[id] || '').slice(0, 80), 'Section': String(secs[id] || '').slice(0, 60) }; o[T.head[c]] = String(cells[id]); T.append(o); nNew++; });
    SpreadsheetApp.flush();
    return out_({ ok: true, version: SCRIPT_VERSION, tpl: name, column: added ? 'new' : 'same', saved: ids.length, rowsAdded: nNew, at: now_() });
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
  finally { try { lock.releaseLock(); } catch (x) {} }
}

// ===================================== VISITS SAVER =================================================
// One row per call + system + tech, found by Visit Id (made on the phone). Under the script lock:
//  1. the same client id within CLIENT_ID_HOURS = the same save repeated (a lost reply): answer the row, write nothing;
//  2. the row with this Visit Id, else a new row at the bottom;
//  3. columns: the fixed ones by heading; a Field by the header NOTE 'PMI field <Field Id>' (written the first time its heading
//     = the Fields tab's 'Visits column' is found, so a renamed heading keeps working); a rating by the note 'PMI rating <name>';
//     a value with no column is answered back as missing (never a new column);
//  4. text cells get Plain text format (serials, '0405', 'APR 2019', phones stay as typed); numbers stay numbers; never a formula;
//  5. Status Done stays Done (a later edit only moves Last saved); Created is kept.
function visitsSave_(b, body) {
  if (body.length > MAX_VISIT_BODY) return out_({ ok: false, error: 'the call is too big to save' });
  var vid = String(b.visitId || ''), cid = String(b.clientId || '');
  if (!/^V-[A-Za-z0-9-]{4,60}$/.test(vid)) return out_({ ok: false, error: 'bad Visit Id' });
  if (!/^[A-Za-z0-9-]{6,80}$/.test(cid)) return out_({ ok: false, error: 'bad client id' });
  var fixed = b.fixed && typeof b.fixed === 'object' ? b.fixed : {}, vals = Array.isArray(b.values) ? b.values : [];
  if (vals.length > MAX_VISIT_VALUES) return out_({ ok: false, error: 'too many values (' + vals.length + ')' });
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var cache = CacheService.getScriptCache(), seen = cache.get('cid:' + cid);
    if (seen) { var o = /^\{/.test(seen) ? JSON.parse(seen) : { ok: true, row: Number(seen) }; o.repeat = true; o.version = SCRIPT_VERSION; return out_(o); }   // test-door-2: the whole first answer
    var ss = book_(), sh = ss.getSheetByName(VISITS_TAB);
    if (!sh) return out_({ ok: false, error: 'the tab Visits is missing' });
    var lastCol = sh.getLastColumn(), head = sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0], notes = sh.getRange(1, 1, 1, lastCol).getNotes()[0];
    var byHead = {}, byNote = {}; head.forEach(function (h, i) { h = String(h).trim(); if (h && byHead[h] == null) byHead[h] = i; var n = String(notes[i] || '').trim(); if (n) byNote[n] = i; });
    var vcol = byHead['Visit Id']; if (vcol == null) return out_({ ok: false, error: 'the Visits tab has no Visit Id column' });
    if (byHead['Tech email'] == null && String(fixed['Tech email'] || '').trim()) { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lastCol) sh.insertColumnAfter(lastCol); sh.getRange(1, lastCol + 1).setValues([['Tech email']]); byHead['Tech email'] = lastCol; head.push('Tech email'); lastCol++; }   // test-door-19: the column, once
    if (byHead['Scan extras'] == null && String(fixed['Scan extras'] || '').trim()) { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lastCol) sh.insertColumnAfter(lastCol); sh.getRange(1, lastCol + 1).setValues([['Scan extras']]); byHead['Scan extras'] = lastCol; head.push('Scan extras'); lastCol++; }   // test-door-22: the column, once
    if (byHead['Report text'] == null && String(fixed['Report text'] || '').trim()) { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lastCol) sh.insertColumnAfter(lastCol); sh.getRange(1, lastCol + 1).setValues([['Report text']]); byHead['Report text'] = lastCol; head.push('Report text'); lastCol++; }   // test-door-11: the column, once
    if (byHead['Photos'] == null && String(fixed['Photos'] || '').trim() !== '' && String(fixed['Photos']).trim() !== '0') { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lastCol) sh.insertColumnAfter(lastCol); sh.getRange(1, lastCol + 1).setValues([['Photos']]); byHead['Photos'] = lastCol; head.push('Photos'); lastCol++; }   // door-29: the photo count
    if (byHead['Test'] == null && String(fixed['Test'] || '').trim().toLowerCase() === 'yes') { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lastCol) sh.insertColumnAfter(lastCol); sh.getRange(1, lastCol + 1).setValues([['Test']]); byHead['Test'] = lastCol; head.push('Test'); lastCol++; }   // door-28: a call at a TEST place
    var lastRow = sh.getLastRow(), row = 0;
    if (lastRow > 1) { var ids = sh.getRange(2, vcol + 1, lastRow - 1, 1).getDisplayValues(); for (var i = 0; i < ids.length; i++) if (String(ids[i][0]).trim() === vid) { row = i + 2; break; } }
    var isNew = !row; if (isNew) row = Math.max(lastRow, 1) + 1;
    var cur = isNew ? head.map(function () { return ''; }) : sh.getRange(row, 1, 1, lastCol).getValues()[0];
    var fmt = isNew ? head.map(function () { return '@'; }) : sh.getRange(row, 1, 1, lastCol).getNumberFormats()[0];
    var put = function (i, v, num) { var t = String(v == null ? '' : v).trim();   // test-door-4: trimmed; numbers in the Automatic format
      if (num && t !== '' && isFinite(Number(t))) { cur[i] = Number(t); fmt[i] = NUM_FMT; } else { cur[i] = noFormula_(t, num); fmt[i] = '@'; } };
    var at = now_(), missing = [], newNotes = [];
    var fc = fileChanges_(ss, b, fixed, at);   // test-door-2: Places / Equipment / Changes first (a new Place Id goes on this row)
    if (fc.placeId) fixed['Place Id'] = fc.placeId;
    else if (/^NU-/.test(String(fixed['Place Id'] || ''))) fixed['Place Id'] = '';   // test-door-7: a unit in waiting the door could not make: no made-up Place Id on the row
    try { placeLoc_(ss, String(fixed['Place Id'] || ''), b.loc, fixed, at, vid); } catch (eL) {}   // test-door-7 part 3: Lat / Lng into EMPTY Places cells only
    try { var pcnt = photoCount_(ss, vid); if (pcnt) fixed['Photos'] = String(pcnt); } catch (eP) {}   // door-30 (T4): the Photos tab knows every phone's photos
    VISITS_FIXED.forEach(function (c) { var i = byHead[c]; if (i == null) return;
      if (c === 'Visit Id') return put(i, vid);
      if (c === 'Last saved') return put(i, at);
      if (c === 'Created') return put(i, String(cur[i] || '') || String(fixed[c] || at));
      if (c === 'Status') { var was = String(cur[i] || ''); return put(i, was === 'Done' || /^test junk$/i.test(was) ? was : String(fixed[c] || 'In progress')); }   // test-door-12: 'Test junk' is kept like 'Done'
      if (fixed[c] != null) put(i, fixed[c], c === 'Lat' || c === 'Lng' || c === 'Area temp'); });
    vals.forEach(function (x) { if (!x || typeof x !== 'object') return;
      var key = (x.kind === 'rating' ? 'PMI rating ' : 'PMI field ') + String(x.id || ''), i = byNote[key];
      if (i == null && x.col != null && byHead[String(x.col).trim()] != null && VISITS_FIXED.indexOf(String(x.col).trim()) < 0) { i = byHead[String(x.col).trim()]; byNote[key] = i; newNotes.push([i, key]); }
      if (i == null) { if (String(x.v == null ? '' : x.v) !== '') missing.push(String(x.col || x.id)); return; }
      put(i, x.v == null ? '' : x.v, !!x.num); });
    var rg = sh.getRange(row, 1, 1, lastCol); rg.setNumberFormats([fmt]); try { rg.setValues([cur]); } catch (e) { if (!isRefusal_(e)) throw e; writeRowCells_(sh, 'Visits', row, 1, cur, null, sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0]); }   // test-door-35
    newNotes.forEach(function (n) { sh.getRange(1, n[0] + 1).setNote(n[1]); });
    SpreadsheetApp.flush();
    if (String(fixed['Follow-up'] || '')) followColor_(sh, head);
    var reply = { ok: true, version: SCRIPT_VERSION, row: row, created: isNew, at: at, missing: missing, changes: fc.results, placeId: fc.placeId || '' };
    cache.put('cid:' + cid, JSON.stringify(reply), CLIENT_ID_HOURS * 3600);
    return out_(reply);
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// ===================================== FILE CHANGES (test-door-2; test-door-3 fixes R1-R5, R10) ======
// b.changes: [{ key, tab, record, col, old, new, reason, choice (typo / newCust / newEquip / add), replace, newId, piece }]
// Rules: the record must exist; the cell must still hold 'old' (the value the phone saw) or already hold 'new' ('already'); else 'changed'
// (the phone shows it on the card). typo / newCust = the cell gets the new value (a New customer keeps the SAME Places row: the old name goes
// to Changes). newEquip = the old piece becomes Replaced (Until, Replaced by) and ONE new Active piece (same Place / System / Slot / Type,
// BLANK ratings) gets the new values. add = a blank cell is filled; a Phone N that is taken goes to the next empty Phone column; Access codes /
// Site notes get ' · ' + the new text (test-door-3: only while the cell still holds 'old'; phones / emails by digits / next empty slot); replace = the cell (still 'old') gets the longer value (S-9, S-12, S-18).
// b.newPlace: a phone customer (PH-...) or a call with no place: one Places row 'P-<visit>' (Customer and Address needed, CT-3).
function tabOf_(ss, name) {
  var sh = ss.getSheetByName(name); if (!sh) return null;
  var lc = sh.getLastColumn(), head = sh.getRange(1, 1, 1, lc).getDisplayValues()[0].map(function (h) { return String(h).trim(); });
  var t = { sh: sh, head: head, col: function (n) { return head.indexOf(n); } };
  t.rowOf = function (idCol, id) { var c = head.indexOf(idCol), lr = sh.getLastRow(); if (c < 0 || lr < 2) return 0; var v = sh.getRange(2, c + 1, lr - 1, 1).getDisplayValues();
    for (var i = 0; i < v.length; i++) if (String(v[i][0]).trim() === String(id)) return i + 2; return 0; };
  t.get = function (r, n) { var c = head.indexOf(n); return c < 0 ? '' : String(sh.getRange(r, c + 1).getDisplayValues()[0][0]); };
  var nums = NUM_COLS[name] || [], isNum = function (h) { return nums.indexOf(h) >= 0; };   // test-door-3 (R5): by column, never by the old cell
  var cellOf = function (h, v) { var t2 = String(v == null ? '' : v).trim(); return isNum(h) && /^-?\d+(\.\d+)?$/.test(t2) ? { v: Number(t2), f: NUM_FMT } : { v: noFormula_(t2, isNum(h)), f: isNum(h) && t2 === '' ? NUM_FMT : '@' }; };   // test-door-4: trimmed, General
  t.set = function (r, n, v) { var c = head.indexOf(n); if (c < 0) return false; var rg = sh.getRange(r, c + 1), x = cellOf(n, v); rg.setNumberFormat(x.f);
    LAST_REFUSED_ = false; try { rg.setValues([[x.v]]); } catch (e) { if (!isRefusal_(e)) throw e; LAST_REFUSED_ = true; REFUSED_.push({ tab: name, row: r, col: n, value: String(x.v), msg: String((e && e.message) || e).slice(0, 200) }); return false; } return true; };   // test-door-35
  t.append = function (o) { if (name === CHANGES_TAB && CUR_EMAIL_ && !('Who email' in o)) { o['Who email'] = CUR_EMAIL_; if (head.indexOf('Who email') < 0) { if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= head.length) sh.insertColumnAfter(head.length); sh.getRange(1, head.length + 1).setValues([['Who email']]); head.push('Who email'); } }   /* test-door-21 (Task no. 234 R1): a Changes tab with no spare column gets one first */   // test-door-19
    var r = Math.max(sh.getLastRow(), 1) + 1, xs = head.map(function (h) { return cellOf(h, o[h] == null ? '' : o[h]); });
    var rg = sh.getRange(r, 1, 1, head.length); rg.setNumberFormats([xs.map(function (x) { return x.f; })]);
    try { rg.setValues([xs.map(function (x) { return x.v; })]); } catch (e) { if (!isRefusal_(e)) throw e; writeRowCells_(sh, name, r, 1, xs.map(function (x) { return x.v; }), null, head); } return r; };   // test-door-35
  t.all = function () { var lr = sh.getLastRow(); return lr < 2 ? [] : sh.getRange(2, 1, lr - 1, head.length).getDisplayValues(); };
  return t;
}
var UNIT_COLS_ = ['Customer', 'Phone 1', 'Phone 1 name', 'Phone 2', 'Phone 2 name', 'Phone 3', 'Phone 3 name', 'Phone 4', 'Phone 4 name', 'Email 1', 'Email 1 name', 'Email 2', 'Email 2 name', 'Email 3', 'Email 3 name', 'Access codes', 'Site notes', 'Agreement'];   // test-door-23 (R4): + Agreement   // test-door-7: what a new unit row may take from the call
var META_COLS_ = ['Place Id', 'System Id', 'System label', 'Service area', 'Slot', 'Type'];   // test-door-6: a new piece's place / system words (the 'Piece' Changes row says them)
var normC_ = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase(); };
function fileChanges_(ss, b, fixed, at) {
  var out = { results: [], placeId: '' }, logged = {}, tabs = {}, who = String(fixed['Tech'] || ''), vid = String(b.visitId || ''), done = {};
  var T = function (n) { if (!(n in tabs)) tabs[n] = tabOf_(ss, n); return tabs[n]; };
  var log = function (tab, rec, field, oldV, newV, reason) { if (LAST_REFUSED_) { LAST_REFUSED_ = false; return; }   /* test-door-35: a refused cell changed nothing: no Changes line */ var C = T(CHANGES_TAB); if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': vid, 'Tab': tab, 'Record Id': rec, 'Field': field, 'Old': oldV, 'New': newV, 'Reason': reason }); };
  var np = b.newPlace;
  if (np && (np.level === 'unit' || np.level === 'special')) {   // test-door-7 (C7e): a unit / special room of a building, made on its first save
    var PU = T('Places'), par = String(np.parent || '').trim(), lab = String(np.cols && np.cols['Unit label'] || '').trim();
    if (PU && par && lab && /^[A-Za-z0-9 #._-]{1,40}$/.test(lab)) {
      var pr = PU.rowOf('Place Id', par), plev = pr ? normC_(PU.get(pr, 'Level')) : '';
      if (pr && plev === 'building') {
        var bkey = String(PU.get(pr, 'Address key') || '').trim() || addrKey_(PU.get(pr, 'Address')), ukey = (bkey + ' #' + lab).toLowerCase(), uid = 'U-' + vid.replace(/^V-/, ''), hitU = '';
        var hc = PU.head, ci = hc.indexOf('Place Id'), cp = hc.indexOf('Parent Id'), ck = hc.indexOf('Address key'), cl = hc.indexOf('Unit label');
        var allU = PU.all(), taken = {}, pres = prefixesOf_(ss, par), me = unitNorm_(lab, pres), ca = hc.indexOf('Active');
        allU.forEach(function (x) { taken[String(x[ci]).trim()] = 1; if (hitU) return;
          if (ca >= 0 && normC_(x[ca]) === 'no') return;   // test-door-10 (R3): a row set Active no is never the unit
          if (String(x[ci]).trim() === uid && cl >= 0 && unitNorm_(x[cl], pres) === me) { hitU = uid; return; }   // test-door-9: the id alone is not enough (another label = another place)
          if (cp >= 0 && String(x[cp]).trim() === par && ((ck >= 0 && String(x[ck]).trim().toLowerCase() === ukey) || (cl >= 0 && unitNorm_(x[cl], pres) === me))) hitU = String(x[ci]).trim(); });
        if (!hitU && taken[uid]) { var nn = 2; while (taken[uid + '-' + nn]) nn++; uid = uid + '-' + nn; }   // test-door-9: 'U-<visit>' used by another unit (one call over 2 places)
        if (hitU) { var hr = PU.rowOf('Place Id', hitU), own = hitU === 'U-' + vid.replace(/^V-/, '') || hitU.indexOf('U-' + vid.replace(/^V-/, '') + '-') === 0;   // test-door-10 (R4): made by THIS visit
          // found again = the call's values into its EMPTY cells (an earlier answer may have been lost); a row this same visit made takes its newer values too
          if (hr) Object.keys(np.cols || {}).forEach(function (k) { if (UNIT_COLS_.indexOf(k) < 0 || PU.col(k) < 0 || k === 'Unit label' || k === 'Floor') return; var v = String(np.cols[k] == null ? '' : np.cols[k]).trim(), cur = String(PU.get(hr, k)).trim();
            if (v && !cur) { PU.set(hr, k, v); log('Places', hitU, k, '', v, 'Added'); }
            else if (v && own && cur !== v) { PU.set(hr, k, v); log('Places', hitU, k, cur, v, 'Correction'); } }); }
        if (!hitU) { var ou = { 'Place Id': uid, 'Level': np.level, 'Parent Id': par, 'Unit label': lab, 'Floor': String(np.cols['Floor'] || ''), 'Address key': ukey, 'Active': 'yes', 'Created by': who, 'Created at': at };
          Object.keys(np.cols || {}).forEach(function (k) { if (PU.col(k) >= 0 && !(k in ou) && UNIT_COLS_.indexOf(k) >= 0) ou[k] = String(np.cols[k] == null ? '' : np.cols[k]).trim(); });
          PU.append(ou); log('Places', uid, 'Place', String(np.from || ''), uid + ' (' + lab + ')', 'New unit'); hitU = uid; }
        out.placeId = hitU;
      }
    }
    np = null;
  }
  if (np && np.cols && String(np.cols['Customer'] || '').trim() && String(np.cols['Address'] || '').trim()) {
    var P = T('Places'), pid = 'P-' + vid.replace(/^V-/, ''), key = addrKey_(np.cols['Address']), sal = streetAliases_(ss), keyA = aliasKey_(key, sal);   // door-43: the same street under another name
    if (P && !P.rowOf('Place Id', pid)) {   // test-door-3 (R4): ONE row per house: a Places row with the same Address key is that customer's row
      var ic = P.col('Place Id'), kc = P.col('Address key'), ac = P.col('Address'), lc2 = P.col('Level'), hit = '';
      P.all().forEach(function (x) { if (hit || !key) return; var lv = lc2 < 0 ? '' : String(x[lc2]).trim(); if (lv === 'site' || lv === 'building') return;
        var k = kc >= 0 && String(x[kc]).trim() ? String(x[kc]).trim().toLowerCase() : addrKey_(ac >= 0 ? x[ac] : ''); if (k === key || aliasKey_(k, sal) === keyA) hit = String(x[ic]).trim(); });
      if (hit) pid = hit;
      else { var o = { 'Place Id': pid, 'Level': 'house', 'Active': 'yes', 'Created by': who, 'Created at': at, 'Name': String(np.cols['Customer']), 'Address key': key };
        Object.keys(np.cols).forEach(function (k) { if (P.col(k) >= 0 && k !== 'Place Id') o[k] = np.cols[k]; }); P.append(o); log('Places', pid, 'Place', String(np.from || ''), pid, 'New customer'); } }
    if (P) out.placeId = pid;
  }
  var list = Array.isArray(b.changes) ? b.changes.slice(0, MAX_CHANGES) : [];
  list.forEach(function (c) { var n0 = REFUSED_.length; LAST_REFUSED_ = false; oneChange_(c);
    var res0 = out.results[out.results.length - 1]; if (REFUSED_.length > n0 && res0) { res0.status = 'refused'; res0.refused = REFUSED_[n0].msg; REFUSED_.slice(n0).forEach(function (x) { x.key = res0.key; }); } LAST_REFUSED_ = false; });   // test-door-35
  function oneChange_(c) {
    var res = { key: String(c.key || ''), new: String(c['new'] == null ? '' : c['new']).trim() }; out.results.push(res);   // test-door-4: trimmed
    var idCol = CHANGE_TABS[c.tab], t = idCol ? T(c.tab) : null;
    if (!t || t.col(String(c.col)) < 0) { res.status = 'missing'; return; }
    if (c.choice === 'addPiece' && c.tab === 'Equipment') {   // test-door-5 (C7d): a new piece; sent again = the same row, its cell set in place
      var aid = String(c.newId || c.record || ''); if (!/^EQ-[A-Za-z0-9-]{4,80}$/.test(aid)) { res.status = 'missing'; return; }
      if (PIECE_IDENT.indexOf(String(c.col)) < 0 && !(c.rating === true && PIECE_RATING_.indexOf(String(c.col)) >= 0)) { res.status = 'missing'; return; }   // test-door-6 (R9): never a rating; door-42: except one a reviewed scan gave (rating: true)
      var ar = t.rowOf('Piece Id', aid), nv5 = res['new'], ov5 = String(c.old == null ? '' : c.old).trim();
      if (ar) { var av = t.get(ar, c.col); if (normC_(av) === normC_(nv5)) { res.status = 'already'; res.newId = aid; return; }
        if (normC_(av) !== normC_(ov5)) { res.status = 'changed'; res.now = av; res.newId = aid; return; }   // test-door-6 (R3): the old-value guard
        t.set(ar, c.col, nv5); log('Equipment', aid, c.col, av, nv5, 'New equipment'); res.status = 'applied'; res.newId = aid; return; }
      var pc5 = c.piece || {}, pl5 = String(pc5['Place Id'] || fixed['Place Id'] || '').trim(); if (!pl5 || /^(NU|PH)-/.test(pl5)) pl5 = String(out.placeId || '').trim();   // door-42: the place THIS save just made (a new customer / a new unit): its equipment in the same save
      { var own5 = String(out.placeId || fixed['Place Id'] || '').trim(); if (own5 && !/^(NU|PH)-/.test(own5)) pl5 = own5; }   // door-42 (Task no. 361 B): a new piece is written ONLY to the call's own place (the one this save made, else the visit's Place Id), never to a Place Id the request names by itself
      var sy5 = String(pc5['System Id'] || '').trim(), sl5 = String(pc5['Slot'] || '').trim();
      if (!pl5 || !sy5 || !sl5) { res.status = 'missing'; return; }
      var ic5 = t.col('Piece Id'), pc_ = t.col('Place Id'), sc5 = t.col('System Id'), lc5 = t.col('Slot'), stc5 = t.col('Status'), clash = '';
      t.all().forEach(function (x) { if (!clash && String(x[pc_]).trim() === pl5 && String(x[sc5]).trim() === sy5 && String(x[lc5]).trim() === sl5 && normC_(x[stc5]) === 'active') clash = String(x[ic5]).trim(); });
      if (clash) { res.status = 'changed'; res.now = ''; res.note = sy5 + ' already has an Active ' + sl5 + ' (' + clash + ')'; return; }
      var o5 = { 'Piece Id': aid, 'Status': 'Active', 'Since': String(fixed['Date'] || at.slice(0, 10)), 'Created at': at, 'Place Id': pl5, 'System Id': sy5, 'Slot': sl5 };
      Object.keys(pc5).forEach(function (k) { if (t.col(k) >= 0 && !(k in o5) && PIECE_IDENT.indexOf(k) >= 0) o5[k] = String(pc5[k] == null ? '' : pc5[k]).trim(); }); o5[String(c.col)] = nv5;   // test-door-6 (R9)
      t.append(o5); log('Equipment', aid, 'Piece', '', aid + ' (' + sy5 + ' ' + sl5 + ')', 'New equipment');
      PIECE_IDENT.forEach(function (k) { if (META_COLS_.indexOf(k) < 0 && t.col(k) >= 0 && String(o5[k] == null ? '' : o5[k]).trim()) log('Equipment', aid, k, '', o5[k], 'New equipment'); });   // test-door-6 (R3): every field it is made with
      if (c.rating === true && PIECE_IDENT.indexOf(String(c.col)) < 0 && String(nv5).trim()) log('Equipment', aid, c.col, '', nv5, 'New equipment');   // door-42 (Task no. 361 A3): the rating the piece is MADE with is in Changes too
      res.status = 'applied'; res.newId = aid; return;
    }
    var r = t.rowOf(idCol, c.record); if (!r) { res.status = 'missing'; return; }
    var cur = t.get(r, c.col), oldV = String(c.old == null ? '' : c.old).trim(), newV = res['new'], reason = String(c.reason || 'Correction');
    if (c.choice === 'newEquip' && c.tab === 'Equipment') {
      var nid = String(c.newId || ''); if (!/^EQ-[A-Za-z0-9-]{4,80}$/.test(nid)) { res.status = 'missing'; return; }
      if (String(c.record) === nid) {   // test-door-3 (R1): the piece THIS visit made: updated in place (never replaced by itself, never a 2nd row)
        if (normC_(cur) === normC_(newV)) { res.status = 'already'; res.newId = nid; return; }
        if (normC_(cur) !== normC_(oldV)) { res.status = 'changed'; res.now = cur; return; }
        t.set(r, c.col, newV); log('Equipment', nid, c.col, cur, newV, 'New equipment'); res.status = 'applied'; res.newId = nid; return; }
      if (done[c.record] === nid) { if (!logged[nid + '|' + c.col]) log('Equipment', nid, c.col, oldV, newV, 'New equipment'); res.status = 'applied'; res.newId = nid; return; }   // a 2nd field of the same new piece in this save
      if (t.get(r, 'Replaced by') === nid) { res.status = 'already'; res.newId = nid; return; }
      var st = t.get(r, 'Status');   // test-door-3 (R2): only an Active piece is replaced (never two Active pieces in one slot)
      if (t.col('Status') >= 0 && normC_(st) !== 'active') { var rb = t.get(r, 'Replaced by'); res.status = 'changed'; res.now = cur; res.note = 'This piece is ' + st + (rb ? ' (replaced by ' + rb + ')' : ''); return; }
      if (normC_(cur) !== normC_(oldV)) { res.status = 'changed'; res.now = cur; return; }
      if (!done[c.record]) { var o2 = { 'Piece Id': nid, 'Status': 'Active', 'Since': String(fixed['Date'] || at.slice(0, 10)), 'Created at': at };
        PIECE_COPY.forEach(function (k) { o2[k] = t.get(r, k); }); Object.keys(c.piece || {}).forEach(function (k) { if (t.col(k) >= 0 && PIECE_COPY.indexOf(k) < 0 && k !== 'Piece Id' && PIECE_IDENT.indexOf(k) >= 0) o2[k] = String(c.piece[k] == null ? '' : c.piece[k]).trim(); });   // test-door-6 (R9): identity only
        o2[String(c.col)] = newV;
        t.set(r, 'Status', 'Replaced'); t.set(r, 'Until', String(fixed['Date'] || at.slice(0, 10))); t.set(r, 'Replaced by', nid); t.append(o2);
        log('Equipment', c.record, 'Status', 'Active', 'Replaced by ' + nid, 'New equipment'); done[c.record] = nid;
        PIECE_IDENT.forEach(function (k) { if (META_COLS_.indexOf(k) < 0 && k !== String(c.col) && t.col(k) >= 0 && String(o2[k] == null ? '' : o2[k]).trim()) { log('Equipment', nid, k, '', o2[k], 'New equipment'); logged[nid + '|' + k] = 1; } }); }   // test-door-6 (R3)
      if (!logged[nid + '|' + c.col]) log('Equipment', nid, c.col, oldV, newV, 'New equipment'); res.status = 'applied'; res.newId = nid; return;
    }
    if (c.choice === 'add') {
      if (!normC_(newV)) { res.status = 'already'; return; }
      var slot = (String(c.col).match(/^(Phone|Email) \d+$/) || [])[1];
      if (slot) {   // a new phone / email goes into the next empty Phone N / Email N (test-door-3, R10: phones by digits, emails too)
        var same = slot === 'Phone' ? function (a) { return digits_(a) && digits_(a) === digits_(newV); } : function (a) { return normC_(a) === normC_(newV); }, free = '';
        for (var k = 1; k <= 20; k++) { var pc = slot + ' ' + k; if (t.col(pc) < 0) break; var pv = t.get(r, pc); if (same(pv)) { res.status = 'already'; return; } if (!free && !normC_(pv)) free = pc; }
        if (!free) { res.status = 'missing'; return; }
        t.set(r, free, newV); log(c.tab, c.record, free, '', newV, 'Added'); res.status = 'applied'; res.col = free; return; }
      if (normC_(cur) === normC_(newV) || (normC_(cur) && normC_(cur).indexOf(normC_(newV)) >= 0)) { res.status = 'already'; return; }
      if (normC_(cur) !== normC_(oldV)) { res.status = 'changed'; res.now = cur; return; }   // test-door-3 (R3): the old-value guard on adds too
      if (!normC_(cur)) { t.set(r, c.col, newV); log(c.tab, c.record, c.col, '', newV, 'Added'); res.status = 'applied'; return; }
      if (c.replace) { t.set(r, c.col, newV); log(c.tab, c.record, c.col, cur, newV, 'Added'); res.status = 'applied'; return; }
      t.set(r, c.col, cur + ' \u00b7 ' + newV); log(c.tab, c.record, c.col, cur, cur + ' \u00b7 ' + newV, 'Added'); res.status = 'applied'; return;
    }
    if (normC_(cur) === normC_(newV)) { res.status = 'already'; return; }
    if (normC_(cur) !== normC_(oldV)) { res.status = 'changed'; res.now = cur; return; }
    t.set(r, c.col, newV); log(c.tab, c.record, c.col, cur, newV, reason); res.status = 'applied';
  }
  return out;
}
function followColor_(sh, head) {   // the Follow-up column gets its color once (a rule, never a formula in a cell)
  var c = head.indexOf('Follow-up'); if (c < 0) return;
  var rules = sh.getConditionalFormatRules(), has = rules.some(function (r) { return r.getRanges().some(function (g) { return g.getColumn() === c + 1; }); });
  if (has) return;
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenCellNotEmpty().setBackground(FOLLOW_COLOR).setRanges([sh.getRange(2, c + 1, Math.max(sh.getMaxRows() - 1, 1), 1)]).build());
  sh.setConditionalFormatRules(rules);
}

// ===================================== NEW SITE (test-door-7 part 2, proof 0.37.0) ===================
// b.site = { id: 'S-<stamp>', name, notes, buildings: [{ name, address, floorFrom, floorTo, units, numbers, prefix }], rooms: [{ label, building (1-based), floor }] }
// One Places row for the site ('S-<id>'), one per building ('S-<id>-B<n>', Parent = the site), one Place rules row per building's floors
// ('S-<id>-R<n>') and per room. All or nothing: checked first, then written. Sent again = nothing doubled (rows found by Id).
// A building whose Address key is already on Places (another place) is refused, and nothing is written.
// test-door-11 (proof 0.42.0, round C7f): HISTORY. b.places = Place Ids (at most 300), b.system = a System Id or blank, b.limit (50, at most
// 100). Answers the newest rows first (Date, then Time), each row as { heading: text } with only the filled cells, + legacy: true for rows of
// the 'Visits (legacy)' tab. Writes nothing.
function history_(b) {
  try {
    var ids = (Array.isArray(b.places) ? b.places : []).map(function (x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 300), want = {}; ids.forEach(function (x) { want[x] = 1; });
    if (!ids.length) return out_({ ok: false, error: 'no place to look up' });
    var sys = String(b.system || '').trim(), lim = Math.max(1, Math.min(HISTORY_MAX, Number(b.limit) || 50)), ss = book_(), found = [], total = 0;
    [[VISITS_TAB, false], [LEGACY_TAB, true]].forEach(function (pair) {
      var sh = ss.getSheetByName(pair[0]); if (!sh) return; var lr = sh.getLastRow(), lc = sh.getLastColumn(); if (lr < 2 || lc < 1) return;
      var head = sh.getRange(1, 1, 1, lc).getDisplayValues()[0].map(function (h) { return String(h).trim(); });
      var col = function (n) { var i = head.indexOf(n); return i < 0 ? null : sh.getRange(2, i + 1, lr - 1, 1).getDisplayValues().map(function (r) { return String(r[0]).trim(); }); };
      var P = col('Place Id'); if (!P) return; var S = col('System Id'), D = col('Date') || [], T = col('Time') || [];
      P.forEach(function (p, i) { if (!want[p] || (sys && S && S[i] !== sys)) return; total++; found.push({ tab: pair[0], legacy: pair[1], r: i + 2, key: (D[i] || '') + ' ' + (T[i] || ''), head: head, sh: sh, lc: lc }); });
    });
    found.sort(function (a, c) { return a.key < c.key ? 1 : a.key > c.key ? -1 : 0; });
    var rows = found.slice(0, lim).map(function (f) { var v = f.sh.getRange(f.r, 1, 1, f.lc).getDisplayValues()[0], o = {};
      f.head.forEach(function (h, i) { var t = String(v[i] == null ? '' : v[i]).trim(); if (h && t !== '') o[h] = t; }); if (f.legacy) o._legacy = true; return o; });
    return out_({ ok: true, version: SCRIPT_VERSION, rows: rows, total: total, at: now_() });
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
}
function unitNorm_(lab, pres) {   // test-door-10 (R3): the page's condoNorm + the rule's Prefix: 'N-0404' = '0404' = '404'
  var t = String(lab == null ? '' : lab).trim().toLowerCase().replace(/\s+/g, ' ');
  (pres || []).forEach(function (p) { p = String(p || '').trim().toLowerCase(); if (p && t.indexOf(p) === 0 && t.length > p.length) t = t.slice(p.length); });
  return t.replace(/^0+(?=\w)/, '');
}
function floorVal_(fl) { fl = String(fl == null ? '' : fl).trim(); return /^-?\d+$/.test(fl) ? Number(fl) : fl; }   // test-door-10 (R2): 'PH' stays text, never NaN
function prefixesOf_(ss, bid) { var PR = tabOf_(ss, 'Place rules'), out = []; if (!PR) return out; var hb = PR.head.indexOf('Building Id'), hp = PR.head.indexOf('Prefix'); if (hb < 0 || hp < 0) return out;
  PR.all().forEach(function (x) { if (String(x[hb]).trim() === bid && String(x[hp]).trim()) out.push(String(x[hp]).trim()); }); return out; }
function newSite_(b) {
  var lock = LockService.getScriptLock(); try { lock.waitLock(20000); } catch (e) { return out_({ ok: false, error: 'busy, try again' }); }
  try {
    var S = b.site || {}, ss = ss_(), at = now_(), who = String(b.tech || '');
    var sid = String(S.id || '').trim(), name = String(S.name || '').trim(), B = Array.isArray(S.buildings) ? S.buildings : [], R = Array.isArray(S.rooms) ? S.rooms : [];
    if (!/^S-[A-Za-z0-9-]{4,40}$/.test(sid)) return out_({ ok: false, error: 'the site needs an id like S-20261126-ABCD' });
    if (!name || name.length > 80) return out_({ ok: false, error: 'the site needs a name (80 letters at most)' });
    if (!B.length || B.length > 30) return out_({ ok: false, error: 'a site needs 1 to 30 buildings' });
    var P = tabOf_(ss, 'Places'), PR = tabOf_(ss, 'Place rules'); if (!P || !PR) return out_({ ok: false, error: 'the sheet has no Places or Place rules tab' });
    var ci = P.head.indexOf('Place Id'), ck = P.head.indexOf('Address key'), ca0 = P.head.indexOf('Active'), rows = P.all(), keys = {}, ids = {};
    rows.forEach(function (x) { ids[String(x[ci]).trim()] = 1; if (ca0 >= 0 && normC_(x[ca0]) === 'no') return;   // test-door-10 (R1): a removed place keeps no address
      if (ck >= 0 && String(x[ck]).trim()) keys[String(x[ck]).trim().toLowerCase()] = String(x[ci]).trim(); });
    var why = [], seen = {}, plan = [];
    B.forEach(function (x, i) { var n = i + 1, bid = sid + '-B' + n, bn = String(x.name || '').trim(), ad = String(x.address || '').trim(), key = addrKey_(ad).toLowerCase();
      var f0 = Number(x.floorFrom), f1 = Number(x.floorTo), u = Number(x.units || 0), nums = String(x.numbers || '').trim(), pre = String(x.prefix || '').trim();
      if (!bn || !ad) why.push('building ' + n + ' needs a name and an address');
      else if (!/^\d/.test(key)) why.push('building ' + n + ': "' + ad + '" needs a house number');
      else if (seen[key]) why.push('building ' + n + ': ' + ad + ' is typed twice');
      else if (keys[key] && keys[key] !== bid) why.push('building ' + n + ': ' + ad + ' is already on Places (' + keys[key] + ')');
      seen[key] = 1;
      var hasF = String(x.floorFrom == null ? '' : x.floorFrom).trim() !== '';
      if (hasF && (!(f0 >= 0) || !(f1 >= f0) || f1 - f0 > 199 || Math.floor(f0) !== f0 || Math.floor(f1) !== f1)) why.push('building ' + n + ': floors must be whole numbers, from at most to');
      if (hasF && !nums && !(u >= 1 && u <= 60)) why.push('building ' + n + ': units per floor must be 1 to 60 (or type the unit numbers)');
      if (!/^[A-Za-z0-9 ,;-]{0,200}$/.test(nums) || !/^[A-Za-z0-9-]{0,6}$/.test(pre)) why.push('building ' + n + ': unit numbers / prefix may hold letters, digits, commas only');
      plan.push({ bid: bid, bn: bn, ad: ad, key: key, hasF: hasF, f0: f0, f1: f1, u: u, nums: nums, pre: pre, access: String(x.access || '').trim() }); });
    R.forEach(function (r, i) { var lab = String(r.label || '').trim(), bi = Number(r.building); if (!lab || lab.length > 40 || !/^[A-Za-z0-9 #._-]+$/.test(lab)) why.push('room ' + (i + 1) + ' needs a short name');
      if (!(bi >= 1 && bi <= B.length)) why.push('room ' + (i + 1) + ' needs its building'); });
    if (ids[sid]) { var sr = P.rowOf('Place Id', sid), sn = sr ? String(P.get(sr, 'Name')).trim() : '';   // test-door-9: a site id already used by ANOTHER site = refused (never 'ok' with nothing written)
      if (normC_(sn) !== normC_(name)) why.push('the site id ' + sid + ' is already used by ' + (sn || 'another place') + ' (saved earlier); nothing written'); }
    if (why.length) return out_({ ok: false, error: why.join('; '), refused: why, taken: ids[sid] ? sid : '' });
    var made = [], log = function (rec, txt) { var C = tabOf_(ss, CHANGES_TAB); if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': '', 'Tab': 'Places', 'Record Id': rec, 'Field': 'Place', 'Old': '', 'New': txt, 'Reason': 'New site' }); };
    var logR = function (rec, txt) { var C = tabOf_(ss, CHANGES_TAB); if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': '', 'Tab': 'Place rules', 'Record Id': rec, 'Field': 'Rule', 'Old': '', 'New': txt, 'Reason': 'New site' }); };   // test-door-10 (R2)
    if (!ids[sid]) { P.append({ 'Place Id': sid, 'Level': 'site', 'Name': name, 'Site notes': String(S.notes || '').trim(), 'Access codes': String(S.access || '').trim(), 'Active': 'yes', 'Created by': who, 'Created at': at }); made.push(sid); log(sid, sid + ' (' + name + ')'); }
    plan.forEach(function (x) { if (ids[x.bid]) return;
      P.append({ 'Place Id': x.bid, 'Level': 'building', 'Parent Id': sid, 'Name': x.bn, 'Address': x.ad, 'Address key': x.key, 'Access codes': x.access, 'Active': 'yes', 'Created by': who, 'Created at': at }); made.push(x.bid); log(x.bid, x.bid + ' (' + x.bn + ')'); });
    var rc = PR.head.indexOf('Rule Id'), rids = {}; PR.all().forEach(function (x) { rids[String(x[rc]).trim()] = 1; }); var k = 0;
    plan.forEach(function (x) { if (!x.hasF) return; var rid = sid + '-R' + (++k); if (rids[rid]) return;
      PR.append({ 'Rule Id': rid, 'Site Id': sid, 'Building Id': x.bid, 'Kind': 'floors', 'Label': 'Floors', 'Floor from': x.f0, 'Floor to': x.f1, 'Units per floor': x.nums ? '' : x.u, 'Unit numbers': x.nums, 'Prefix': x.pre, 'Active': 'yes' }); made.push(rid); logR(rid, rid + ' (floors ' + x.f0 + '-' + x.f1 + ')'); });
    R.forEach(function (r) { var rid = sid + '-R' + (++k); if (rids[rid]) return; var fl = floorVal_(r.floor);
      PR.append({ 'Rule Id': rid, 'Site Id': sid, 'Building Id': sid + '-B' + Number(r.building), 'Kind': 'special', 'Label': String(r.label).trim(), 'Floor from': fl, 'Floor to': fl, 'Active': 'yes' }); made.push(rid); logR(rid, rid + ' (' + String(r.label).trim() + ')'); });
    return out_({ ok: true, version: SCRIPT_VERSION, siteId: sid, buildings: plan.map(function (x) { return x.bid; }), made: made, at: at });
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); } finally { try { lock.releaseLock(); } catch (e) {} }
}

// test-door-9 (proof 0.40.0, Prompts no. 180 stage 2): change a saved site. b.site = { id, name, access, remove, buildings: [{ id (blank = new),
// name, address, floorFrom, floorTo, units, numbers, prefix, remove }], rooms: [{ ruleId (blank = new), label, building (1-based index into
// buildings), floor, remove }] }. Checked first, then written (all or nothing). A building or room removed = Active no (its units and visits
// stay); the site removed = Active no on the site, its buildings and its rules. Every change = a Changes row (Reason 'Site edited' /
// 'Site removed'). Nothing is ever deleted. Answers the site's Places rows and Place rules rows as they are now.
function editSite_(b) {
  var lock = LockService.getScriptLock(); try { lock.waitLock(20000); } catch (e) { return out_({ ok: false, error: 'busy, try again' }); }
  try {
    var S = b.site || {}, ss = ss_(), at = now_(), who = String(b.tech || '');
    var P = tabOf_(ss, 'Places'), PR = tabOf_(ss, 'Place rules'); if (!P || !PR) return out_({ ok: false, error: 'the sheet has no Places or Place rules tab' });
    var sid = String(S.id || '').trim(), sr = sid ? P.rowOf('Place Id', sid) : 0;
    if (!sr || normC_(P.get(sr, 'Level')) !== 'site') return out_({ ok: false, error: 'no site ' + sid + ' on the Places tab' });
    var name = String(S.name || '').trim(), B = Array.isArray(S.buildings) ? S.buildings : [], R = Array.isArray(S.rooms) ? S.rooms : [], why = [];
    var ci = P.head.indexOf('Place Id'), ck = P.head.indexOf('Address key'), cpar = P.head.indexOf('Parent Id'), clev = P.head.indexOf('Level'), rows = P.all(), keys = {}, ids = {}, mine = {};
    var cact = P.head.indexOf('Active');
    rows.forEach(function (x) { var id = String(x[ci]).trim(); ids[id] = 1; var off = cact >= 0 && normC_(x[cact]) === 'no';
      if (!off && ck >= 0 && String(x[ck]).trim()) keys[String(x[ck]).trim().toLowerCase()] = id;   // test-door-10 (R1): a removed place keeps no address
      if (cpar >= 0 && String(x[cpar]).trim() === sid && normC_(x[clev]) === 'building') mine[id] = 1; });
    if (!S.remove) {
      if (!name || name.length > 80) why.push('the site needs a name (80 letters at most)');
      var seen = {};
      B.forEach(function (x, i) { var n = i + 1, bid = String(x.id || '').trim(), bn = String(x.name || '').trim(), ad = String(x.address || '').trim(), key = addrKey_(ad).toLowerCase();
        if (bid && !mine[bid]) { why.push('building ' + n + ': ' + bid + ' is not a building of ' + sid); return; }
        if (x.remove) return;
        if (!bn || !ad) { why.push('building ' + n + ' needs a name and an address'); return; }
        if (!/^\d/.test(key)) { why.push('building ' + n + ': "' + ad + '" needs a house number'); return; }
        if (seen[key]) why.push('building ' + n + ': ' + ad + ' is typed twice'); seen[key] = 1;
        if (keys[key] && keys[key] !== bid) why.push('building ' + n + ': ' + ad + ' is already on Places (' + keys[key] + ')');
        var hasF = String(x.floorFrom == null ? '' : x.floorFrom).trim() !== '', f0 = Number(x.floorFrom), f1 = Number(x.floorTo === '' || x.floorTo == null ? x.floorFrom : x.floorTo), u = Number(x.units || 0), nums = String(x.numbers || '').trim(), pre = String(x.prefix || '').trim();
        if (hasF && (!(f0 >= 0) || !(f1 >= f0) || f1 - f0 > 199 || Math.floor(f0) !== f0 || Math.floor(f1) !== f1)) why.push('building ' + n + ': floors must be whole numbers, from at most to');
        if (hasF && !nums && !(u >= 1 && u <= 60)) why.push('building ' + n + ': units per floor must be 1 to 60 (or type the unit numbers)');
        if (!/^[A-Za-z0-9 ,;-]{0,200}$/.test(nums) || !/^[A-Za-z0-9-]{0,6}$/.test(pre)) why.push('building ' + n + ': unit numbers / prefix may hold letters, digits, commas only'); });
      if (!B.some(function (x) { return !x.remove; })) why.push('a site keeps at least 1 building (or remove the site)');
      R.forEach(function (r, i) { if (r.remove) return; var lab = String(r.label || '').trim(), bi = Number(r.building);
        if (!lab || lab.length > 40 || !/^[A-Za-z0-9 #._-]+$/.test(lab)) why.push('room ' + (i + 1) + ' needs a short name');
        if (!(bi >= 1 && bi <= B.length) || B[bi - 1].remove) why.push('room ' + (i + 1) + ' needs a building that stays'); });
    }
    var rc = PR.head.indexOf('Rule Id'), rsite = PR.head.indexOf('Site Id'), rall = PR.all(), rids = {}, ruleOf = {};
    rall.forEach(function (x) { var id = String(x[rc]).trim(); rids[id] = 1; if (String(x[rsite]).trim() === sid) ruleOf[id] = 1; });
    R.forEach(function (r, i) { var rid = String(r.ruleId || '').trim(); if (rid && !ruleOf[rid]) why.push('room ' + (i + 1) + ': rule ' + rid + ' is not a rule of ' + sid); });
    if (why.length) return out_({ ok: false, error: why.join('; '), refused: why });
    var changed = [], made = [], reason = S.remove ? 'Site removed' : 'Site edited';
    var log = function (tab, rec, f, o, nv) { var C = tabOf_(ss, CHANGES_TAB); if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': '', 'Tab': tab, 'Record Id': rec, 'Field': f, 'Old': o, 'New': nv, 'Reason': reason }); changed.push(rec + ' ' + f); };
    var setP = function (r, rec, col, v) { v = String(v == null ? '' : v); var o = String(P.get(r, col)); if (P.col(col) < 0 || normC_(o) === normC_(v)) return; P.set(r, col, v); log('Places', rec, col, o, v); };
    var setR = function (r, rec, col, v) { var o = String(PR.get(r, col)), t = String(v == null ? '' : v); if (PR.col(col) < 0 || normC_(o) === normC_(t)) return; PR.set(r, col, v); log('Place rules', rec, col, o, t); };
    var nextId = function (pre, have) { var m = 0; Object.keys(have).forEach(function (id) { if (id.indexOf(pre) === 0) { var k = Number(id.slice(pre.length)); if (k > m) m = k; } }); return pre + (m + 1); };
    var rulesOfB = function (bid, kind) { var out = []; PR.all().forEach(function (x, i) { if (String(x[rsite]).trim() === sid && String(x[PR.head.indexOf('Building Id')]).trim() === bid && normC_(x[PR.head.indexOf('Kind')]) === kind && normC_(x[PR.head.indexOf('Active')]) !== 'no') out.push({ id: String(x[rc]).trim(), r: i + 2 }); }); return out; };
    if (S.remove) {
      setP(sr, sid, 'Active', 'no');
      Object.keys(mine).forEach(function (bid) { var r = P.rowOf('Place Id', bid); if (r) setP(r, bid, 'Active', 'no'); });
      PR.all().forEach(function (x, i) { if (String(x[rsite]).trim() === sid) setR(i + 2, String(x[rc]).trim(), 'Active', 'no'); });
    } else {
      setP(sr, sid, 'Name', name); setP(sr, sid, 'Access codes', String(S.access || '').trim());
      var bidOf = [];
      B.forEach(function (x) { var bid = String(x.id || '').trim(), ad = String(x.address || '').trim();
        if (x.remove) { if (bid) { var r0 = P.rowOf('Place Id', bid); setP(r0, bid, 'Active', 'no'); rulesOfB(bid, 'floors').concat(rulesOfB(bid, 'special')).forEach(function (q) { setR(q.r, q.id, 'Active', 'no'); }); } bidOf.push(bid); return; }
        if (!bid) { bid = nextId(sid + '-B', ids); ids[bid] = 1; P.append({ 'Place Id': bid, 'Level': 'building', 'Parent Id': sid, 'Name': String(x.name).trim(), 'Address': ad, 'Address key': addrKey_(ad).toLowerCase(), 'Active': 'yes', 'Created by': who, 'Created at': at }); made.push(bid); log('Places', bid, 'Place', '', bid + ' (' + String(x.name).trim() + ')'); }
        else { var r = P.rowOf('Place Id', bid); setP(r, bid, 'Name', String(x.name).trim()); if (normC_(P.get(r, 'Address')) !== normC_(ad)) { var oldK = String(P.get(r, 'Address key')).trim().toLowerCase(), newK = addrKey_(ad).toLowerCase(); setP(r, bid, 'Address', ad); setP(r, bid, 'Address key', newK);
          P.all().forEach(function (u, ui) { if (String(u[cpar]).trim() !== bid || (normC_(u[clev]) !== 'unit' && normC_(u[clev]) !== 'special')) return; var uk = String(u[ck]).trim(), lab = String(u[P.head.indexOf('Unit label')]).trim();   // test-door-10 (R1): its units / rooms follow
            var nk = (newK + ' #' + lab).toLowerCase(); if (uk.toLowerCase() !== nk) setP(ui + 2, String(u[ci]).trim(), 'Address key', nk); }); } }
        bidOf.push(bid);
        var hasF = String(x.floorFrom == null ? '' : x.floorFrom).trim() !== '', fr = rulesOfB(bid, 'floors'), nums = String(x.numbers || '').trim();
        var f0 = Number(x.floorFrom), f1 = Number(x.floorTo === '' || x.floorTo == null ? x.floorFrom : x.floorTo);
        if (hasF && fr.length) { var q = fr[0]; setR(q.r, q.id, 'Floor from', f0); setR(q.r, q.id, 'Floor to', f1); setR(q.r, q.id, 'Units per floor', nums ? '' : Number(x.units)); setR(q.r, q.id, 'Unit numbers', nums); setR(q.r, q.id, 'Prefix', String(x.prefix || '').trim()); }
        else if (hasF) { var rid = nextId(sid + '-R', rids); rids[rid] = 1; PR.append({ 'Rule Id': rid, 'Site Id': sid, 'Building Id': bid, 'Kind': 'floors', 'Label': 'Floors', 'Floor from': f0, 'Floor to': f1, 'Units per floor': nums ? '' : Number(x.units), 'Unit numbers': nums, 'Prefix': String(x.prefix || '').trim(), 'Active': 'yes' }); made.push(rid); log('Place rules', rid, 'Rule', '', rid + ' (floors ' + f0 + '-' + f1 + ')'); }
        else if (fr.length) setR(fr[0].r, fr[0].id, 'Active', 'no'); });   // test-door-10 (R6): only the rule the phone shows (the first)
      R.forEach(function (r) { var rid = String(r.ruleId || '').trim(), fl = String(r.floor == null ? '' : r.floor).trim(), bid = bidOf[Number(r.building) - 1];
        if (r.remove) { if (rid) { var rr0 = PR.rowOf('Rule Id', rid); if (rr0) setR(rr0, rid, 'Active', 'no'); } return; }
        if (rid) { var rr = PR.rowOf('Rule Id', rid); setR(rr, rid, 'Label', String(r.label).trim()); setR(rr, rid, 'Building Id', bid); setR(rr, rid, 'Floor from', floorVal_(fl)); setR(rr, rid, 'Floor to', floorVal_(fl)); return; }   // test-door-10 (R2): 'PH' stays text
        var nid = nextId(sid + '-R', rids); rids[nid] = 1; PR.append({ 'Rule Id': nid, 'Site Id': sid, 'Building Id': bid, 'Kind': 'special', 'Label': String(r.label).trim(), 'Floor from': floorVal_(fl), 'Floor to': floorVal_(fl), 'Active': 'yes' }); made.push(nid); log('Place rules', nid, 'Rule', '', nid + ' (' + String(r.label).trim() + ')'); });
    }
    var hp = P.head, placesNow = P.all().filter(function (x) { var id = String(x[ci]).trim(); return id === sid || String(x[cpar]).trim() === sid; }).map(function (x) { var o = {}; hp.forEach(function (h, i) { o[h] = x[i]; }); return o; });
    var hr = PR.head, rulesNow = PR.all().filter(function (x) { return String(x[rsite]).trim() === sid; }).map(function (x) { var o = {}; hr.forEach(function (h, i) { o[h] = x[i]; }); return o; });
    return out_({ ok: true, version: SCRIPT_VERSION, siteId: sid, made: made, changed: changed, places: placesNow, rules: rulesNow, at: at });
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); } finally { try { lock.releaseLock(); } catch (e) {} }
}

// ===================================== LOCATION (test-door-7 part 3, proof 0.38.0) ====================
// whereAmI: the phone's lat / lng -> the street address parts (Google's Maps geocoder, like the main app's v54). Nothing is stored.
// A daily cap per tech. placeLoc_: a save that carries the phone's location fills the place's Lat / Lng ONLY when both are empty
// (a unit / special fills its building's); an address is never changed.
var LOC_DAILY_LIMIT = 100;
function locOk_(l) { var lat = Number(l && l.lat), lng = Number(l && l.lng); return l && String(l.lat) !== '' && String(l.lng) !== '' && isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !(lat === 0 && lng === 0); }
function whereAmI_(b) {
  if (!locOk_(b)) return { ok: false, error: 'No location was sent.', version: SCRIPT_VERSION };
  // test-door-10 (R7): the 100 a day per tech is a real day: a script property keyed by the date (CacheService forgot after 6 h), counted only
  // when Google Maps is really asked; yesterday's counters are cleared.
  var day = now_().slice(0, 10), pr = PropertiesService.getScriptProperties(), k = 'loc-' + day + '-' + String(b.tech || 'tech').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 30), n = Number(pr.getProperty(k) || 0);
  try { var all = pr.getProperties(); Object.keys(all).forEach(function (q) { if (/^loc-\d{4}-\d\d-\d\d-/.test(q) && q.indexOf('loc-' + day + '-') !== 0) pr.deleteProperty(q); }); } catch (e) {}
  if (n >= LOC_DAILY_LIMIT) return { ok: false, error: 'Use my location was used ' + LOC_DAILY_LIMIT + ' times today. Type the address.', version: SCRIPT_VERSION };
  var res; try { res = Maps.newGeocoder().reverseGeocode(Number(b.lat), Number(b.lng)); pr.setProperty(k, String(n + 1)); }
  catch (e) { var m = String(e && e.message || e);
    if (/permission|authori[sz]|scope/i.test(m)) return { ok: false, error: 'The test script is not yet allowed to look up addresses. Open the script, run authorizeLocation once, then deploy a new version.', version: SCRIPT_VERSION };
    return { ok: false, error: 'Google Maps did not give an address right now. Type the address.', version: SCRIPT_VERSION }; }
  var best = locBest_(res); if (!best) return { ok: false, error: 'No street address was found for where you are. Type the address.', version: SCRIPT_VERSION };
  var part = function (t, short) { var a = (best.address_components || []).filter(function (x) { return (x.types || []).indexOf(t) >= 0; })[0]; return a ? String(short ? a.short_name : a.long_name) : ''; };
  return { ok: true, version: SCRIPT_VERSION, parts: { number: part('street_number'), street: part('route', true), city: part('locality') || part('sublocality') || part('postal_town') || part('administrative_area_level_3'), state: part('administrative_area_level_1', true), zip: part('postal_code') },
    full: String(best.formatted_address || '').replace(/,\s*(USA|United States)\s*$/i, '').trim().slice(0, 200) };
}
function locBest_(res) {   // a street address or a building first, else any result with a house number, else one with a street
  var list = (res && res.results) || [], has = function (r, t) { return (r.types || []).indexOf(t) >= 0; }, comp = function (r, t) { return (r.address_components || []).some(function (a) { return (a.types || []).indexOf(t) >= 0; }); };
  for (var i = 0; i < list.length; i++) if (has(list[i], 'street_address') || has(list[i], 'premise') || has(list[i], 'subpremise')) return list[i];
  for (var j = 0; j < list.length; j++) if (comp(list[j], 'street_number')) return list[j];
  for (var k = 0; k < list.length; k++) if (comp(list[k], 'route')) return list[k];
  return null;
}
function placeLoc_(ss, pid, l, fixed, at, vid) {
  if (!pid || !locOk_(l) || /^(NU-|PH-)/.test(pid) || !(Number(l.acc) >= 0 && Number(l.acc) <= 100)) return;
  var P = tabOf_(ss, 'Places'); if (!P) return; var r = P.rowOf('Place Id', pid); if (!r) return;
  var lev = normC_(P.get(r, 'Level')); if ((lev === 'unit' || lev === 'special') && P.get(r, 'Parent Id')) { var pr = P.rowOf('Place Id', String(P.get(r, 'Parent Id')).trim()); if (pr) { r = pr; pid = String(P.get(r, 'Place Id')); } }
  if (String(P.get(r, 'Lat')).trim() !== '' || String(P.get(r, 'Lng')).trim() !== '') return;   // never over a value already there
  var lat = Number(Number(l.lat).toFixed(6)), lng = Number(Number(l.lng).toFixed(6));
  P.set(r, 'Lat', lat); P.set(r, 'Lng', lng);
  var C = tabOf_(ss, CHANGES_TAB); if (C) C.append({ 'When': at, 'Who': String(fixed['Tech'] || ''), 'Visit Id': vid, 'Tab': 'Places', 'Record Id': pid, 'Field': 'Lat / Lng', 'Old': '', 'New': lat + ', ' + lng, 'Reason': 'Location at save (' + (l.how === 'silent' ? 'silent read' : 'GPS used on the call') + ')' });
}
// Run once from the editor (pick authorizeLocation, then Run). It looks up one address so Google asks for the Maps permission.
function authorizeLocation() {
  var r = whereAmI_({ lat: 28.6122, lng: -80.8076, tech: 'editor' });
  Logger.log('Use my location is allowed. Test lookup gave: ' + (r.ok ? (r.full || '(no street address there, that is fine)') : r.error) + '. Now deploy a new version.');
}

// ===================================== DOORS (send each request to its block) =======================
function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.token !== TOKEN) return out_({ ok: false, error: 'bad token' });
    SS_CACHE_ = null; SCRIPT_VERSION = verNow_(); book_();
    if (p.op === 'ping') return out_({ ok: true, version: SCRIPT_VERSION, at: now_() });
    return tweaksGet_(p);
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
}
function doPost(e) {
  try {
    var body = (e && e.postData && e.postData.contents) || ''; SS_CACHE_ = null; SCRIPT_VERSION = verNow_(); REFUSED_ = [];
    if (body.length > MAX_AI_BODY || (body.length > MAX_VISIT_BODY && body.indexOf('"op":"ai"') < 0 && body.indexOf('"op":"photo"') < 0)) return out_({ ok: false, error: 'too big' });   // test-door-13: an 'ai' read may be bigger (a picture); door-29: a photo too
    if (!String(body).trim()) return out_({ ok: false, empty: true, error: 'empty request' });   // door-37 (no. 351): a request cut off by the phone (was 'bad token')
    var b = JSON.parse(body || '{}');
    if (body.length > MAX_VISIT_BODY && b.op !== 'ai' && b.op !== 'photo') return out_({ ok: false, error: 'too big' });   // test-door-23 (R11): before session / readTabs too
    if (b.token !== TOKEN) return out_({ ok: false, error: 'bad token' });
    book_();   // test-door-14 (R5): op 'ai' too (only checks this is the test sheet; no lock)
    if (b.op === 'session') return out_(actionSession_(b));
    if (b.op === 'readTabs') return out_(readTabs_(b));   // test-door-21 (CARRY 69)   // test-door-18: the 30-day pass (and who is signed in)
    if (!has_(READ_OPS_, b.op)) { var who = ident_(b);   // test-door-18: the signed-in Person is the tech; test-door-19: every write, the email is the key
      if (!who || who.error) return out_({ ok: false, version: SCRIPT_VERSION, error: who && who.error ? who.error : 'Sign in with Google first.', needSignIn: true });   // test-door-26 (P1, P2): ALWAYS (fail closed)
      if (!roleOk_(who, b.op)) return out_({ ok: false, version: SCRIPT_VERSION, error: who.email + ' (' + who.role + ') may not ' + (b.op === 'tplSave' ? 'save templates (owner only)' : 'save (tech and up)') + '.', needRole: has_(NEED_, b.op) ? NEED_[b.op] : 'tech', role: who.role });   // test-door-20
      b.who = who; b.tech = who.person; b.techKey = who.email; CUR_EMAIL_ = who.email; if (b.fixed && typeof b.fixed === 'object') { b.fixed['Tech'] = who.person; b.fixed['Tech email'] = who.email; } }
    if (b.op === 'ai') return out_(actionAi_(b));   // test-door-13: reads only, never the sheet
    if (b.op === 'photo') return out_(photo_(b));   // door-29
    if (b.op === 'photoEdit') return out_(photoEdit_(b));
    if (b.op === 'photoGet') return out_(photoGet_(b));
    if (b.op === 'library') return out_(library_(b));   // door-41 (proof 1.22.0, Prompts no. 358): the Equipment library, read only
    if (b.op === 'benchList') return out_(benchList_(b));   // door-36 (proof 1.14.0, Prompts no. 350): the scan bench, owner only, read only
    if (b.op === 'benchPhoto') return out_(benchPhoto_(b));
    if (b.op === 'benchSave') return benchSave_(b);
    if (body.length > MAX_VISIT_BODY) return out_({ ok: false, error: 'too big' });
    if (b.op === 'saveVisit') return visitsSave_(b, body);
    if (b.op === 'newSite') return newSite_(b);   // test-door-7 part 2 (proof 0.37.0): the site builder
    if (b.op === 'editSite') return editSite_(b);   // test-door-9 (proof 0.40.0): change a saved site
    if (b.op === 'history') return history_(b);   // test-door-11 (proof 0.42.0): past visits, read only
    if (b.op === 'tplSave') return tplSave_(b);
    if (b.op === 'addPlaces') return addPlaces_(b);   // test-door-22 (proof 0.75.0): the Day list Check screen   // test-door-17 (proof 0.66.0): the Templates screen's Save to sheet
    if (b.op === 'whereAmI') return out_(whereAmI_(b));   // test-door-7 part 3 (proof 0.38.0): Use my location
    return tweaksPost_(b, body);
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
}

// ---------- test-door-13 (proof 0.61.0, no. 213): the AI reader (copied from the main app's script, PMI-sheet-door.gs v63) ----------
function aiClip_(v, n) { v = String(v == null ? '' : v); return v.length > n ? v.slice(0, n) : v; }
// test-door-34 (proof 0.93.0, Prompts no. 310, the SCAN round): the reader answers a JSON object (kind, unit, lines with sure / unit / volts);
// auto = the page did not pick a kind (the reader says what the picture is; the work-order rules are there in case it is one).
function aiPrompt_(mode, labels, hint, kind, auto, words) {
  words = Array.isArray(words) ? words : [];   // door-38
  if (kind === 'daylist') return aiDayList_(mode, hint);   // test-door-22
  var has = function (l) { l = String(l).toLowerCase(); return labels.some(function (x) { return String(x).toLowerCase() === l; }); };   // test-door-14 (F): a rule only for the labels the page sends
  return 'You help an HVAC technician fill an inspection form. ' +
    (mode === 'photo' ? 'The image is a photo or screenshot of an equipment data plate, a gauge, a meter or a controller screen. Read it. '
      : mode === 'voice' ? 'The audio is the technician speaking readings and notes. Listen to it. '
      : 'The text is what the technician typed or dictated. ') +
    'Reply with ONLY a JSON object, nothing else: {"kind":"...","unit":"...","lines":[{"label":"...","value":"...","sure":true,"unit":"","volts":""}]}. ' +   // test-door-34
    '"kind" is what the picture is: tag (an equipment data tag or nameplate), joblink (a Fieldpiece Job Link or other meter app screen), gauge (a gauge, meter or controller screen), wo (a service work order or customer screen), daylist (a list of several customer or work-order cards), other. ' +
    '"unit" is the type of the unit the plate is on: condenser, heat pump, package unit, mini-split, air handler, fan coil, furnace, coil (or "" when it is not an equipment plate). ' +
    'Each line: "label" copied from the list below; "value" as printed; "sure" is false when the value is on a part of the label that is cut off at the edge of the photo, covered, blurred or only partly shown, or when you are not certain of it; "unit" is the unit that line belongs to when the photo shows two units (else ""); "volts" is 208 or 230 when the value comes from a column or line for one voltage (else ""). ' +
    'EVERY VALUE: give every value the screen, tag or page shows (a Fieldpiece screen with ten readings = ten lines); never stop after the first. ' +
    // door-37 (proof 1.16.0, Prompts no. 351 stage 2; bench run 1, Scratch 307)
    'A DATA TAG shows ratings, never measured readings: its design or test pressures are Design Pressure High and Design Pressure Low (never Suction pressure, Liquid pressure or any other reading label); leave out any other reading label on a tag. ' +
    'FACTORY CHARGE (or REFRIGERANT CHARGE): give the number WITH its unit exactly as printed (69.6 oz, 8.90 lb, 6 lb 4 oz, 5.96 kg); this is the one value that keeps its unit. ' +
    'A Fieldpiece refrigerant (superheat / subcooling) screen: an air temperature on it takes ONLY the name the screen prints beside it; if the screen prints no name for it, give it as Air Temperature with sure false (never Return Dry Bulb by guess). ' +
    'Delta T is a temperature difference (degrees); Delta P is a pressure difference: read the letter on the screen, never swap them. ' +
    'A capacitor screen: give the rated MFD, the variation percent and the capacitance exactly as the screen shows them after Calculate; the volts across the capacitor are Capacitor Volts, never Line Voltage (send no Line Voltage line from a capacitor screen). ' +
    'A value printed for two voltages in one cell (30/30, 27/29.9) is two lines with volts 208 and 230. Never write (unsure) or similar inside a value: set sure false instead. Never give the same reading twice. Manufactured date as printed. ' +
    'If you can read NO value at all, reply with lines [] and "reason": a few words why (blurred, too dark, no values shown, not equipment). ' +   // door-36 (no. 350: the same screen read once as 1 line, once as 11)
    'CUT-OFF LABELS: give what you can read with sure false; a value you cannot see at all is never given, never worked out and never taken from another row. ' +
    'VOLTAGE COLUMNS (208 V / 230 V, or 208/230 and 240): when one column is circled, ticked or marked, give ONLY that column\'s values, with its volts, and only when that whole row (the heater model, kW, MCA, MOCP) is readable; if the marked row is cut off, give none of that row. When NO column is marked, give BOTH columns\' values, each with its volts and sure false. ' +
    'LABELS: ' + labels.join(' | ') + '. ' +
    // door-38 (proof 1.17.0, Prompts no. 352; Danny: a reading with no box must be SET ASIDE, never put in the nearest box)
    'For EVERY line also give "printed" = the words printed beside that value on the screen or tag, copied as they are (for example AAC Inrush, MIN CKT AMP, MFS/MCB, Voltage Across Capacitor), and "uom" = the unit printed with the value (AAC, VAC, uF, MFD, PSIG, LBS, OZ, KG, HP, kW, %; "" when none). ' +
    'Use a label from the LABELS list ONLY when the printed words mean exactly that reading or rating, and then set "listed" true. When NO listed label means exactly what is printed, do NOT pick the nearest one: put the printed words in "label" and set "listed" false. A wrong box is worse than no box. ' +
    'A blank on a meter screen (--, ---, ENTER, LINK TOOL, an empty tile) is not a value: leave that line out. ' +
    'INRUSH (AAC Inrush, Inrush Current) is the start-up surge, never a running amps reading: give it as Compressor Inrush Amps when that label is listed, else with its printed words and listed false. A 0.0 VAC shown beside an amps reading is not a Line Voltage: leave it out. ' +
    'A Fieldpiece ELECTRICAL screen\'s top tile is amps or volts by its own unit (AAC, VAC, AAC Inrush): never a capacitance (uF / MFD). The capacitance is only the value printed as MFD or uF in the Capacitor Under Load part. An amps reading whose screen does not name the motor keeps its printed words with listed false (never guess Compressor or Outdoor Fan). ' +
    // door-40 (proof 1.20.0, Prompts no. 355; bench run 5)
    '"printed" must be filled on EVERY line (the tag\'s or screen\'s own words beside that value); never leave it empty. ' +
    'A HEATER / HEAT KIT TABLE on a tag (rows of heater models with kW, MIN CKT AMP, MFS/MCB per kit) is NOT the unit\'s own rating: give those rows only as Heat kit, Heat kit kW, Heat kit MCA, Heat kit MOCP, and never as MCA, Max fuse or Max breaker. The unit\'s own MCA and fuse are printed outside that table; if you cannot find them, leave them out. ' +
    'MAX FUSE is the fuse line, MAX BREAKER the breaker line; one value printed for both (MAX FUSE OR CKT BKR, MFS/MCB) is given once as Max fuse with its printed words. The MCA is always smaller than the max fuse: if your MCA is the larger number you have swapped two rows; look again. ' +
    'The 370 or 440 VAC printed on a capacitor is its voltage RATING: leave it out (never Capacitor Volts, never Capacitor Rated). A box that takes a number gets a number: never a word such as LABEL or SEE CHART; leave that line out. ' +
    // door-39 (proof 1.19.0, Prompts no. 354 d / h; bench runs 3 + 4: IMG_8612 gave the top tile as 'Capacitance' and left out the rated / result rows)
    'A screen with a CAPACITOR UNDER LOAD part: the capacitance, the rated MFD and the variation come ONLY from that part, and you must give ALL of its rows that show a number (Capacitor Rated, the MFD result as Capacitor MFD, Capacitor Variation, Capacitor Volts, Capacitor Amps), each with its printed words. The big ELECTRICAL tile at the top of that screen is the live amps or volts: it is NEVER Capacitance, Capacitor MFD or uF, whatever number it shows. ' +
    'FACTORY CHARGE needs a weight: the refrigerant name alone (R-410A) is the Refrigerant line, never the Factory charge. ' +
    'A photo of a capacitor\'s own label (45/5 uF 440VAC +-6%): give the rated values; the printed tolerance (+-6%) is NOT a Capacitor Variation: leave it out. ' +
    'A DATA TAG IS READ ROW BY ROW: a value belongs to the words printed on ITS OWN row, never the row above or below. MCA, MIN CKT AMP, Max fuse, MFS/MCB and Max breaker are each ONE number of amps, never nnn/nnn (187/253 is a voltage range). Give EVERY printed row of a tag (breaker, design pressures, subcooling, blower amps too), each once. A second compressor or circuit on one tag: give its lines too, with "printed" saying which circuit. ' +
    'A tag that shows a COMPRESSOR (RLA or LRA) is never a furnace or an air handler: its "unit" is condenser, heat pump, package unit or mini-split. A heater kit\'s own serial number is not the unit\'s serial: listed false. ' +
    '"legible" (top level) is clear, faint or partly hidden. When a tag is faint, glared, weathered or partly covered, set sure false on every value you cannot read clearly; never fill in a model, serial or number you cannot actually see. Unreadable = lines [] with a reason. ' +
    (words.length ? 'TAG WORDING (the owner\'s list; it wins over your own guess): ' + words.join(' ; ') + '. ' : '') +
    'Readings: write just the number (digits and a decimal point), no unit words. Temperatures are in degrees Fahrenheit. Pressures are psig. ' +
    'For model and serial numbers write the text exactly as printed. ' +
    'On a data plate: RLA is Compressor RLA Rated; an FLA goes by its motor name (see the FLA rule below), and a model or serial number belongs to the unit the plate is on (use the matching Model or Serial label). ' +
    'A capacitor marked "35/5 MFD" means Herm Capacitor Rated 35 and Outdoor Fan Capacitor Rated 5. ' +
    'A Fieldpiece Capacitor Under Load screen shows a rated MFD and a MicroFarad Variation percent: give them as Capacitor Rated (the rated number, such as 45 or 35/5) and Capacitor Variation (the percent, keep a minus sign), copied from the screen, not worked out. Use Capacitor Under Test (Fan or Compressor) only when the technician says which capacitor it is. ' +
    'The image may instead be a service work order or customer screen: Customer is the customer or account name, Address is the service street address (with city, state and zip when shown), Phone and Email belong to the customer: write EVERY phone number and EVERY email address you can read, each on its own line (a second "Phone:" line for a second number, a second "Email:" line for a second address, in the order shown), Reason for Call is why they called, and Date is the appointment date written YYYY-MM-DD. ' +
    'System is the equipment label or number, such as A1, AH2 or System 2: write it as printed or spoken with capitals and numerals (2, not two). Service area is a room or place the unit serves, such as guest room, upstairs or pool house. Never put the same text in both; if unsure which one it is, leave it out. Building, Site, Customer and Address are filled only when stated. ' +
    'Site notes is ONLY for lasting facts about the place (gate and access instructions, pets, parking). Never put what was found, what was done or what the customer said on today\'s call in Site notes; if it is about today\'s call and no other label fits, leave it out. ' +
    'Access codes: a gate, door, lobby or garage code with any short note written beside it (for example "Garage: 3454 (up arrow)") keeps that note exactly as written. ' +
    // v43 reader rules
    'Metering Device is only TXV, EXV, Piston or Fixed: a printed "TXU" is a TXV. ' +
    'When a data tag shows a PRODUCT NUMBER and also a CATALOG NUMBER or MODEL NUMBER, the Model is the catalog or model number, never the product number. ' +
    'Never end a value with a period. ' +
    // v59 reader rules
    // test-door-14 (R2): the v59 rule said 'or Product line' and made the reader give the PRODUCT number as the model (ICP FXM4X3600AL11E)
    'MODEL RULE: the Model is ONLY the text after MODEL, MODEL NO., MODEL NUMBER, M/N or CATALOG NO. (when the MODEL line is printed twice, short and long, give the long MODEL line). The PRODUCT, PROD, PRODUCT NO. or P/N line is NEVER the Model: give it as Product No. when that label is listed, else leave it out (on FXM4X3600AL11E / FXM4X3600AL the Model is FXM4X3600AL). ' +
    'MAX UNIT AMPS (or UNIT AMPS, MAX AMPS) and MCA / MIN CIRCUIT AMPACITY are the whole unit\'s electrical rating: ' + (has('MCA') ? 'give MCA / MIN CIRCUIT AMPACITY as MCA (the unit\'s own, never a heater\'s; with values for 208 V and 230 V follow the VOLTAGE COLUMNS rule) and leave MAX UNIT AMPS out. ' : 'leave them out. ') + 'MAX FUSE (or MOCP, MAX OVERCURRENT) and MAX BREAKER: give them as Max Fuse and Max Breaker when those labels are listed, else leave them out. None of these is ever a reading or the Indoor Blower FLA Rated or Indoor Blower Amps. ' +   /* test-door-13: the container has Max fuse / Max breaker ratings */
    'A PART NO. / PART NUMBER line and the models listed in a HEAT KIT table are never the unit model: leave them out. ' +
    (has('Heat kit') ? 'HEAT KIT (HEATER, ELECTRIC HEAT): only when the tag shows WHICH heater is installed (marked, ticked, or its own heater label): give its model as Heat kit, and its kW, MCA and MOCP as Heat kit kW, Heat kit MCA and Heat kit MOCP (by the VOLTAGE COLUMNS rule when 208 V and 230 V are both shown). A table of approved heaters with none marked is NOT an installed heat kit: leave it out. ' : '') +
    (has('Motor type') ? 'Motor type is only PSC or ECM (ECM, X13, constant-torque or variable-speed = ECM; a motor with a run capacitor = PSC). Blower HP is the indoor blower motor HP as printed (1/2, 3/4). ' : '') +
    'Manufactured date, Product No. and MCA go right after the Model and Serial of the unit they belong to; on a photo with two units give each unit\'s lines together, one unit after the other. ' +
    'FLA RULE (the only one): an FLA or amps line goes by its MOTOR NAME, never by the letters FLA alone: COND, CONDENSER, OUTDOOR, FAN or ODF motor = Outdoor Fan FLA Rated; BLOWER, INDOOR, EVAP or IDF MOTOR = Indoor Blower FLA Rated. COMPRESSOR RLA = Compressor RLA Rated. A bare FLA with no motor name is Outdoor Fan FLA Rated ONLY on a condenser, heat pump or package unit plate; on any other plate (furnace, air handler, coil) leave it out. ' +
    'A Model is ONLY the text printed under or after a MODEL, MODEL NO., MODEL NUMBER or M/N label. A short code printed beside a part name (for example next to the words Evaporator Coil, Coil, Blower or Heater) is NOT a model number: leave it out. ' +
    'A Target label (Target Superheat, Target Subcooling) takes ONLY a value printed with the word Target (or Design or Desired) on the screen or the tag. A line marked Actual, Measured or Calculated (for example Actual Superheat 20.7, Actual Subcooling 11.2) is the measured reading: give it with the plain label (Superheat, Subcooling, Indoor Superheat, Indoor Subcooling), never with a Target label. If a screen shows no Target line, give no Target value. ' +
    'On a thermostat photo, the room temperature is NOT Return Dry Bulb (it is not a return air reading): leave it out. ' +
    'A capacitor TEST is valid ONLY when the screen shows VOLTS above zero (with the amps and the variation after Calculate). The rated MFD and tolerance are always shown and prove nothing. A screen with volts 0.0, or with only amps, is NOT a capacitor test: do not give Capacitor Rated or Capacitor Variation from it (ignore its old variation percent); give the amps under the motor the SCREEN names (Compressor Amps Measured, Outdoor Fan Amps Measured); when the screen names no motor, keep the printed words with listed false (door-38: never by size, never the words (unsure) in a value). ' +
    'If the same screenshot or the same reading appears twice, give it once. ' +
    'On a condenser tag, the line "Indoor TXV sub cooling 8 F" is Target Subcooling (8). ' +
    'Tonnage only when the tag prints it (as tons or a size); do not decode it from the model number. ' + (has('Heat kit kW') ? '' : 'Never give heater kW. ') +
    'Include a line only when you can read or hear it. A value you are not certain of is given with sure false; never guess or invent a value. ' +
    // test-door-34: the Fieldpiece screens by name (the main app's knowledge)
    'FIELDPIECE / JOB LINK SCREENS: Electrical = Volts and Amps (a compressor draws much more than a fan); Refrigerant side = Suction Pressure, Liquid Pressure, the saturation temperatures, Suction Line Temp, Liquid Line Temp, Superheat, Subcooling (Target only when the word Target shows); Air side = Return Dry Bulb, Return Wet Bulb, Supply Dry Bulb, Supply Wet Bulb, RH, Dew point, Enthalpy, Delta T. Use the listed label that matches each reading; a reading with no matching label is left out. ' +
    'When a capacitor screen also shows the VOLTS and the AMPS of the test, give them as Capacitor Volts and Capacitor Amps (numbers only). ' +
    // door-49 (proof 1.38.0, Smart PMI Prompts no. 367; the server bench run1 on 303 real tags: the first read's misses by pattern). GOAL: one read per tag.
    'ONE VOLTAGE COLUMN OR TWO (the unit\'s own MCA, Max fuse, Max breaker): most tags print "208/230 V" and ONE number for each of them: give that number once, volts "" and sure true. Give two lines with volts 208 and 230 ONLY when the tag prints two DIFFERENT numbers for the same rating under its 208 and 230 headings. The same number printed under both headings is one line with volts "". ' +
    'THE UNIT\'S OWN MCA AND FUSE ARE ALWAYS WANTED: every condenser, heat pump, air handler, fan coil, furnace and package unit tag prints a minimum circuit ampacity and a maximum fuse / breaker / overcurrent device for the unit itself (MIN. CIRCUIT AMPACITY, MIN CKT AMPS, MCA; MAX FUSE, MAX OVERCURRENT PROTECTION, MOP, MOCP, MAX FUSE OR HACR BREAKER, MAX CKT BKR). Look for them on every tag and give them as MCA, Max fuse and Max breaker. ' +
    'AN AIR HANDLER / FAN COIL TAG WITH A HEATER TABLE: the row for the unit WITHOUT a heater (NO HEAT, NONE, NO HEATER, 0 KW, MOTOR ONLY, BLOWER ONLY, or the unit\'s line printed above the table) IS the unit\'s own MCA and Max fuse: give it as MCA and Max fuse (never as Heat kit lines). The rows WITH a heater model or kW stay Heat kit lines. ' +
    // door-50 (proof 1.39.0, no. 371; rules2: 'models DO use the letter O' turned some zeros into O, and "spell" repeated the reader's own mistake 116 times of 116): copy, never decide by a rule; no spell
    'MODEL, PRODUCT and SERIAL NUMBERS, CHARACTER BY CHARACTER: copy each printed character once, in order, exactly as it is printed; never add, drop or repeat a character, never run on into the next field, never pad with zeros, keep printed dashes. Zero and the letter O, 5 and S, 1 and I, 8 and B, 6 and G, 2 and Z look alike: look at the shape of each one on the tag and copy what is printed. Never change a character to the letter O or to a zero (or any character to its look-alike) because of a rule or because of what such numbers usually look like. When the print does not tell which of two characters it is, give your best reading and set sure false. When the tag prints the model and a product number that starts with the same characters, the same position is the same character in both. ' +
    'FACTORY CHARGE printed in pounds / ounces AND in kilograms: give the LB (or LB and OZ) value with its unit, never the KG one. A charge printed only in KG or only in OZ is given as printed with its unit. ' +
    'On a FURNACE tag use the Furnace labels, on an air handler or fan coil the Air handler labels, on an outdoor unit the Condenser labels. A furnace tag\'s MODEL line is the Furnace Model and its PRODUCT / PROD line the Furnace Product no. (or Product No.). ' +
    (kind === 'wo' ? AI_WO_RULES_ : auto ? 'IF the picture is a work order or customer screen: ' + AI_WO_RULES_ : '') +   // test-door-22; test-door-34: auto
    (hint ? 'Note from the technician: ' + hint + '. ' : '');
}
// test-door-22 (Prompts no. 236, Task no. 230 W1-W7): the work-order rules (kind 'wo') and the day list reader (kind 'daylist')
var AI_WO_RULES_ = 'WORK ORDER SCREEN (the service app): Customer Name is the account name EXACTLY as printed (keep "Last, First" as it is; a company name as it is). ' +
  'Never give Platt\'s AC (or any name with Platts / Platt\'s) as the customer: it is our own company. ' +
  'Address is the service street address with its unit (#101, Unit 202) and the city and zip when shown; write the unit inside the Address as printed. ' +
  'CONTACTS: pair every phone and email with the person it belongs to. First the open Call list (each number with the name on the line under it, such as "<name> - Maint."), then the contact grid (the Person icon name owns the email, mobile and phone beside it), then numbers or emails written inside the Site Note with a name or company beside them. ' +
  'Give them as Phone (the first number), Phone 1 name, Phone 2, Phone 2 name, Phone 3, Phone 3 name, Phone 4, Phone 4 name, Email, Email 1 name, Email 2, Email 2 name, Email 3, Email 3 name. The same number shown as Mobile and as Phone is ONE number. ' +
  'An email broken over two lines ("name@domain." then "com", or "name@hotmai" then "l.com") is one email: join it with no space. ' +
  'Problem code is the problem code line as printed (with the time in brackets left off, such as "(01:00)"). Problem reported is the longer job description. Site notes is the Site Note text (lasting facts about the place). ' +
  'WO number is the work order number (WO-12345). Scheduled is the scheduled date and time as printed. Agreement is RSA when the RSA badge shows. ' +
  'An equipment card gives Brand, the unit Model and Serial (use the matching Model / Serial label of that unit type), Model year, Equipment ID, Service area and Location. ' +
  'A floating status pill (Working, Completed, Paused, Pending) may cover text: write what you can read and end that value with " [covered]". ' +
  'Labels you may also use here: Problem code | Scheduled | WO number | Agreement | Model year | Equipment ID | Location | Brand. ';
function aiDayList_(mode, hint) {
  return 'You help an HVAC technician add customers from a screenshot of a DAY LIST (scheduled work-order cards) or a CUSTOMER SEARCH list (customer cards). ' +
    (mode === 'photo' ? 'The image is that screenshot. ' : 'The text is copied from such a list. ') +
    'Reply with ONLY lines, nothing else (no headings, no commentary, no markdown). First the list header date if one shows, as: List date: MM/DD/YYYY. ' +
    'Then for EACH card from the top, a line "Card: N" (1, 2, 3 ...) followed by its lines in the form "Label: value": WO number | Status | Customer | Address | Unit | City | ZIP | Problem code | Scheduled | Agreement. ' +
    'Customer EXACTLY as printed ("Last, First" stays as it is; a company as it is). Address = the street with the house number; Unit = #101, Unit 202 or Apt 3 when shown (also a "-101" after the customer name). ' +
    'Problem code without the time in brackets. Scheduled as printed (MM/DD HH:MM AM/PM). Agreement = RSA when the RSA badge shows. The card colour is the schedule (past, today, future), never the status: leave it out. ' +
    'Never give Platt\'s AC as a customer. Include a line only when you can read it; never guess. If the same card shows twice, give it once. ' +
    (hint ? 'Note from the technician: ' + hint + '. ' : '');
}
// test-door-22: houses from a day list into Places (tech and up). places = [{ customer, address, unit, notes, phone }]; an Address key already
// on Places = 'already' (its Place Id); nothing is written twice; every new row is logged on Changes ('New customer from Day list').
function addPlaces_(b) {   // test-door-22 (proof 0.75.0): the Day list Check screen's Add place / Add all new
  // test-door-23 (no. 238 F6, Task no. 239 R6): a card with a unit at a street where a BUILDING is on file = a unit row under it (Level unit,
  // Parent Id, Unit label); no building = a house row (address with #unit + Unit label, 'no building on file'). Units compare as 0405 = 405 =
  // N-405 (the building's Prefix). 30 cards a call; more = refused by name (the page sends them in turns). A bad card is refused, never thrown.
  // WO number / problem code never go into the place (they belong to the visit).
  var lock = LockService.getScriptLock(); try { lock.waitLock(20000); } catch (e) { return out_({ ok: false, error: 'busy, try again' }); }
  try {
    var ss = ss_(), at = now_(), who = String(b.tech || ''), A = Array.isArray(b.places) ? b.places : [], L = A.slice(0, 30);
    if (!L.length) return out_({ ok: false, error: 'no places sent' });
    var P = tabOf_(ss, 'Places'); if (!P) return out_({ ok: false, error: 'the sheet has no Places tab' });
    var ic = P.col('Place Id'), kc = P.col('Address key'), ac = P.col('Address'), lc = P.col('Level'), act = P.col('Active'), pc = P.col('Parent Id'), ulc = P.col('Unit label');
    var keyN = function (k) { return String(k || '').toLowerCase().replace(/#\s*0+(?=\w)/, '#'); }, keys = {}, ids = {}, blds = {}, units = {};
    P.all().forEach(function (x) { var id = String(x[ic]).trim(); ids[id] = 1; if (act >= 0 && normC_(x[act]) === 'no') return; var lv = lc < 0 ? '' : normC_(x[lc]); if (lv === 'site') return;
      var k = keyN(kc >= 0 && String(x[kc]).trim() ? String(x[kc]).trim() : addrKey_(ac >= 0 ? x[ac] : ''));
      if (lv === 'building') { var bk = keyN(addrKey_(ac >= 0 ? x[ac] : '')) || k; if (bk) (blds[bk] = blds[bk] || []).push({ id: id, city: cityOf_(ac >= 0 ? x[ac] : '') }); return; }   // test-door-25 (T3): with its city
      if ((lv === 'unit' || lv === 'special') && pc >= 0) { var par = String(x[pc]).trim(); (units[par] = units[par] || []).push({ id: id, lab: ulc >= 0 ? String(x[ulc]) : '' }); }
      if (k) (keys[k] = keys[k] || []).push({ id: id, city: cityOf_(ac >= 0 ? x[ac] : '') }); });
    // test-door-24 (Task no. 245 S7): the same street key in ANOTHER city is another place (a blank city on either side = the same)
    var hit_ = function (key, city) { var L0 = keys[key] || []; for (var z = 0; z < L0.length; z++) if (!city || !L0[z].city || L0[z].city === city) return L0[z].id; return ''; };
    var C = tabOf_(ss, CHANGES_TAB), res = [];
    L.forEach(function (q, i) { if (!q || typeof q !== 'object') { res.push({ i: i, status: 'refused', error: 'not a card' }); return; }
      var cu = String(q.customer || '').trim().slice(0, 80), ad0 = String(q.address || '').trim().slice(0, 160), un = String(q.unit || '').trim().replace(/^#\s*/, '').slice(0, 20);
      if (!un) { var mu = addrKey_(ad0).match(/ #(\S+)$/); if (mu) un = mu[1].toUpperCase(); }   // a unit inside the address ('#2', ', Suite 200')
      if (un && !/^[A-Za-z0-9 ._-]{1,20}$/.test(un)) un = '';
      var street = ad0.replace(/,\s*(?=(?:#|apt\b|unit\b|ste\b|suite\b))/i, ' ').split(',')[0].replace(/\s*(?:#|\b(?:apt|unit|ste|suite)\b\.?\s*#?)\s*[A-Za-z0-9-]+\s*$/i, '').trim();
      var bkey = keyN(addrKey_(street));
      if (!cu || !street || !/^\d/.test(bkey)) { res.push({ i: i, status: 'refused', error: 'a customer and an address with a house number are needed' }); return; }
      var ag = q.agreement && P.col('Agreement') >= 0 ? String(q.agreement).trim().slice(0, 20) : '';
      var bOf = function () { var L1 = blds[bkey] || [], cq = cityOf_(ad0); for (var z = 0; z < L1.length; z++) if (!cq || !L1[z].city || L1[z].city === cq) return L1[z].id; return ''; }, bid0 = un ? bOf() : '';   // test-door-25 (T3): the building in the same city
      if (un && bid0) {   // a unit of a building on file
        var bid = bid0, pres = prefixesOf_(ss, bid), me = unitNorm_(un, pres), hit = (units[bid] || []).filter(function (u) { return unitNorm_(String(u.lab).replace(/^'/, ''), pres) === me; })[0];
        if (hit) { res.push({ i: i, status: 'already', placeId: hit.id }); return; }
        var uid = 'U-' + at.replace(/\D/g, '').slice(0, 12) + '-' + ('0' + (i + 1)).slice(-2); while (ids[uid]) uid += 'x'; ids[uid] = 1;
        var ou = { 'Place Id': uid, 'Level': 'unit', 'Parent Id': bid, 'Unit label': un, 'Address key': bkey + ' #' + un.toLowerCase(), 'Active': 'yes', 'Created by': who, 'Created at': at, 'Customer': cu };
        if (q.phone && P.col('Phone 1') >= 0) ou['Phone 1'] = String(q.phone).trim().slice(0, 30); if (ag) ou['Agreement'] = ag;
        P.append(ou); (units[bid] = units[bid] || []).push({ id: uid, lab: un });
        if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': '', 'Tab': 'Places', 'Record Id': uid, 'Field': 'Place', 'Old': '', 'New': uid + ' (' + cu + ', unit ' + un + ' of ' + bid + ')', 'Reason': 'New customer from Day list' });
        res.push({ i: i, status: 'added', placeId: uid, level: 'unit', parent: bid }); return; }
      var ad = un && !/#|\b(unit|apt|suite|ste)\b/i.test(ad0.split(',')[0]) ? ad0.replace(/^([^,]+)/, '$1 #' + un) : ad0, key = keyN(addrKey_(ad)), cty = cityOf_(ad), was = hit_(key, cty);
      if (was) { res.push({ i: i, status: 'already', placeId: was }); return; }
      var pid = 'P-' + at.replace(/\D/g, '').slice(0, 12) + '-' + ('0' + (i + 1)).slice(-2); while (ids[pid]) pid += 'x'; ids[pid] = 1;
      var o = { 'Place Id': pid, 'Level': 'house', 'Active': 'yes', 'Created by': who, 'Created at': at, 'Name': cu, 'Customer': cu, 'Address': ad, 'Address key': key };
      if (ulc >= 0 && un) o['Unit label'] = un; if (q.phone && P.col('Phone 1') >= 0) o['Phone 1'] = String(q.phone).trim().slice(0, 30); if (ag) o['Agreement'] = ag;
      (keys[key] = keys[key] || []).push({ id: pid, city: cty }); P.append(o); if (C) C.append({ 'When': at, 'Who': who, 'Visit Id': '', 'Tab': 'Places', 'Record Id': pid, 'Field': 'Place', 'Old': '', 'New': pid + ' (' + cu + ')', 'Reason': 'New customer from Day list' });
      res.push({ i: i, status: 'added', placeId: pid, level: 'house', note: un ? 'no building on file' : '' }); });
    for (var j = L.length; j < A.length; j++) res.push({ i: j, status: 'refused', error: 'more than 30 in one call (send the rest again)' });
    return out_({ ok: true, version: SCRIPT_VERSION, results: res, at: at });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}
// test-door-14 (R1): the reads of the day, in Script properties keyed by the Eastern day ('ai-2026-11-28-dan' per tech, 'ai-2026-11-28-*' for
// the door); old days are cleared. aiReserve_ takes one read under the lock (a few ms) or says why not; aiGiveBack_ returns it when the read failed.
// door-38: SHEET FIRST: the day's read limits from the Settings tab (a whole number 1..5000); blank / missing / bad = the code's 400 / 800
function aiLimits_() { try { var ss = book_(), one = function (k, d) { var v = String(settingOf_(ss, k) || '').trim(), n = Number(v); return v !== '' && isFinite(n) && n >= 1 && n <= 5000 && Math.floor(n) === n ? n : d; };
    AI_DAILY_LIMIT = one('AI reads a day per person', 400); AI_DAILY_TOTAL = one('AI reads a day total', 800); } catch (e) { AI_DAILY_LIMIT = 400; AI_DAILY_TOTAL = 800; } }
function aiDay_() { return now_().slice(0, 10); }
function aiKeys_(who) { var d = aiDay_(); return { me: 'ai-' + d + '-' + (String(who || 'tech').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 30) || 'tech'), all: 'ai-' + d + '-*', day: d }; }
function aiCount_(pr, ks, by) {
  var me = Number(pr.getProperty(ks.me) || 0), all = Number(pr.getProperty(ks.all) || 0);
  if (by > 0) { if (all >= AI_DAILY_TOTAL) return 'Daily limit reached for this door (' + AI_DAILY_TOTAL + ' reads).'; if (me >= AI_DAILY_LIMIT) return 'Daily limit reached (' + AI_DAILY_LIMIT + ' reads).'; }
  pr.setProperty(ks.me, String(Math.max(0, me + by))); pr.setProperty(ks.all, String(Math.max(0, all + by))); return '';
}
function aiReserve_(who) {
  var pr = PropertiesService.getScriptProperties(), ks = aiKeys_(who), lock = LockService.getScriptLock();
  try { lock.waitLock(5000); } catch (e) { return 'busy, try again'; }
  try {
    try { var all = pr.getProperties(); Object.keys(all).forEach(function (q) { if (/^ai-\d{4}-\d\d-\d\d-/.test(q) && q.indexOf('ai-' + ks.day + '-') !== 0) pr.deleteProperty(q); }); } catch (e) {}
    return aiCount_(pr, ks, 1);
  } finally { try { lock.releaseLock(); } catch (e) {} }
}
function aiGiveBack_(who) {
  var pr = PropertiesService.getScriptProperties(), ks = aiKeys_(who), lock = LockService.getScriptLock();
  try { lock.waitLock(5000); } catch (e) { return; }
  try { aiCount_(pr, ks, -1); } finally { try { lock.releaseLock(); } catch (e) {} }
}
// test-door-14 (R3): one read id = at most ONE Gemini call. 'aiid-<id>' in the cache: 'busy' while it runs, then the answer (10 min).
function aiIdOf_(b) { var id = String(b.readId || ''); return /^[A-Za-z0-9_-]{6,60}$/.test(id) ? id : ''; }
function aiIdClaim_(id) {   // '' = go (this call owns the id); an object = the stored answer; 'wait' = another call still runs
  var c = CacheService.getScriptCache(), lock = LockService.getScriptLock();
  try { lock.waitLock(5000); } catch (e) { return 'wait'; }
  try { var v = c.get('aiid-' + id); if (v === 'busy') return 'wait'; if (v) { try { return JSON.parse(v); } catch (e) {} } c.put('aiid-' + id, 'busy', 120); return ''; }
  finally { try { lock.releaseLock(); } catch (e) {} }
}
function aiIdWait_(id) {
  var c = CacheService.getScriptCache();
  for (var i = 0; i < AI_ID_WAIT; i++) { var v = c.get('aiid-' + id); if (v && v !== 'busy') { try { return JSON.parse(v); } catch (e) { return null; } } if (!v) return null; Utilities.sleep(1000); }
  return null;
}
function aiIdDone_(id, res) { var c = CacheService.getScriptCache(); try { if (res && res.ok) c.put('aiid-' + id, JSON.stringify(res), AI_ID_KEEP); else c.remove('aiid-' + id); } catch (e) {} }
// Run once from the editor (pick authorizeAi, then Run). One small call to Google (no key) so Apps Script asks for the 'connect to an external
// service' permission that op 'ai' needs. A 'not found' answer is fine.
function authorizeAi() {
  var r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models', { muteHttpExceptions: true });
  Logger.log('The reader may call the internet (Google answered ' + r.getResponseCode() + '). Now deploy a new version (Deploy > Manage deployments > edit > New version).');
  return r.getResponseCode();
}
function actionAi_(b) {
  aiLimits_();   // door-38
  var key = PropertiesService.getScriptProperties().getProperty(AI_KEY_PROPERTY);
  if (!key) return { ok: false, error: 'The reader is not set up yet (Script property GEMINI_KEY).', setup: true };
  var mode = String(b.mode || '');
  if (['photo', 'voice', 'text'].indexOf(mode) < 0) return { ok: false, error: 'Unknown mode.' };
  var labels = (Array.isArray(b.labels) ? b.labels : []).slice(0, 300).map(function (x) { return aiClip_(String(x).replace(/[|\n\r]/g, ' '), 60); }).filter(String);
  if (!labels.length && !(b.rows === true && mode === 'photo')) return { ok: false, error: 'No labels were sent.' };
  var kind = String(b.kind || ''); if (kind !== 'wo' && kind !== 'daylist') kind = '';   // test-door-22
  var auto = b.fmt === 'json2' && !kind && !String(b.hint || '').trim(), hint0 = aiClip_(String(b.hint || '').replace(/[\n\r]+/g, ' '), 200);   // test-door-34: the page picked no kind
  // door-38: the sheet's 'Tag words' list (words on the tag -> box / no box [only on <unit>]), sent by the page, clipped
  var words = (Array.isArray(b.words) ? b.words : []).slice(0, 80).map(function (w) { if (!w || typeof w !== 'object') return ''; var a = aiClip_(String(w.w || '').replace(/[|;\n\r]/g, ' ').trim(), 40), bx = aiClip_(String(w.box || '').replace(/[|;\n\r]/g, ' ').trim(), 60), on = aiClip_(String(w.on || '').replace(/[|;\n\r]/g, ' ').trim(), 30); if (!a || !bx) return '';
    return '"' + a + '" = ' + (/^no box$/i.test(bx) ? 'no box (listed false)' : bx) + (on ? ' (only on a ' + on + ' tag)' : ''); }).filter(String);
  var rowsMode = b.rows === true && mode === 'photo';   // door-38: the 2nd, different read of a TAG: a plain row-by-row transcript (no labels)
  var parts = [{ text: rowsMode ? (b.ids === true ? AI_IDS_PROMPT_ : AI_ROWS_PROMPT_) : aiPrompt_(mode, labels, hint0, kind, auto, words) }];   // door-50: ids = the second read asks only for the model / product no. / serial
  if (mode === 'text') {
    var tx = String(b.text || '').trim();
    if (!tx) return { ok: false, error: 'There is no text.' };
    parts.push({ text: 'TEXT:\n' + aiClip_(tx, 4000) });
  } else {
    var data = String(b.data || ''), mime = String(b.mime || '').toLowerCase().split(';')[0];
    var okMime = mode === 'photo' ? ['image/jpeg', 'image/png', 'image/webp'] : ['audio/webm', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/aac', 'audio/x-m4a'];
    if (okMime.indexOf(mime) < 0) return { ok: false, error: 'That file type is not accepted (' + mime + ').' };
    if (!data || data.length > 7000000 || !/^[A-Za-z0-9+\/=]+$/.test(data)) return { ok: false, error: 'The file is empty, too large, or damaged.' };
    parts.push({ inline_data: { mime_type: mime === 'audio/x-m4a' ? 'audio/mp4' : mime, data: data } });
  }
  var who = b.techKey || b.tech || b.device || 'tech', id = aiIdOf_(b);   // test-door-19: the signed-in email
  // test-door-15 (Task no. 219 R1): the store is keyed by the tech AND the read id, so another tech can never get this answer or skip the count
  var sid = id ? aiKeys_(who).me.replace(/^ai-\d{4}-\d\d-\d\d-/, '') + '-' + id : '';
  if (sid) { var got = aiIdClaim_(sid);   // test-door-14 (R3): a repeat of a read never calls Gemini again
    if (got === 'wait') { got = aiIdWait_(sid); if (!got) return { ok: false, busy: true, readId: id, error: 'Still reading. Tap Try again in a moment.' }; }
    if (got) { got.repeat = true; return got; } }
  var why = BSRV_ON_ ? '' : aiReserve_(who); if (why) { if (sid) aiIdDone_(sid, null); return { ok: false, error: why, limit: /limit/.test(why) }; }   // door-48: the server bench is not a person's scan (BSRV_ON_ is set only by benchServerStep, never by a request)
  var res = aiCall_(b, key, parts, kind !== 'daylist' && !rowsMode);
  if (rowsMode && res.ok) { res.rows = String(res.text || '').split(/\n/).map(function (x) { return aiClip_(x.replace(/^[\s*\-\u2022]+/, '').trim(), 160); }).filter(String).slice(0, 120); res.text = ''; }
  // test-door-34: the reader says it is a DAY LIST (the page picked no kind): the same picture is read again with the day-list reader (a 2nd read)
  if (res.ok && auto && !rowsMode && res.kind === 'daylist' && mode !== 'voice') { var why2 = BSRV_ON_ ? '' : aiReserve_(who);
    if (!why2) { var p2 = [{ text: aiDayList_(mode, hint0) }].concat(parts.slice(1)), r2 = aiCall_(b, key, p2, false); if (r2.ok) { r2.kind = 'daylist'; r2.reads = 2; res = r2; } else if (!BSRV_ON_) aiGiveBack_(who); } }
  if (!res.ok && !BSRV_ON_) aiGiveBack_(who);   // test-door-14 (R1): a failed read does not count
  if (sid) { res.readId = id; aiIdDone_(sid, res); }
  return res;
}
// test-door-34: json = ask for the JSON reply (schema + a fixed thinking budget on 2.5 models); a 400 for the schema = once more without it
var AI_ROWS_PROMPT_ = 'The image is a photo of an equipment data tag or nameplate. TRANSCRIBE IT ROW BY ROW, top to bottom, every row. Write each row on its own line as the label printed on the tag, then a colon, then the value printed beside it, copied exactly (for example  MIN CKT AMP: 29.0  or  COMPRESSOR RLA: 15.9). A row that holds several label-and-value pairs: one line per pair. Start each line with the tag\'s own label text; add no words of your own, no prefix and no question marks. A value you cannot read clearly: write the label, the colon, then a single ? in place of the value (never guess a value). A line of plain text with no value: copy it as it is. If nothing is readable, reply with the single word UNREADABLE.';   // door-38; door-40 (proof 1.20.0, no. 355): the old example 'WORDS PRINTED: value' was copied literally by gemini-2.5 onto every row
var AI_SCHEMA_ = { type: 'OBJECT', properties: { kind: { type: 'STRING' }, unit: { type: 'STRING' }, reason: { type: 'STRING' } /* door-37 */, legible: { type: 'STRING' } /* door-38 */, lines: { type: 'ARRAY', items: { type: 'OBJECT', properties: { label: { type: 'STRING' }, value: { type: 'STRING' }, sure: { type: 'BOOLEAN' }, unit: { type: 'STRING' }, volts: { type: 'STRING' }, printed: { type: 'STRING' }, uom: { type: 'STRING' }, listed: { type: 'BOOLEAN' } /* door-38 */ }, required: ['label', 'value'] } } }, required: ['lines'] };
function aiGen_(model, json) { var g = { temperature: 0 }; if (!json) return g; g.responseMimeType = 'application/json'; g.responseSchema = AI_SCHEMA_; if (/^gemini-2\.5/.test(model)) g.thinkingConfig = { thinkingBudget: 1024 }; return g; }
// test-door-34: the reader's text -> { text (the old 'Label: value' lines, sure ones only, for pages before proof 0.93.0), items, kind, unit }; plain lines stay as they are
function aiParse_(text) { var t = String(text || '').replace(/```[a-z]*/g, '').trim(), j = null; if (/^\{/.test(t)) { try { j = JSON.parse(t); } catch (e) { j = null; } }
  if (!j || !Array.isArray(j.lines)) return { text: t };
  var items = j.lines.filter(function (x) { return x && typeof x === 'object' && String(x.label || '').trim() && String(x.value == null ? '' : x.value).trim(); }).slice(0, 120).map(function (x) {
    return { label: aiClip_(String(x.label).trim(), 60), value: aiClip_(String(x.value).trim().replace(/\.$/, ''), 200), sure: x.sure !== false, unit: aiClip_(String(x.unit || '').trim(), 30), volts: /^(208|230|240)$/.test(String(x.volts || '').trim()) ? String(x.volts).trim() : '', printed: aiClip_(String(x.printed || '').trim(), 60), uom: aiClip_(String(x.uom || '').trim(), 12), listed: x.listed !== false /* door-38 */ }; });
  var legacy = items.filter(function (x) { return x.sure && !x.volts && x.listed; }).map(function (x) { return x.label + ': ' + x.value; }).join('\n');
  return { text: legacy, items: items, kind: aiClip_(String(j.kind || '').trim().toLowerCase(), 20), unit: aiClip_(String(j.unit || '').trim().toLowerCase(), 30), reason: aiClip_(String(j.reason || '').trim(), 200) /* door-37: why nothing was read */, legible: aiClip_(String(j.legible || '').trim().toLowerCase(), 20) /* door-38 */ }; }
function aiCall_(b, key, parts, json) {
  var want = String(b.model || ''), models = AI_MODELS.indexOf(want) >= 0 ? [want].concat(AI_MODELS.filter(function (m) { return m !== want; })) : AI_MODELS.slice();
  var lastErr = 'The AI service did not answer.';
  for (var i = 0; i < models.length; i++) {
    var res;
    try { var u0 = 'https://generativelanguage.googleapis.com/v1beta/models/' + models[i] + ':generateContent', o0 = {
      method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': key }, muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ parts: parts }], generationConfig: aiGen_(models[i], json) })
    }; res = BSRV_FETCH_ ? BSRV_FETCH_(u0, o0) : UrlFetchApp.fetch(u0, o0); }   /* door-48: BSRV_FETCH_ is null for every request to the door; only the server bench sets it (to send several photos at once) */ catch (e) { var m = String(e && e.message || e);
      if (/permission|authori[sz]|scope|UrlFetchApp/i.test(m)) return { ok: false, error: 'The test script may not call the internet yet. Open the script, run authorizeAi once, then deploy a new version.', setup: true };
      return { ok: false, error: aiClip_(m, 200) }; }
    var code = res.getResponseCode(), j = null;
    try { j = JSON.parse(res.getContentText()); } catch (e) {}
    if (code === 200) {   // test-door-14 (R3): a 200 is billed: never a 2nd model after it (an empty answer = nothing read)
      var c0 = j && j.candidates && j.candidates[0], text = (c0 && c0.content) ? (c0.content.parts || []).filter(function (p) { return !p.thought; }).map(function (p) { return p.text || ''; }).join('\n').replace(/```[a-z]*/g, '').trim() : '';
      var um = (j && j.usageMetadata) || {}, pr = json ? aiParse_(text) : { text: text }, out = { ok: true, text: aiClip_(pr.text, 4000), model: models[i] };
      if (pr.items) { out.items = pr.items; out.kind = pr.kind; out.unit = pr.unit; if (pr.reason) out.reason = pr.reason; if (pr.legible) out.legible = pr.legible; }
      out.facts = { finish: String((c0 && c0.finishReason) || ''), thoughts: um.thoughtsTokenCount || 0, out: um.candidatesTokenCount || 0, json: !!pr.items };   // test-door-34: why a read was short (shown in Scan history)
      return out;
    }
    if (code === 400 && json && !b.__noSchema && /schema|json|mime|thinking|generation ?config/i.test(String((j && j.error && j.error.message) || ''))) { b.__noSchema = 1; var r1 = aiCall_(b, key, parts, false); if (r1.ok) { var p1 = aiParse_(r1.text); if (p1.items) { r1.text = p1.text; r1.items = p1.items; r1.kind = p1.kind; r1.unit = p1.unit; if (p1.reason) r1.reason = p1.reason; if (p1.legible) r1.legible = p1.legible; } } return r1; }   // test-door-34: the schema refused (not billed): the same prompt without it
    lastErr = (j && j.error && j.error.message) ? aiClip_(j.error.message, 200) : 'Service error ' + code;
    if (code === 429) return { ok: false, error: 'The service is busy or over its limit. Try again in a minute.' };
    if ([404, 500, 503].indexOf(code) < 0) return { ok: false, error: lastErr };   // test-door-14 (R3): only 'model not there / down' tries the other model
  }
  return { ok: false, error: lastErr };
}

// =====================================================================================================================================
// door-28 (Prompts no. 258): PREPARE THE LIVE SHEET. Run from the Apps Script editor of the LIVE door (Run menu): prepareLiveDry() first
// (writes only the 'Prepare report' tab), then prepareLiveRun(). Both refuse on the test sheet, without LIVE_SHEET_ID, and (Run) once the
// sheet was prepared and a real (not Test) call is saved. Deletes the data rows (headers kept) of the data tabs and every 'undo ...' tab,
// blanks Settings 'Script url', keeps every other tab (layout, look, Settings, Lists, Call types, Templates, Aliases, Tweaks, Access), and
// adds the TEST places below (Places 'Test' = yes; their visits Test = yes) so a tech never has to open a real customer to test.
// To remove the test places later: delete their rows (Place Id starting T-) on Places, Place rules, Equipment and Visits.
// =====================================================================================================================================
var PREP_DATA_ = ['Places', 'Place rules', 'Equipment', 'Sites', 'Visits', 'Visits (legacy)', 'Changes'], PREP_TAB_ = 'Prepare report';
var TEST_PLACES_ = [
  { 'Place Id': 'T-H1', 'Level': 'house', 'Name': 'TEST Mary Jones (fake)', 'Customer': 'TEST Mary Jones (fake)', 'Address': '000 Test St', 'Phone 1': '000-555-0100', 'Phone 1 name': 'Mary (fake)', 'Email 1': 'test.mary@example.com', 'Access codes': 'Gate 0000 (fake)', 'Site notes': 'TEST place: one system' },
  { 'Place Id': 'T-H3', 'Level': 'house', 'Name': 'TEST Three Systems (fake)', 'Customer': 'TEST Three Systems (fake)', 'Address': '001 Test St', 'Phone 1': '000-555-0101', 'Phone 1 name': 'Owner (fake)', 'Site notes': 'TEST place: 3 systems (A heat pump, B furnace, C split)' },
  { 'Place Id': 'T-C1', 'Level': 'site', 'Name': 'TEST Condo (fake)', 'Site notes': 'TEST condo site: 2 buildings' },
  { 'Place Id': 'T-C1-B1', 'Level': 'building', 'Parent Id': 'T-C1', 'Name': 'TEST Condo North (fake)', 'Address': '010 Test Ocean Dr', 'Access codes': 'Lobby 0000 (fake)' },
  { 'Place Id': 'T-C1-B2', 'Level': 'building', 'Parent Id': 'T-C1', 'Name': 'TEST Condo South (fake)', 'Address': '020 Test Ocean Dr' },
  { 'Place Id': 'T-C1-U1', 'Level': 'unit', 'Parent Id': 'T-C1-B1', 'Key from': '010 Test Ocean Dr #101', 'Unit label': "'101", 'Floor': "'1", 'Customer': 'TEST Unit Owner A (fake)', 'Phone 1': '000-555-0110', 'Site notes': 'TEST unit: 2 systems' },
  { 'Place Id': 'T-C1-U2', 'Level': 'unit', 'Parent Id': 'T-C1-B2', 'Key from': '020 Test Ocean Dr #202', 'Unit label': "'202", 'Floor': "'2", 'Customer': 'TEST Unit Owner B (fake)' },
  { 'Place Id': 'T-K1', 'Level': 'house', 'Name': 'TEST Company LLC (fake)', 'Customer': 'TEST Company LLC (fake)', 'Address': '030 Test Commerce Blvd', 'Phone 1': '000-555-0130', 'Phone 1 name': 'Pat Manager (fake)', 'Phone 2': '000-555-0131', 'Phone 2 name': 'Sam Maintenance (fake)', 'Email 1': 'test.office@example.com', 'Email 1 name': 'Office (fake)', 'Site notes': 'TEST commercial: rooftop package unit' },
  { 'Place Id': 'T-N1', 'Level': 'house', 'Name': 'TEST North Ave (fake)', 'Customer': 'TEST North Ave (fake)', 'Address': '100 N Test Ave', 'Site notes': 'TEST address pair: N vs S' },
  { 'Place Id': 'T-S1', 'Level': 'house', 'Name': 'TEST South Ave (fake)', 'Customer': 'TEST South Ave (fake)', 'Address': '100 S Test Ave', 'Site notes': 'TEST address pair: N vs S' }];
var TEST_RULES_ = [
  { 'Rule Id': 'T-R1', 'Site Id': 'T-C1', 'Building Id': 'T-C1-B1', 'Kind': 'floors', 'Label': 'Floors', 'Floor from': '1', 'Floor to': '3', 'Units per floor': '2', 'Unit numbers': '01, 02', 'Active': 'yes' },
  { 'Rule Id': 'T-R2', 'Site Id': 'T-C1', 'Building Id': 'T-C1-B2', 'Kind': 'floors', 'Label': 'Floors', 'Floor from': '1', 'Floor to': '3', 'Units per floor': '2', 'Unit numbers': '01, 02', 'Active': 'yes' }];
var TEST_EQUIP_ = [['T-H1', 'A', 'Outdoor', 'Condenser'], ['T-H1', 'A', 'Indoor 1', 'Air handler'],
  ['T-H3', 'A', 'Outdoor', 'Heat pump'], ['T-H3', 'A', 'Indoor 1', 'Air handler'], ['T-H3', 'B', 'Outdoor', 'Condenser'], ['T-H3', 'B', 'Indoor 1', 'Furnace'], ['T-H3', 'C', 'Outdoor', 'Condenser'], ['T-H3', 'C', 'Indoor 1', 'Air handler'],
  ['T-C1-U1', 'A', 'Outdoor', 'Condenser'], ['T-C1-U1', 'A', 'Indoor 1', 'Air handler'], ['T-C1-U1', 'B', 'Outdoor', 'Condenser'], ['T-C1-U1', 'B', 'Indoor 1', 'Air handler'],
  ['T-C1-U2', 'A', 'Outdoor', 'Condenser'], ['T-C1-U2', 'A', 'Indoor 1', 'Air handler'], ['T-K1', 'A', 'Outdoor', 'Package unit'], ['T-N1', 'A', 'Outdoor', 'Condenser'], ['T-S1', 'A', 'Outdoor', 'Condenser']];
var TEST_VISITS_ = [
  { 'Visit Id': 'V-20261001-TEST01', 'Date': '2026-10-01', 'Time': '09:00', 'Tech': 'TEST tech', 'Call type': 'PMI', 'Template': 'PMI', 'Place Id': 'T-H1', 'System Id': 'A', 'System label': 'System 1', 'Status': 'Done', 'Customer Name': 'TEST Mary Jones (fake)', 'Address': '000 Test St', 'Suction pressure': '118', 'Liquid pressure': '330', 'Recap': 'TEST visit (fake): cooling well' },
  { 'Visit Id': 'V-20261015-TEST02', 'Date': '2026-10-15', 'Time': '13:30', 'Tech': 'TEST tech', 'Call type': 'PMI', 'Template': 'PMI', 'Place Id': 'T-K1', 'System Id': 'A', 'System label': 'System 1', 'Status': 'Done', 'Customer Name': 'TEST Company LLC (fake)', 'Address': '030 Test Commerce Blvd', 'Recap': 'TEST visit (fake): package unit checked' }];
function prepareLiveDry() { var r = prepareLive_(true); Logger.log(r); return r; }
function prepareLiveRun() { var r = prepareLive_(false); Logger.log(r); return r; }
function prepRows_(ss, name) { var sh = ss.getSheetByName(name); return sh ? Math.max(0, sh.getLastRow() - 1) : -1; }
function prepEnsureCol_(sh, name) { var lc = Math.max(sh.getLastColumn(), 1), head = sh.getRange(1, 1, 1, lc).getDisplayValues()[0].map(function (h) { return String(h).trim(); });
  if (head.indexOf(name) >= 0) return; if (sh.getMaxColumns && sh.insertColumnAfter && sh.getMaxColumns() <= lc) sh.insertColumnAfter(lc); sh.getRange(1, lc + 1).setValues([[name]]); }
function prepareLive_(dry) {
  var id = liveId_(), ss = null; try { ss = ss_(); } catch (e) { return 'refused: cannot open the LIVE_SHEET_ID sheet (' + (e && e.message || e) + ')'; }
  if (!id || !ss || isTestBook_(ss) || ss.getId() !== id) return 'refused: this is not the live sheet (run it in the LIVE door project, Script property LIVE_SHEET_ID)';
  var rep = ss.getSheetByName(PREP_TAB_), was = rep ? rep.getRange(1, 1, Math.max(rep.getLastRow(), 1), 4).getDisplayValues() : [], prepared = was.some(function (r) { return r[0] === 'mode' && /^DONE/.test(r[1]); });
  if (!dry && prepared) { var V0 = tabOf_(ss, 'Visits'); if (V0) { var ct = V0.col('Test'), real = V0.all().filter(function (r) { return ct < 0 || String(r[ct]).trim().toLowerCase() !== 'yes'; }).length;
    if (real) return 'refused: this sheet is already prepared and has ' + real + ' real (not Test) call row(s); nothing deleted'; } }
  var out = [['What', 'Tab / name', 'Rows', 'Notes'], ['mode', dry ? 'DRY RUN: nothing deleted' : 'DONE ' + now_(), '', 'door ' + verNow_()]];
  PREP_DATA_.forEach(function (n) { var k = prepRows_(ss, n); if (k >= 0) out.push([dry ? 'would delete rows' : 'deleted rows', n, k, 'headers kept']); });
  var undo = ss.getSheets().filter(function (sh) { return /^undo\b/i.test(sh.getName()); });
  undo.forEach(function (sh) { out.push([dry ? 'would delete tab' : 'deleted tab', sh.getName(), Math.max(0, sh.getLastRow() - 1), 'undo copy']); });
  var tw = prepRows_(ss, 'Tweaks'); if (tw >= 0) out.push(['kept', 'Tweaks', tw, 'your phones\' layout tuning']);
  out.push([dry ? 'would blank' : 'blanked', 'Settings: Script url', '', 'it pointed at the test door']);
  out.push([dry ? 'would blank' : 'blanked', 'Tweaks: Save address', '', 'it pointed at the test door']);
  TEST_PLACES_.forEach(function (p) { out.push([dry ? 'would add TEST place' : 'added TEST place', p['Place Id'], '', p['Name'] || p['Customer'] || p['Address']]); });
  var A = tabOf_(ss, 'Access'); if (A) { var ce = A.col('Email'), cp = A.col('Person'), cr = A.col('Role'), cn = A.col('Notes');
    A.all().forEach(function (r) { var who = (cp >= 0 ? r[cp] : '') + ' ' + (cn >= 0 ? r[cn] : ''); out.push(['Access row', ce >= 0 ? r[ce] : '', cr >= 0 ? r[cr] : '', /fake|test/i.test(who) ? 'check this (says fake / test): ' + who.trim() : String(cp >= 0 ? r[cp] : '')]); }); }
  if (!dry) {
    PREP_DATA_.forEach(function (n) { var sh = ss.getSheetByName(n); if (sh && sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1); });
    undo.forEach(function (sh) { ss.deleteSheet(sh); });
    var S0 = tabOf_(ss, 'Settings'); if (S0) { var r0 = S0.rowOf('Setting', 'Script url'); if (r0) S0.set(r0, 'Value', ''); }
    var TW = tabOf_(ss, 'Tweaks'); if (TW && TW.col('Save address') >= 0) { for (var tr = 2, tl = ss.getSheetByName('Tweaks').getLastRow(); tr <= tl; tr++) if (String(TW.get(tr, 'Save address')).trim()) TW.set(tr, 'Save address', ''); }   // door-30 (T1): it pointed at the test door
    ['Places', 'Visits'].forEach(function (n) { var sh = ss.getSheetByName(n); if (sh) prepEnsureCol_(sh, 'Test'); });
    var P = tabOf_(ss, 'Places'); if (P) TEST_PLACES_.forEach(function (p) { var o = {}; Object.keys(p).forEach(function (k) { o[k] = p[k]; }); o['Address key'] = addrKey_(p['Address'] || p['Key from'] || ''); delete o['Key from'];   /* a unit: no Address (as the sheet keeps units), the key from the building + unit */ o['Active'] = 'yes'; o['Test'] = 'yes'; o['Created by'] = 'prepareLive (TEST)'; o['Created at'] = now_(); P.append(o); });
    var R = tabOf_(ss, 'Place rules'); if (R) TEST_RULES_.forEach(function (x) { R.append(x); });
    var E = tabOf_(ss, 'Equipment'); if (E) TEST_EQUIP_.forEach(function (x, i) { E.append({ 'Piece Id': 'T-E' + ('0' + (i + 1)).slice(-2), 'Place Id': x[0], 'System Id': x[1], 'System label': 'System ' + (x[1].charCodeAt(0) - 64), 'Slot': x[2], 'Type': x[3], 'Status': 'Active', 'Brand': 'TESTCO', 'Model': 'TEST-' + x[3].replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase() + '-' + (i + 1), 'Serial': 'TEST' + ('000' + (i + 1)).slice(-4), 'Tons': x[3] === 'Package unit' ? '5' : '2', 'Notes': 'TEST equipment (fake)', 'Created at': now_() }); });
    var V = tabOf_(ss, 'Visits'); if (V) TEST_VISITS_.forEach(function (x) { var o = {}; Object.keys(x).forEach(function (k) { o[k] = x[k]; }); o['Test'] = 'yes'; o['Created'] = x['Date'] + ' ' + x['Time'] + ':00'; o['Last saved'] = o['Created']; V.append(o); });
  }
  if (!rep) rep = ss.insertSheet(PREP_TAB_); else if (rep.getLastRow() > 0) rep.getRange(1, 1, rep.getLastRow(), Math.max(rep.getLastColumn(), 4)).clearContent();
  rep.getRange(1, 1, out.length, 4).setValues(out);
  return (dry ? 'dry run: see the Prepare report tab (' : 'prepared: see the Prepare report tab (') + (out.length - 1) + ' lines)';
}

// =====================================================================================================================================
// door-29 (Prompts no. 260 S1): PHOTOS TO DRIVE. See the header. Each door has its own root folder (the live door 'PMI Photos (live)',
// the test door 'PMI Photos (test)'); nothing here touches the main app's 'PMI Calls'.
// =====================================================================================================================================
var PHOTO_PROP_ = 'PHOTOS_FOLDER_ID', PHOTO_MAX_ = 4000000, PHOTO_TAB_ = 'Photos';
var PHOTO_COLS_ = ['Photo Id', 'Visit Id', 'Place Id', 'System Id', 'Label', 'Note', 'Drive file id', 'Folder id', 'Taken', 'Saved', 'By', 'Size', 'Test', 'Removed'];
function photoRootName_() { return isLive_() ? 'PMI Photos (live)' : 'PMI Photos (test)'; }
function photoRoot_() { var P = PropertiesService.getScriptProperties(), id = String(P.getProperty(PHOTO_PROP_) || ''), f = null;
  if (id) { try { f = DriveApp.getFolderById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; } }
  if (!f) { f = DriveApp.createFolder(photoRootName_()); P.setProperty(PHOTO_PROP_, f.getId()); }
  return f; }
function authorizePhotos() { var f = photoRoot_(), m = 'Drive is allowed. Photos go into the folder "' + f.getName() + '" (only you can open it).', btn = '';
  try { btn = photoButton_(); } catch (e) { btn = 'The Photos button was not added (' + (e && e.message || e) + '): add an Items row with Content proof-photos.'; }
  m += ' ' + btn; Logger.log(m); return m; }
// door-29: the Photos button on the layout, once: a new last cell on the line that holds Scan (Structure Cells + 1, Cell widths + ' 1') and
// an Items row copied from the Scan row (Id hdr.photos, Content proof-photos, Label / Sub label Photos, Icon image; an Icons row 'image').
// Nothing is done when an Items row already has Content proof-photos. Undo: delete the Items row, Cells back by 1.
var PHOTO_ICON_ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-8 7"/></svg>';
function photoButton_() { var ss = book_(), I = tabOf_(ss, 'Items'), S = tabOf_(ss, 'Structure'); if (!I || !S) return 'No Items / Structure tab: the Photos button was not added.';
  var all = I.all(), cc = I.col('Content'), ci = I.col('Id'), cl = I.col('Line'), cn = I.col('Cell');
  if (all.some(function (r) { return String(r[cc]).trim() === 'proof-photos'; })) return 'The Photos button is already on the layout.';
  var scan = all.filter(function (r) { return String(r[cc]).trim() === 'proof-scan'; })[0]; if (!scan) return 'No Scan button to sit next to: add an Items row with Content proof-photos.';
  var line = String(scan[cl]).trim(), sr = S.rowOf('Line name', line); if (!sr) return 'Line "' + line + '" is not on the Structure tab: add the Photos button by hand.';
  var n = Number(S.get(sr, 'Cells')) || 0, w = String(S.get(sr, 'Cell widths') || '').trim(); S.set(sr, 'Cells', String(n + 1)); if (w) S.set(sr, 'Cell widths', w + ' 1');
  var o = {}; I.head.forEach(function (h, j) { o[h] = scan[j]; }); o['Id'] = 'hdr.photos'; o['Cell'] = String(n + 1); o['Content'] = 'proof-photos'; if ('Label' in o) o['Label'] = 'Photos'; if ('Sub label' in o) o['Sub label'] = 'Photos'; if ('Icon' in o) o['Icon'] = 'image'; I.append(o);
  var IC = tabOf_(ss, 'Icons'); if (IC && !IC.rowOf('Name', 'image')) IC.append({ 'Name': 'image', 'SVG text': PHOTO_ICON_, 'Notes': 'Photos (door-29)' });
  return 'The Photos button was added to line "' + line + '" (cell ' + (n + 1) + ', next to Scan). Tap Reload on the phone.'; }
function photoClip_(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) : s; }
function photoSafe_(s, n) { return photoClip_(String(s == null ? '' : s).replace(/[\\\/:*?"<>|\u0000-\u001f]+/g, '-').replace(/\s+/g, ' ').trim(), n); }
function photoSub_(parent, name, key) { var it = parent.getFolders(); while (it.hasNext()) { var f = it.next(); var nm = String(f.getName()); if (!f.isTrashed() && nm.slice(-key.length) === key) return f; } return parent.createFolder(name); }
function photoKind_(b) { var u = function (i) { return (b[i] || 0) & 255; }, s4 = function (i) { return String.fromCharCode(u(i), u(i + 1), u(i + 2), u(i + 3)); };
  if (u(0) === 0xff && u(1) === 0xd8 && u(2) === 0xff) return { mime: 'image/jpeg', ext: '.jpg' };
  if (u(0) === 0x89 && s4(1).slice(0, 3) === 'PNG') return { mime: 'image/png', ext: '.png' };
  if (s4(0) === 'RIFF' && s4(8) === 'WEBP') return { mime: 'image/webp', ext: '.webp' };
  if (s4(4) === 'ftyp' && /^(heic|heix|hevc|heim|heis|mif1|msf1|avif)$/.test(s4(8))) return { mime: s4(8) === 'avif' ? 'image/avif' : 'image/heic', ext: s4(8) === 'avif' ? '.avif' : '.heic' };
  return null; }
function photosTab_(ss) { var sh = ss.getSheetByName(PHOTO_TAB_); if (!sh) { sh = ss.insertSheet(PHOTO_TAB_); sh.getRange(1, 1, 1, PHOTO_COLS_.length).setValues([PHOTO_COLS_]); }
  else if (sh.getLastColumn() < 1 || !String(sh.getRange(1, 1).getDisplayValues()[0][0]).trim()) sh.getRange(1, 1, 1, PHOTO_COLS_.length).setValues([PHOTO_COLS_]);
  return tabOf_(ss, PHOTO_TAB_); }
function photoTestPlace_(ss, pid) { var P = tabOf_(ss, 'Places'); if (!P || P.col('Test') < 0) return false; var r = P.rowOf('Place Id', pid); return !!r && /^yes$/i.test(P.get(r, 'Test').trim()); }
function photoCount_(ss, vid) { var T = tabOf_(ss, PHOTO_TAB_); if (!T) return 0; var cv = T.col('Visit Id'), cr = T.col('Removed'); return T.all().filter(function (r) { return String(r[cv]) === vid && !(cr >= 0 && /^yes$/i.test(String(r[cr]))); }).length; }
function photoSetCount_(ss, vid) { var sh = ss.getSheetByName('Visits'); if (!sh) return; var V = tabOf_(ss, 'Visits'), r = V.rowOf('Visit Id', vid); if (!r) return;
  if (V.col('Photos') < 0) { prepEnsureCol_(sh, 'Photos'); V = tabOf_(ss, 'Visits'); } V.set(r, 'Photos', String(photoCount_(ss, vid))); }
function photo_(b) {
  var ss = book_(), data = String(b.data || ''), pid = String(b.photoId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60), vid = String(b.visitId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60), plc = String(b.placeId || '').trim().slice(0, 60);
  if (!pid || !vid) return { ok: false, error: 'A photo needs its Photo Id and the call\'s Visit Id.' };
  if (!data) return { ok: false, error: 'No picture was sent.' };
  if (data.length > Math.ceil(PHOTO_MAX_ * 4 / 3) + 16) return { ok: false, tooBig: true, error: 'That picture is too large (4 MB at most).' };
  var bytes = Utilities.base64Decode(data); if (bytes.length > PHOTO_MAX_) return { ok: false, tooBig: true, error: 'That picture is too large (4 MB at most).' };
  var kind = photoKind_(bytes); if (!kind) return { ok: false, error: 'That file is not a picture (JPEG, PNG, HEIC or WebP only).' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var T = photosTab_(ss), had = T.rowOf('Photo Id', pid); if (had) return { ok: true, photoId: pid, fileId: T.get(had, 'Drive file id'), again: true };
    var name = photoSafe_(b.placeName || plc || 'Place', 60), sysL = photoSafe_(b.sysLabel || b.systemId || 'SYS 1', 20), taken = /^\d{4}-\d\d-\d\d \d\d:\d\d(:\d\d)?$/.test(String(b.taken || '')) ? String(b.taken) : now_();
    var root = photoRoot_(), place = photoSub_(root, name + ' - ' + (plc || 'no place'), ' - ' + (plc || 'no place'));
    var vf = photoSub_(place, taken.slice(0, 10) + ' ' + taken.slice(11, 13) + taken.slice(14, 16) + ' - ' + name + ' - ' + sysL + ' - ' + vid, ' - ' + vid);
    var n = photoCount_(ss, vid) + 1, label = photoSafe_(b.label || 'Photo', 30), fname = taken.slice(0, 10) + ' ' + taken.slice(11, 19).replace(/:/g, '') + ' - ' + label + ' - ' + n + kind.ext;
    var file = vf.createFile(Utilities.newBlob(bytes, kind.mime, fname));
    var test = String(b.test || '').toLowerCase() === 'yes' || photoTestPlace_(ss, plc);
    T.append({ 'Photo Id': pid, 'Visit Id': vid, 'Place Id': plc, 'System Id': String(b.systemId || '').slice(0, 10), 'Label': label, 'Note': photoClip_(b.note || '', 500), 'Drive file id': file.getId(), 'Folder id': vf.getId(), 'Taken': taken, 'Saved': now_(), 'By': (b.tech || '') + (b.techKey ? ' <' + b.techKey + '>' : ''), 'Size': String(bytes.length), 'Test': test ? 'yes' : '', 'Removed': '' });
    photoSetCount_(ss, vid);
    return { ok: true, photoId: pid, fileId: file.getId(), saved: now_(), n: n };
  } finally { lock.releaseLock(); }
}
function photoEdit_(b) { var lock = LockService.getScriptLock(); lock.waitLock(20000);   // door-30 (T4): under the lock like photo_
  try { var ss = book_(), pid = String(b.photoId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60), T = tabOf_(ss, PHOTO_TAB_), r = T && pid ? T.rowOf('Photo Id', pid) : 0;
    if (!r) return { ok: false, error: 'That photo is not on the sheet yet.' };
    if (b.label != null) T.set(r, 'Label', photoSafe_(b.label, 30)); if (b.note != null) T.set(r, 'Note', photoClip_(b.note, 500)); return { ok: true, photoId: pid }; } finally { lock.releaseLock(); } }
function photoInRoot_(f, rootId) { var cur = f; for (var i = 0; i < 4; i++) { var it = cur.getParents(); if (!it.hasNext()) return false; cur = it.next(); if (cur.getId() === rootId) return true; } return false; }
function photoGet_(b) { book_(); var id = String(b.fileId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80), f = null, root = null;
  if (!id) return { ok: false, error: 'No photo was named.' };
  try { root = DriveApp.getFolderById(String(PropertiesService.getScriptProperties().getProperty(PHOTO_PROP_) || '')); } catch (e) { root = null; }
  try { f = DriveApp.getFileById(id); } catch (e) { f = null; }
  if (!f || !root || f.isTrashed() || !photoInRoot_(f, root.getId())) return { ok: false, error: 'That photo could not be opened.' };
  var bl = null; if (b.thumb) { try { bl = f.getThumbnail(); } catch (e) { bl = null; } }
  if (!bl) { if (f.getSize() > PHOTO_MAX_) return { ok: false, error: 'That photo is too large to bring over.' }; bl = f.getBlob(); }
  return { ok: true, fileId: id, mime: bl.getContentType ? String(bl.getContentType() || f.getMimeType()) : String(f.getMimeType()), thumb: !!(b.thumb && bl !== null && bl.getBytes().length !== f.getSize()), data: Utilities.base64Encode(bl.getBytes()) };
}

// =====================================================================================================================================
// door-36 (proof 1.14.0, Prompts no. 350 stage 2): THE SCAN BENCH. The owner's app reads every picture in ONE Drive folder (equipment-only
// screenshots / data tags, never customer photos) through the same op 'ai' and scores the lines against the 'Bench' tab; the raw answers go
// to the 'Bench reads' tab. benchList / benchPhoto only read that folder (its id comes from the page: Settings 'Bench folder'); benchSave
// only appends to 'Bench reads' (made once). Nothing else on the sheet is touched.
var BENCH_TAB_ = 'Bench reads', BENCH_COLS_ = ['Read at', 'Photo', 'Photo file', 'Model', 'Kind', 'Lines', 'Right', 'Expected', 'Score', 'Answer', 'App version', 'Status', 'Error', 'Mapped'] /* door-37: + App version, Status, Error; door-38: + Mapped (what the app did with each line) */, BENCH_MAX_ = 100;
// door-41 (proof 1.22.0, Prompts no. 358; Danny 2026-12-07): the EQUIPMENT LIBRARY, READ ONLY. The library is ANOTHER spreadsheet ('PMI Equipment
// library': one row per model ever seen). Its id comes from the live / test sheet's own Settings 'Equipment library sheet' on the door side, never
// from the request (b.sheet / b.id are ignored); only the tabs named in Settings 'Equipment library tabs' are read (code fallback LIB_TABS_), each as
// its header row + rows (display values). The same answer carries this sheet's 'Library map' tab (which library column goes to which Equipment
// column). This op writes NOTHING, anywhere: there is no write code for the library in this door. Blank Settings = { ok, off: true }.
var LIB_TABS_ = 'Condensers, Heat pumps, Air handlers, Furnaces, Package units, Mini-splits', LIB_MAX_TABS_ = 12, LIB_MAX_ROWS_ = 3000, LIB_MAX_COLS_ = 80;
function library_(b) {
  var bk = book_(), id = '', names = '';
  try { id = String(settingOf_(bk, 'Equipment library sheet') || '').trim(); names = String(settingOf_(bk, 'Equipment library tabs') || '').trim(); } catch (e) { id = ''; }
  var map = null; try { var M = bk.getSheetByName('Library map'); if (M && M.getLastRow() >= 1) { var mg = M.getRange(1, 1, Math.min(M.getLastRow(), 500), Math.min(M.getLastColumn(), 12)).getDisplayValues(); map = { head: mg[0].map(function (h) { return String(h).trim(); }), rows: mg.slice(1).filter(function (r) { return r.join('').trim() !== ''; }) }; } } catch (e) { map = null; }
  if (!id) return { ok: true, version: SCRIPT_VERSION, off: true, tabs: {}, map: map };
  if (!/^[A-Za-z0-9_-]{20,}$/.test(id)) return { ok: false, error: 'Settings Equipment library sheet is not a sheet id.' };
  var ss = null; try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; }
  if (!ss) return { ok: false, error: 'The Equipment library sheet could not be opened (Settings Equipment library sheet).' };
  var list = (names || LIB_TABS_).split(',').map(function (x) { return String(x).trim(); }).filter(function (x) { return x && !/^undo\b/i.test(x); }).slice(0, LIB_MAX_TABS_), out = {}, missing = [];
  list.forEach(function (n) { var sh = null; try { sh = ss.getSheetByName(n); } catch (e) { sh = null; } if (!sh) { missing.push(n); return; }
    var lr = Math.min(sh.getLastRow(), LIB_MAX_ROWS_ + 1), lc = Math.min(sh.getLastColumn(), LIB_MAX_COLS_); if (lr < 1 || lc < 1) { out[n] = { head: [], rows: [] }; return; }
    var g = sh.getRange(1, 1, lr, lc).getDisplayValues(); out[n] = { head: g[0].map(function (h) { return String(h).trim(); }), rows: g.slice(1).filter(function (r) { return r.join('').trim() !== ''; }) }; });
  return { ok: true, version: SCRIPT_VERSION, tabs: out, missing: missing, map: map };
}
function benchFolder_(b) { var id = ''; try { id = String(settingOf_(book_(), 'Bench folder') || '').trim(); } catch (e) { id = ''; }   // door-38 (Task no. 353 F, Danny 10:29): the folder comes from the SHEET's Settings on the door side, never from the request (b.folder is ignored)
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) return null; try { var f = DriveApp.getFolderById(id); return f.isTrashed() ? null : f; } catch (e) { return null; } }
function benchList_(b) { var f = benchFolder_(b); if (!f) return { ok: false, error: 'The bench folder could not be opened (Settings Bench folder).' };
  var it = f.getFiles(), out = []; while (it.hasNext() && out.length < BENCH_MAX_) { var x = it.next(); if (x.isTrashed()) continue; var m = String(x.getMimeType() || ''); if (!/^image\//.test(m)) continue; out.push({ id: x.getId(), name: String(x.getName() || ''), mime: m, size: x.getSize(), url: String(x.getUrl ? x.getUrl() : '') /* door-38: Drive's own link */ }); }
  out.sort(function (a, c) { return a.name < c.name ? -1 : a.name > c.name ? 1 : 0; }); return { ok: true, version: SCRIPT_VERSION, folder: f.getId(), files: out }; }
function benchPhoto_(b) { var f = benchFolder_(b), x = null; if (!f) return { ok: false, error: 'The bench folder could not be opened.' };
  try { x = DriveApp.getFileById(String(b.id || '')); } catch (e) { x = null; } if (!x || x.isTrashed() || !photoInRoot_(x, f.getId())) return { ok: false, error: 'That picture is not in the bench folder.' };
  // door-37 (no. 351): HEIC (iPhone camera originals) and pictures over 4 MB come as Drive's own JPEG preview at the page's 'Scan max px'
  var m = String(x.getMimeType() || '').toLowerCase(), plain = ['image/jpeg', 'image/png', 'image/webp'].indexOf(m) >= 0, big = x.getSize() > PHOTO_MAX_;
  if (!plain || big) { var px = Math.max(320, Math.min(4000, Number(b.px) || 2048)), pv = drivePreview_(x.getId(), px);
    if (pv) return { ok: true, id: x.getId(), name: String(x.getName() || ''), mime: pv.mime, data: Utilities.base64Encode(pv.bytes), preview: true, from: m };
    if (big) return { ok: false, error: 'That picture is too large (4 MB at most) and Drive has no preview of it.' } }
  var bl = x.getBlob(); return { ok: true, id: x.getId(), name: String(x.getName() || ''), mime: String(bl.getContentType() || x.getMimeType()), data: Utilities.base64Encode(bl.getBytes()) }; }
// door-37: Drive's preview of a file as a picture at px (Drive makes one for HEIC too); the script's own sign-in; null = none (the page then tries)
function drivePreview_(id, px) { try { var h = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
    var r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(id) + '?fields=thumbnailLink&supportsAllDrives=true', { headers: h, muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null; var l = String((JSON.parse(r.getContentText()) || {}).thumbnailLink || ''); if (!l) return null;
    var t = UrlFetchApp.fetch(l.replace(/=s\d+$/, '') + '=s' + px, { headers: h, muteHttpExceptions: true }); if (t.getResponseCode() !== 200) return null;
    var bl = t.getBlob(), by = bl.getBytes(), mt = String(bl.getContentType() || 'image/jpeg').toLowerCase().split(';')[0]; if (!by || !by.length || by.length > PHOTO_MAX_ || !/^image\//.test(mt)) return null; return { mime: mt, bytes: by }; } catch (e) { return null; } }
function benchSave_(b) { var rows = Array.isArray(b.rows) ? b.rows.slice(0, BENCH_MAX_) : []; if (!rows.length) return out_({ ok: false, error: 'Nothing to save.' });
  var lock = LockService.getScriptLock(); try { lock.waitLock(15000); } catch (e) { return out_({ ok: false, error: 'busy, try again' }); }
  try { var ss = book_(), sh = ss.getSheetByName(BENCH_TAB_); if (!sh) { sh = ss.insertSheet(BENCH_TAB_); sh.getRange(1, 1, 1, BENCH_COLS_.length).setValues([BENCH_COLS_]); }
    // door-37: by the tab's own header; a missing column (a door-36 tab) is added at the end, so old rows keep their places
    var lc = Math.max(1, sh.getLastColumn()), head = sh.getRange(1, 1, 1, lc).getValues()[0].map(function (x) { return String(x).trim(); }), add = BENCH_COLS_.filter(function (c) { return head.indexOf(c) < 0; });
    if (add.length) { sh.getRange(1, head.length + 1, 1, add.length).setValues([add]); head = head.concat(add); }
    var vals = rows.map(function (r) { return head.map(function (c) { var v = r && BENCH_COLS_.indexOf(c) >= 0 && r[c] != null ? r[c] : ''; v = String(v); return v.length > 45000 ? v.slice(0, 45000) : v; }); });
    sh.getRange(sh.getLastRow() + 1, 1, vals.length, head.length).setValues(vals); return out_({ ok: true, version: SCRIPT_VERSION, saved: vals.length }); }
  finally { lock.releaseLock(); } }

// =====================================================================================================================================
// door-48 (Smart PMI Prompts no. 366, Danny 2026-12-18: 'speed AND accuracy', is the second tag read worth it): THE SERVER BENCH.
// Run benchServerStart from this editor (function list > benchServerStart > Run; approve the one permission question: the timer). A timer
// then runs benchServerStep every minute in Google's cloud, up to 2 side by side, each for about 4 minutes: it takes the next photos of the
// Drive folder in Settings 'Bench server folder' and reads each one with THIS door's own reader (actionAi_: the same prompt, schema, model and
// fallback as a field scan): the FIRST read, and for a data tag the SECOND row-by-row read, each timed. One raw row per photo goes to the tab
// 'App reader raw' of the spreadsheet in Settings 'Bench server sheet' (NOT this door's sheet), with the photo's own facts from Drive (date
// taken, GPS, camera; no AI read). The request (labels, tag words, model: exactly what the page sends) is read from that spreadsheet's tab
// 'App reader setup' (B1 = the request JSON, B2 = the run's name, B3 = only these file ids, blank = all; B4 = this bench's status line).
// It stops by itself when every photo is read, at Settings 'Bench server max reads' (800), after 6 failures in a row, or by benchServerStop.
// These reads are NOT counted on anyone's daily AI reads. Nothing of this can be started by a request to the door (no op): only from the editor.
// A blank 'Bench server folder' or 'Bench server sheet' = it does nothing. This door's own sheet is never written by the bench.
// TIME: a home Google account may run timers for 90 minutes a day in all, so only the first BSRV_TIMED_ (24) photos are read one after another with
// each read timed ('Seconds 1' / 'Seconds 2'); the rest go BSRV_BATCH_ (6) at a time side by side (UrlFetchApp.fetchAll: the same requests, the same
// answers; 'Timing' then holds the batch's seconds, an upper bound per photo). About 50 minutes of timer time for 300 photos.
// Code-only (run mechanics, Danny OK 2026-12-18): the 1-minute timer, 2 workers, 4 minutes of work per step, 24 timed photos, 6 per batch.
var BSRV_ON_ = false, BSRV_FETCH_ = null, BSRV_RAW_ = 'App reader raw', BSRV_SETUP_ = 'App reader setup', BSRV_WORKERS_ = 2, BSRV_STEP_MS_ = 240000, BSRV_CLAIM_MS_ = 420000, BSRV_FAILS_ = 12, BSRV_MAX_FILES_ = 2000, BSRV_TIMED_ = 24, BSRV_BATCH_ = 6;
var BSRV_COLS_ = ['Run', 'File ID', 'File name', 'Read at', 'Status', 'Error', 'Kind', 'Model 1', 'Seconds 1', 'Model 2', 'Seconds 2', 'Timing', 'Answer 1', 'Answer 2', 'Picture', 'Date taken', 'GPS latitude', 'GPS longitude', 'GPS altitude', 'Camera make', 'Camera model', 'Drive created', 'Door'];
function bsrvCfg_() { var bk = book_(), g = function (k) { try { return String(settingOf_(bk, k) || '').trim(); } catch (e) { return ''; } }, n = Number(g('Bench server max reads')), px = Number(g('Scan max px'));
  return { folder: g('Bench server folder'), sheet: g('Bench server sheet'), max: isFinite(n) && n >= 1 && n <= 5000 ? Math.floor(n) : 800, px: isFinite(px) && px >= 320 && px <= 4000 ? Math.floor(px) : 2048 }; }
function bsrvBook_(cfg) { if (!/^[A-Za-z0-9_-]{20,}$/.test(cfg.sheet)) return null; try { return SpreadsheetApp.openById(cfg.sheet); } catch (e) { return null; } }
function bsrvSetup_(ss) { var sh = ss.getSheetByName(BSRV_SETUP_); if (!sh) return null; var v = sh.getRange(1, 2, 3, 1).getDisplayValues(), req = null; try { req = JSON.parse(String(v[0][0] || '')); } catch (e) { req = null; }
  if (!req || !Array.isArray(req.labels) || !req.labels.length) return null;
  return { sh: sh, req: req, run: String(v[1][0] || '').trim() || 'run1', only: String(v[2][0] || '').split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(function (x) { return /^[A-Za-z0-9_-]{20,}$/.test(x); }) }; }
function bsrvSay_(st, msg) { try { st.sh.getRange(4, 1, 1, 2).setValues([['Status', now_() + ' ' + msg]]); } catch (e) {} try { Logger.log(msg); } catch (e) {} return msg; }
function bsrvRaw_(ss) { var sh = ss.getSheetByName(BSRV_RAW_); if (!sh) { sh = ss.insertSheet(BSRV_RAW_); sh.getRange(1, 1, 1, BSRV_COLS_.length).setValues([BSRV_COLS_]); } return sh; }
function bsrvTriggers_() { var a = []; try { a = ScriptApp.getProjectTriggers().filter(function (t) { return t.getHandlerFunction() === 'benchServerStep'; }); } catch (e) { a = []; } return a; }
function bsrvTimerOff_() { bsrvTriggers_().forEach(function (t) { try { ScriptApp.deleteTrigger(t); } catch (e) {} }); }
function bsrvProp_(k, v) { var pr = PropertiesService.getScriptProperties(); if (v === undefined) { var x = null; try { x = JSON.parse(pr.getProperty(k) || 'null'); } catch (e) { x = null; } return x; } if (v === null) pr.deleteProperty(k); else pr.setProperty(k, JSON.stringify(v)); return v; }
function benchServerStart() { var cfg = bsrvCfg_(); if (!cfg.folder || !cfg.sheet) return bsrvOut_('NOT STARTED: Settings Bench server folder / Bench server sheet are blank.');
  var ss = bsrvBook_(cfg); if (!ss) return bsrvOut_('NOT STARTED: the sheet in Settings Bench server sheet could not be opened.');
  var st = bsrvSetup_(ss); if (!st) return bsrvOut_('NOT STARTED: the tab ' + BSRV_SETUP_ + ' has no request in B1 (the builder writes it).');
  var f = null; try { f = DriveApp.getFolderById(cfg.folder); } catch (e) { f = null; } if (!f) return bsrvOut_('NOT STARTED: the folder in Settings Bench server folder could not be opened.');
  bsrvRaw_(ss); bsrvProp_('bsrv-state', { run: st.run, state: 'running', fails: 0, reads: 0, started: now_() }); bsrvProp_('bsrv-work', {});
  if (!bsrvTriggers_().length) ScriptApp.newTrigger('benchServerStep').timeBased().everyMinutes(1).create();
  return bsrvOut_(bsrvSay_(st, 'STARTED run ' + st.run + ' (door ' + DOOR_NO_ + '): the timer reads the photos by itself; this line shows the progress. To stop: run benchServerStop.')); }
function benchServerStop() { bsrvTimerOff_(); var s0 = bsrvProp_('bsrv-state') || {}; s0.state = 'stopped'; bsrvProp_('bsrv-state', s0); var cfg = bsrvCfg_(), ss = bsrvBook_(cfg), st = ss ? bsrvSetup_(ss) : null; var m = 'STOPPED by benchServerStop. Run benchServerStart to go on where it stopped.'; if (st) bsrvSay_(st, m); return bsrvOut_(m); }
function bsrvMix_(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }
function bsrvOut_(m) { try { Logger.log(m); } catch (e) {} return m; }
// the photos' facts + pictures from Drive (the script's own sign-in), side by side: thumbnail at px (Drive makes one for HEIC too), EXIF as Drive holds it
function bsrvPhotos_(xs, px) { var h = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, num = function (v) { return v == null || v === '' || !isFinite(Number(v)) ? '' : String(v); };
  var all = function (reqs) { try { return UrlFetchApp.fetchAll(reqs); } catch (e) { return reqs.map(function (r) { try { return UrlFetchApp.fetch(r.url, r); } catch (e2) { return null; } }); } };
  var ms = all(xs.map(function (x) { return { url: 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(x.getId()) + '?fields=thumbnailLink,imageMediaMetadata,createdTime&supportsAllDrives=true', headers: h, muteHttpExceptions: true }; }));
  var out = xs.map(function (x, i) { var j = {}; try { if (ms[i] && ms[i].getResponseCode() === 200) j = JSON.parse(ms[i].getContentText()) || {}; } catch (e) { j = {}; } var im = j.imageMediaMetadata || {}, loc = im.location || {};
    return { mime: '', data: '', pic: '', link: String(j.thumbnailLink || ''), meta: { taken: String(im.time || ''), lat: num(loc.latitude), lng: num(loc.longitude), alt: num(loc.altitude), make: String(im.cameraMake || ''), model: String(im.cameraModel || ''), created: String(j.createdTime || '') } }; });
  var want = []; out.forEach(function (o, i) { if (o.link) want.push(i); });
  var ts = want.length ? all(want.map(function (i) { return { url: out[i].link.replace(/=s\d+$/, '') + '=s' + px, headers: h, muteHttpExceptions: true }; })) : [];
  want.forEach(function (i, k) { var o = out[i], t = ts[k]; try { if (t && t.getResponseCode() === 200) { var bl = t.getBlob(), by = bl.getBytes(), mt = String(bl.getContentType() || 'image/jpeg').toLowerCase().split(';')[0]; if (by && by.length && by.length <= PHOTO_MAX_ && /^image\/(jpeg|png|webp)$/.test(mt)) { o.mime = mt; o.data = Utilities.base64Encode(by); o.pic = 'Drive preview ' + px + ' px, ' + by.length + ' bytes'; } } } catch (e) {} });
  out.forEach(function (o, i) { delete o.link; if (o.data) return; var x = xs[i]; try { var m = String(x.getMimeType() || '').toLowerCase(); if (['image/jpeg', 'image/png', 'image/webp'].indexOf(m) >= 0 && x.getSize() <= PHOTO_MAX_) { var b2 = x.getBlob(); o.mime = m; o.data = Utilities.base64Encode(b2.getBytes()); o.pic = 'original file, ' + x.getSize() + ' bytes'; } } catch (e) {} });
  return out; }
// several reads at once: each body goes through actionAi_ TWICE: once to build its request (BSRV_FETCH_ takes it instead of sending), then, after
// UrlFetchApp.fetchAll has sent them side by side, once more with its own answer handed back, so the reader's parsing / fallback code is the live one
function bsrvAsk_(bodies) { var reqs = [], pre = {}, cl = function (b) { return bsrvMix_({}, b); };
  try { bodies.forEach(function (b, i) { BSRV_FETCH_ = function (u, o) { reqs.push({ i: i, u: u, o: o }); throw new Error('BSRV_COLLECT'); }; var r = actionAi_(cl(b)); if (!(r && !r.ok && r.error === 'BSRV_COLLECT')) pre[i] = r; }); } finally { BSRV_FETCH_ = null; }
  var resp = null; try { resp = UrlFetchApp.fetchAll(reqs.map(function (x) { return bsrvMix_({ url: x.u }, x.o); })); } catch (e) { resp = null; }
  var by = {}; if (resp) reqs.forEach(function (x, k) { by[x.i] = resp[k]; });
  try { return bodies.map(function (b, i) { if (pre[i]) return pre[i]; var used = false; BSRV_FETCH_ = by[i] ? function (u, o) { if (!used) { used = true; return by[i]; } return UrlFetchApp.fetch(u, o); } : null; return actionAi_(cl(b)); }); } finally { BSRV_FETCH_ = null; } }
// the photos of one batch (1 = timed, one after another): first read, an empty one once more (as the page), then the second read of every tag
// door-50 (proof 1.39.0, no. 371): the ID-only second read of a tag (Settings 'Scan tag second read' = ids): a short answer, the same rows shape as the row-by-row read
var AI_IDS_PROMPT_ = 'The image is a photo of an equipment data tag or nameplate. Read ONLY the identification numbers of the unit: its MODEL number, its PRODUCT number (PROD, PRODUCT NO, P/N or CATALOG number, only when the tag prints one) and its SERIAL number. Write each on its own line as the label printed on the tag, then a colon, then the number (for example  MODEL: 24ACC636A300  and  SERIAL: 2718E15122). Read every character from the picture one at a time, in order, exactly as it is printed: never add, drop or repeat a character, never run on into the next field, keep printed dashes. Zero and the letter O, 5 and S, 1 and I, 8 and B, 6 and G, 2 and Z look alike: look at the shape of each one and copy what is printed; never change a character because of a rule. A number you cannot read clearly: write the label, the colon, then a single ? in place of the number (never guess). Give no other rows, no ratings, no words of your own. If none of these numbers is readable, reply with the single word UNREADABLE.';
function bsrvReadMany_(xs, st, cfg) { var q = st.req, timed = xs.length === 1, rows = [], bodies = [], at = [];
  var phs = bsrvPhotos_(xs, cfg.px);
  xs.forEach(function (x, xi) { var ph = phs[xi], m = ph.meta, row = { 'Run': st.run, 'File ID': x.getId(), 'File name': String(x.getName() || ''), 'Picture': ph.pic, 'Date taken': m.taken, 'GPS latitude': m.lat, 'GPS longitude': m.lng, 'GPS altitude': m.alt, 'Camera make': m.make, 'Camera model': m.model, 'Drive created': m.created, 'Door': SCRIPT_VERSION, reads: 0, ph: ph };
    rows.push(row); if (!ph.data) { row['Status'] = 'failed'; row['Error'] = 'Drive gave no picture this door can send (no preview, or over 4 MB).'; return; }
    at.push(row); bodies.push({ mode: 'photo', mime: ph.mime, data: ph.data, labels: q.labels, hint: '', kind: '', fmt: 'json2', model: String(q.model || ''), words: Array.isArray(q.words) ? q.words : [], techKey: 'bench-server' }); });
  var ask = function (bs) { return bs.length === 1 ? [actionAi_(bsrvMix_({}, bs[0]))] : bsrvAsk_(bs); }, secs = function (t) { return String(Math.round((Date.now() - t) / 100) / 10); };
  BSRV_ON_ = true;
  try { var t0 = Date.now(), a = bodies.length ? ask(bodies) : []; at.forEach(function (r) { r.reads++; });
    var again = []; a.forEach(function (x, i) { if (x && x.ok && Array.isArray(x.items) && !x.items.length && !String(x.reason || '').trim()) again.push(i); });
    if (again.length) { var a1 = ask(again.map(function (i) { return bodies[i]; })); again.forEach(function (i, k) { at[i].reads++; if (a1[k] && a1[k].ok) a[i] = a1[k]; }); }
    var s1 = secs(t0), tags = [];
    at.forEach(function (row, i) { var x = a[i]; if (timed) row['Seconds 1'] = s1;
      if (!x || !x.ok) { row['Status'] = 'failed'; row['Error'] = String((x && x.error) || 'no answer').slice(0, 500); return; }
      row['Kind'] = String(x.kind || ''); row['Model 1'] = String(x.model || ''); row['Answer 1'] = JSON.stringify({ kind: x.kind || '', unit: x.unit || '', legible: x.legible || '', reason: x.reason || '', lines: x.items || [], text: Array.isArray(x.items) ? undefined : String(x.text || '') }).slice(0, 45000);
      row['Status'] = Array.isArray(x.items) && !x.items.length ? 'empty' : 'read'; if (x.kind === 'tag' && (x.items || []).length) tags.push(i); });
    var t1 = Date.now(), r2 = tags.length ? ask(tags.map(function (i) { return { mode: 'photo', rows: true, ids: String(q.second || '') === 'ids' /* door-50: the request's "second": "ids" */, mime: at[i].ph.mime, data: at[i].ph.data, model: String(q.model || ''), techKey: 'bench-server' }; })) : [], s2 = secs(t1);
    tags.forEach(function (i, k) { var row = at[i], y = r2[k]; row.reads++; if (timed) row['Seconds 2'] = s2; row['Model 2'] = String((y && y.model) || '');
      if (y && y.ok && Array.isArray(y.rows)) row['Answer 2'] = JSON.stringify(y.rows).slice(0, 45000); else row['Error'] = 'second read: ' + String((y && y.error) || 'no answer').slice(0, 300); });
    at.forEach(function (row) { row['Timing'] = timed ? 'timed alone' : 'batch of ' + at.length + ': read 1 ' + s1 + ' s' + (tags.length ? ', read 2 (' + tags.length + ' tags) ' + s2 + ' s' : ''); });
  } catch (e) { at.forEach(function (row) { if (!row['Status']) { row['Status'] = 'failed'; row['Error'] = String(e && e.message || e).slice(0, 500); } }); } finally { BSRV_ON_ = false; BSRV_FETCH_ = null; }
  rows.forEach(function (r) { delete r.ph; }); return rows; }
function benchServerStep() { var t0 = Date.now(), me = Utilities.getUuid().slice(0, 8), cfg = bsrvCfg_(), s0 = bsrvProp_('bsrv-state');
  if (!s0 || s0.state !== 'running') { bsrvTimerOff_(); return 'not running'; }
  if (!cfg.folder || !cfg.sheet) { bsrvTimerOff_(); return 'off'; }
  var ss = bsrvBook_(cfg), st = ss ? bsrvSetup_(ss) : null, folder = null; try { folder = DriveApp.getFolderById(cfg.folder); } catch (e) { folder = null; }
  if (!st || !folder) { bsrvTimerOff_(); return 'no setup'; }
  var raw = bsrvRaw_(ss), lock = LockService.getScriptLock(), with_ = function (fn) { try { lock.waitLock(20000); } catch (e) { return null; } try { return fn(); } finally { try { lock.releaseLock(); } catch (e) {} } };
  // the photos of the folder (or only the listed ids), in name order so every worker sees the same list
  var files = [], it = folder.getFiles(); while (it.hasNext() && files.length < BSRV_MAX_FILES_) { var x = it.next(); if (x.isTrashed() || !/^image\//.test(String(x.getMimeType() || ''))) continue; if (st.only.length && st.only.indexOf(x.getId()) < 0) continue; files.push(x); }
  files = files.map(function (x) { return { x: x, n: String(x.getName() || ''), id: x.getId() }; }).sort(function (a, b) { return a.n < b.n ? -1 : a.n > b.n ? 1 : (a.id < b.id ? -1 : 1); }).map(function (o) { return o.x; });
  var doneOf = function () { var lr = raw.getLastRow(), d = {}, fl = {}; if (lr > 1) raw.getRange(2, 1, lr - 1, 5).getDisplayValues().forEach(function (r) { if (String(r[0]).trim() !== st.run) return; var id = String(r[1]).trim(); if (String(r[4]).trim().toLowerCase() === 'failed') fl[id] = (fl[id] || 0) + 1; else d[id] = 1; }); return { d: d, fl: fl, dn: Object.keys(d).length }; };
  // a seat: at most BSRV_WORKERS_ steps work at once
  var seat = with_(function () { var w = bsrvProp_('bsrv-work') || {}, now = Date.now(); Object.keys(w).forEach(function (k) { if (k.indexOf('w:') === 0 && now - Number(w[k]) > BSRV_CLAIM_MS_) delete w[k]; if (k.indexOf('f:') === 0 && now - Number(w[k]) > BSRV_CLAIM_MS_) delete w[k]; });
    if (Object.keys(w).filter(function (k) { return k.indexOf('w:') === 0; }).length >= BSRV_WORKERS_) return false; w['w:' + me] = now; bsrvProp_('bsrv-work', w); return true; });
  if (!seat) return 'busy';
  var n = 0, end = '';
  try { while (Date.now() - t0 < BSRV_STEP_MS_) {
      var pick = with_(function () { var s1 = bsrvProp_('bsrv-state') || {}; if (s1.state !== 'running') return { stop: 'stopped' }; if (Number(s1.reads || 0) >= cfg.max) return { stop: 'the read cap of Settings Bench server max reads (' + cfg.max + ') is reached' };
        if (Number(s1.fails || 0) >= BSRV_FAILS_) return { stop: BSRV_FAILS_ + ' photos failed in a row (see the Error column)' };
        var dn = doneOf(), w = bsrvProp_('bsrv-work') || {}, left = files.filter(function (f) { return !dn.d[f.getId()] && (dn.fl[f.getId()] || 0) < 2; }), free = left.filter(function (f) { return !w['f:' + f.getId()]; });
        if (!left.length) return { stop: 'DONE', done: Object.keys(dn.d).length }; if (!free.length) return { wait: true };
        var nd = Object.keys(dn.d).length + Object.keys(w).filter(function (k) { return k.indexOf('f:') === 0; }).length, take = free.slice(0, nd < BSRV_TIMED_ ? 1 : BSRV_BATCH_);   /* the first BSRV_TIMED_ photos one by one (timed), then batches */
        take.forEach(function (f) { w['f:' + f.getId()] = Date.now(); }); bsrvProp_('bsrv-work', w); return { fs: take, left: left.length, done: Object.keys(dn.d).length }; });
      if (!pick || pick.wait) break; if (pick.stop) { end = pick.stop; break; }
      var rws = bsrvReadMany_(pick.fs, st, cfg), nowS = now_();
      with_(function () { var vals = rws.map(function (row) { row['Read at'] = nowS; return BSRV_COLS_.map(function (c) { return row[c] == null ? '' : String(row[c]); }); }); raw.getRange(raw.getLastRow() + 1, 1, vals.length, BSRV_COLS_.length).setValues(vals);
        var s2 = bsrvProp_('bsrv-state') || {}; rws.forEach(function (row) { s2.reads = Number(s2.reads || 0) + row.reads; s2.fails = row['Status'] === 'failed' ? Number(s2.fails || 0) + 1 : 0; }); bsrvProp_('bsrv-state', s2);
        var w = bsrvProp_('bsrv-work') || {}; pick.fs.forEach(function (f) { delete w['f:' + f.getId()]; }); bsrvProp_('bsrv-work', w);
        bsrvSay_(st, 'RUNNING run ' + st.run + ': ' + doneOf().dn + ' of ' + files.length + ' photos done, ' + s2.reads + ' reads so far.'); });
      n += rws.length; }
  } finally { with_(function () { var w = bsrvProp_('bsrv-work') || {}; delete w['w:' + me]; bsrvProp_('bsrv-work', w); }); }
  if (end) { with_(function () { var s3 = bsrvProp_('bsrv-state') || {}; if (s3.state === 'running') { s3.state = end === 'DONE' ? 'done' : 'stopped'; bsrvProp_('bsrv-state', s3); bsrvTimerOff_();
        var dn = doneOf(); bsrvSay_(st, (end === 'DONE' ? 'DONE run ' + st.run + ': ' + Object.keys(dn.d).length + ' of ' + files.length + ' photos read, ' + Object.keys(dn.fl).filter(function (k) { return !dn.d[k]; }).length + ' failed, ' + Number(s3.reads || 0) + ' reads. The timer is off.' : 'STOPPED run ' + st.run + ': ' + end + '. The timer is off. benchServerStart goes on where it stopped.')); } }); }
  return 'step ' + n + (end ? ' ' + end : ''); }

// =====================================================================================================================================
// door-31 (Prompts no. 266, Task no. 265 Round 1): PARITY MIGRATION. Run from the Apps Script editor (Run menu) of the door whose sheet
// should change: migrateParityDry() first (writes ONLY the tab 'Parity report': every row it would add / change / delete), then
// migrateParity(). It brings the main app's (01.12.00) missing Entry boxes, the 5 calculated readings, the main app's comment lists, the
// number wheels and Hard min / max onto the sheet, and removes the 'Long test' page. Your own values win: a wheel, a Hard min / max or a
// template cell you set is never changed. Before it changes a tab it copies it ('undo door-31 <Tab>'). Visits: new columns at the END only.
// A second run changes nothing. It never touches Tweaks, Settings, Places, Equipment or any call row.
// =====================================================================================================================================
var PAR_TAB_ = 'Parity report', PAR_UNDO_ = 'undo door-31 ', PAR_NOTE_ = 'door-31 parity (main app 01.12.00)';
var PAR_LIQ_WHEEL_ = '100..450 step 5 start 300', PAR_OUT_WHEEL_ = 'Resolved, Return visit needed, Parts on order, Quote sent';
// [Field Id, Name, Kind, Unit, Hard min, Hard max, Scope, Templates section, Calc, Aliases, Everything group, more columns]
var PAR_FIELDS_ = [
  ['f:startup', 'Run Before Readings', 'comment', '', '', '', 'visit', 'Startup & Refrigerant', '', 'Run before readings, Startup', 'Readings and checks'],
  ['f:targetSH', 'Target Superheat', 'number', '°F', 0, 40, 'visit', 'Startup & Refrigerant', '', 'Target SH, TSH', 'Readings and checks', { 'History view': 'readings' }],
  ['f:targetSC', 'Target Subcooling', 'number', '°F', 0, 30, 'visit', 'Startup & Refrigerant', '', 'Target SC, TSC', 'Readings and checks', { 'History view': 'readings' }],
  ['f:scFinding', 'Subcooling Finding', 'comment', '', '', '', 'visit', 'Startup & Refrigerant', '', 'SC finding', 'Readings and checks'],
  ['f:indoorSuctionLine', 'Indoor suction line temp', 'number', '°F', 0, 90, 'visit', 'Startup & Refrigerant', '', 'Indoor Suction Line Temperature, Indoor SLT', 'Readings and checks', { 'History view': 'readings' }],
  ['f:indoorSH', 'Indoor Superheat', 'calculated', '°F', '', '', 'visit', 'Startup & Refrigerant', 'indoorSH: f:indoorSuctionLine, f:vaporSat', 'Indoor SH', 'Readings and checks', { 'History view': 'readings' }],
  ['f:indoorLiquidLine', 'Indoor liquid line temp', 'number', '°F', 40, 150, 'visit', 'Startup & Refrigerant', '', 'Indoor LLT', 'Readings and checks', { 'History view': 'readings' }],
  ['f:indoorSC', 'Indoor Subcooling', 'calculated', '°F', '', '', 'visit', 'Startup & Refrigerant', 'indoorSC: f:liquidSat, f:indoorLiquidLine', 'Indoor SC', 'Readings and checks', { 'History view': 'readings' }],
  ['f:evapTD', 'Evap TD', 'calculated', '°F', '', '', 'visit', 'Startup & Refrigerant', 'evapTD: f:returnDB, f:vaporSat', 'Evaporator TD', 'Readings and checks', { 'History view': 'readings' }],
  ['f:condenserTD', 'Condenser TD', 'calculated', '°F', '', '', 'visit', 'Startup & Refrigerant', 'condenserTD: f:liquidSat, f:outdoorAmbient', 'Cond TD', 'Readings and checks', { 'History view': 'readings' }],
  ['f:returnEnthalpy', 'Return Enthalpy', 'number', 'Btu/lb', 0, 60, 'visit', 'Airside', '', 'Return enthalpy', 'Readings and checks', { 'History view': 'readings' }],
  ['f:supplyEnthalpy', 'Supply Enthalpy', 'number', 'Btu/lb', 0, 60, 'visit', 'Airside', '', 'Supply enthalpy', 'Readings and checks', { 'History view': 'readings' }],
  ['f:deltaDP', 'Delta Dew Point', 'calculated', '°F', '', '', 'visit', 'Airside', 'deltaDP: f:returnDP, f:supplyDP', 'Delta DP', 'Readings and checks', { 'History view': 'readings' }],
  ['f:staticPressure', 'Static Pressure', 'number', 'in. WC', 0, 5, 'visit', 'Airside', '', 'Delta P, Total static, TESP', 'Readings and checks', { 'History view': 'readings' }],
  ['f:airflow', 'Airflow', 'number', 'CFM', 0, 10000, 'visit', 'Airside', '', 'CFM', 'Readings and checks', { 'History view': 'readings' }],
  ['f:capacity', 'Capacity', 'number', 'BTU/h', 0, 250000, 'visit', 'Airside', '', 'BTUH', 'Readings and checks', { 'History view': 'readings' }],
  ['f:splitFinding', 'ΔT Finding', 'comment', '', '', '', 'visit', 'Airside', '', 'Delta T Finding', 'Readings and checks'],
  ['f:indoorBlowerAmps', 'Indoor Blower Amps', 'number', 'A', 0, 60, 'visit', 'Electrical', '', 'Blower amps, IDF amps', 'Readings and checks',
    { 'Equipment': 'Indoor 1', 'Pre-fill': 'spec', 'Save to': 'Equipment.IDF FLA', 'Compare as': 'rating', 'History view': 'readings', 'Compare tolerance': 0.5 }],
  ['f:lineVoltage', 'Line Voltage', 'number', 'V', 0, 600, 'visit', 'Electrical', '', 'Line V, Supply voltage', 'Readings and checks', { 'History view': 'readings' }],
  ['f:condenser', 'Condenser condition', 'comment', '', '', '', 'visit', 'Condition & Departure', '', '', 'Readings and checks'],
  ['f:departure', 'Departure', 'comment', '', '', '', 'visit', 'Condition & Departure', '', '', 'Readings and checks'],
  ['f:reportedBy', 'Reported by', 'text', '', '', '', 'call', 'Job details', '', '', 'Job'],
  ['f:serviceArea', 'Service area', 'text', '', '', '', 'visit', 'Job details', '', 'Serves, Area served', 'Customer and place'],
  ['f:indoor2Mfg', 'Furnace Mfg date', 'text', '', '', '', 'system', 'Job details', '', '', 'Equipment',
    { 'Equipment': 'Indoor 2', 'Pre-fill': 'yes', 'File check': 'alert', 'Save to': 'Equipment.Mfg date', 'Compare as': 'mfg date', 'History view': 'specs' }]
];
// [Items Id, Field Id, after (Items Id), looks like (Items Id), Input style, Wheel, section if 'after' is missing]
var PAR_BOXES_ = [
  ['job.woNumber', 'f:woNumber', 'job.callType', 'job.site', '', '', 'Job details'],
  ['job.reportedBy', 'f:reportedBy', 'job.problem', 'job.site', '', '', 'Job details'],
  ['job.serviceArea', 'f:serviceArea', 'job.system', 'job.site', '', '', 'Job details'],
  ['job.agreement', 'f:agreement', 'job.unit', 'job.site', '', '', 'Job details'],
  ['eq.outdoorLocation', 'f:outdoorLocation', 'eq.outdoorMfg', 'eq.outdoorMfg', '', '', 'Job details'],
  ['eq.indoor2Mfg', 'f:indoor2Mfg', 'eq.indoor2serial', 'eq.outdoorMfg', '', '', 'Job details'],
  ['rd.startup', 'f:startup', 'rd.title', 'insp.coil', '', '', 'Startup & Refrigerant'],
  ['rd.refrigerant', 'f:refrigerant', 'rd.outdoorAmbient', 'eq.outdoorMfg', 'both', 'R-410A, R-22, R-454B, R-32', 'Startup & Refrigerant'],
  ['rd.metering', 'f:metering', 'rd.refrigerant', 'eq.outdoorMfg', 'both', 'TXV, Piston, Electronic expansion valve', 'Startup & Refrigerant'],
  ['rd.targetSH', 'f:targetSH', 'rd.superheat', 'rd.suctionLine', 'type', '', 'Startup & Refrigerant'],
  ['rd.targetSC', 'f:targetSC', 'rd.subcooling', 'rd.suctionLine', 'type', '', 'Startup & Refrigerant'],
  ['rd.scFinding', 'f:scFinding', 'rd.targetSC', 'insp.coil', '', '', 'Startup & Refrigerant'],
  ['rd.indoorSuctionLine', 'f:indoorSuctionLine', 'rd.scFinding', 'rd.suctionLine', 'both', '0..90 step 1 start 50', 'Startup & Refrigerant'],
  ['rd.indoorSH', 'f:indoorSH', 'rd.indoorSuctionLine', 'rd.superheat', '', '', 'Startup & Refrigerant'],
  ['rd.indoorLiquidLine', 'f:indoorLiquidLine', 'rd.indoorSH', 'rd.suctionLine', 'both', '40..150 step 1 start 85', 'Startup & Refrigerant'],
  ['rd.indoorSC', 'f:indoorSC', 'rd.indoorLiquidLine', 'rd.superheat', '', '', 'Startup & Refrigerant'],
  ['rd.evapTD', 'f:evapTD', 'rd.approach', 'rd.superheat', '', '', 'Startup & Refrigerant'],
  ['rd.condenserTD', 'f:condenserTD', 'rd.evapTD', 'rd.superheat', '', '', 'Startup & Refrigerant'],
  ['air.returnEnthalpy', 'f:returnEnthalpy', 'air.returnDP', 'rd.suctionLine', 'type', '', 'Airside'],
  ['air.supplyEnthalpy', 'f:supplyEnthalpy', 'air.supplyDP', 'rd.suctionLine', 'type', '', 'Airside'],
  ['air.deltaDP', 'f:deltaDP', 'rd.deltaT', 'rd.superheat', '', '', 'Airside'],
  ['air.static', 'f:staticPressure', 'air.deltaDP', 'rd.suctionLine', 'type', '', 'Airside'],
  ['air.airflow', 'f:airflow', 'air.static', 'rd.suctionLine', 'type', '', 'Airside'],
  ['air.capacity', 'f:capacity', 'air.airflow', 'rd.suctionLine', 'type', '', 'Airside'],
  ['air.splitFinding', 'f:splitFinding', 'air.capacity', 'insp.coil', '', '', 'Airside'],
  ['el.blowerAmps', 'f:indoorBlowerAmps', 'el.ofm', 'el.ofm', '', '', 'Electrical'],
  ['el.lineVoltage', 'f:lineVoltage', 'el.blowerAmps', 'rd.suctionLine', 'type', '', 'Electrical'],
  ['cd.condenser', 'f:condenser', 'cd.title', 'insp.coil', '', '', 'Condition & Departure'],
  ['cd.departure', 'f:departure', 'cd.condenser', 'insp.coil', '', '', 'Condition & Departure']
];
// the main app's number wheels (Min..Max, Start at), on a box that is still typed with no Wheel of its own
var PAR_WHEELS_ = { 'f:outdoorAmbient': '0..130 step 1 start 85', 'f:vaporSat': '0..80 step 1 start 40', 'f:liquidSat': '60..160 step 1 start 100', 'f:suctionLine': '0..90 step 1 start 50',
  'f:liquidLine': '40..150 step 1 start 85', 'f:returnDB': '50..95 step 1 start 75', 'f:returnWB': '40..80 step 1 start 63', 'f:returnRH': '20..90 step 1 start 55', 'f:returnDP': '30..75 step 1 start 58',
  'f:supplyDB': '40..80 step 1 start 55', 'f:supplyWB': '38..70 step 1 start 50', 'f:supplyRH': '50..100 step 1 start 85', 'f:supplyDP': '35..65 step 1 start 49' };
// the main app's Min / Max, on a field whose Hard min AND Hard max are both blank
var PAR_LIMITS_ = { 'f:suctionPressure': [0, 300], 'f:dischargePressure': [0, 600], 'f:outdoorAmbient': [0, 130], 'f:vaporSat': [0, 80], 'f:liquidSat': [60, 160], 'f:suctionLine': [0, 90],
  'f:liquidLine': [40, 150], 'f:returnDB': [50, 95], 'f:returnWB': [40, 80], 'f:returnRH': [20, 90], 'f:returnDP': [30, 75], 'f:supplyDB': [40, 80], 'f:supplyWB': [38, 70], 'f:supplyRH': [50, 100], 'f:supplyDP': [35, 65] };
// the main app's Comments tab (Smart PMI, 01.12.00), word for word, by the container's Field Id (the column takes that field's Name)
var PAR_SHARED_ = ['Discussed findings with the customer.', 'Customer opted to leave as is for the time being.', 'Customer approved.'];
var PAR_COMMENTS_ = [
  ['Inspection', 'f:filterStatus', ['OK.', 'Needs replacement.', 'Replaced.', 'No replacement filters available on site.', 'Customer will handle replacement.', 'Dirty.', 'No filter present.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:inspCoil', ['OK.', 'Minor buildup.', 'Dirty', 'Cleaning recommended.', 'Cleaned.', 'Not readily accessible.', 'Not inspected.', 'Slight buildup present.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:inspBlower', ['OK.', 'Minor build-up.', 'Dirty', 'Cleaning recommended.', 'Cleaned.', 'Not readily accessible.', 'Not inspected.', 'Spinning freely.', 'Slight build-up on wheel.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:inspDrain', ['Inspected and cleaned.', 'Cleared.', 'Standing water found.', 'Condition requires attention.', 'Layer of gelatinous slime along bottom of pan.', 'Cleared with shop vac.', 'Pitched Incorrectly', 'Ok.',
    'Layer of slime beginning to form on bottom of primary pan. Suggested customer refrain from adding vinegar until next visit to see if that helps drain issues.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:drainLine', ['Cleared and flushed.', 'Draining properly.', 'Blockage found.', 'Drain treatment added.', 'Cleared with shop vac while flushing with water until flowing clear.',
    'Flushed water from inside while Shop-Vac attached outside until flowing clear; used guzzler to break blockage.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:panTabs', ['Added pan tabs.', 'Not added.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:primaryFloat', ['Verified operational.', 'Not operational.', 'Not tested.', 'Not present.', 'Not operational. Customer opted to leave as is for the time being.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:auxFloat', ['Verified operational.', 'Not operational.', 'Not tested.', 'Not present.'].concat(PAR_SHARED_)],
  ['Inspection', 'f:remeHalo', ['Verified indicator light on.', 'Indicator light off.', 'Not inspected.', 'Customer approved.']],
  ['Inspection', 'f:uvLight', ['Verified operational.', 'Verified indicator light on.', 'Not operational.', 'Not inspected.', 'Customer approved.']],
  ['Inspection', 'f:heatMode', ['Verified operational.', 'Not operational.', 'Not tested.', 'Customer approved.']],
  ['Startup & Refrigerant', 'f:startup', ['Turned system to cool and allowed to run for 15 minutes before recording temperatures and pressures.', 'Started system and allowed to run for 15 minutes before recording pressures and temperatures.',
    'Started system and allowed to run for 10 minutes before recording pressures and temperatures.']],
  ['Startup & Refrigerant', 'f:scFinding', ['Within range.', 'Above target range.', 'Below target range.']],
  ['Airside', 'f:splitFinding', ['Within range based on return RH.']],
  ['Condition & Departure', 'f:condenser', ['OK.', 'Minor rust and corrosion, typical for age and location.', 'Rust and corrosion typical for age and location, but system cooling well upon departure.', 'OK, minor rust and corrosion, typical for age and location.']],
  ['Condition & Departure', 'f:departure', ['System cooling and condensate draining well upon departure.', 'System cooling upon departure.']],
  ['Condition & Departure', 'f:outcome', ['Resolved.', 'Resolved, monitor.', 'Partly resolved.', 'Return visit needed.', 'Parts on order.', 'Waiting for approval or quote.', 'Customer declined repair.', 'Could not diagnose.', 'Referred or handed off.']]
];
// door-33 (Task no. 272 #2): every migration under the script lock, so it never writes at the same moment as a save from a phone
function parLocked_(fn) { var lock = LockService.getScriptLock(); try { lock.waitLock(30000); } catch (e) { return 'busy: a save is running, try again in a minute'; }
  try { return fn(); } finally { try { lock.releaseLock(); } catch (e) {} } }
function migrateParityDry() { var r = parLocked_(function () { return parity_(true); }); Logger.log(r); return r; }
function migrateParity() { var r = parLocked_(function () { return parity_(false); }); Logger.log(r); return r; }
// a whole tab in memory: values + number formats; set() writes a JS number as a number (General), anything else as text (@)
function parGrid_(ss, name) { var sh = ss.getSheetByName(name); if (!sh) return null; var lr = Math.max(sh.getLastRow(), 1), lc = Math.max(sh.getLastColumn(), 1), rg = sh.getRange(1, 1, lr, lc);
  var f = rg.getFormulas ? rg.getFormulas() : null, hasF = !!f && f.some(function (r) { return r.some(function (x) { return String(x || '') !== ''; }); });
  var v = rg.getValues(), fm = rg.getNumberFormats(), head = v[0].map(function (h) { return String(h == null ? '' : h).trim(); });
  var g = { name: name, sh: sh, lr: lr, lc: lc, head: head, rows: v.slice(1).map(function (r) { return r.slice(); }), fmts: fm.slice(1).map(function (r) { return r.slice(); }), formulas: hasF, dirty: false };
  g.col = function (n) { return head.indexOf(n); };
  g.get = function (i, n) { var c = head.indexOf(n); return c < 0 || !g.rows[i] ? '' : String(g.rows[i][c] == null ? '' : g.rows[i][c]).trim(); };
  g.set = function (i, n, x) { var c = head.indexOf(n); if (c < 0) return false; var num = typeof x === 'number'; g.rows[i][c] = num ? x : String(x == null ? '' : x); g.fmts[i][c] = num ? NUM_FMT : '@'; g.dirty = true; return true; };
  g.find = function (n, val) { var c = head.indexOf(n); if (c < 0) return -1; for (var i = 0; i < g.rows.length; i++) if (String(g.rows[i][c] == null ? '' : g.rows[i][c]).trim() === val) return i; return -1; };
  g.blank = function () { return { r: head.map(function () { return ''; }), f: head.map(function () { return '@'; }) }; };
  g.insert = function (at, r, f) { g.rows.splice(at, 0, r); g.fmts.splice(at, 0, f); g.dirty = true; };
  g.remove = function (i) { g.rows.splice(i, 1); g.fmts.splice(i, 1); g.dirty = true; };
  g.used = function () { var n = 0; g.rows.forEach(function (r, i) { if (r.some(function (x) { return String(x == null ? '' : x) !== ''; })) n = i + 1; }); return n; };
  return g; }
function parWrite_(ss, g, stamp, pre) {   // the undo copy first, then the whole tab (shorter = the rest cleared)
  var u = (pre || PAR_UNDO_) + g.name; if (ss.getSheetByName(u)) u += ' ' + stamp; g.sh.copyTo(ss).setName(u);
  var n = g.used(), lc = g.lc, rows = [g.head.slice()].concat(g.rows.slice(0, n)), fm = [g.sh.getRange(1, 1, 1, lc).getNumberFormats()[0]].concat(g.fmts.slice(0, n));
  rows = rows.map(function (r) { r = r.slice(0, lc); while (r.length < lc) r.push(''); return r; }); fm = fm.map(function (r) { r = r.slice(0, lc); while (r.length < lc) r.push('@'); return r; });
  // door-32 (Prompts no. 267, item 1): every TEXT value is written as plain text ('@'); with its old Automatic format Sheets read
  // the Structure 'Cell widths' text '3 7 1' as a date ('3 7 2001'). Numbers keep their format.
  rows.forEach(function (r, i) { r.forEach(function (v, j) { if (typeof v === 'string' && v !== '') fm[i][j] = '@'; }); });
  if (g.sh.getMaxRows && g.sh.insertRowsAfter && g.sh.getMaxRows() < rows.length) g.sh.insertRowsAfter(g.sh.getMaxRows(), rows.length - g.sh.getMaxRows());
  var rg = g.sh.getRange(1, 1, rows.length, lc); rg.setNumberFormats(fm); rg.setValues(rows);
  if (g.lr > rows.length) g.sh.getRange(rows.length + 1, 1, g.lr - rows.length, lc).clearContent();
  if (rows.length > g.lr && g.lr >= 2) { try { var dv = g.sh.getRange(2, 1, 1, lc).getDataValidations ? g.sh.getRange(2, 1, 1, lc).getDataValidations()[0] : null;   // new rows get row 2's drop-downs (pin / show / hide)
    if (dv && dv.some(function (x) { return x; })) g.sh.getRange(g.lr + 1, 1, rows.length - g.lr, lc).setDataValidations(rows.slice(g.lr).map(function () { return dv; })); } catch (e) {} }
  return u; }
function parity_(dry) {
  var ss = book_(), stamp = now_(), out = [], add = function (a, b, c, d) { out.push([a, b, c, d == null ? '' : String(d)]); };
  var F = parGrid_(ss, 'Fields'), I = parGrid_(ss, 'Items'), S = parGrid_(ss, 'Structure'), T = parGrid_(ss, 'Templates'), shV = ss.getSheetByName('Visits');
  if (!F || !I || !S || F.col('Field Id') < 0 || I.col('Id') < 0 || S.col('Line name') < 0) return 'refused: this sheet has no Fields / Items / Structure tabs';
  var bad = [F, I, S, T].filter(function (g) { return g && g.formulas; }).map(function (g) { return g.name; }); if (bad.length) return 'refused: formulas on ' + bad.join(', ') + ' (this migration never rewrites a formula)';
  if (T && T.col('Field Id') < 0) T = null;
  var nf = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase(); };
  var fRow = function (id) { return F.find('Field Id', id); }, iRow = function (id) { return I.find('Id', id); }, sRow = function (line) { return S.find('Line name', line); };
  // ---- 1. the Long test page: its Structure lines, its Items, the Fields / Templates rows only they use; the Tools button
  var testLines = {}; S.rows.forEach(function (r, i) { if (nf(S.get(i, 'Section')) === 'long test' || nf(S.get(i, 'Screen')) === 'test') testLines[S.get(i, 'Line name')] = 1; });
  var gone = {}, keepF = {};
  I.rows.forEach(function (r, i) { var id = I.get(i, 'Id'), fid = I.get(i, 'Field'); if (testLines[I.get(i, 'Line')] || /^test\./.test(id)) { if (fid) gone[fid] = (gone[fid] || 0) + 1; } else if (fid) keepF[fid] = 1; });
  var delF = Object.keys(gone).filter(function (f) { return !keepF[f]; });
  var dl = [], flush = function () { dl.reverse().forEach(function (x) { add.apply(null, x); }); dl = []; };   // listed top to bottom
  for (var i = I.rows.length - 1; i >= 0; i--) { var iid = I.get(i, 'Id'); if (testLines[I.get(i, 'Line')] || /^test\./.test(iid)) { dl.push(['delete row', 'Items', iid, 'Long test page (' + I.get(i, 'Line') + ')']); I.remove(i); } } flush();
  for (i = S.rows.length - 1; i >= 0; i--) if (testLines[S.get(i, 'Line name')]) { dl.push(['delete row', 'Structure', S.get(i, 'Line name'), 'Long test page']); S.remove(i); } flush();
  for (i = F.rows.length - 1; i >= 0; i--) if (delF.indexOf(F.get(i, 'Field Id')) >= 0) { dl.push(['delete row', 'Fields', F.get(i, 'Field Id'), F.get(i, 'Name') + ' (only on the Long test page; its old Visits column stays)']); F.remove(i); } flush();
  if (T) { for (i = T.rows.length - 1; i >= 0; i--) if (delF.indexOf(T.get(i, 'Field Id')) >= 0 || nf(T.get(i, 'Section')) === 'long test') { dl.push(['delete row', 'Templates', T.get(i, 'Field Id'), 'Long test page']); T.remove(i); } flush(); }
  var lt = I.find('Content', 'set-view:test');
  if (lt >= 0) { var tl = I.get(lt, 'Line'), tc = Number(I.get(lt, 'Cell')) || 0, ts = sRow(tl); add('delete row', 'Items', I.get(lt, 'Id'), 'the Tools button "' + I.get(lt, 'Label') + '"'); I.remove(lt);
    I.rows.forEach(function (r, j) { if (I.get(j, 'Line') === tl && Number(I.get(j, 'Cell')) > tc) { I.set(j, 'Cell', Number(I.get(j, 'Cell')) - 1); add('move', 'Items', I.get(j, 'Id'), tl + ' cell ' + (Number(I.get(j, 'Cell')) + 1) + ' -> ' + I.get(j, 'Cell')); } });
    if (ts >= 0) { var nc = Number(S.get(ts, 'Cells')) || 0, w = S.get(ts, 'Cell widths').split(/\s+/).filter(function (x) { return x; });
      if (nc > 1) { S.set(ts, 'Cells', nc - 1); if (w.length === nc) { w.splice(tc - 1, 1); S.set(ts, 'Cell widths', w.join(' ')); } add('change', 'Structure', tl, 'Cells ' + nc + ' -> ' + (nc - 1)); } } }
  // ---- 2. Fields: the missing fields (never one that is there), Outcome as a comment list, Hard min / max where both are blank, PSIG -> psig
  PAR_FIELDS_.forEach(function (x) { if (fRow(x[0]) >= 0) return; var b = F.blank(); F.rows.push(b.r); F.fmts.push(b.f); var k = F.rows.length - 1, more = x[11] || {};
    var put = { 'Field Id': x[0], 'Name': x[1], 'Kind': x[2], 'Unit': x[3], 'Hard min': x[4], 'Hard max': x[5], 'Scope': x[6], 'Calc': x[8], 'Aliases': x[9], 'Everything group': x[10], 'Notes': PAR_NOTE_,
      'Pre-fill': 'no', 'File check': 'none', 'Visits column': x[1], 'In report': 'yes' };
    Object.keys(more).forEach(function (c) { put[c] = more[c]; });
    Object.keys(put).forEach(function (c) { if (put[c] !== '') F.set(k, c, put[c]); });
    add('add field', 'Fields', x[0], x[1] + (x[3] ? ' (' + x[3] + ')' : '') + (x[4] !== '' ? ', ' + x[4] + '..' + x[5] : '') + (x[8] ? ', calculated: ' + x[8] : '')); });
  var oc = fRow('f:outcome'), ocI = I.find('Field', 'f:outcome'), coil = iRow('insp.coil');
  if (oc >= 0 && nf(F.get(oc, 'Kind')) === 'choice' && ocI >= 0 && (I.get(ocI, 'Wheel') === PAR_OUT_WHEEL_ || I.get(ocI, 'Wheel') === '')) {
    F.set(oc, 'Kind', 'comment'); I.set(ocI, 'Input style', ''); I.set(ocI, 'Wheel', ''); if (coil >= 0) I.set(ocI, 'Recipe', I.get(coil, 'Recipe'));
    add('change', 'Fields', 'f:outcome', 'Outcome: a comment list (the main app\'s 9 choices) instead of the 4-choice wheel'); }
  Object.keys(PAR_LIMITS_).forEach(function (id) { var k = fRow(id); if (k < 0 || F.get(k, 'Hard min') !== '' || F.get(k, 'Hard max') !== '') return;
    F.set(k, 'Hard min', PAR_LIMITS_[id][0]); F.set(k, 'Hard max', PAR_LIMITS_[id][1]); add('Hard min / max', 'Fields', id, F.get(k, 'Name') + ': ' + PAR_LIMITS_[id][0] + '..' + PAR_LIMITS_[id][1] + ' (a reading outside shows "Outside")'); });
  F.rows.forEach(function (r, j) { if (F.get(j, 'Unit') === 'PSIG') { F.set(j, 'Unit', 'psig'); add('change', 'Fields', F.get(j, 'Field Id'), 'Unit PSIG -> psig'); } });
  // ---- 3. Items + Structure: one new line per new box, right under the box it follows, with the look of a box of its kind
  var prefixOf = function (n) { return String(n).replace(/\s+\d+$/, ''); };
  var nextName = function (pre) { var mx = 0; S.rows.forEach(function (r, j) { var n = S.get(j, 'Line name'); if (prefixOf(n) === pre) { var m = /\s(\d+)$/.exec(n); mx = Math.max(mx, m ? Number(m[1]) : 0); } }); return pre + ' ' + (mx + 1); };
  PAR_BOXES_.forEach(function (x) {
    if (I.find('Field', x[1]) >= 0) return;
    if (fRow(x[1]) < 0) { add('skipped', 'Items', x[0], 'no Field ' + x[1] + ' on the Fields tab'); return; }
    var lk = iRow(x[3]), lkS = lk >= 0 ? sRow(I.get(lk, 'Line')) : -1;
    if (lk < 0 || lkS < 0) { add('skipped', 'Items', x[0], 'the box it copies the look of (' + x[3] + ') is not on the sheet: add ' + x[1] + ' by hand'); return; }
    var an = iRow(x[2]), at = an >= 0 ? sRow(I.get(an, 'Line')) : -1;
    if (at < 0) { for (var j = S.rows.length - 1; j >= 0; j--) if (S.get(j, 'Section') === x[6]) { at = j; break; } }
    if (at < 0) { add('skipped', 'Items', x[0], 'section "' + x[6] + '" is not on the Structure tab: add ' + x[1] + ' by hand'); return; }
    var name = nextName(an >= 0 ? prefixOf(S.get(at, 'Line name')) : x[6]);
    var sr = S.rows[lkS].slice(), sf = S.fmts[lkS].slice(); S.insert(at + 1, sr, sf); var k = at + 1;
    ['Screen', 'Section', 'Column'].forEach(function (c) { var cc = S.col(c); if (cc >= 0) { S.rows[k][cc] = S.rows[at][cc]; S.fmts[k][cc] = S.fmts[at][cc]; } });
    S.set(k, 'Line name', name); ['Fold', 'Templates', 'Freeze'].forEach(function (c) { if (S.get(k, c) !== '') S.set(k, c, ''); });
    var ir = I.rows[lk].slice(), ifm = I.fmts[lk].slice(); I.rows.push(ir); I.fmts.push(ifm); var m = I.rows.length - 1;
    I.set(m, 'Id', x[0]); I.set(m, 'Line', name); I.set(m, 'Field', x[1]); var cc = I.col('Cell'); if (cc >= 0) { I.rows[m][cc] = typeof I.rows[lk][cc] === 'number' ? 1 : '1'; }
    var lkIn = I.get(lk, 'Input style'); I.set(m, 'Input style', x[4] === 'type' ? (lkIn === '' ? '' : 'type') : x[4]); I.set(m, 'Wheel', x[5]);
    ['Templates', 'Content', 'Label', 'Who can see'].forEach(function (c) { if (I.get(m, c) !== '') I.set(m, c, ''); });
    add('add box', 'Items', x[0], F.get(fRow(x[1]), 'Name') + ' on new line "' + name + '" under "' + S.get(at, 'Line name') + '"' + (x[5] ? ', wheel ' + x[5] : '')); });
  // ---- 4. wheels: the main app's range on a box that is still typed with no Wheel; Liquid pressure back to typed (only the shipped wheel)
  Object.keys(PAR_WHEELS_).forEach(function (fid) { I.rows.forEach(function (r, j) { if (I.get(j, 'Field') !== fid) return; var st = nf(I.get(j, 'Input style'));
    if ((st === '' || st === 'type') && I.get(j, 'Wheel') === '') { I.set(j, 'Input style', 'both'); I.set(j, 'Wheel', PAR_WHEELS_[fid]); add('wheel', 'Items', I.get(j, 'Id'), PAR_WHEELS_[fid] + ' (the keyboard switch stays)'); } }); });
  I.rows.forEach(function (r, j) { if (I.get(j, 'Field') === 'f:liquidPressure' && I.get(j, 'Wheel') === PAR_LIQ_WHEEL_) { I.set(j, 'Input style', 'type'); I.set(j, 'Wheel', ''); add('change', 'Items', I.get(j, 'Id'), 'Liquid pressure: typed again (the wheel ' + PAR_LIQ_WHEEL_ + ' removed)'); } });
  // ---- 5. Templates: a 'show' row for every field with a box and no row; Liquid pressure shown on every template; nothing else changed (no pins)
  if (T) { var tcols = T.head.filter(function (h) { return h && ['field id', 'name', 'section', 'notes'].indexOf(nf(h)) < 0; });
    var secOf = {}; PAR_FIELDS_.forEach(function (x) { secOf[x[0]] = x[7]; }); PAR_BOXES_.forEach(function (x) { if (!secOf[x[1]]) secOf[x[1]] = x[6]; });
    PAR_BOXES_.forEach(function (x) { if (I.find('Field', x[1]) < 0 || fRow(x[1]) < 0) return; var k = T.find('Field Id', x[1]);
      if (k >= 0) { if (T.get(k, 'Section') === '') { T.set(k, 'Section', secOf[x[1]]); add('change', 'Templates', x[1], 'Section "' + secOf[x[1]] + '"'); } return; }
      var b = T.blank(); T.rows.push(b.r); T.fmts.push(b.f); k = T.rows.length - 1; T.set(k, 'Field Id', x[1]); T.set(k, 'Name', F.get(fRow(x[1]), 'Name')); T.set(k, 'Section', secOf[x[1]]); T.set(k, 'Notes', PAR_NOTE_);
      tcols.forEach(function (c) { T.set(k, c, 'show'); }); add('add row', 'Templates', x[1], F.get(fRow(x[1]), 'Name') + ': show on ' + tcols.join(', ')); });
    var lq = T.find('Field Id', 'f:liquidPressure'); if (lq >= 0) tcols.forEach(function (c) { if (nf(T.get(lq, c)) === 'hide') { T.set(lq, c, 'show'); add('change', 'Templates', 'f:liquidPressure', 'Liquid pressure: show on ' + c + ' (was hide)'); } }); }
  // ---- 6. Comments: the main app's lists (container names), no per-person sample blocks
  var C = ss.getSheetByName('Comments'), cw = null;
  if (C) { var cols = PAR_COMMENTS_.filter(function (x) { return fRow(x[1]) >= 0; }), deep = Math.max.apply(null, cols.map(function (x) { return x[2].length; }));
    cw = [['Section'].concat(cols.map(function (x) { return x[0]; })), ['Field'].concat(cols.map(function (x) { return F.get(fRow(x[1]), 'Name'); }))];
    for (var d = 0; d < deep; d++) cw.push([''].concat(cols.map(function (x) { return x[2][d] || ''; })));
    var clr = Math.max(C.getLastRow(), 1), clc = Math.max(C.getLastColumn(), 1), cur = C.getRange(1, 1, clr, clc).getDisplayValues().map(function (r) { return r.map(function (x) { return String(x).trim(); }); });
    var norm = function (g) { return JSON.stringify(g.map(function (r) { r = r.slice(); while (r.length && r[r.length - 1] === '') r.pop(); return r; }).filter(function (r, k, a) { return a.slice(k).some(function (q) { return q.length; }); })); };
    if (norm(cur) === norm(cw)) cw = null;
    else if (cur.length >= 2 && nf(cur[0][0]) === 'section' && nf((cur[1] || [])[0]) === 'field' && cols.some(function (x) { return cur[1].indexOf(F.get(fRow(x[1]), 'Name')) > 0; })) {
      // door-33 (Task no. 272 #2): the lists are there already (an earlier run): MERGE: a missing list gets its own column at the end, a
      // missing phrase goes under its list; your own phrases, lists and order are never removed or moved
      var mg = cur.map(function (r) { return r.slice(); }), wide = mg.reduce(function (m, r) { return Math.max(m, r.length); }, 0), addN = 0, lists = [];
      mg.forEach(function (r) { while (r.length < wide) r.push(''); });
      cols.forEach(function (x) { var nm = F.get(fRow(x[1]), 'Name'), c = mg[1].indexOf(nm), had = [];
        if (c < 1) { c = mg[0].length; mg.forEach(function (r) { r.push(''); }); mg[0][c] = x[0]; mg[1][c] = nm; lists.push(nm + ' (new list)'); }
        for (var k = 2; k < mg.length; k++) if (mg[k][c] !== '') had.push(nf(mg[k][c]));
        var miss = x[2].filter(function (ph) { return had.indexOf(nf(ph)) < 0; }); if (!miss.length) return;
        var at = mg.length; for (var k2 = mg.length - 1; k2 >= 2; k2--) { if (mg[k2][c] !== '') break; at = k2; }
        miss.forEach(function (ph) { if (at >= mg.length) { var row = []; for (var q = 0; q < mg[0].length; q++) row.push(''); mg.push(row); } mg[at][c] = ph; at++; addN++; });
        if (lists.indexOf(nm + ' (new list)') < 0) lists.push(nm + ' (+' + miss.length + ')'); });
      if (!lists.length) cw = null;
      else { cw = mg; add('merge', 'Comments', lists.length + ' lists', 'added only what was missing (' + addN + ' phrases): ' + lists.join(', ') + '; your own phrases stay'); } }
    else { var who = cur.filter(function (r) { return r[0] && nf(r[0]) !== 'section' && nf(r[0]) !== 'field'; }).map(function (r) { return r[0]; });
      add('replace', 'Comments', cols.length + ' lists', 'the main app\'s lists word for word: ' + cols.map(function (x) { return F.get(fRow(x[1]), 'Name') + ' (' + x[2].length + ')'; }).join(', ')
        + (who.length ? '; removed the sample blocks ' + who.join(', ') : '')); } }
  // ---- 7. Visits: a column at the END for every new field that has none (old columns never move)
  var vAdd = [];
  if (shV) { var vlc = Math.max(shV.getLastColumn(), 1), vh = shV.getRange(1, 1, 1, vlc).getDisplayValues()[0].map(function (h) { return String(h).trim(); });
    PAR_FIELDS_.forEach(function (x) { var k = fRow(x[0]); if (k < 0) return; var vc = F.get(k, 'Visits column'); if (vc && vh.indexOf(vc) < 0 && vAdd.indexOf(vc) < 0) vAdd.push(vc); });
    vAdd.forEach(function (c) { add('add column', 'Visits', c, 'at the end (column ' + (vlc + vAdd.indexOf(c) + 1) + ')'); }); }
  var dirty = [F, I, S, T].filter(function (g) { return g && g.dirty; });
  if (!dirty.length && !cw && !vAdd.length) add('nothing to change', '', '', 'this sheet already has the door-31 parity changes');
  var undo = [];
  if (!dry) {
    dirty.forEach(function (g) { undo.push(parWrite_(ss, g, stamp)); });
    if (cw) { var u = PAR_UNDO_ + 'Comments'; if (ss.getSheetByName(u)) u += ' ' + stamp; C.copyTo(ss).setName(u); undo.push(u);
      var need = cw[0].length; while (C.getMaxColumns && C.insertColumnAfter && C.getMaxColumns() < need) C.insertColumnAfter(C.getMaxColumns());
      C.getRange(1, 1, Math.max(C.getLastRow(), 1), Math.max(C.getLastColumn(), 1)).clearContent(); var crg = C.getRange(1, 1, cw.length, need);
      crg.setNumberFormats(cw.map(function (r) { return r.map(function () { return '@'; }); })); crg.setValues(cw); }
    if (vAdd.length) { var vl = Math.max(shV.getLastColumn(), 1), uh = PAR_UNDO_ + 'Visits header'; if (ss.getSheetByName(uh)) uh += ' ' + stamp;
      var us = ss.insertSheet(uh); us.getRange(1, 1, 1, vl).setValues([shV.getRange(1, 1, 1, vl).getDisplayValues()[0]]); undo.push(uh);
      vAdd.forEach(function (c) { var lc2 = shV.getLastColumn(); if (shV.getMaxColumns && shV.insertColumnAfter && shV.getMaxColumns() <= lc2) shV.insertColumnAfter(lc2); shV.getRange(1, lc2 + 1).setValues([[c]]); }); }
  }
  var head = [['What', 'Tab', 'Row / name', 'Notes'], ['mode', dry ? 'DRY RUN: nothing changed' : 'DONE ' + stamp, '', 'door ' + verNow_()]];
  if (undo.length) head.push(['undo copies', undo.join(', '), '', 'to undo: delete the changed tab and rename its copy']);
  out = head.concat(out);
  var rep = ss.getSheetByName(PAR_TAB_); if (!rep) rep = ss.insertSheet(PAR_TAB_); else if (rep.getLastRow() > 0) rep.getRange(1, 1, rep.getLastRow(), Math.max(rep.getLastColumn(), 4)).clearContent();
  var rr = rep.getRange(1, 1, out.length, 4); rr.setNumberFormats(out.map(function () { return ['@', '@', '@', '@']; })); rr.setValues(out);
  return (dry ? 'dry run: read the Parity report tab (' : 'done: see the Parity report tab (') + (out.length - head.length) + ' lines)';
}

// =====================================================================================================================================
// door-32 (Prompts no. 267): migrateFix32Dry() first (the 'Parity report' tab only), then migrateFix32(). Run after migrateParity.
//  - Fields 'Short label' (the box label and the Report label; only where blank): SC, Target SC, SH, Target SH, Indoor SC, Indoor SH,
//    SC Finding. Names, Field Ids, Visits columns, Comments headers and saved data stay.
//  - the file's Target SC (Equipment.Target SC, from the data tag) moves from Subcooling (a grey rating) to Target Subcooling (Pre-fill
//    yes = fills an EMPTY box; File check add = fills only an empty file cell); Target SC / SH 'In report' no (the SC / SH line says
//    'target N'). Only while the fields still hold what door-31 / the old sheet gave them (your values win).
//  - Visits: the old 'Target SC' column keeps its data, gets the note 'retired (door-32)'; a row with 'Target SC' and an EMPTY
//    'Target Subcooling' gets the value copied (every cell listed in the report by Visit Id). No column is moved, hidden or deleted.
// Undo: 'undo door-32 Fields'; Visits: the report lists every cell written. A second run changes nothing.
// =====================================================================================================================================
var FIX32_SHORT_ = { 'f:subcooling': 'SC', 'f:targetSC': 'Target SC', 'f:superheat': 'SH', 'f:targetSH': 'Target SH', 'f:indoorSC': 'Indoor SC', 'f:indoorSH': 'Indoor SH', 'f:scFinding': 'SC Finding' };
var FIX32_NOTE_ = 'retired (door-32): Target Subcooling holds this value now';
function migrateFix32Dry() { var r = parLocked_(function () { return fix32_(true); }); Logger.log(r); return r; }
function migrateFix32() { var r = parLocked_(function () { return fix32_(false); }); Logger.log(r); return r; }
function fix32_(dry) {
  var ss = book_(), stamp = now_(), out = [], add = function (a, b, c, d) { out.push([a, b, c, d == null ? '' : String(d)]); };
  var F = parGrid_(ss, 'Fields'); if (!F || F.col('Field Id') < 0) return 'refused: this sheet has no Fields tab';
  if (F.formulas) return 'refused: formulas on Fields (this migration never rewrites a formula)';
  var fRow = function (id) { return F.find('Field Id', id); }, nf = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase(); };
  if (fRow('f:targetSC') < 0) return 'refused: run migrateParity first (no Target Subcooling field yet)';
  Object.keys(FIX32_SHORT_).forEach(function (id) { var k = fRow(id); if (k < 0 || F.col('Short label') < 0 || F.get(k, 'Short label') !== '') return;
    F.set(k, 'Short label', FIX32_SHORT_[id]); add('short label', 'Fields', id, F.get(k, 'Name') + ' shows as "' + FIX32_SHORT_[id] + '" on screen and in the report'); });
  var sc = fRow('f:subcooling'), t = fRow('f:targetSC');
  if (sc >= 0 && F.get(sc, 'Save to') === 'Equipment.Target SC' && F.get(t, 'Save to') === '') {
    F.set(t, 'Equipment', F.get(sc, 'Equipment') || 'Outdoor'); F.set(t, 'Pre-fill', 'yes'); F.set(t, 'File check', 'add'); F.set(t, 'Save to', 'Equipment.Target SC');
    ['Equipment', 'Save to', 'Compare as'].forEach(function (c) { if (F.get(sc, c) !== '') F.set(sc, c, ''); }); F.set(sc, 'Pre-fill', 'no'); F.set(sc, 'File check', 'none');
    add('change', 'Fields', 'f:targetSC', 'Target Subcooling now takes the file\'s Target SC (data tag): it fills an EMPTY box; a typed value wins');
    add('change', 'Fields', 'f:subcooling', 'Subcooling no longer carries the file rating (its grey hint reads the Target SC box)'); }
  ['f:targetSC', 'f:targetSH'].forEach(function (id) { var k = fRow(id); if (k >= 0 && nf(F.get(k, 'In report')) === 'yes' && F.get(k, 'Notes') === PAR_NOTE_) { F.set(k, 'In report', 'no'); add('change', 'Fields', id, 'not its own Report line (the ' + (id === 'f:targetSC' ? 'SC' : 'SH') + ' line says "target N")'); } });
  var shV = ss.getSheetByName('Visits'), copies = [], noteAt = -1;
  if (shV && shV.getLastColumn() > 0) { var vlc = shV.getLastColumn(), vh = shV.getRange(1, 1, 1, vlc).getDisplayValues()[0].map(function (h) { return String(h).trim(); }), co = vh.indexOf('Target SC'), cn = vh.indexOf('Target Subcooling'), ci = vh.indexOf('Visit Id');
    if (co >= 0) { if (String(shV.getRange(1, co + 1).getNotes()[0][0] || '').indexOf('retired') < 0) { noteAt = co; add('note', 'Visits', 'Target SC', '"' + FIX32_NOTE_ + '" (the column and its data stay)'); }
      if (cn >= 0 && shV.getLastRow() > 1) { var n = shV.getLastRow() - 1, vo = shV.getRange(2, co + 1, n, 1).getDisplayValues(), vn = shV.getRange(2, cn + 1, n, 1).getDisplayValues(), ids = ci >= 0 ? shV.getRange(2, ci + 1, n, 1).getDisplayValues() : null;
        for (var i = 0; i < n; i++) { var o = String(vo[i][0]).trim(); if (o !== '' && String(vn[i][0]).trim() === '') { copies.push([i + 2, o]); add('copy', 'Visits', ids ? String(ids[i][0]) : 'row ' + (i + 2), 'row ' + (i + 2) + ': Target SC ' + o + ' -> Target Subcooling (was empty)'); } } } } }
  if (!F.dirty && noteAt < 0 && !copies.length) add('nothing to change', '', '', 'this sheet already has the door-32 changes');
  var undo = [];
  if (!dry) { if (F.dirty) undo.push(parWrite_(ss, F, stamp, 'undo door-32 '));
    if (noteAt >= 0) shV.getRange(1, noteAt + 1).setNote(FIX32_NOTE_);
    var cn2 = shV ? shV.getRange(1, 1, 1, shV.getLastColumn()).getDisplayValues()[0].map(function (h) { return String(h).trim(); }).indexOf('Target Subcooling') : -1;
    if (copies.length && cn2 >= 0) { var uv = 'undo door-33 Visits Target Subcooling'; if (ss.getSheetByName(uv)) uv += ' ' + stamp; var us = ss.insertSheet(uv), ug = [['Row', 'Visit Id', 'Target Subcooling before', 'Target SC (copied)']];   // door-33 (Task no. 272 #2): the cells as they were, first
      copies.forEach(function (c) { ug.push([String(c[0]), ids ? String(ids[c[0] - 2][0]) : '', String(shV.getRange(c[0], cn2 + 1).getDisplayValues()[0][0]), String(c[1])]); });
      var ur = us.getRange(1, 1, ug.length, 4); ur.setNumberFormats(ug.map(function () { return ['@', '@', '@', '@']; })); ur.setValues(ug); undo.push(uv); }
    copies.forEach(function (c) { var num = /^-?\d+(\.\d+)?$/.test(c[1]), rg = shV.getRange(c[0], cn2 + 1); rg.setNumberFormat(num ? NUM_FMT : '@'); rg.setValues([[num ? Number(c[1]) : c[1]]]); }); }
  var head = [['What', 'Tab', 'Row / name', 'Notes'], ['mode', dry ? 'DRY RUN: nothing changed' : 'DONE ' + stamp, 'migrateFix32', 'door ' + verNow_()]];
  if (undo.length) head.push(['undo copies', undo.join(', '), '', 'Visits: every cell written is listed below']);
  out = head.concat(out);
  var rep = ss.getSheetByName(PAR_TAB_); if (!rep) rep = ss.insertSheet(PAR_TAB_); else if (rep.getLastRow() > 0) rep.getRange(1, 1, rep.getLastRow(), Math.max(rep.getLastColumn(), 4)).clearContent();
  var rr = rep.getRange(1, 1, out.length, 4); rr.setNumberFormats(out.map(function () { return ['@', '@', '@', '@']; })); rr.setValues(out);
  return (dry ? 'dry run: read the Parity report tab (' : 'done: see the Parity report tab (') + (out.length - head.length) + ' lines)';
}
