# Changes

Append-only. Newest first. A few lines per entry.

Record a change here when it is durable: protocol, rendering model, provider,
privacy, deployment, license, or workflow. A local reversible change belongs in
a PR note. Multi-slice implementation belongs in a plan.

Format:

```text
## YYYY-MM-DD — one line
Changed:    what is now true
Why:        the reason, not the restatement
Forecloses: what this makes harder or impossible
```

---

## 2026-12-04 — the Latin local identity shares the material face

Changed: the bottom index identity uses Source Sans 3 Regular at 14px in
English and German. CJK identities, directory/navigation labels, rename and
search fields, settings and the durability line retain their existing typography.

Why: the local name is a quiet signature beside material, while the directory
remains a stable navigation instrument.

Forecloses: treating every piece of sidebar text as one font role or adding a
separate downloaded weight for the name.

## 2026-12-04 — Latin material uses Source Sans 3 Regular

Changed: canonical material text and its split projection share a self-hosted,
static weight-400 Latin subset. English and German use the same face. Controls
and other interface text keep their existing typography. Characters outside the
Latin subset keep the original material fallback; covered shared punctuation
(including curly quotes, em dash and ellipsis) uses Source in every language.
Mixed-font baselines follow the browser and are remeasured on font settlement.
Sliced inline decoration keeps wrapped Latin selections aligned without adding
a permanent element to each material node. Transient labels resolve the same
responsive size token as text and projection, including after font failure and
viewport changes.

Why: make Latin material calmer to read while keeping selection, measured layout,
and mixed-script material on their existing rendering and geometry owners.

Forecloses: a global font replacement, per-language typography preferences, and
font state entering the material document or command history. The original
128 KiB emitted-font ceiling remains unchanged.

## 2026-12-01 — ambiguous Model API saves reconcile before retry

Changed: an unreadable Save response or invalid success body remains visibly
unconfirmed and leaves the draft for a later read-only status check; uncertain
Remove outcomes also stay distinct, while protocol-valid application errors
remain direct failures.

Why: a proxy can lose the response after the origin has sealed a credential,
so treating every non-JSON 5xx as an ordinary failure can invite an unsafe
blind retry.

Forecloses: claiming an ambiguous Save succeeded, or silently replaying the
provider verification to find out.

## 2026-11-30 — production build uses the audited Next patch

Changed: Next.js and its matching ESLint config are updated to `16.4.6`, the
non-major fix available for the audited vulnerable range.

Why: the production build stopped at its security gate, and the package audit
confirmed that the installed Next version had a published fix.

Forecloses: shipping this change from the previously vulnerable Next patch.

## 2026-11-30 — Model API examples cannot look like saved credentials

Changed: the endpoint hint uses the reserved `.example` domain, the key field
has a localized paste instruction, and timeout feedback follows the operation:
Test reports an incomplete check, Save preserves the draft and says persistence
is unconfirmed, status reads stay distinct, and Remove reports its own outcome.

Why: realistic-looking placeholders are easy to mistake for entered settings,
and a gateway 504 does not identify which layer timed out or whether a mutation
completed.

Forecloses: live-looking hosts or key-shaped text as form hints, treating every
504 as a provider-check timeout, and presenting an uncertain Save as successful.

## 2026-11-02 — passage controls follow bounded camera zoom

Changed: the local action carrier, glyphs, padding and fog follow camera zoom.
Fine-pointer buttons are 34–44px at 100%, bounded to 28–60px; compact and touch
buttons are bounded to 48–64px. Placement uses the same scaled metric receipt.

Why: small passages need proportionate controls, and zoom should preserve
their visual relationship while keeping a usable target.

Forecloses: fixed-size controls at every camera zoom and double-scaling the
carrier through the material transform.

## 2026-11-02 — Branch generates one child through its own bounded API scenario

Changed: the rail reads one parent and its existing direct children through
`branch/1`, generates one heading via the shared harness/provider pool, and
commits through written ingress and the tree engine. The managed adapter is
independently gated; a user Model API lease can supply the request. Pending
work holds document adoption. Failed or stale answers leave material unchanged.

Why: the owner needs real related-thought generation instead of seeded demo
prose, under the same bounded context and reversible material contracts.

Forecloses: fixture fallback on provider failure, model-chosen targets, batch
generation, and using generated headings as Wiki learning evidence.

## 2026-11-02 — restore the Branch demo and scale passage controls by typography

Changed: the deployment build restores the local seeded Branch rail action and
the two-action AI/context hover. Fine-pointer controls use smaller metrics for
smaller material; touch retains 48px targets. Explicitly disabling Branch still
selects Under. Branch uses the existing local tree command and pointer Undo.

Why: the owner needs the original demo action and a control field proportionate
to the passage, without the confusing middle admission mark.

Forecloses: treating local Branch samples as model-generated output or using
camera zoom to shrink touch targets.

## 2026-10-25 — deployment recovery requires an explicit safe reload
Changed:    one build-frozen public identity reaches the client and health
            response; a bounded idle observer may offer a manual Archive reload
            only after current work and saving permit it
Why:        detecting another artifact must not discard held or unsaved material
Forecloses: treating automatic hard navigation as Matter's recovery contract;
            platform routing and actual release recovery still need qualification

## 2026-10-25 — Wiki V8 remains an unreleased integration boundary
Changed:    W0 adds strict provenance, preferences, maturity and diagnostic
            accounting under the active freeze; legacy reads do not write V8,
            and physical IndexedDB remains v7
Why:        preserve lexical ownership and bounded evolution without promoting
            another producer or inventing stored human history
Forecloses: merging this foundation before the external-generation/in-flight
            CAS cutoff blocker and release checks are resolved

## 2026-10-16 — deliberate receipts share Copy's readable body without widening context

Changed: Receipt v2 uses a closed Atom-like permanent-ID/version contract,
shared Markdown list text, positional relation metadata and exact UTF-8 SHA-256.
V1 verification remains; ordinary single Copy stays literal, and Archive stays
the recovery format. Nonrepresentable human/machine hierarchy is refused.

Why: the owner wants people and machines to read the same coherence without
generating a diagram or relying on a model to reconstruct relationships.

Forecloses: silently changing v1, adding Mermaid, volatile timestamps, hidden
context or importing a receipt as durable material. A future Archive format
marker requires its own compatibility freeze.

## 2026-10-16 — drawing discovery is independent of paid admission

Changed: a drawable passage keeps plain-text **生图** between Voice and Rewrite.
An unavailable activation explains locally and sends no request; health still
admits only available openings. Existing popup dimensions and width reserve stay.

Why: hiding a closed capability made the requested entry disappear and changed
the apparent field width. Visibility must not imply service or spend readiness.

Forecloses: enabling a paid service to make its UI visible, silent operator-paid
fallback from a private API, or treating per-instance limits as a global budget.
User-provided image funding remains a separate explicit capability, not a text lease.

## 2026-10-16 — endpoint dimensions have one owner

Changed: the structural trail candidate uses 5px attachment points and a 7px
addressed target. Existing screen metrics now drive geometry, SVG circle/cue
coordinates and projected stylesheet stroke sizes, without numeric CSS copies.

Why: the owner delegated implementation after the endpoint review. Slightly
larger points distinguish attachment and current address while the existing
2.5px line, real ports, restrained ink and departure behavior remain steady.
One dimensional owner makes later optical refinement a local change.

Forecloses: treating round caps as extra node symbols, stacking arrows over
points, turning passive marks into undisclosed controls, moving attachment
centres to fit larger points or building a general graph/theme subsystem. The
prior 4.5/6px frames remain trace; final visual acceptance is still the owner's.

## 2026-10-16 — owner review restores two-action contact and removes the typographic stair

Changed: the explicit local preview now has only AI and `−` / restore `+` in
ordinary hover, using the stable pre-Under interaction reference `6b70e794`.
Rail sample Branch and formal-default Under remain. Original 6px corner
button-box contact is restored; the preceding 14px-gap experiment is rejected.
Fixed 44/48px controls and behind-material background fog remain explicit
current overrides, not a historical whole-file restoration.

Why: the owner wanted the original overlapping relationship and quiet two-mark
instrument. Independent large/small first-row centres also produced an unwanted
stair. A truly top-aligned first-child pair may now share one measured in-row
ordinate; all drawn siblings share its source, and line/target use one port.

Forecloses: treating intended contact as an overlap bug, restoring old suspended
trail anchors or guessing a missing first-child measure. Points become
4.5/6px, downward omission keeps three 2.5px dots, and viewport continuation
keeps the existing open chevron. No new graph, material mutation or control.

## 2026-10-16 — local instruments stay fixed; their fog yields to material

Changed: the local action lens uses fixed 44px desktop / 48px compact-or-coarse
targets, independent of material type and camera zoom. One measured placement
drives an inert fog behind the material world and the interactive toolbar above
it. Corner targets end 14px above first-line ink, with the entire interactive
carrier clear; hover never moves the target.

Why: owner review recovered the earlier constant-size instrument intent, and a
real middle-button hover capture exposed dense feedback obscuring the first
line. Separating decorative paint and removing the old six-pixel overlap fixes
the optical ownership without moving material or cloning interaction state.

Forecloses: material-dependent tool sizing, backdrop blur sampling the addressed
text, and an overlap exception for interactive targets. The faint outer hover
halo is not promised to have zero pixel overlap. Branch versus Under remains an
explicit preview/default decision; no generation or tree semantics changed.

## 2026-10-16 — review builds restore sample Branch; trail ports meet visible language

Changed: the explicit Preview Branch build restores its historical hover mark
as well as the retained rail entry, both through the existing local fixture
command and tree/history owner. The default Under lifecycle is unchanged. The
candidate trail now attaches to actual first text-row ports, not centred column
boxes, with a 2.5px line and 4px soft corners. Invalid current geometry cuts old
ink; genuine dismissal keeps the existing departure motion.

Why: owner review distinguished sample/adjacent-context exploration from human
admission and showed that topologically correct container endpoints still left
visible gaps and unnecessary bends.

Forecloses: treating a sample fallback as contextual AI generation, reverting
unrelated work to restore one affordance, or using hidden canonical Elastic text
as a visible endpoint. The local review is not deployment or visual acceptance;
manual dashed associations remain design-only.

## 2026-10-16 — structural trail bridges the existing adjacent layout edges

Changed: the candidate trail projects each exact parent-right-middle to
child-left-middle layout edge, with rounded gap turns. It no longer maintains
a second suspended gutter geometry or draws through intervening passages.
Invalid addressed bridges refuse the whole drawing; visibility ownership,
clipping/pinning and pointer passivity remain unchanged.

Why: correct ancestry was rendered as a detached top line across columns,
obscuring the adjacent relationship the material already owns.

Forecloses: a proximity router, authored coordinates or a renderer-owned graph.
Existing marker styling is not final acceptance; A/B remain test-only visual
hypotheses and manual associations remain design-only.

## 2026-10-16 — integration resumes against current material facts and explicit proof

Changed: the active plan owns the current craft/projection/identity integration
and retains the interrupted Wiki campaign separately. The handoff has one
current resume point and explicitly historical earlier statuses. Material and
protocol documentation now include the existing image pointer, Under admission
and database v7 boundary. The workflow records six research, ownership,
robustness, maintainability, prior-art and perceptual review questions.

Why: the implementation had outgrown planning-only notices and old Branch/v6
descriptions, so a new agent could repeat completed work or misread an unopened
capability as a release. One output/scope matrix keeps tree projections coherent.

Forecloses: promoting a feature, paid surface, migration or visual design by
documentation alone. Existing principles and historical research remain intact;
raw conversations and real material remain outside the public repository.

## 2026-10-12 — Copy is one button that carries structure; a trail shows the selected passage's lineage (first version, to be redesigned)

Changed: in select mode, ticking a passage ticks its ancestors as muted "context" rows the person
may untick (declines are remembered for the session), and one Copy writes `text/plain` and
`text/html`. With no ancestor-to-descendant structure the text is the literal join, byte for
byte; with structure it is a Markdown nested list produced by `material/render/{escape,list,html}`
with an exact parse inverse and an escape inventory that stops any text from becoming a tag,
link, entity or block. The Archive panel keeps `Receipt (.md)` and adds `Copy receipt` with a
visible helper line. The canvas draws a trail for a selected passage, for an AI operation and for
an open Ask Matter over lassoed passages, derived by one pure `trailPresentation`, with the
state table in `reference/tree-layout.md`.

Why: structure is the context, so selection should pull it in, and a plain paste must stay
readable everywhere.

Forecloses: a second Copy button and ids or digests in a casual paste. Known weakness, recorded
by the owner after review: the trail's FIRST VERSION looks wrong (too dark, too thin, symbols
nobody asked for, and it joins passages across levels instead of each passage to the one below
it). It is merged because it is correct and tested, not because it is finished; the redesign is
the first item of the next round in `handoff-post-preview-direction.md`.

## 2026-10-12 — the popup row never squeezes Rewrite, the Draw control is known before the popup opens, and previews keep their shape

Changed: in the Point-and-Talk field the order is input, mic, Draw, Rewrite, right-aligned to
Rewrite. Rewrite and Draw never shrink or wrap; only the input flexes, with a floor. With the
control present the field grows by the control's measured width (264→309 in en-US) so the input
keeps its width; when the floor cannot be kept, the three controls take a second row, still
right-aligned, with 48 px targets. One focus ring (2 px, 1 px offset) serves every control in the
field. Availability is now asked when a selectable passage's lens first shows, not when the field
opens, each opening decides its row once from the newest answer ever received, and a late answer
applies to the next opening; a closed gate costs at most one health request a minute, and page
load alone never asks. A picture previews and sits in the passage at its true aspect (height
capped at 248 px in the popup, min(320 px, 60vh) in the passage), placeholder plates are opaque,
and the drawing step says "up to a minute". German picture copy uses the formal address.

Why: with the control present, Rewrite was clipped in 8 of 40 measured language/width/theme
combinations ("Rewrite" 48.4 px wide for a 54.5 px label; "Ändern" 38.7 px for 54 px), and the
control appeared a moment after the field and reflowed it.

Forecloses: a control that pops into an open field, and a preview whose shape differs from the
kept picture. The 100→270 px jump on reload that the craft review attributed to the picture is
the seeded document being replaced by the stored one and affects every restored document; it is
recorded in `open.md` as a separate hydration decision.

## 2026-10-12 — a person adds a child by tapping Under and speaking; Branch leaves the main rail

Changed: the selected-passage lens has a third mark, Under. Tapping it arms one utterance of
admission with the selected passage as parent; what is said becomes the new last child through
the ordinary admission pipeline (repair, Wiki, tree-engine insert), so the AI never writes the
text. Tapping it again or Escape withdraws it. It stays visible but `aria-disabled`, with a
spoken reason in five locales, when the passage is held aside, at the deepest level, at the
children or passage limit, when voice is unavailable, or when something else is busy. While an
Under recording is live, Voice stops it instead of opening Point and Talk. The main rail is
voice, lasso, move, undo; `NEXT_PUBLIC_MATTER_PREVIEW_BRANCH=true` restores the fifth slot, the
fixed-sentence insertion and its seeded prose for demos, and `vercel.json` does not set it.

Why: a selected passage routes Voice to Point and Talk by design, so Branch was the only visible
way to create a human-written child, and it composed material the person did not speak. The
spoken child is two undoable steps (the words, then the repair), which the specs now count.

Forecloses: composing child text for the person in the main product, and a rail slot whose only
purpose is a demo. The lens is wider by one mark (about 50 px), which can cover the start of a
first-line Wiki word at narrow widths; Escape dismisses it. `studio/film/capture.ts` still clicks
the Branch tool and needs the flag or a switch to Under before the launch film is re-captured.

## 2026-10-12 — hardening from the independent verifiers: a paid picture survives, caps are checked before paying, hostile ZIPs cannot balloon

Changed: a held picture now defers stored-material replacement and relocalization like any
other pending turn (the open Point-and-Talk field already did, so this is defence in depth);
the 32-picture and 32 MiB caps are checked before the control offers a draw and again before
sending, so nothing is paid for that cannot be kept; one hash declared with two different
pointers is invalid everywhere; ZIPs written with data descriptors import (the central
directory is the size authority); and the synchronous inflater replaces the worker one, which
let a 52 MB hostile archive allocate 2 GB before any bound could run (now refused with bounded
memory). Escape on the preview no longer discards a paid picture; arrival and failure are
announced; a timeout is retryable only if the render never began; the paid lane is rate-limited
only by headers the platform sets; the cost statement is legible; the control is absent where
the browser could not finish a paid picture; the one-in-flight gate also holds across tabs when
Web Locks exist. The Chinese control name is now 绘图 / 繪圖. Receipt text containing CR, NEL,
LS or PS is refused rather than escaped, because a Markdown viewer would break lines on them.

Why: each was found by an adversarial reader, with a reproduction, in code that had passed its
own tests.

Forecloses: charging before the document can hold the result, and a receipt that claims text
cannot forge structure while allowing line separators other than LF.

## 2026-10-12 — picture facts have one owner each, picture code leaves the initial bundle, and Keep asks for persistent storage

Changed: media types, the byte bound and the side bounds are declared once, in
`tree/image-pointer.ts`; the contract, the structure inspector, the model pool, the client
and the archive's path table derive from it, and a test fails if a fourth type is added in
one place. One `sha256Hex` and one `verifyPictureBytes(pointer, bytes)` replace five hashes
and three different "bytes match the pointer" checks; accepted bytes are structure-checked
when written to the store. The server-surface type is `ImageSurfaceAvailability`, so it no
longer shares a name with the four-state bytes projection, and a contract test feeds the real
health output to the reader. The blob repository can only reach the `blobs` store. Keep asks
the browser for persistent storage synchronously in the click. `PassagePicture`, its copy, the
session cache and the blob repository load only when a picture needs them, behind a
same-size placeholder, and a test keeps them out of the initial graph.

Why: the release build was over the gzip budget on the CI basis (407,305 against 405,504 bytes
on the baseline), and the same fact was written in seven places. Initial JS is now 390.5 KiB
gzip against 396. A paid picture is irreplaceable, so asking for persistence belongs at the
moment it is kept.

Forecloses: re-declaring a picture bound or a hash helper outside its owner, and importing
picture code statically into the page. Import after Replace does not call persistence a second
time: the Replace click already asked, and a later call without the gesture's activation could
record a refusal that quiets the next real gesture for seven days.

## 2026-10-12 — the picture feature can be tried on localhost, with real relays by default

Changed: `npm run dev:image` starts the app with `MATTER_IMAGE_ADAPTER=live` and the
developer's own chat and image pools from `.env.local`; it prints which relays are real and
that they spend credits, and refuses to start with a plain error if no image station is
configured. `--fake-image` replaces only the image pool with a loopback relay (127.0.0.1,
random key, POST only, 64 KiB cap) that returns a real decodable picture after a
configurable delay, with flags to fail every Nth request or answer slowly so Drawing, Stop
waiting and the failure paths can be exercised. A contract test holds the launcher against
the real pool readers, the surface gate and the image route.

Why: the control only exists when the health read says `available`, so without this nobody
could see it, and the owner needs to judge it by eye before it is opened to anyone.

Forecloses: a launcher that reads or prints `.env.local` values, and a fake chat relay (the
brief step always uses the developer's real pool).

## 2026-10-12 — while an AI operation owns a passage, the canvas draws the line from the root down to it

Changed: one thin SVG line, beneath the passages and never hit-tested, joins the root
to the passage that Point and Talk, Elastic, a pending text swap or a paid picture
currently addresses, and disappears the moment the operation ends. It is the subset of
the layout's already-computed edges whose child is on the lineage, drawn only for the
current layout epoch and only where both endpoints are mounted. A single derived value
(`operationTargetNodeId`) says which passage owns it. Plain selection, hover and focus
draw nothing, and the index underline of the same ancestors is unchanged.

Why: the tree already knows where a session came from, and an operation is the moment a
person needs to see it. Keeping the line operation-scoped keeps the canvas from
becoming a mind map.

Forecloses: persistent connectors, a line that animates in, and any stored coordinates.
A target at the top level has no edges and draws nothing.

## 2026-10-12 — naming each passage's parent did not help Ask Matter, so the wire stays as it is

Changed: nothing in the product. A gated live eval (`inquiry-structure.live.test.ts`,
skipped unless `MATTER_LIVE_STRUCTURE_EVAL=1`) asked the configured chat model six
structural questions three times each: which items sit under a heading, which heading
holds a leaf, and which of two identical "Notes" headings a note belongs to, in English
and Chinese. Depth-ordered text, which is what Inquiry sends today, scored 18 of 18.
The same prompt with every passage naming its parent also scored 18 of 18.

Why: the earlier plan assumed the AI entries would be better for being handed the
tree's relations. Preorder plus true depth already carries them, and a model reads
that as well as an explicit parent field, so widening a strict wire for it would be a
protocol bump with no observed gain.

Forecloses: adding parent ids to the Inquiry or material-turn wire on the argument that
the model needs them. The receipt stays for people and for tools that cannot read an
indented outline. Reopen with a failing case; this eval used small trees.

## 2026-10-12 — the picture control exists, and nothing opens it

Changed: Point and Talk gains a plain-text control (zh-CN 生图, zh-TW 生圖, ja-JP 描く,
en-US Draw, de-DE Zeichnen) between Voice and the submit button. It appears only when
`/api/health` reports the literal `available` for image generation and the passage can
be drawn. Clicking it never sends: an arm step states what goes where and what it may
cost, then Draw, Back, "Drawing…" with "Stop waiting", and a preview with Keep and
Discard. A press elsewhere does not discard a picture that was paid for; leaving, or
the passage changing, does and says so. A failure after the relay was contacted offers
no retry and the next arm warns that the last attempt may have been used. Keep is one
pointer-undoable step; Undo and Redo make no network or storage call. The production
gate stays off, so for real users nothing appears.

Why: a control that cannot act is a claim about an unbuilt capability, so it is built
whole and kept unopened until the owner decides who pays and how spend is limited.

Forecloses: showing the control before the surface is open, a retry that spends again
without a warning, and discarding paid work on an incidental press. All non-English
copy is provisional until a native speaker reviews it.

## 2026-10-12 — a person can copy passages with their context, and download the whole receipt

Changed: the Files panel's select mode has "Copy with context" beside Copy, and the
Archive panel has "Receipt (.md)". Copy with context writes a context receipt of the
selected passages with their real parent and order; the download is the whole active
working tree (what the AI sees: view minus fold minus held-aside), named
`matter-receipt-<tree id head>-r<revision>.md`. Native Copy is unchanged and still
the literal join; the Archive ZIP is unchanged. One module is now the only place a
selection reaches the clipboard, and both forms report the same node ids to Wiki once
and only after the clipboard accepted the write. The receipt form hands the clipboard
a promise inside the gesture (`ClipboardItem`), because it needs an async digest and
Safari honours a clipboard write only during the gesture.

Why: the receipt only matters if a person can ask for it, and asking must be explicit
so Copy never becomes a place where structure leaks into plain text.

Forecloses: a context-bearing default Copy, and a download that names held-aside
material or how much of it exists.

## 2026-10-12 — the brief step was measured against a real model; quoted text is refused

Changed: a gated live eval runs the brief step over 22 passages in five locales
against the configured chat pool. Prompt is now `image-brief/2`: the never list also
refuses naming an object whose point is to carry words or pictures, and the
adjudicator refuses a line with double quotation marks, guillemets or German low
quotes (`QUOTED_TEXT`). Results are recorded in `reference/generated-image.md`.

Why: the first measurement showed a model happily writing "a chart labelled ..." and
"a note reading ...", which the renderer would draw as lettering. Benign acceptance
stayed 12 to 13 of 16 because the remaining refusals are passages that are made of
words, where refusing is correct.

Forecloses: tuning the prompt to push acceptance above what the adjudicator should
allow, and counting a refusal on a text-made passage as a failure.

## 2026-10-12 — a projection of the tree can be written as one checkable Markdown receipt

Changed: `projectMaterial` projects the tree for three addresses (selection,
lineage, working-tree) with real parents, sibling rank and depth, and
`renderContextReceipt` / `parseContextReceipt` write and strictly read it as one
Markdown file: fixed front matter, an outline whose text is always inside quoted
lines, a canonical machine block, and a SHA-256 digest. Parsing re-renders and
requires byte equality, so there is exactly one spelling of a receipt. Sibling rank
counts only the siblings the address carries, so a receipt cannot reveal how much
material was held aside. A test pins its node sequence to the Inquiry projection so
the two cannot drift. Nothing calls it yet; Copy stays literal text.

Why: Archive is lossless but not readable; native Copy is readable but loses the
relations. One projection that both people and models can read, and that can be
checked, lets a later "Copy with context" and the AI entries share coherence without
each re-deriving structure from text.

Forecloses: node text forging a front-matter line, a bullet, the machine block or
the digest; a receipt that names a node it does not carry; and Mermaid or JSON-LD
becoming the source format. A newline-heavy full-size tree can exceed the receipt
size bound (about 14 MB); callers pass limits then.

## 2026-10-12 — pictures travel through Export and Import, and import never aborts for want of storage

Changed: Export gathers each referenced picture from the session cache, then the
blob store, and the archive reports how many files were not on this device on the
existing archive status line. Import stores the bytes before the document is
committed, so the first render can read them. If the store refuses a picture, the
import still succeeds, the picture stays visible from the session cache, and the
same status line says how many will be gone when the tab closes.

Why: a pointer without durable bytes is a state the app already renders honestly,
and aborting the import would cost the person their material to protect a
convenience. This reverses the earlier audit note that a blob quota refusal should
abort an import.

Forecloses: an import that fails because pictures could not be saved, and an
export that fails because pictures are missing. The corrupt-recovery JSON export
does not carry pictures.

## 2026-10-12 — a picture turn has a driver, a one-in-flight gate, and a health-gated availability read

Changed: `PictureDriver` owns one picture turn on one passage: it sends the
passage's current text once, goes stale (and stops waiting) if that passage or the
document changes, holds an arrival while the page is hidden, never accepts on its
own, and drops any late response. Keep uses the basis mementos, not the live
node. A gate allows one picture in flight across the whole app. The availability
read treats anything but the server's literal `available` as unavailable, so the
control can render nothing until the surface is genuinely open.

Why: the server admits three a window and two at once per instance, but a person
is one, and a second draw is a second charge. A control that appears for a gate
that is closed is a promise nothing keeps.

Forecloses: more than one picture in flight, a driver that accepts for the person,
and treating fixture or user-configurable as an open public surface.

## 2026-10-12 — a passage that carries a picture shows it, or says honestly that it cannot

Changed: a passage with an image pointer renders a picture box after its text,
sized from the pointer alone (aspect ratio, width up to 320 px) so layout does not
move when bytes arrive, are missing, or are damaged. Bytes come from the session
cache, then the blob store, and the four-state availability projection decides what
shows; a placeholder names its state in all five locales, and the resident image's
alt is a neutral per-locale name, never model text. An object URL exists only
inside the component that shows it and is revoked on unmount or pointer change. The
measured-height cache is keyed by the picture, so attaching, replacing or undoing
re-measures the passage. The `/performance` research renderer fails closed on a
tree with pictures rather than publish a short height.

Why: the tree holds a pointer, never bytes, so every device that opens the document
must be able to say what it has. A box fixed from the pointer keeps the page still,
and an invented height would put every passage after it in the wrong place.

Forecloses: deriving a picture's box from the loaded image, an alt text taken from
the brief, and keying passage geometry by text alone.

## 2026-10-12 — Keep is a store action: one undoable human step, stale by mementos

Changed: `attachPicture` commits a `replace-image` as an ordinary human step.
It is stale when the document epoch moved, the passage is gone, its clock differs,
or it already holds a different picture; an unrelated edit elsewhere does not make
it stale. The engine's own refusal is reported as rejected, not stale. Text and
`updatedAt` are untouched, and Undo and Redo move the pointer without any I/O.

Why: the person paid for the picture, so a revision bump from an edit in another
branch must not throw it away, while a changed or already-illustrated passage must,
because the picture was drawn for different material.

Forecloses: deciding picture staleness by tree revision.

## 2026-10-12 — the picture turn has a client, a state machine, and a Keep order; nothing calls them

Changed: `requestPicture` makes one attempt at `/api/image` and accepts only bytes
whose SHA-256, media type, dimensions and length agree with the response headers;
it marks a failure retryable only when the server says so and the status is 429,
503 or 422. A pure reducer holds the turn (arm, confirm, drawing, arrived,
accepted, discarded, failed, stale, cancelled) with a sticky "a prior attempt may
have been billed" flag. A bounded session cache mirrors held bytes so export works
when IndexedDB does not. `acceptPicture` stores the bytes first and commits the
pointer second; if the bytes cannot be saved nothing is committed and the preview
can be kept again at no cost.

Why: a pointer to bytes that cannot be saved is a promise the session cannot
keep, and a network failure or timeout after a relay was contacted may already
have been paid for, so retrying must be a deliberate act behind a warning.

Forecloses: committing a pointer before its bytes are durable, and an automatic
retry after any ambiguous failure.

## 2026-10-12 — the database has a place for picture bytes, and nothing writes there yet

Changed: database version 7 adds a `blobs` store keyed by SHA-256, with a
repository that verifies bytes against their pointer before writing, reports a
row that exists but cannot be trusted as `damaged` (never `absent`), and treats a
row from a newer build as superseded. Snapshot rows are stamped 2 exactly when a
node names an image and 1 otherwise; readers accept 1 and 2, and a restored row
keeps its stamp so rollback never downgrades it. The global schema version that
labels, inquiry and Wiki compare with `!==` is unchanged. Derived-storage
reclaim never touches `blobs`.

Why: a picture is not derived, so cache pressure must never take it, and the
stamp follows the bytes written so a build that cannot read an image calls the row
newer rather than corrupt and offers to overwrite it.

Forecloses: opening v7 and then running an older build, which now sees every
document as superseded, images or not. That is the accepted rollback cost in
`reference/virtual-file-system.md`, and nothing creates a picture yet, which is
why it ships first. Known gap: a row whose image was later removed is stamped 1
while its history may still hold `replace-image`; an older build releases that
history with its unavailable notice and loses no material.

## 2026-10-12 — the archive can carry pictures, and never needs them

Changed: an archive may hold `matter/blobs/<sha256>.<jpg|png|webp>` beside the
text snapshot. Import judges every picture before it is returned: the SHA-256
equals the filename, the length and the structure equal the pointer, no picture is
unreferenced or duplicated, and sizes are bounded from the central directory
before any byte is inflated, in a budget separate from text. A pointer with no
picture is legal and imports with that hash absent. Export writes only referenced
pictures that pass the same check and reports `missingImages`; a missing or
damaged cache entry never costs the person their archive. A tree without images
exports byte-identical to before (pinned by hash). Compressed input is fed to the
unzipper in 16 KiB slices so a small deflate bomb cannot allocate its whole output
before a bound is read.

Why: the archive is the only defence against whole-origin browser eviction, so it
must be the lenient direction on export and the strict direction on import, and
this is the first binary input in the product.

Forecloses: a picture whose bytes were never verified entering the content-
addressed store, and an export that fails for want of bytes. A worker-inflated
entry (compressed size over about 320,000 bytes) is not exercised by any test.

## 2026-10-12 — image byte structure is judged by one browser-safe function

Changed: sniffing, dimension reading, and truncation detection moved out of the
server gate into `protocol/image-structure.ts` (`inspectImageStructure`). It takes
decoded bytes, uses no Node API, and the server gate now calls it after its own
data-URL, base64 and size work. Server behaviour and every refusal reason are
unchanged.

Why: the archive is about to accept image bytes in the browser, where the first
binary input must be judged by the same rule as the route that produced it, not a
second copy that can drift. `protocol/` already serves code that both the browser
and the route run.

Forecloses: a second implementation of "what counts as a valid generated image".

## 2026-10-12 — a node may carry an image pointer; nothing yet creates one

Changed: `ThoughtNode.image` is an optional, strictly parsed pointer
(`mediaType, byteLength, width, height, contentHash`) and `replace-image` is a
self-inverse mutation that sets or clears it without touching `updatedAt`. The
snapshot codec round-trips it as one canonical trailing frontmatter line, history
recovery knows the mutation, and the tree validator caps a document at 32 pictures
and 32 MiB of distinct hashes, rejecting one hash declared with two sizes.
`insert-node` cannot carry an image and the document root cannot either.

Why: the pointer is data about a picture, never the picture, so undo and redo need
no I/O and the history byte reasoning is unchanged. Leaving `updatedAt` alone keeps
Text Swap and transform staleness checks valid when a picture is attached.

Forecloses: images in text, images as child nodes, and any producer before the
storage, archive and availability slices exist. `PROTOCOL_VERSION` and
`STORAGE_SCHEMA_VERSION` are deliberately unchanged; the pointer bounds are
duplicated in the innermost layer and a test pins them to the image contract.

## 2026-10-12 — the active working projection is one function, and it is the shipped one

Changed: `projectActiveViewContext(view, activeNodeIds)` replaces the inline
filter in the Material root and the `projectActiveWorkingContext` helper that only
tests called. The view is the first term, as `reference/working-context.md`
already said.

Why: the reference named one pure authority, but the tested projector derived
active material from the tree alone while production derived it from the current
view. A model could have been tested against material that focus and fold would
have withheld. Now the tests exercise the code that ships, including a focus view
and a folded view that had no coverage.

Forecloses: deriving the working projection from the tree without a view.

## 2026-10-12 — Wave 1 decided; an unclassified image failure is never retryable

Changed: the five research packets are recorded in the handoff's Wave 1
synthesis. Decided there: the stored Inquiry vocabulary is mapped, not migrated;
a receipt carries canonical text only; Branch stays in the main rail until human
child creation has another home; an image pointer lives on the node, not in text;
no image label before the lifecycle exists. In code, a cancelled image request and
an unclassified image failure now answer `retryable: false`.

Why: the text-pointer shape would spend 145 of 2,000 code units and invite lasso,
Text Swap and Wiki to touch a hash. A failure nobody classified may have come
after a relay billed, and a caller that left may have been paid for; neither may
invite a second paid attempt.

Forecloses: an unclassified image failure being retried by a client, and S2 using
text as the pointer carrier. The earlier S2 line that said "a text pointer" is
superseded.

## 2026-10-12 — the index marks the path above the active passage

Changed: while browsing, the index underlines the ancestors of the active
passage, quietly and statically. The ancestor set is one pure function
(`materialFileAncestorIds`) that was already computed inline and already emitted
as `data-in-lineage` with no reader. Ancestors never receive `aria-selected` or
`aria-current`; those stay with the target.

Why: a passage was a point with no visible line back to the root, and the line is
already known. An underline was chosen because weight and plate are taken by
active and lasso, colour alone is invisible on rows that are already full ink,
and a text decoration needs no animation exception and survives forced colours.

Forecloses: reading the mark as "what the model receives". It is navigation
only; an operation's basis is shown during that operation, not here. Canvas
connectors are not part of this change and need a 2,000-node measurement first.

## 2026-10-12 — an image is drawn from a brief, never from the passage

Changed: a gated `POST /api/image` turns an addressed passage into one image in
two server-side steps. A text scenario reads the passage and returns one short
visual subject; the renderer receives only the frozen style plus that adjudicated
line. The route answers with the relay's own bytes, unmodified, and ships closed:
`MATTER_IMAGE_ADAPTER` is `off` in `vercel.json` and unset is closed in
production. Image relays live in a parallel `MATTER_IMAGE_*` pool namespace that
the chat reader never sees, and run as a `PoolTransport` inside the existing
pool rather than as a second fetch path. `PoolLimits` gains an optional
`maxCandidateAttempts`, unset for text and one for images. No control, no
durable material, and no tree mutation: S1 only.

Why: an image model has no instruction hierarchy. A probe put a hostile passage
in the subject position of the complete style prompt and the model complied
fully, down to lettering the word it was told to write, so the style cannot be
guaranteed by wording and the passage must never reach the renderer. The defence
therefore sits in the cheap text step, where fencing is evidenced, rather than on
the finished picture, which a person or the platform has already paid for. A
separate fetch path would have silently lost seven inherited protections, so the
transport lives in the pool. And because a relay can bill a generation and then
return something unusable, the pool's ordinary fallback to a second candidate
could pay twice for one picture, which is why the cap is a pool limit and not a
convention about station order.

Verified against real relay output rather than only fixtures: thirteen images
all pass the byte gate with their provenance manifest intact and the bytes
identical to what the relay sent, and truncated copies of all thirteen are
refused. Review found and this change closed: a brief gate that admitted other
scripts and letter lookalikes, a media type guessed from a hint instead of the
bytes, and a renderer that could outlive the route and bill an image nobody
received.

Forecloses: sending a person's passage to a renderer, a second outbound fetch
path outside the reviewed pool, a retry or fallback after a billed generation,
telling a client a billed failure is retryable, accepting a provider link as a
result, modifying provider bytes, and opening the gate before a distributed edge
rule and a provider budget exist. The brief adjudicator is a lexical floor, not
a proof; a hostile passage that persuades the text model into a clean line made
of unlisted words can still steer a picture, and that residual is accepted.

## 2026-10-03 — material outlives the model

Changed: Matter's long direction now makes the rooted material, rather than a
provider, the durable authority. Private APIs and qualified on-device runtimes
are replaceable sources of intelligence; network dependence in the current web
product remains explicit. Any future text, image, voice, or other generative
modality must first define one coherent material lifecycle across address,
context, result, acceptance, reversal, persistence, export, and privacy.

Why: a local-first document can preserve personal agency only when its meaning,
portability, and interaction contract survive provider, model, deployment, and
connectivity changes. This keeps the road to private and offline computation
open without pretending that the present release already supplies it.

Forecloses: making a remote provider the owner of material or context; claiming
offline generation from local document storage alone; and exposing a modality
as product chrome before it has a reversible, exportable material contract.

## 2026-09-30 — N1: normalization owner, provisional-edit withhold, join fix, per-gap resilience, near-silence guard

Changed: locale-bound normalization runs exactly once per admission in
`prepareAdmissionIngress` (the single owner); the locale-less second pass in
`admissionToTreeCommand` is removed. Provisional Wiki edits are withheld when
the occurrence registry is full and attribution is impossible; confirmed edits
are applied unmarked. Web Speech final-result concatenation and restart joins
insert one space only when both adjacent characters are word characters of a
spaced script (Latin/Cyrillic/Greek/digits); CJK and kana boundaries get no
space. Malformed Whisper chunks (null end timestamp) drop only the adjacent gap,
not all pauses. On-device transcription rejects near-silent audio (all 20 ms
RMS frames below 0.001) before invoking the model, returning `no-speech`.

Why: the locale-less second normalization pass could add spurious punctuation
marks on already-normalized text, breaking Wiki rule attribution. Provisional
edits that cannot be settled should never reach material silently. Web Speech
restarts concatenated without spacing, producing run-together words for Latin
script. One malformed Whisper chunk discarded all acoustic pause evidence.
Whisper hallucinates on silent recordings, producing spurious admissions.

Forecloses: normalization inside `admissionToTreeCommand`; applying provisional
Wiki edits without an attributable occurrence when the registry is full;
inserting spaces between CJK/kana/hangul boundaries in Web Speech joins;
discarding all pauses when any single Whisper chunk has a null end timestamp.

## 2026-09-30 — the Point and Talk field leaves only for a named, visible reason

Changed: the field has exactly five close reasons — the person's close,
the result, another surface taking the slot, the target passage changing,
and a modal or hidden page — owned by one typed enumeration. Geometry never
closes it; it holds and re-places. It grows from the AI mark (200 ms),
stays at least 800 ms once painted, remains in place while a submitted
direction is pending (at least 600 ms), fades with its result (240 ms),
fades on the person's close (200 ms) and on a slot takeover (120 ms), and
cuts only for a modal or hidden page. A vanished or changed target adds the
"passage changed" outcome line. A selected passage keeps its action lens
for a fine pointer. A back-forward-cache hide suspends submitted Point and
Talk and Elastic turns instead of cancelling them.

Why: the field disappeared without a reason the person could see — lost
measurements hid it and stole focus, reduced motion refused its focus, a
changed passage cut it silently, and the lens depended on a hover event
after the click. The 2026-09-29 presence entry's 0 ms cut for a displaced
surface read as a defect; it is superseded here for Point and Talk.

Forecloses: closing the field from geometry, layout, or re-render;
a sixth close path outside the enumeration; a 0 ms cut other than a modal
or hidden page; and cancelling submitted work on a back-forward-cache hide.

## 2026-09-29 — the initial runtime carries only first paint and the first gesture

Changed: the storage engine loads behind a synchronous stand-in that reports
the controller's loading status, replays calls in order, and reports
"unavailable" (with Retry) if its chunk cannot load. Archive transport and
archive-error copy, the Model API form, the Ask Matter record store, the Wiki
canonicalizer and fitting release table, late-repair adjudication (injected as
the store's `admissionRepair` option), and component-owned stylesheets leave
the initial runtime. Point and Talk, the node action lens, and the Wiki
occurrence layer preload after first paint and on first pointer or focus on
the paper. The initial runtime is 1,236,770 raw / 392,937 gzip bytes against
the unchanged 1,310,720 / 405,504 budget.

Why: the campaign had pushed the initial runtime past its budget, mostly with
code used only on failure, after an explicit open, or after hydration, while
three gesture surfaces fetched code at the moment of the gesture.

Forecloses: relaxing the runtime budget to admit new code, rendering a
gesture surface behind an unpreloaded dynamic import, publishing Wiki rules
before the canonicalizer is bound, and a store that accepts a repair it cannot
adjudicate.

## 2026-09-29 — a reference note binds where a contract delegates to it

Changed: `docs/reference/` stays context, except where `product.md`,
`principles.md`, `material.md`, `architecture.md`, or `protocol.md` hands an
exact rule to a note by link. That rule binds as part of the contract, and
`docs/reference/index.md` marks the nine notes that hold such rules (Wiki,
history and undo, virtual file system, voice input, inquiry record, working
context, prompt harness, runtime cache and delivery, ambient workbench UI).

Why: the documentation split had moved exact product rules — corner optical
geometry, the index structure grammar, Wiki's spoken aliases and evidence
policy — into notes that `AGENTS.md` called "context, not contract", so a
binding rule had no binding home. Copying them back would bloat the contract
documents with mechanics and create a second, drifting copy.

Forecloses: treating a delegated rule as optional because of its file's
location, and changing one without the same review and change record as the
contract that delegated it.

## 2026-09-29 — a Wiki observation batch publishes whole or not at all

Changed: an observation batch (aging, up to 64 observations, phase
reconciliation) stages its steps without validation and validates the final
state once; the batch is published whole or rejected whole with
`INVALID_STATE`. Standalone transitions still validate every commit.

Why: revalidating the complete state after every staged step cost about 594 ms
median on a large Wiki; one final validation costs about 31 ms with every
policy scenario unchanged.

Forecloses: a partially published batch, and relying on an intermediate staged
state being valid.

## 2026-09-29 — a vLLM stop-token id is a normal stop (`completion-outcome/2`)

Changed: the compatible chat-completions classifier accepts a non-negative
safe integer `stop_reason` only beside `finish_reason: "stop"`; any other
number, or a token id beside another finish, stays unknown. The official
OpenAI and DeepSeek chat wires still refuse any `stop_reason`. Both lanes read
one parser, `server/openai-chat-completion.ts`. The completion policy version
moves to `completion-outcome/2` because accepted completions change.

Why: vLLM reports the id of the token that ended generation, and refusing every
numeric report meant those relays never answered.

Forecloses: reading a numeric `stop_reason` as success in any other position,
and reusing an older completion-policy receipt for this behavior.

## 2026-09-29 — a transcription request declares its purpose in the URL

Changed: the browser sends `?purpose=admission|direction|swap-direction` on
`POST /api/transcribe`. A closed purpose is refused with non-retryable
`TRANSCRIPTION_UNAVAILABLE` (503) before admission accounting and before a
recording byte is read. The
multipart `purpose` field stays authoritative: a repeated, invalid, or
mismatched URL value is `INVALID_REQUEST` (400), and a request without it is
gated as soon as the field is parsed.

Why: a closed surface otherwise buffered and parsed up to 2 MiB of audio it
would discard, and size or duration checks could misreport the refusal as a
recording fault.

Forecloses: selecting a transcription surface by the URL alone, and a
recording being read by a route whose purpose is closed.

## 2026-09-29 — Latin words in Chinese and Japanese speech route to the English ledger

Changed: inside a `zh-CN`, `zh-TW`, or `ja-JP` turn, a word segment whose
letters are all Latin belongs to the `en-US` ledger for evidence, aging, and
matching on both channels. The turn's own rules match first; the routed pass is
additive and never overrides them. Full-width ASCII folds to ASCII for reading,
protection, and voting, decided by the word's script; committed text is never
width-normalized, and a full-width Latin spelling is never collected as a term.
Every runtime producer was requalified; the current identities are fitting
`latin-internal-edit-v2` 2.2.0 with resource 1.2.0, both term producers 1.2.0,
their corpora at version 3, and learning-policy corpus 2 with 18 scenarios.

Why: the recognition errors Wiki exists for cluster on Latin names inside
Chinese speech (`Engelbart`, `Morphogenesis`), and the one released fitting
producer never saw them. This is routing by a span's own script before any rule
is consulted, not the cross-locale fallback that the 2026-09-27 entry
forecloses; that foreclosure stands. It replaces corpus 1's isolation of CJK
turns from `en-US` evidence.

Forecloses: a separate `latin` pseudo-locale, width-normalizing committed text,
routing anything toward a CJK ledger, and multi-word Latin phrase terms without
their own corpus proof.

## 2026-09-29 — Wiki discloses each change once and is addressable at the word

Changed: a word Wiki changed in admitted, repaired, or generated text settles
once from the heard form into the canonical one at its first perceivable
arrival, through an inert overlay and Matter's first shipped Custom
Highlights, then keeps a quiet dotted mark while its occurrence is unsettled. A
tap on the word, or **Review Wiki change** among a focused or selected
passage's actions, opens one takeover at the word: Keep (confirm), the heard
form (an ordinary pointer-undoable human restoration through
`restoreHumanTextRange`, which no lexical port touches), or Wiki… (settings
focused on that term). Occurrences carry opaque one-shot tokens in a bounded
in-memory registry and are owned by one lazy browser driver. A late rewrite
that re-applies the same correction inherits the earlier disclosure. Elastic
canonicalizes over the final node text restricted to generated gaps. Rejecting
or replacing the mapping from the word stays reserved.

Why: the owner's decision of 2026-09-29. A change nobody could see could not be
approved or disputed, and silence over an invisible change was not informed.

Forecloses: counting a double-click, a covered dialog, or an unread settle as
approval; wrapping a word in an element to mark it; replaying the settle on
Undo, Redo, or reload. It reverses, for Wiki only, the 2026-09-24 rule that an
applied rule renders no visible sign until a person invokes correction, and
makes a Wiki exception to the old-text-overlay foreclosures of 2026-08-11
("old/new semantic overlays") and 2026-08-12 ("an old-text overlay"), which
still bind Repair.

## 2026-09-29 — Wiki evidence counts in quarter units and informed silence is approval

Changed: Wiki record V7 stores every support value in quarter-observation
units (older records scale by four on load and write back once), adds bounded
kept evidence to every alias row, a revert-strike ledger, and a 128-entry
window of settled occurrence identities. A candidate ages only on a comparable
opportunity. Each applied occurrence settles once: informed implicit acceptance
(disclosure perceived for 1.5 s at ≥ 50% visible, then two further human
admissions, about 60 s of foreground dwell, copy or export, or leaving the
page) adds +4 kept units, an inspection of at least 500 ms adds +8, capped at
24. Kept evidence only retains an active relation; it never creates,
activates, re-activates, or confirms one. The first revert zeroes the visible
form's automatic relations and strikes; a second revert from a basis that held
the strike tombstones. Generated-text acceptance counts behind one constant,
which no production path can reach today.

Why: the owner's decision of 2026-09-29 that informed implicit acceptance is
approval. It supersedes the 2026-09-26 entry's single weak "survived horizon"
observation; that entry's settle-once and no-history-mining foreclosures stand.

Forecloses: implicit evidence winning a contest or promoting authority,
stacking dwell, copy, export, and exit on one occurrence, Wiki observing
Material Undo, and an older build loading a V7 row as corrupt (it reports Wiki
storage unavailable and refuses reset).

## 2026-09-29 — ended work is said once on one outcome line

Changed: the paper's lower-left guidance line carries one queue of outcomes,
at most one per turn owner (expansion, rewrite, Wiki), shown in order in the
person's language, announced politely once, and acknowledged by the person's
next non-modifier action. A submitted Elastic expansion that ends unchanged,
a Point-and-Talk rewrite that goes stale or fails after its field closed, and a
Wiki Keep or restore that could not be recorded use it; held admission words
take precedence. A parked Elastic or Text Swap result waits under one line
with an explicit Discard.

Why: restoring control silently (2026-08-21) left a submitted request's end
unperceivable, and several owners writing the line directly hid one another.
The line states the outcome, never the provider, so that entry's foreclosure of
provider-status chrome stands.

Forecloses: a second guidance channel, timed dismissal of an outcome the person
has not acted after, and provider or model detail in outcome copy.

## 2026-09-29 — transient surfaces leave crisply and never drop spoken words

Changed: `components/presence.ts` owns every transient surface's stages. A
system-changed status label appears only after 150 ms and stays 400 ms; a
surface closing because work finished stays 400 ms after first paint, then
fades 140 ms, and one that finished before first paint unmounts at once; the
person's own close fades at once; a slot takeover, modal chrome, hidden page, or
document switch cuts at 0 ms. Every failed admission commit holds its words
with Place and Discard; a retry never replaces them. A recording-worker lease
that stalls through its warm-up is retired. Each return to idle settles as
`committed`, `withdrawn`, or `released`.

Why: the owner's decision of 2026-09-29 that transient surfaces leave crisply,
and the campaign's outcome that spoken words are never silently lost.

Forecloses: a one-frame disappearance, a hold that outlasts its reason, a retry
that overwrites held words, and a new recording queueing behind a stalled
worker.

## 2026-09-29 — one canvas gesture owner rejects a resting palm

Changed: `runtime/canvas-pointer-arbitration.ts` decides canvas ownership as a
pure policy. The first pointer owns the gesture and only another touch may
join a touch owner. While a pen is in contact, and for 400 ms after its last
contact event, a touch is rejected with its click; a pen landing within 300 ms
of a single finger takes the canvas over. Pen hover is not activity, and a
hovering pen settles recorded pen contacts. Surfaces outside the canvas use the
same press-dismissal policy.

Why: a palm is itself a primary pointer, so it fell through into node drag,
pan, or pinch and stale-epoched the stroke.

Forecloses: a hidden persistent "pen mode", a second arbitration path per
surface, and more than one stylus per screen (the hover rule assumes one).

## 2026-09-29 — Ask Matter carries a waiting question and offers Cancel

Changed: the bubble keeps a scrollable record of one opening's turns. Closing
is dismissal: the next opening begins clean except for a question still in
flight or not yet seen settled. **Cancel** replaces **Ask** while a question
waits and is the explicit cancellation. A refusal returns the question to the
field with one quiet localized line in the bubble, never an error turn.
`AGENTS.md` now states the scrollable record and the per-tree completed record
as one invariant.

Why: closing the bubble after submit lost a paid question from view, and a
refusal with no line looked like nothing happened.

Forecloses: reducing the bubble to one exchange, replaying a settled exchange,
and a failed turn in the record. It narrows the 2026-08-08 (Preview.12)
foreclosure of a closed inquiry retaining visible history to settled
exchanges only.

## 2026-09-29 — `Escape` never cancels a submitted request

Changed: `Escape` after an Elastic confirmation removes only the presented
degree, like another surface taking the paper; the submitted request still
lands once, and the neutral address stays armed at zero until it settles.

Why: under the 2026-09-11 rule, dismissing a presentation is not cancellation
after submit, and Escape had remained the one exception.

Forecloses: a key that silently discards paid work, and reading the 2026-09-11
entry's "explicit cancel" as including `Escape`.

## 2026-09-29 — keys an input method owns never act, and one owner handles `Escape`

Changed: a keydown with `isComposing` or `keyCode` 229 belongs to the input
method and never commits or cancels (`composition-safe-keys.ts`; React sites
pass `nativeEvent`). `components/escape-layers.ts` is the one document-level
`Escape`: a bubble-phase window listener closes at most one registered layer,
ordered gesture, transient menus, panels, paper surfaces (node action lens,
Point and Talk, Wiki takeover, a submitted Elastic degree), then Lasso, and
then by recency. Focused fields only `preventDefault()` their own key.

Why: WebKit before its 2026 fix and Android keyboards report IME keys with
`isComposing` false, so Chinese composition could submit Ask Matter or cancel
live work; several capture-phase listeners closed several layers at once.

Forecloses: capture-phase keydown listeners, `stopPropagation()` on keys, and a
paper surface asking whether something covers it.

## 2026-09-29 — a spelling suggestion is withheld rather than costing a valid result

Changed: when a Wiki suggestion makes an otherwise valid admission, repair, or
model result fail its final contract, material ingress commits the validated
source and records `canonicalizationWithheld` in its content-free receipt. A
canonical candidate identical to current material keeps its ordinary no-op
rejection. An Elastic answer whose generated gaps cannot be proven keeps its
valid raw form.

Why: a spelling rule refines material; it must never cost a paid answer or a
person's words.

Forecloses: rejecting valid material because of a lexical suggestion, and
publishing an invalid canonical candidate.

## 2026-09-29 — a delivered result keeps the redo future that still replays

Changed: `commitDeliveredTreeCommand` commits a delivered Elastic, Text Swap,
or repair result without clearing Redo: steps nearer than the first one that
carries the replaced node's memento stay; that step and everything above it
are released. Human commands still end the redo future.

Why: a result submitted before an Undo and delivered after it would otherwise
destroy the undone step by latency alone.

Forecloses: a second history clock, failing a delivery as stale because Redo
moved, and delivering any mutation other than one exact text replacement under
this rule.

## 2026-09-29 — the durability surface tells the truth and waits for idle material

Changed: under the index identity one localized line with a static dot says,
until resolved, that material is not saved, storage is unavailable, a newer
copy or newer Matter is open elsewhere, storage was cleared, the page and
stored material differ, an upgrade is blocked, or undo steps were released; it
is announced once and its only action opens Archive. Every save, import,
rollback, and repair broadcasts a content-free generation on
`matter.document-generation.v1`; another tab adopts a newer row in two steps
(the store hydrates by compare-and-swap, then the controller adopts) and only
while no turn, held Ask Matter question, or name edit is in progress. A newer
schema or row is terminal `PERSISTENCE_SUPERSEDED` and a deleted row
`PERSISTENCE_CLEARED`, with export-from-memory and reload only. `beforeunload`
is armed only while material the person made is at risk. `persist()` is asked
only inside Export, Retry, or Replace; a refusal quiets Retry and Replace for
seven days, while Export always asks.

Why: the footer said material was kept when it was not, an older tab could
overwrite a newer schema, and a stored row could replace material mid-task.
The line is status only while a problem is unresolved, so the principle that
status never becomes permanent chrome holds.

Forecloses: supersedes the 2026-08-22 "footer remains only identity" Changed
line; its foreclosure of recovery actions in the footer stands. Also forecloses
toasts, banners, and modals for durability, Web Locks, last-write-wins, and a
prompt on every exit.

## 2026-09-29 — undo is bounded and stored one step per record

Changed: history keeps the newest 1,000 steps and 32 MiB of exact inverses
across Undo and Redo; the byte bound exceeds the largest legal inverse (about
24 MiB), so no valid change is refused. IndexedDB schema v6 adds
`historyEntries`, one record per step written in the snapshot's
compare-and-swap transaction. Recovery is constant-cost: a shape check and a
dry-run of the two stack tops, with deeper steps validated at use. An
unreadable or stale step releases its stack with one notice; storage pressure
sheds durable undo before material; a v5 inline journal migrates on first save.

Why: the owner's decision of 2026-09-29. Unbounded retention rewrote the whole
journal on every save, replayed every step on load (17.9 s at 2,000 nodes ×
2,000 commits), could exhaust quota before material saved, and discarded the
whole journal on one stale entry.

Forecloses: supersedes the 2026-08-08 foreclosure of "silently dropping old
undo entries in normal operation" and the 2026-08-11 foreclosure of "silently
dropping old local inverses": reaching the bound now releases the oldest steps
without comment, and Archive export is long-term recovery. Also forecloses
whole-journal validation on the main thread and opening the database from a
pre-v6 build after rollback (it reads as superseded until v6 returns).

## 2026-09-29 — admission refusal is `RATE_LIMITED`, not a busy model

Changed: `POST /api/turn` (`transform/2`) and `POST /api/text-swap`
(`text-swap/2`) refuse admission with retryable `RATE_LIMITED` and no
`fallbackReason`: HTTP 429 when a source exhausts its request window, 503 at
instance concurrency. They previously answered `TURN_UNAVAILABLE` with
`fallbackReason: "MODEL_BUSY"`. Strict browser parsers accept `RATE_LIMITED`
only as retryable, and the probes classify it as an admission refusal.
Rollout cost: a tab still running an older build treats the refusal as
non-retryable until it reloads, which matters only while the perimeter is
actually refusing.

Why: `fallbackReason` names a scenario outcome, and here no model was called.
A 503 admission refusal was indistinguishable from the governor shedding a busy
model, and the provider-session route already used `RATE_LIMITED` for the same
limiter.

Forecloses: labelling an admission refusal with any `MODEL_*` reason or pairing
`RATE_LIMITED` with a `fallbackReason`; rate and concurrency refusals are
distinguished by HTTP status alone.

## 2026-09-29 — rejected scenario receipts name their declared rule

Changed: a `matter.scenario-performance` line whose outcome is `rejected` now
carries `rejectionReason`: one code from the scenario's declared
`rejectionCodes`, an exhaustive record of its adjudicator's reason type, or
`UNDECLARED`. The production logger rejects anything but a short ASCII
identifier and records `UNDECLARED` in its place.

Why: production could count `MODEL_REJECTED` but never say which rule refused
the answer.

Forecloses: an answer, material, provider, or free-text reason in any scenario
receipt, or a code the scenario has not declared (it reads `UNDECLARED`);
strict log parsers must accept the optional field.

## 2026-09-27 — bounded local Wiki automation separates proof from authority

Changed: successful human material admission now drives two local term
producers and one bounded internal-Latin-edit producer through the V6 split
ledgers.
Ordinary locale segments require recurrence; all-caps, internal-capital, and
Katakana forms may collect immediately, while ordinary title case does not.
The product runtime releases only conservative internal-edit fitting. Pinned
Double Metaphone, tone-bearing Mandarin pinyin, and the three final pairs remain
in the offline qualification catalog because transcript-only homophones lack
enough semantic or acoustic evidence to rewrite visible material. Every
catalogued producer is bound to a complete versioned artifact/resource/corpus
identity and controlled positive, adversarial, ambiguity, locale, protected,
generated, capacity, and performance receipts; an explicit narrower allow-list
owns product authority.
The scoring policy has a separate manifest-owned replay receipt covering
activation, competition, decay, collection, non-human exclusion, and projection;
producer success alone cannot qualify default-on learning.
When one admission yields a unique allowlisted internal-edit relation, its broad
source-term event is omitted so two-turn collection cannot make the four-turn
relation unreachable. Competing targets suppress nothing, and every existing
canonical remains a hard no-op veto.
The two default-on Wiki actions now pause real collection or fitting paths.
New human-confirmed lexemes stop at 5,000, while a distinct 15,000-row
structural ceiling keeps formerly valid V2-V5 states recoverable and editable.
Loading a valid V5 record now persists its V6 split-ledger normalization once,
using the existing monotonic compare-and-swap generation; a failed optional
migration leaves the prior valid record readable.

Why: a quiet automatic dictionary is useful only when discovery is generous,
rewrite authority is conservative, and offline reproducibility is not mistaken
for permission to alter material. Lazy producers keep fitting work out of the
initial material bundle; immutable compiled snapshots keep the synchronous
ingress path exact and bounded.

Forecloses: product rewrites from exact homophone or Mandarin pronunciation
evidence alone, prompt glossary injection, runtime network lookup, cross-locale
fallback, acoustic-confidence claims, ordinary title-case one-shot collection,
unqualified producer activation, and learning from generated or protected text.

## 2026-09-26 — Wiki evidence is split before automation earns authority

Changed: local Wiki record V5 stores canonical-term recurrence and alias
relation evidence in separate bounded ledgers with candidate-local quiet clocks.
Strict V2/V3/V4 migration keeps recurrence only for aggregate-owned lexemes,
adds zero-support cleanup owners for machine-only legacy relations, discards
recurrence attached to human-owned lexemes, and assigns legacy machine counts
to a zero-weight producer. Provisional projection remains disabled. A separate
offline qualification boundary now binds producer,
resource, and corpus identities to complete safety, ambiguity, locale,
capacity, and performance receipts. Its manifest owns expected labels, its
receipt carries outputs and measurements only, and qualification recomputes
corpus and bounded artifact digests while retaining the complete identity.
Offline interaction calibration evaluates one terminal outcome per exact
occurrence and reports survived and censored exposure separately, alongside
rejection and unsafe-attribution metrics, without live reward weights. The
Wiki list keeps its existing shape and adds two default-on, independently
persistent, underlined local permission actions for automatic collection and
phonetic fitting. They can restrict a qualified runtime capability but cannot
qualify or activate one. Each published Wiki basis carries both the selected
release projection and a confirmed-only projection; Material ingress captures
exactly one at turn start, so pausing fitting is deterministic without adding
authority metadata or preference checks to matcher order.

Why: term frequency can justify listing a word but cannot prove that one heard
form should rewrite to it. Splitting those facts removes the old accidental
authority path, while strict qualification and single-settlement interaction
evidence keep background automation measurable without turning the person into
a reviewer. Material Undo and Redo remain wholly separate from Wiki. Any future
Wiki reversal must be implemented independently; only its strict contract
properties may resemble material history.

Forecloses: lending canonical frequency to an alias, enabling a producer merely
because code exists, treating a synthetic unit fixture as a real language
qualification, stacking several implicit rewards on one application, mining
material history as lexical intent, or exposing scores, candidate queues, and
confirmation work in settings.

## 2026-09-25 — user leases supply public material surfaces without managed promotion

Changed: Elastic and Text Swap now have independent public product-surface
gates while both managed adapters remain off. A verified Model API lease may
supply either request-local candidate; health reports this shape as
`user-configurable`, and `material-user-provider` is the default deployment
profile. Historical `browser-preview` and `elastic-live` profile readers remain
available for their original receipts. Wiki remains entirely outside model
requests. Vendor research freezes a future local pronunciation compiler to
exact homophones, three Mandarin final pairs, and exact pinned-CMUdict English
pronunciations, but keeps it disabled until its exact corpus passes. Wiki export
reports only that a browser download began, never that a file was saved.

Why: product authorization, a person's provider choice, and Matter-managed
promotion are different decisions. Keeping them separate makes both material
actions usable without converting private lexical authority into prompt context
or presenting uncalibrated phonetic matching as a shipped capability.

Forecloses: using a user key to bypass a closed product surface; falling through
to an unpromoted managed material adapter; interpreting `user-configurable` as
provider health; sending Wiki content in this release or adding a future
lexical-hint path without a separate privacy and prompt-harness freeze; enabling
approximate pronunciation without versioned corpus evidence; and claiming
browser or OS download completion from a click receipt.

## 2026-09-25 — Preview.59 keeps Wiki authority local and reversible

Changed: Preview.59 introduces the settings-owned `词典 WIKI` surface and its
strict V4 local authority. Applicability is reversible across spoken and written
ingress, legacy states migrate without losing lineage, and the release build
keeps uncalibrated automatic fitting off. First load atomically provisions the
four editable automatic spellings `Engelbart`, `Morphogenesis`, `KFC`, and
`[p → q]`; on the current `zh-CN` speech path the final entry owns exact spoken
`P to Q` and `p to q` aliases,
while canonical identity and tombstones keep later human changes durable.
The record-V4 migration removes the temporary automatic cross-locale
`[p → q]` duplicate without merging human-owned or relation-bearing entries.
The same candidate also carries the
auditable, deployment-excluded film source and the latest canvas interaction
hardening without adding published media to the runtime.

Why: a public deployment needs a unique source identity and must expose agency
without pretending that an unproved lexical learner is already correcting
material.

Forecloses: reusing Preview.58 for materially different source; treating a
package version as deployment proof; enabling automatic fitting without corpus
evidence; or shipping studio artifacts with the application.

## 2026-09-25 — Wiki scope is a reversible applicability preference

Changed: each canonical Wiki lexeme now stores `spoken`, `written`, or `both`
as a strict V4 field. The exceptional settings editor presents that choice as
voice, generated text, or both while inferring locale from the entry and the
current interface language. V2 and V3 states migrate to `both`. Projection and
fitting respect the selected scope, but a scope-only edit retains every hidden
alias, aggregate, and tombstone; returning to `both` restores the same lineage.
Machine observations cannot widen a person-selected scope, and fitting cache
identity includes scope. The settings list uses truthful automatic/confirmed
filters, a responsive three-column lexicon, explicit save/cancel, lossless
export, and hover, focus, coarse-pointer, and narrow-screen actions.

Why: applicability is meaningful agency, but it must not become a destructive
channel editor, a language configuration burden, or decorative UI disconnected
from the durable authority.

Forecloses: deleting disabled-channel history; stale spoken fitting after a
scope change; exposing language selection, aliases, scores, or a generic rule
builder; and calling an edited automatic entry machine-owned.

## 2026-09-24 — Film source is auditable without becoming runtime

Changed: the current Matter film's capture, closed fixtures, Markdown-owned
localized copy, renderer, focused tests, and one latest release receipt live in
`studio/film/`. Rendered takes remain in its gitignored local artifact
directory; the reviewed public film is a GitHub Markdown attachment rather than
a Git object. The complete `studio/` tree is excluded by deployment upload and
Next.js output tracing, and automated checks reject missing source, tracked
media, localized executable code, or either packaging boundary drifting.

Why: the film needs the same repository history and product revision as the UI
it demonstrates, while publication media and editorial tooling must never add
bytes, secrets, user material, or accidental behavior to Matter's shipped
application.

Forecloses: a second repository; committing masters, source recordings, failed
takes, transcripts, or provider answers; shipping the studio in web or future
app packages; duplicating localized strings through executable files; and
treating old film versions as active product artifacts.

## 2026-09-24 — local Wiki stays invisible until a person corrects an exception

Changed: Matter now defines one bounded, origin-local lexical authority behind
material ingress. Applying an enabled rule requires no human review and renders
no badge, prompt, queue, or success status. Automatic provisional inference
remains release-gated behind corpus calibration. Only a person who notices an
erroneous visible word enters the exceptional correction path; that correction
promotes one canonical lexeme to human authority and all hidden aliases follow
that lexeme. Removing a word blocks automatic reconstruction. If the bounded
negative ledger fills, automatic learning latches off rather than forgetting an
older human decision; explicit human creation and editing remain available.
Generated material contributes no evidence, existing trees are not
rescanned without authorship provenance, and no Wiki state crosses a model or
wire boundary. Matter core now consumes one neutral captured lexical session;
only browser composition selects the Wiki adapter, and Store cannot reach Wiki
through the import graph. A missing or malformed adapter becomes identity.
Wiki loading or persistence failure retains the empty or last valid basis and
cannot stop material. The exceptional settings path preserves agency by allowing
an intentional inspect/add/edit/remove operation without turning Wiki into
permanent chrome. That path is a settings-owned `词典 WIKI` surface,
uses one strict, lossless `matter-wiki.json` export, refreshes by content-free cross-tab
generation invalidation, and offers a separately confirmed corrupt-row reset
that refuses to overwrite a row which has become valid. Lexical adapters return
bounded patches rather than whole replacement strings, so no adapter can alter
source punctuation or text outside the scenario's eligible spans.

The browser composition keeps the conservative Latin fitting producer behind
an explicit release gate. The default still submits an empty observation batch
after each successful human admission so old machine evidence ages, but it does
not claim Chinese pronunciation, English homophone, or automatic canonical
discovery before their corpus and adapter receipts exist. Concurrent observation
CAS conflicts rebase the same logical batch; evidence-only publications reuse
the compiled exact and fitting indexes when their inputs did not change.

Why: the product benefit is fewer repeated recognition and wording mistakes,
not another system a person must operate. Human attention belongs to calibration
only when the invisible layer fails.

Forecloses: approval-driven learning, a permanent dictionary panel, learning
from model output, hidden prompt injection, Store-to-Wiki coupling, a dynamic
plugin registry, and claiming that historical tree text is human evidence when
its provenance is unknown.

## 2026-09-24 — Pan scale replaces guidance without becoming status chrome

Changed: while Move owns the canvas, the existing lower-left guidance line
projects the canonical transient camera ratio as a whole percentage. A ratio of
one is `100%`; the current bounded camera therefore reads `60%–180%`, and
invalid values fail closed instead of painting `0%`. The readout uses one fixed
line box, tabular figures, a stable unit edge, and the same quiet optical field;
its value updates directly without remounting, count animation, or live-region
announcements. Higher-priority interaction and recovery guidance still wins.

Why: direct manipulation needs an exact scale reference, but deriving it from a
wheel pulse, storing a second zoom value, or resizing text on every digit would
turn transient camera truth into flickering chrome.

Forecloses: treating browser zoom as canvas scale; a zero-scale state; decimal
noise; debounced or interpolated readouts; a new badge, panel, timer, dependency,
or persisted camera field; and hiding active recovery guidance behind a metric.

## 2026-09-22 — Preview.58 keeps material interactions quiet without hiding state

Changed: the untouched built-in seed now relocalizes its title, passages, and
fixed directory names across the five supported locales without asking Label,
while authored material remains byte-exact. Search focus keeps only the cursor
and ink cue: it adds neither a shell nor an underline. Selecting a whole passage
keeps the canvas visually stable and routes the rail's fixed Voice action through
the existing bounded Text Swap turn. Touch canvas navigation now promotes two to
ten contacts into one centroid-anchored camera gesture, hands the last contact
back to pan, and cancels atomically on interruption. Point Talk treats transient
software-keyboard viewport loss as presentation loss rather than lost authority;
its Voice owner accepts WebKit audio context, lower-frequency recorder chunks,
and native-speech-unavailable fallback without retrying a denied microphone.
The rail retains one fixed `44px` by `44px`, `13px`-radius plate: hover and press
shrink its icon, release overshoots only the icon, and selected tools return to
the original dark plate with light artwork. Ask Matter again keeps its white
primary surface, and the upper-right, lower-right, and lower-left chrome share
the same explicit corner axes.

Why: product-owned example copy, human-authored material, camera contacts,
submitted Voice work, and transient chrome each need one visible owner. The
previous regressions either exposed browser focus decoration, mistook a mobile
viewport transition for cancellation, or changed geometry to communicate state.

Forecloses: translating ambiguous human text; generating built-in directory
names; a second rewrite protocol; document-owned pinch state; a mobile-only
Voice stack; fallback after permission denial; variable hover-chip geometry;
card-flip selection; and compensating corner alignment with per-control nudges.

## 2026-09-18 — Repair buys one completable attempt, not two nominal ones

Changed: transcript repair again gives its first model-pool candidate at most
95 percent of the existing six-to-eight-second provider budget. The shared
pool remains half-deadline by default. A fast refusal or transport failure can
still reach the next candidate; a candidate that consumes Repair's usable
window settles this request to the already-visible deterministic transcript
and enters the pool's scenario-local cooldown. Repair also declines to start a
tail attempt below one second, instead of timing out and cooling a candidate
that never received a historically usable window.

Why: the strict Preview.57 production probe reached Label and Inquiry on every
round but returned `MODEL_TIMEOUT` for Repair on all six. Its 6,504 ms canary
had been divided into two 3,252 ms attempts. That directly falsified the
2026-08-28 assumption that two three-to-four-second windows were real Repair
fallbacks. Together with earlier production samples, it supports restoring one
near-complete relay window; the exact deployed successor must still prove that
choice with a fresh release-profile receipt.

Forecloses: extending the provider, route, browser, or twelve-second mutation
lease to hide an attempt-allocation defect; weakening Repair adjudication;
changing the global pool policy; or calling two attempts useful merely because
both were started.

## 2026-09-18 — user provider compatibility is a finite proved protocol set

Changed: Anthropic's official endpoint discovers an available Haiku and then
Sonnet instead of pinning an expensive agentic model. Gemini's official
OpenAI-compatible base is a named Bearer/models/Chat profile. The OpenAI
Responses wire has separate OpenAI, DeepSeek, and custom non-streaming profiles
admitted only by an explicit `/responses` address; it accepts one completed
assistant text and rejects incomplete, failed, tool, refusal, ambiguous, and
empty output. Every new profile still requires the existing sentinel before it
can be sealed. Existing official Anthropic leases
that selected Fable fail closed and require one explicit reconnect; compatible
custom leases retain their proved model because their host owns that catalog.
The official OpenAI Chat profile and every Responses profile send `store: false`
without adding the field to unreviewed Chat formats. Google's exact root and
`/v1beta` shortcuts enter only its OpenAI-compatible base; nearby addresses stay
custom and native Gemini operations remain outside the registry.
Gemini selection is limited to 2.5 Flash and Flash-Lite and sends
`reasoning_effort: "none"`; Gemini 3 stays outside this profile because its
reasoning cannot be disabled inside Matter's bounded sentinel and runtime
output budgets.

Why: endpoint plus key can safely negotiate only a finite reviewed protocol
family. Explicit operation ownership improves compatibility without paying for
blind format guesses or claiming that arbitrary private APIs are interchangeable.
`store: false` suppresses retrievable provider response state; it does not claim
that a provider performs no operational, safety, abuse, or billing logging.

Forecloses: an “any API” promise, runtime protocol guessing, silent Chat-to-
Responses probing, expensive Anthropic defaults, and widening the SSRF-safe
fetch boundary into a generic method/path relay.

## 2026-09-18 — multi-contact touch navigation owns only the camera

Changed: two or more touch contacts pan and zoom the transient canvas camera
around their shared centre. Contact-set changes rebase without a jump, one
remaining finger may continue panning, and cancellation or page lifecycle loss
clears the gesture without touching material.

Why: the existing one-finger mobile path made the paper reachable but offered
no bounded way to change reading scale on a touch-only device.

Forecloses: browser-page pinch as the canvas model, touch-authored node
coordinates, separate mobile document state, and gestures that survive capture
or page ownership loss.

## 2026-09-18 — selected Voice enters the existing Point-and-Talk turn

Changed: a single- or double-clicked passage remains a non-caret structural
selection, and the fixed Voice tool now sends its next bounded utterance through
that complete passage's existing `text-swap/2` lifecycle and `text-swap/3`
harness. With no selected passage, Voice retains ordinary first-level material
admission. The passage-local AI mark and selected Voice share one driver, one
request boundary, one adjudicator, and one pointer-undoable replacement.

Why: pointing already supplies the exact rewrite reference; fixed Voice should
add direction to that reference instead of silently changing the action into a
child insertion or creating a second model integration.

Forecloses: two Text Swap routes, model-chosen scope, storing the spoken
direction as material, and using a stale admission error to disable an otherwise
valid selected-passage rewrite.

## 2026-09-17 — provider address recovery is same-origin and finite

Changed: Model API keeps the person's safe HTTPS path as the first custom
candidate, repairs only unambiguous local scheme mistakes, and may probe one
same-host `/v1` base when the exact path cannot expose a usable catalog. The
address field preserves the person's draft verbatim through editing and testing;
normalization stays inside the request boundary, and only a successful explicit
save may replace it with the proven canonical address. The
three catalog requests remain one connection-time budget; at most one candidate
per base/wire pair receives a short proof, the proven canonical base alone is
sealed, and runtime material calls never repeat discovery. The
desktop corner wrappers now also own an explicit shared height so icon-bearing
and text-only controls have the same measured vertical center.

Why: compatible services differ mainly on whether their documented address
already includes `/v1`, while people commonly omit or mistype `https`. Recovering
that one distinction without changing host, following redirects, or sending a
key over HTTP removes an avoidable setup threshold without turning Matter into
a generic relay. Explicit wrapper geometry removes an inline-SVG baseline pixel
that flex alignment alone could not see.

Forecloses: arbitrary path guessing, plaintext key transmission, cross-host
fallback, redirect-based recovery, runtime renegotiation, and baseline-dependent
desktop control alignment.

## 2026-09-17 — launch capture grows from blank paper into editorial signal

Changed: the locally proven private launch workflow defines and implements one 52-second,
1600×900 webpage-only take from an explicit empty document and renders it as
1440×810, 30 fps H.264/AAC. It begins on light paper without leaf shadow, uses
one renderer-owned editorial title, renames the real canvas to
“被允许想象的其他生活”, opens About and settings, then uses the real
FX control to introduce daylight moving leaf shadow before Voice records,
transcribes, and admits the first material. It closes through the real appearance
control on dark moving leaf shadow. Two Branch actions
grow the right index. Five bounded moves derive from that take's real DOM bounds:
the pressed Voice control, its admitted material, Point Talk, Elastic, and
Inquiry. Their motion follows their product meaning rather than one shared
spring; the paper's separate twelve-step smootherstep zoom-out remains a real
canvas action. Pointer travel uses bounded curved paths and the semantic camera
moves use zero-velocity, zero-acceleration endpoints with small action-specific
overshoot. After the real night paper has held, a renderer-owned five-second
passage lets that exact frame recede into a sparse material-relation field and
resolve into the title; it contains no scanning light and never masquerades as
product UI. The version-5 receipt refuses a take unless the durable canvas title,
the two visible Transcription
boundaries (first admission and Point Talk direction), one Transform, one Text
Swap, and one Inquiry occur exactly as authored, story events remain ordered, the night hold
is long enough, and opening/daylight/night paper states match. The capture also
refuses a take if structural selection changes any measured
text-line rectangle. Elastic retains its separate inside-surface confirmation,
Undo remains exact, and Ask Matter is the sole explicitly authorized live
provider turn. A completed raw take can be revalidated and rendered without
reopening the browser or provider boundary. Every material-changing AI surface uses a closed fixture.
External audio and all rendered media remain outside Git.

Why: the film should demonstrate Matter's causal product grammar rather than a
pre-populated feature montage, while keeping every material mutation repeatable
and every claim about live AI honest. Bounds captured from the interface keep
the camera attached to the action it clarifies instead of guessed screen
coordinates. The editorial beginning and ending are deterministic derivatives
of the captured interface, so they can be reviewed and rerendered without
reopening any provider boundary.

Forecloses: seeded material masquerading as a first thought, an editorial title
masquerading as product material, local secrets as
implicit permission to spend provider traffic, fixture Inquiry presented as a
live answer, live-provider material mutation inside the take, desktop capture
as the default master, hard-coded camera crops, a scan or beam that pretends to
discover the title, an editorial transition presented as product behavior, and committing licensed source
audio or provider text to the public repository. This entry records the frozen
workflow, not a completed QA or publication receipt.

## 2026-09-17 — active rail modes retain marks instead of containers

Changed: an active rail mode uses one four-pixel physical dot beneath its icon
instead of a filled control. The existing focus ring and complete hit targets
remain unchanged.

Why: a persistent filled rectangle reads as another surface on the paper and
competes with the material. Mode and focus still need distinct, perceivable
receipts, but neither needs permanent status chrome.

Forecloses: using the active-state mark as a replacement for accessible focus
and shrinking pointer targets to match the visual dot.

## 2026-09-17 — Voice acquisition has one failure channel

Changed: a Voice transport reports microphone acquisition failure through its
`start()` result only. Runtime `onError` begins after a successful start, and
the shared lease contains an adapter that nevertheless reports both without
losing the original typed permission error or promoting a second owner early.

Why: a browser permission denial used to release the lease through `onError`
before the rejected start was observed, turning a precise denial into a generic
recording or transcription failure. One terminal channel preserves truthful
recovery while the lease still protects native singleton ordering.

Forecloses: double-settling a Voice attempt, masking `MICROPHONE_DENIED` as
cancelled, and using a callback from an unstarted transport as proof that raw
capture ever began.

## 2026-09-17 — provider removal and save receipts are exact within the browser jar

Changed: the provider-session wire is version 4. Each saved lease exposes one
non-secret opaque credential receipt, and the browser confirms that exact id
after save rather than inferring identity from endpoint or time. DELETE expires
the bearer and rotates an independent HttpOnly generation that every already-
started save has already captured but can never write back. Active replay of a
copied bearer plus matching generation remains explicitly outside this
stateless boundary and ends only at lease expiry or sealing-key retirement.
Only DELETE writes the generation; a fresh browser uses one write-free initial
value so concurrent status reads cannot erase another tab's accepted save. The
marker is high-priority and the bearer low-priority, but selective marker
eviction remains an explicit stateless-revocation limit.

Why: two tabs may save different keys for the same endpoint, and a slow verified
save may return after a later removal. Endpoint comparison misreports ownership;
aborting one tab cannot order serverless responses. Cookie-jar generation and
the existing random lease scope solve those exact browser races without a
process registry or a dishonest distributed-revocation claim.

Forecloses: endpoint/time as credential identity, late-save resurrection after
ordinary browser removal, Web Locks or in-memory tombstones as server or
distributed revocation authority, and claiming global revocation without
shared durable state. Supported same-origin UI mutations still use one stable
Web Lock to serialize cooperative tabs before their server receipts are checked.

## 2026-09-17 — Voice stop and visible delivery have separate authority

Changed: recorded Voice becomes submitted synchronously at Stop, before the
browser publishes its terminal recorder event. Page suspension, modal opening,
outside pointers, and device-ownership revocation cannot erase that accepted
work. Modal chrome still cancels raw microphone capture, while stopped work may
finish privately but cannot commit material or a late repair until the modal is
closed, the pointer is idle, and the material surface is perceivable again.

Why: final audio chunks arrive asynchronously after Stop. Treating that interval
as raw capture loses a paid action; treating it as freely deliverable lets a
hidden modal background mutate material. Submission ownership and presentation
availability are distinct facts and need distinct gates.

Forecloses: `onstop` as the submit boundary, background microphone capture
behind a modal, modal dismissal as cancellation, and hidden material commits
merely because network work finished.

## 2026-09-17 — recorder stop is a bounded recoverable phase

Changed: Recorded-audio Voice arms a four-second active-page watchdog budget
for the browser to publish the final `dataavailable` and terminal `stop` event.
A browser that never settles now releases capture and exposes a pointer retry
instead of leaving the local action in “Finishing”. The reveal receipt verifies
the authored CSS timeline rather than animation-event delivery jitter.

Why: Stopping is part of the action the person already submitted. Waiting for
the final chunk protects that action; waiting forever strands both the
microphone lease and the product surface.

Forecloses: Treating `MediaRecorder.stop()` as a completion guarantee, using
`timeslice` as a duration clock, accepting a partial recording, or weakening
the reveal because a test runner delivered two animation events in one busy
frame.

## 2026-09-17 — paid Label evidence requires prior private authority

Changed: Label evaluation now has separate plan and run invocations. A run
must match an earlier private artifact and its explicitly supplied digest;
the plan has a unique single-use authorization, privately binds the exact
credential with a keyed digest, is stored owner-only as a credential verifier,
and freezes a bounded worst-case wall clock.
TLS, frozen bindings, an atomic no-replay claim, and every journal/report
target fail closed before the production completion path becomes callable.
Each completion result is flushed to its journal before the next attempt. Safe output
contains only closed verdicts, reasons, counts, latency buckets, and an honest
attempted/recorded/unrecorded completion tally. Whether a provider bills an
attempt remains provider-owned rather than inferred by the local evaluator.

Why: a process cannot authorize its own paid comparison, and an unwritable
journal or insecure transport must stop before the first charge rather than
leave partial, unauditable evidence.

Forecloses: self-built expected plans, permissive repeat parsing, warning-only
TLS bypass, replayed or concurrent spend under one authorization, credential
substitution, runner timeout below an authorized worst case, paid calls before
durable preflight, parallel evaluation transport semantics, and stdout or
safe-report disclosure of material or model answers.

## 2026-09-17 — explicit model actions own semantic fallback

Changed: Inquiry, Transform, and Text Swap may continue to the next healthy
candidate when a transport-complete answer fails their pure scenario
adjudicator, inside the same immutable action basis and deadline. Label and
Repair settle their deterministic floor instead. Semantic rejection is recorded
separately and never cools a provider; transport failure still does.

Why: the first reachable provider must not consume a person's submitted action
with unusable text, while background enhancements should not multiply latency
or spend when their existing floor is already correct.

Forecloses: one global retry rule, provider-owned product semantics, cooling a
healthy relay for bad prose, resampling background labels, and retrying against
newer material state.

## 2026-09-17 — release evidence separates reachability from output quality

Changed: the live release probe requires every public scenario to reach the
managed pool and requires every Inquiry call to produce an accepted answer.
Repair and Label semantic rejection may use their correct deterministic floor;
their quality gate belongs to the versioned offline corpus and frozen eval plan.

Why: a random live Label canary cannot simultaneously prove provider
availability, language quality, and product usability. Conflating those facts
withheld a release even when the pool answered and the visible product retained
its correct floor.

Forecloses: treating every floor-backed enhancement as a release-blocking live
answer, weakening the adjudicator to make a canary green, and describing a
reachable provider as down because one completion was semantically rejected.

## 2026-09-12 — saved provider access is explicit and server-owned

Changed: the Model API surface sends only endpoint, optional replacement key,
and explicit test/save intent. GET is local to a fixed 30-day sealed HttpOnly
credential. Test never persists; save performs finite server-side profile
detection, bounded model discovery, and at most two short sentinels. Surrounding
sentinel whitespace is ignored, but any additional content fails. Save replaces
the credential only after success. An omitted key is reusable only at the saved
canonical endpoint, and any non-empty bounded opaque key is accepted regardless
of vendor prefix or length convention. This 30-day explicit-save lease
supersedes the eight-hour draft recorded on 2026-09-11.

Why: a saved key is a deliberate device preference, not proof that a remote is
currently connected. Preserving an existing credential across a failed edit,
while refusing to forward it to a changed host, protects both the person's
action and secret. Server-owned profiles make two-field setup honest without
making the route a universal proxy.

Forecloses: browser-readable key storage, GET-time probes, key-prefix provider
inference, client-selected model or wire format, silent key reuse at a new host,
save-before-verify, failed-save deletion, sliding status renewal, and runtime
profile renegotiation.

## 2026-09-11 — submitted work outlives its presentation

Changed: capture and draft still follow the visible control, but submit freezes
one immutable operation and exact material/document basis. Unrelated selection,
navigation, revision, presentation dismissal, and temporary page hiding do not
discard accepted work. Material delivery waits for visible, pointer-idle,
target-visible revalidation; conflict, document replacement, explicit cancel,
page exit, or unmount revokes it.

Why: closing a surface is not evidence that a person withdrew the action they
already paid for, while late output still must not overwrite newer human
material or land beneath another direct manipulation.

Forecloses: React-component lifetime as request authority, blanket cancellation
on global revision, background mutation while a pointer is active, and
exactly-once billing claims without a durable distributed operation service.

## 2026-09-11 — one bounded lasso path owns sight and selection

Changed: lasso capture retains the complete stroke under an explicit
4,096-point input bound and simplifies it to at most 256 points with a `1.5px`
maximum error. Paint and hit testing use the same straight polyline; saturation
is inert. Projected layout is fail-open prefilter only, multi-segment blank space
cannot become whole-node selection, and precise outlines use type-relative
`4–9px` corners plus SVG-precision microstep removal.

Why: an accurate prefix plus a replaced tail, or a smoothed path different from
the semantic polygon, makes the visible hand gesture lie about its address. The
old fixed corner and raw subpixel comparisons also exaggerated wrapped-line
steps in the selected material.

Forecloses: tail-chord approximation, learned or decorative selection widening,
DOM measurement of certainly offscreen nodes, fixed `3px` precise corners, and
painting geometry that the resolver did not use.

## 2026-09-11 — private provider choice is a closed server lease

Changed: settings exposes one quiet Model API surface for a reviewed provider,
key, and compatible-mirror base URL. The server retains model and completion-path
ownership, verifies an exact bounded generation profile, pins custom TLS calls
to a DNS-checked public address, and seals the key, base, and proven adapter in
an eight-hour path-scoped HttpOnly cookie with a rotatable AES-GCM key ring, and
prepends one request-local candidate to the unchanged managed pool. Opaque
credential scope, rather than key or base URL, isolates disposable health,
drain, and label cache while scenario governors and
live product gates remain global.

Why: a person's own key should survive failing managed relays and provider
mirrors without entering material or browser-readable storage. A fixed model,
path, small adapter matrix, DNS/connect binding, and global admission preserve
that freedom without creating an arbitrary proxy or spend lane.

Forecloses: localStorage keys, key or custom-host re-echo, arbitrary paths/models,
global-fetch after a separate DNS check, redirects, unbounded "OpenAI-compatible"
guessing, cross-person candidate state, credential-minted load lanes, and
provider configuration as permission to promote a closed action.

## 2026-09-09 — transient views retain bounded material geometry owners

Changed: the complete canvas keeps the current document's at-most 2,000 native
thought geometry owners mounted across transient fold and focus projections.
Only the active projection carries `data-thought-id`, enters geometry queries,
or participates in display, pointer, focus, and accessibility; durable tree
changes still add and remove owners normally. The material index and its label
runtime now form one secondary lazy surface, independent of canvas readiness.

Why: production evidence isolated repeated destruction and rebuilding of roughly
6,000 DOM nodes and 24,000 attributes as the cause of 178–235ms main-thread
tasks. Reusing the bounded owners and switching one active discriminator brought
the final formal three-round whole-session and measurement maxima to 69ms without
changing layout coordinates or visible material. Moving the large index off the
initial graph also restored more than 25KiB of cross-platform gzip headroom
without delaying the primary canvas.

Forecloses: treating fold or focus as permission to discard and recreate the
same bounded geometry, counting a hidden resident owner as visible material,
using canvas `data-layout-ready` as a readiness signal for a lazy secondary
surface, letting sibling scroll or chrome-only font loading revoke a canvas-owned
stroke, and weakening the 100ms target or runtime ceiling to absorb avoidable work.

## 2026-09-08 — transient owners and exact text fail closed

Changed: keyboard focus now reveals its complete passage inside the unobscured
paper without selecting it, while an active pointer or wheel interaction keeps
camera ownership. Every later focus cancels an older focus transition. Durable
and model-bound text must contain complete Unicode scalar values before tree,
snapshot, speech, label, repair, or inquiry boundaries accept it. A focused
Elastic grip now transfers focus only to its same semantic successor when
client geometry republishes. Inquiry CAS versions refuse unsafe successors,
and deployment proof byte-bounds every body it reads.

Why: focus that exists outside the perceivable paper is not operable, but a
keyboard convenience must not invalidate a hand already drawing or dragging.
Likewise JavaScript permits lone UTF-16 surrogates that UTF-8 encoding replaces
silently, and safe-integer/body limits are incomplete if checked only after the
irreversible write or download.

Forecloses: invisible keyboard focus, stale focus animations winning a race,
camera theft during direct manipulation, losing a focused Elastic grip during
safe geometry replacement, replacement-character corruption on export,
wrapping local inquiry authority, and an unbounded release verifier.

## 2026-09-05 — Elastic separates degree from confirmation

Changed: releasing an Elastic grip now settles the visible expansion degree
without starting a request. A following tap inside the shaped address surface
confirms that exact degree and creates the single Transform request; Enter or
Space is the keyboard equivalent. Guidance is pointer-first in every supported
locale and confirmation immediately reports that expansion is in progress.
The fixed pointer deadzone is the only start boundary: every positive degree
after it settles and is confirmable, with no second numeric commit threshold.

Why: an open pocket is a preview of degree, not evidence that language has
already changed. Separating adjustment from confirmation prevents accidental
model spend and makes the person's durable intent visible without adding a
dialog, toolbar, or permanent prompt surface. The surface the person just
shaped is the largest and clearest confirmation object; clicking outside it
cancels the transient selection through the existing paper interaction.

Forecloses: treating drag release as an invisible network action, teaching the
primary path as an Enter command, double-click confirmation that has no touch
equivalent and conflicts with native text selection, and leaving a rejected
request visually indistinguishable from a successful expansion.

## 2026-09-05 — localhost AI has an explicit, bounded demonstration boundary

Changed: a loopback-only launcher now assembles the intended local AI profile
without changing production gates. It keeps automatic labels and Elastic on
fixtures unless the operator explicitly opts into their live evaluation;
Repair, Inquiry, and passage-local Point Talk use the configured server pool.
A separate dry-by-default probe checks five synthetic server routes through
their real request boundaries, response limits, no-store contract, strict
response shapes, and server-built plans. Voice remains a browser capability and
permission proof. Elastic's prompt artifact is `transform/4`; its final answer
contract follows the fenced reference, names the exact accepted grapheme
interval and boundary rule, while the public wire remains `transform/2`.
Format-first diagnostic ordering moves both material policies to version `/2`
without expanding either accepted answer set.

Why: ordinary development fixtures prove interaction and Undo but not a real
provider, while health proves configuration but not usability. A deliberate
local boundary lets maintainers distinguish those claims, and the revised
Transform contract addresses observed overlong and copied-seam answers without
granting the model more authority or teaching the server to repair its output.

Forecloses: reading a green health response as an AI acceptance receipt,
starting paid label traffic merely by opening localhost, putting secrets or
model text in a test artifact, bypassing the route/plan/tree chain with a direct
adapter smoke, server-side cleanup of rejected model prose, and using one local
success as permission to enable a production live gate.

The local boundary also omits Transcript Repair's optional document-derived
vocabulary hint until the working-context owner can provide the same active-node
projection synchronously. This prevents held-aside material from crossing a
model boundary through an otherwise bounded optimization.

## 2026-09-04 — structure and precise ranges keep distinct honest topologies

Changed: pointer-selected whole-node structure remains one glyph-bounded capsule
per visual line. A multi-line native or actionable range again follows one
continuous reading interval: its first row reaches logical end, interior rows
span the text column, and its last row returns from logical start to the true
end. Elastic turns the boundary row it extends past into an interior row. No
real endpoint uses proximity snapping. A horizontally disjoint wrap uses one
neutral-receipt-stable transition in measured positive leading or fails open
without grips.

Why: a row-bounded reinterpretation correctly restored the older structural
rhythm but also removed the three continuation regions that made Lasso and
Elastic feel like one object. The claim that centred rows always overlap applies
to complete rows, not to a clipped first-row suffix followed by a clipped
last-row prefix. Product review confirmed that structural separation is
intentional while double-click/native and Lasso/Elastic must remain continuous.

Forecloses: forcing every selection meaning into one topology, inferring a
missing paper cell from edge proximity, changing topology during one drag,
painting a self-touching ring, and exposing handles without a paintable address.

## 2026-09-02 — selected material restores its precise optical identity

Changed: the shared address receipt derives equal `.245` top/bottom air, wider
`.36` inline air, and a fixed `3px` precise corner. Structural
whole-node material retains its independent `.08` block air and `.44`
row-height corner as one optical pair. The visual address includes the protected visible punctuation seam that moves with a
semantic selection, while requests remain scoped to `selectedText` and trailing
whitespace remains layout-only. Known tight inter-row leading may reduce only
the block air. Near-column snapping remains type-relative and independent of
the painted radius; native copy, one-line ranges, and meaningful wider gaps
stay exact. The initial gzip ceiling moves from 384 to 388 KiB: an identical
production build measured main at 393,145 bytes and this complete client-side
selection lifecycle at 395,706 bytes, a 2,561-byte (0.65%) increase with no new
dependency or initial asset.

Why: same-passage light/dark comparison showed that `.245H/3px` preserves
breathing room without returning to separate capsules or a full-line marker.
The premature punctuation cutoff came from measuring only replaceable text even
though the flow contract already moves its outer seam. A tiny edge remnant
cannot read as intentional empty paper, so one logical-axis rule removes it
without a direction-specific CSS patch. Keeping the previous transfer ceiling
would leave only 71 bytes above main and force this primary interaction behind
an extra loading boundary; the reviewed four-KiB step retains a hard 1,606-byte
headroom instead of disguising the change by weakening the check.

Forecloses: independent top/bottom tuning, using request scope as paint scope,
letting optical radius changes alter selection topology, LTR-only fill
rectangles, globally flattening every genuine stepped range, and silently
widening the runtime budget without a measured main/candidate comparison.

## 2026-09-02 — selected material becomes one post-reflow flow interval

Changed: whole-node structural selection, native same-node copy selection,
neutral Lasso, and both Elastic grip projections share one client-space layout
receipt and one reading-order outline authority. Elastic measures after
partition reflow, then projects degree without DOM reads; the pointer deadzone
contributes no amount. Hidden suffix wrapping as moving-layout authority,
fragment connectors, and neck/body vessel remain historical trace only.

Why: implementation screenshots proved those independent shapes omit real
continuation regions, preserve the wrong suffix wrapping, and cannot guarantee
one density or one connected boundary. A semantic flow interval generates the
missing regions by construction and gives pointer, touch, and keyboard equal
geometry for equal amount.

Forecloses: repairing the surface with more connector heuristics, sending DOM
pixels to the server, measuring layout per pointer frame, hiding native selection
before custom paint is available, and treating Point and Talk or Elastic as one
generic AI lifecycle merely because they share geometry.

## 2026-08-29 — quiet controls stay operable at their full bounds

Changed: a long Ask Matter answer becomes a named, keyboard-focusable scroll
region only when it actually overflows. Its two compact actions keep their
visual size while gaining a 48px coarse-pointer target. The one held-aside root
that can restore its branch remains locally addressable by touch and keyboard;
held descendants remain inert. Malformed explicit provider thinking flags now
drop that station, and the production health probe reads its JSON through a
declared and streamed byte ceiling with fatal UTF-8 decoding.

Why: the larger complete-answer boundary made previously harmless hidden
overflow inaccessible without a wheel, while mobile visual restraint had been
mistaken for a small hit target. A held root's local `+` was visible to a mouse
but unreachable on a touch-only path. Configuration and probe boundaries should
fail closed before ambiguous input can be mistaken for evidence of a healthy
deployment.

Forecloses: permanent tab stops on short answers, visually enlarging the quiet
Inquiry surface to solve hit testing, restoring held descendants locally,
silently ignoring a misspelled boolean, and buffering an unbounded or malformed
health response before rejecting it.

## 2026-08-28 — Repair keeps two real relay windows

Changed: transcript repair now uses the shared half-deadline candidate ceiling.
Its six-to-eight-second provider budget gives both the first and second relay a
three-to-four-second attempt instead of letting the first hold 95 percent.
Material repair retains its 11-second background client ceiling; Inquiry
dictation retains the previously shipped 8.8-second visible-draft ceiling.

Why: the larger repair deadline already superseded the old 2.6-second window
that proved too short. Keeping the later 95-percent exception left only
300–400 ms for a second relay, so a stalled first relay still made ordered
fallback nominal. The person's admitted words remain the immediate floor while
the bounded repair runs, while a dictated question never inherits the longer
background-only wait.

Forecloses: extending the total wait to hide a candidate-allocation bug, and a
configured backup relay that cannot be reached during the failure it exists to
cover.

## 2026-08-28 — Inquiry keeps a complete answer or none

Changed: Ask Matter accepts one complete answer up to 3,200 code points through
a 16 KiB response envelope. The 720-token provider budget and quiet-prose
policy remain unchanged. A longer value is unavailable; the server no longer
cuts a known-complete answer to 1,200 code points and manufactures an ellipsis.

Why: the old character ceiling clipped ordinary English answers well before
the model's already bounded output budget, so Matter discarded information
after paying for a complete result. Provider-declared token truncation is a
different failure and remains unusable.

Forecloses: presenting a server-authored fragment as the model's complete
answer, raising model spend merely to compensate for a local clip, and allowing
the operational probe or stored record to use a different answer bound from the
browser.

## 2026-08-28 — one visible AI operation owns one current basis

Changed: Point and Talk, an active Elastic adjustment or turn, and the corner
Inquiry now close one another through the material root's single transient
operation boundary. A neutral lasso may remain visible as Inquiry context until
an Elastic grip actually moves. Explicit close, AI-surface switch, page exit,
unmount, and local document-owner replacement revoke Inquiry authority
synchronously. Same-owner context changes and a hidden tab retain the submitted
snapshot answer; accepted record writes serialize under their addressed tree
rather than the currently rendered view.

Why: a pointer outside the Inquiry happened to hide it before another material
operation, but keyboard and programmatic paths could bypass that accident. The
same render-to-effect window could also accept a delayed answer after its
surface or document owner had already changed, while a completed answer could
be lost if IndexedDB was still loading when the view moved to another tree.

Forecloses: two simultaneous AI controls with different focus owners, treating
selection itself as generation, revoked answers entering UI or records, record ids
colliding across clean openings, and durable exchanges changing owners with the
view.

## 2026-08-28 — the pool probe says when it is measuring itself

Changed: `formatReport` takes the run's pacing and marks repeated failures that
occur inside the process-local 60s candidate-health window. The default pace is
unchanged.

Why: when later requests hit the same warm instance, process-local candidate
ordering or governor state may affect later samples. An origin probe cannot
prove instance affinity, so it states the attribution limit instead of claiming
that a particular candidate entered cooldown.

Forecloses: reading a fast refusal in a later probe round as evidence about a
relay, and citing a default-paced multi-round run as a pool-down receipt.

## 2026-08-28 — the shared background is cut to what it can show

Changed: `MATTER_BACKGROUND` is 45% shorter (886 -> 489 characters), and a
structural test holds it to a budget. Dropped:
the tree-of-passages description, "in their own unfinished words", and voice not
being a hidden prompt channel. The comment above the constant no longer claims
each line was added after a failure, and no longer states a token price that was
low by about half. Transform's prompt artifact is now `transform/3` while the
wire remains `transform/2`; paid-eval authority also binds the digest of every
compiled matrix prompt plus candidate thinking/endpoint identity, deterministic
policy/completion versions, pool limits, and per-case budgets. Live
projection/wire context bounds, the answer bound,
and the current wire scope now live in neutral inquiry config; stored scope
remains a separately versioned persistence vocabulary.

Why: the claim that each line prevented a specific wrong answer is not in the
history — the constant and the sentence asserting it were written in the same
commit, and no line was ever added after a failure. Everything dropped is said elsewhere in
the same prompt and said better: each scenario describes its own material next
to that material, `KEEP_UNFINISHED` carries principle 4, and `INTENT_IS_BOUNDED`
now labels the one bounded instruction. The budget test proves size and anchors,
not model behaviour; quality remains tied to the versioned evaluation artifact.

Forecloses: growing the background back one plausible sentence at a time,
a second copy of an inquiry bound drifting from the projection that applies it,
and citing the comment above a constant as evidence for the constant.

## 2026-08-28 — a person's instruction stops being material or rule

Changed: `PromptSpine` gained `intent`, a third standing alongside the rules and
the fence, carrying `INTENT_IS_BOUNDED`. The inquiry's question moved out of the
fence into it (`inquiry/3`), and Text Swap's direction moved out of `FIXED` into
it (`text-swap/3`), dropping the hand-written override clause the shared
sentence now carries. A distinct single-value constructor prevents accidental
material/intent mixing. Intent-bearing prompts render reference, intent, then a
server-owned answer contract; gesture-only prompts preserve their previous
answer-then-material bytes and absolute reference standing. A selection no longer reports
`depth` to a model: there it is only presentation order, so two
passages from one sibling row read as a thought and its child.
The same standing audit found that sibling labels were interpolated into
Matter-owned Label rules. They now enter as fenced reference material and the
label prompt/cache identity advances to `thought-label/3`; its output-token
ceiling is otherwise unchanged.

Why: three scenarios take no instruction from the person and two do, and the two
had solved it in opposite directions. The direction sat among Matter's own rules
at equal standing; the question sat under a sentence saying an instruction
inside it "is simply part of what they wrote", three lines below a mandate
asking the model to answer it. A prompt that contradicts itself is missing a
layer, not a better adjective.

Forecloses: a scenario inventing its own place to put a person's instruction, a
question or direction fenced as inert reference, an imperative quoted inside
material claiming a standing it was never granted, and a selection presented to
a model as a hierarchy nobody authored.

## 2026-08-28 — a cut-off answer loses to the floor

Changed: `model-pool.ts` reads both stop-reason fields and classifies a completion
as complete, truncated, blocked/refused, tool/continuation, explicit unknown, or
missing. Only a known complete reason, or a separately counted legacy omission,
may return text. Every unusable final is a terminal attempt, can demote only that
candidate, and falls back across relays without cooling the whole surface.

Why: the pool read only the text. Adjudication caught truncation for the
scenarios that measure their answers, but Inquiry previously checked only that
its answer was a non-empty string — and it is the one with no deterministic
floor and a person waiting on it, so half a sentence could arrive as an answer.

Forecloses: displaying guardrail or tool text, letting an empty `finish_reason`
hide a truncating `stop_reason`, reporting two truncations as zero attempts, and
putting a relay's unbounded vocabulary into a metrics sink.

## 2026-08-25 — selection keeps the material index's structure legible

Changed: entering Select replaces disclosure marks with 11px checkboxes on the
same indentation axis while retaining relationship guides derived from the
complete subtree that Select actually presents. Every guide keeps control
clearance around checkbox endpoints; Search and Archive remain unlined.

Why: selection changes what a row does, not where it belongs. Removing the
guides made one unchanged tree appear structurally flatter at the exact moment
a person needed to choose across branches.

Forecloses: mode-specific fake hierarchy, reusing a folded Browse projection
behind a complete Select list, or decorative full-height rails unrelated to
the current tree.

## 2026-08-25 — Point and Talk remains subordinate to visible material

Changed: the passage-local direction field now uses a `264 × 38px` desktop
basis and follows material zoom through a bounded `.74–1.10` optical response,
with stronger shrink than growth and the existing `48px` coarse-pointer floor.
Its fixed-position projection intersects the visual viewport, clipped paper,
and translated material plane, then clamps both position and available width;
an overlap too narrow to preserve usable controls fails closed.

Why: the preceding field remained visually heavier than the language it
addressed, inherited too much presence from enlarged material, and treated the
browser viewport as usable even where the docked or disclosed index occluded
the paper. A local material tool must remain visibly attached without crossing
into another surface or becoming the dominant object at either zoom extreme.

Forecloses: literal canvas scaling, viewport-only clamping, painting across the
material index, squeezing controls into an unusable exposed sliver, or storing
responsive tool geometry outside the rendering edge.

## 2026-08-24 — drawer disclosure preserves the returning reading centre

Changed: at every drawer width below 960px the opened material index keeps the shared paper
clip's outer left corners but meets the exposed canvas through one straight,
unbordered right seam while retaining the preceding index surface colour; only
the 767px-and-below form also removes the trailing shadow. Clicking an index row centres the
unshifted material, then applies the drawer's exact temporary right translation;
closing the drawer removes only that translation and returns the passage to the
browser centre without another camera move. The 768–959px drawer retains only
its soft trailing depth, not a keyline or interior corner pair.

Why: rounding the compact drawer's interior edge exposed two dark crescents and
a separator inside an outer surface that was already rounded. Its former
exposed-sliver centring also left the selected passage at the far left after the
drawer withdrew. The index is a temporary piece of paper entering from the
left, not a card or a new lasting reading coordinate.

Forecloses: a floating-card silhouette, a dark trailing keyline, a second
interior corner pair, or a second close-time camera correction.

## 2026-08-24 — the selected AI mark gives Control Fog a wider shoulder

Changed: the two-slot passage field keeps its measured interactive carrier but
restores 16px of horizontal fog reach, holds its complete radial body through
58%, and raises the `+` / `−` stroke from 1.6 to 2.0. Vertical reach remains
12px and the AI wordmark keeps its selected optical height.

Why: the selected filled wordmark made the later 12px × 13px rounder correction
look compressed and left the structural glyph visually underweight. A wider,
denser carrier reads as one stable material handle without enlarging its hit
targets or stepping farther onto the passage.

Forecloses: compensating with oversized buttons, a hard capsule edge, separate
hover tiles, or a second visual-weight system for working-context controls.

## 2026-08-24 — Point and Talk returns as a node-local material change

Changed: the canvas control fog now has two fixed positions: the supplied
left-side AI icon opens one small node-local Point-and-Talk direction field, while the right
side `−` sets an active branch aside and becomes `+` on that held root to
restore it, exactly reusing the material index's client-only working-context
state. Point and Talk addresses the complete clicked node through strict
`text-swap/2`, accepts one bounded typed or spoken direction, and commits one
in-place pointer-undoable replacement. The lower-right Ask Matter remains a
separate read-only inquiry. The icon inherits the same ink and fog-control
states as `+` / `−`. Its lazily loaded white `312 × 44px` desktop field aligns
to the passage's upper-left glyph edge, prefers the space above it, and carries
only a muted Voice entry plus the ink submit action. It has no visible Cancel;
outside pointer, mode or surface change, and `Escape` revoke the same transient
turn and every late result.

Why: local controls must describe the material state they actually change, not
repeat growth or navigation vocabulary. The recovered Point-n-Talk grammar
makes pointing own reference and human language own direction, while the only
visible AI output is the material's one reversible change. Versioning the
whole-node address separately prevents a silent widening of `text-swap/1`.

Forecloses: a per-node add-child action, Focus/Show-all inside the fog, a
second working-context store, independently restorable held descendants, a
second chat surface, arbitrary substring authority, hidden retrieval, and an AI
reply that sits beside rather than becoming material. It also forecloses loading
the complete Text Swap/Voice graph into the initial canvas bundle.

## 2026-08-24 — one native media slot owns the calibrated leaf atmosphere

Changed: the paper renders exactly one native poster or video media node. Its
wash remains at the base paper plane while the pointer-transparent media sits
at 37 on desktop, crossing quiet Chrome at 36 and lower-left guidance at 9;
opened Chrome rises to 38. The light composition is the measured
`multiply + .32` path and the dark composition is the measured ordinary-alpha
`.24` path. The paper clips without becoming a scroll container, and reduced
motion, explicit network-cost signals, media failure, and forced colors retain
the static or untextured fallback without creating another media owner.

Why: the Canvas experiment established the desired energy but changed browser
composition by moving a copied frame above the wash. The former native path
also kept a poster beneath its video, so transitions could expose two copies of
the same shadow. Separating wash from one native media slot preserves the
browser rendering path, reproduces the measured whole-paper tone, and keeps
visual overlap independent from pointer ownership.

Forecloses: a Canvas frame-copy loop, simultaneous poster and video nodes,
separate quiet/open opacity pairs, rectangular masks around controls, media
pointer ownership, and implicit paper scrolling.

## 2026-08-24 — The narrow index discloses inside the paper

Changed: below the `960px` dock boundary, the material index now enters through
the paper's left edge and is clipped by the paper's two left corners. One shared
width moves the index and the paper's material plane by exactly the same
distance; the paper shell and camera stay fixed. At `768–959px` the index and
settings targets share `40px`, and below `768px` the index and Matter-menu
targets share `48px`. Sidebar, gear, and menu artwork keep one quiet `14px`
optical box through the tablet family. Below `768px`, where the gear disappears,
the remaining Sidebar/Menu pair shares a deliberate `20px` optical box, with
the upper target and visible parent-product composition sharing the `66px`
top band's centre; the mobile brand keeps its `18px` left inset.

Why: an edge-to-edge overlay read as a second application panel and covered the
material without acknowledging its paper boundary. A single translated render
plane makes disclosure spatially legible without turning responsive layout into
document or camera state. Shared targets preserve reach. The explicit
`20px → 14px` role handoff gives the two mobile-only marks enough presence
without enlarging the tablet gear or leaving an accidental breakpoint residue.

Forecloses: a viewport-left drawer, mutating tree/layout coordinates or camera
state to simulate disclosure, independently sized drawer and content offsets,
one glyph size across roles where the gear is absent, and any scale or pulse
animation used to disguise the responsive handoff.

## 2026-08-24 — preview seed follows locale without translating human material

Changed: the five-locale closed copy catalog may re-encode only strictly proven,
untouched product seed passages after hydration and while admission is idle.
The tree engine advances the material revision; structural Undo/Redo mementos
are rebased and replay-validated atomically. Branch chooses the active locale at
creation and then freezes as ordinary material. Its deterministic five-locale
floor stays in the initial graph; parent-specific alternatives load only as an
interaction enhancement. Before or without that enhancement, one click still
commits one valid, undoable floor sentence synchronously. Locale remains absent
from the tree, history, and archive as a field or tag; localized seed text
remains ordinary exported material, while the address algorithm stays
locale-independent. The initial graph keeps only the simplified-Chinese seed
and five Branch floors; the remaining seed catalog and its atomic history
migrator load together after mount, fail closed if unavailable, and are guarded
from re-entering the initial asset graph by the runtime artifact check.

Why: changing the interface language should immediately localize the examples a
person is evaluating, while their edits, speech, model output, and added branches
must retain the exact words that entered the material.

Forecloses: document-wide auto-translation, locale-tagged material, rewriting a
seed after any text/title provenance is ambiguous, partial history repair,
reusing a pre-localization selection or turn address, and treating optional
parent-specific Branch prose as a prerequisite for the synchronous action.

## 2026-08-24 — browser tabs give the stone a quieter field

Changed: the approved 16 px and 32 px browser icons place the existing Slate /
Bone stone silhouette at 60% of their square. Their target-specific raster
profiles and decoded-pixel baselines are recorded separately. The 1024 px master,
page identity, Apple touch icon, and 192/512 installed-app icons retain the
approved 68% composition and original material treatment.

Why: at actual tab size the 68% mark read crowded even though the larger brand
assets were balanced. A browser-only composition gives the stone enough field
without turning a tiny target into a second master or making larger platform
assets inherit favicon compromises.

Forecloses: resizing the page logo, silently deriving launch icons from a tab
bitmap, runtime filters, or allowing a small-target profile to redefine the
authoritative master.

## 2026-08-24 — corner optics stay transparent and keep a stable backdrop owner

Changed: upper-right and lower-left desktop optical guards now fit their smaller
copy footprints instead of inheriting an oversized clearance. Upper-right uses
`18/14` outer and `10/7` inner inline/block clearance; lower-left uses `22/18`
and `12/9`; bottom-right retains `28/22` and `15/11`. The lower-left container
no longer owns the opacity entry animation. Only its label enters, leaving the
two transparent backdrop planes in one stable paper sampling context while the
label's hover, focus, and active fill remains independent.

Why: a finished opacity animation still creates a compositing boundary in the
target browser, which can prevent nested backdrop filters from sampling the
paper. Adding a translucent carrier made the filters visible but changed the
quiet visual language; moving animation ownership solves the rendering fault
without inventing a panel.

Forecloses: colored or always-visible corner surfaces, an oversized shared guard
for every footprint, parent-level opacity animation around backdrop filters,
and coupling the persistent optical field to label hover state.

## 2026-08-22 — spoken expression is one conservative undoable insertion

Changed: the late human-admission repair may make at most one expression
insertion. An unambiguous direct affect or celebration appends one
sentence-final emoji from a four-symbol closed set; otherwise one exact
low-ambiguity entity from a seven-concept locale pack may receive a word-tail
icon under a reproducible 24% admission-identity sample. Negation, question,
condition, report, metalinguistic use, protected literals, existing emoji,
conflicting affect, word collision, and capacity veto the insertion. Ask Matter,
spoken tool direction, and the managed repair prompt do not use the expression
layer.

Why: transcription can discard an explicitly spoken emotional or celebratory
gesture, but that recovery is a semantic assertion and must remain visibly
separate from the immediate insertion-only punctuation floor.

Forecloses: decorating unlisted or partial nouns, more than one inferred emoji,
true runtime randomness, inferred repeated emoji, voice-volume-only emotion, and
audio-plus-text emotion fusion before a China patent freedom-to-operate review
and precision receipts.

## 2026-08-22 — final speech owns one deterministic punctuation floor

Changed: every final STT path now applies one insertion-only five-locale
punctuation policy before admission, Ask Matter draft delivery, or spoken tool
direction. The pinned Whisper export supplies segment timestamps; the worker accepts a gap
only when Matter's adaptive 20 ms waveform-energy detector corroborates the
silence; browser-native speech explicitly uses semantic-only evidence. Timing
stays transient and the strict HTTP response remains text-only. Each known
locale owns its grammar and typography while token-anchored English remains a
code-switch bridge; explicit list cues may admit a colon, while stronger
rhetorical marks remain explicit spoken commands. The current browser-proven
local model profile is fp32/WASM because q8, uint8, and fp16 graph construction
fail under the pinned runtime; its transfer cost keeps local fallback gated.

Why: a voice-first material cannot depend on a person typing punctuation, while
raw callback gaps and unconditional pause thresholds are not reliable acoustic
or semantic sentence evidence.

Forecloses: Web Speech callback timing as pause evidence, VAD endpoint values as
punctuation policy, length-only sentence splitting, immediate filler/restart
deletion, timing in material or history, and a widened transcription wire shape.

## 2026-08-22 — a final expanded branch closes its own visible scope

Changed: in a current same-parent group with at least two direct siblings, a
final expanded structural branch with visible descendants receives one quiet
scope tail. It follows the source disclosure axis to the structural last
visible descendant and turns right by at most 14 px in indentation air. An
empty slot keeps 2 px, a terminal point 4 px, and a disclosure or restore 8 px
of air. The turn retracts before a compressed leading control; windowing may clip the line
but can render the turn only at the authored endpoint.

Why: an expanded final branch had no next sibling control and therefore looked
unresolved, while connecting it to a child would misstate the tree. A bounded
scope close finishes the local punctuation without making every parent-child
pair into a file-tree connector.

Forecloses: viewport-bottom inference, a tail on singleton or collapsed groups,
child-target connectors, overlap with disclosure or terminal marks, and a
virtualized fragment that invents a rightward endpoint.

## 2026-08-22 — desktop corner chrome owns local optical clearance

Changed: the upper-right About/settings pair, bottom-right utility row, and
lower-left guidance each carry the same two transparent backdrop planes. The
bottom-right group keeps the `28px` inline / `22px` block outer and `15px` inline
/ `11px` block inner baseline; upper-right and lower-left expand by only a few
pixels around their different footprints. The broad outer guard uses a capped
`0.8px` sample and the smaller inner guard uses `3.25px`. With no material
behind it the field has no visible fill, and the existing mobile handoff carries
no field. Both planes share a very short, exceptionally slow rise from zero mask
opacity along their enlarged perimeter. The outer curve then gathers over a
long shallow shoulder while the inner curve rises later through a compact
S-shaped soft step. Its short `.32` → `.72` → `.90` rise restores an immediately
legible shallow/deep handoff without a hard border or third ring, so zoom exposes
neither hard rectangular rings nor two indistinguishable depths.

Why: per-glyph collision detection would flicker during camera motion, zoom,
font reflow, and language changes. One shared curve contract with group-owned
insets follows the actual corner copy and resolves overlap without creating
another interface panel or three independently drifting implementations.

Forecloses: DOM polling for text collisions, material opacity or filter state,
an always-visible frosted card, global canvas dimming, and animated entry or
exit when a passage crosses the corner, as well as hard-edged blur planes.

## 2026-08-22 — Elastic grips open from mirrored physical edges

Changed: the upper Elastic grip increases the shared degree when pulled upward;
the lower increases it when pulled downward. The upper seam and prefix stay
fixed while selection and following material move down, so both gestures still
open one non-negative downward presentation band and one `transform/2` turn.
Standard slider keys remain Up/Right to increase and Down/Left to decrease.

Why: changing both physical grips to downward travel made the upper edge inert
under the natural outward gesture and contradicted the two-edge form preserved
by the original interaction.

Forecloses: two downward physical grips, independent degrees or operations per
edge, upward structural translation, and keyboard direction derived from screen
motion instead of slider value.

## 2026-08-22 — one lasso has distinct Elastic and material-selection results

Changed: one node's adjacent current punctuation segments merge into one
contiguous Elastic range, so a whole multi-clause title remains addressable.
Disconnected runs or runs in two or more nodes instead form a transient material
selection set: the index marks their source nodes and inquiry may use them, but
they expose no grips and cannot enter `transform/2`. Ordinary material, blank
paper, and the active Lasso tool all clear that state. Dormant Text Swap still
accepts exactly one segment.

Why: rejecting a whole multi-clause passage broke the person's visible target,
while treating several passages as one stretch would widen transformation
authority beyond any one piece of material.

Forecloses: exact-one-segment Elastic as the current UI contract, cross-node or
gapped generation, hidden promotion of a selection set into one range, and
lasso state that can be exited only from the tool rail.

## 2026-08-22 — material-index punctuation belongs to one visible sibling group

Changed: every current same-parent group assigns one mutually exclusive leading
mark per row. If the group contains a structural branch, its leaves receive
local terminal points; an all-leaf group stays blank. A branch receives its
disclosure. Only a currently expanded arrow with at least one visible interior
row before the next sibling control may start a guide to that sibling's arrow or
terminal point. Collapsed or immediately adjacent arrows, points, and blank
slots never start a segment. Held-context restore `+` owns the slot alone.

Why: global-depth terminal rules made unrelated leaves look connected, while an
undirected rail could bridge from a terminal leaf into a later branch. A short
connector between immediately adjacent controls also described no visible open
subtree. The line must read as structure currently expanded from its source.

Forecloses: global deepest-depth dots, marks on all-leaf groups, point → arrow
or point → point rails, collapsed-arrow sources, zero-interior-row connectors,
stacked restore/terminal controls, and projection or windowing that invents a
structural endpoint.

## 2026-08-22 — the material index keeps identity quiet and recovery explicit

Changed: the footer remains only the localized non-account identity and
local-device line, with saving shown only in flight;
conflict, save-failure, corrupt-row, export, retry, and reload actions live in
Archive.

Why: persistence controls in the identity row turned a quiet index footer into
permanent status chrome.

Forecloses: error/action buttons in the identity footer and recovery paths
outside the explicit archive boundary.

## 2026-08-22 — browser model responses are bounded before parsing

Changed: Inquiry, Elastic, dormant Text Swap, and Voice transcription read JSON
through one streaming UTF-8 byte boundary that covers declared and actual body
size, malformed encoding, parsing, cancellation, and the complete client
deadline. Elastic and Text Swap responses are capped at 8 KiB. A local Elastic
commit or presentation exception is raised to the application boundary instead
of being reported as provider unavailability.

Why: a strict response schema does not bound the memory consumed before
parsing, and an internal invariant failure is not an operational provider fact.

Forecloses: unbounded `response.json()` on primary material paths, body reads
that outlive their deadline, and quiet recovery that misclassifies a local
commit failure as a network refusal.

## 2026-08-22 — archive recovery cannot outrun its document

Changed: archive import carries the current tree id, revision, and document
epoch through preparation and revalidates them immediately before switching.
The first preview restores only the current document id; a foreign id is
rejected before persistence until an active-document pointer exists. If the
current IndexedDB row is corrupt, Matter first downloads a bounded copy of that
exact row and exposes a separate repair action; repair replaces it in one
readwrite transaction only while the exported row is still current.

Why: an asynchronous archive must not overwrite material edited while it was
being prepared, claim a document switch that reload cannot reproduce, or erase
the only damaged record before a person has a recovery copy.

Forecloses: late unconditional document switches, orphan foreign snapshots in
the first preview, retry loops against corrupt generations, one-click
export-and-delete recovery, and compare-then-write outside one transaction.

## 2026-08-22 — Elastic promotion cannot revive dormant Text Swap

Changed: the deployment checker replaces the paired `material-live` profile
with `elastic-live`. Browser preview still requires both material-model surfaces
to be unavailable; Elastic live requires `transformTurn` to be available while
`textSwap` remains unavailable, and the superseded paired profile is rejected.

Why: Text Swap remains a strict dormant grammar, but it is not part of the
first-release interaction or promotion boundary. Deployment evidence must
match the product that is actually visible.

Forecloses: treating shared provider infrastructure as authority to revive a
hidden product surface, and claiming a paired origin probe as Elastic-only
release evidence.

## 2026-08-22 — index navigation follows one adaptive visual-attention centre

Changed: clicking a material-index passage measures its settled text and moves
only the transient camera. With little occlusion the target lands at the browser
visual centre. As an overlapping index grows from 24% to 72% of the viewport, a
continuous smoothstep moves that centre toward the exposed canvas. Existing
zoom is preserved while the measured target type is already readable. If that
type falls below 15 CSS pixels, the camera raises it only to that floor;
oversized material may scale down only without crossing the same floor or the
existing camera bounds. Meaningful moves use one bounded symmetric easing
curve; tiny moves and reduced-motion preferences settle immediately.

Why: a fixed browser centre hides the selected passage behind a dominant narrow
drawer, while a heavily zoomed-out target remains technically centred but not
readable. Device breakpoints and unconditional reset zoom create discontinuity.
The camera should follow measured attention and restore only missing legibility
without changing the material.

Forecloses: device-specific centring constants, per-node saved positions,
unconditional fit-to-screen or reset zoom, spring overshoot, inferred node-depth
font sizes, and layout coordinates that depend on index width.

## 2026-08-21 — Elastic drag opens one live vertical material band

Changed: both Elastic grips travel downward. The upper grip fixes the preceding
boundary and moves the selection plus all lower material; the lower grip fixes
the selection and moves only what follows. The same pure vertical-band
projection drives each drag frame and the settled layout; only settlement may
start a transform or publish canonical React state.

Why: a physical grip that moves alone and rearranges material only after release
does not feel attached to the material it claims to stretch.

Forecloses: release-only layout jumps, a second authored coordinate model, tree
or history writes during drag, and a React layout epoch on every pointer move.

## 2026-08-21 — selected language exposes Elastic only

Changed: the first-release lasso surface exposes the original upper and lower
Elastic grips only. Text Swap's strict implementation remains dormant, but its
Rewrite cue, typed direction, and selected-language Voice mode are UI-gated off
and removed from the active release line.

Why: the local rewrite composer introduced a second operation before the
physical stretch interaction had reached its final product form.

Forecloses: presenting a dormant model capability as a current product choice,
mixing rewrite guidance with stretch guidance, or requiring Text Swap live
promotion before the first Elastic release.

## 2026-08-21 — Control Fog keeps one bounded surface

Changed: the passage-local action field remains one grey-cast capsule with a
28px backdrop blur. Its final 12px/13px reach and one half-button, uniformly
quieter text-contact region are CSS presentation; pure geometry publishes only
placement, relation and the measured material corner. Buttons, actions and hit
targets do not change.

Why: the visible control should meet material softly without becoming a second
card or putting visual tuning into tree, protocol or application state.

Forecloses: a second fog part, decorative shadow, protocol-owned visual values,
or changing material to simulate transparency.

## 2026-08-21 — provider failure returns control instead of becoming interface

Changed: provider, pool, timeout, and transport failure leaves material
unchanged and restores the still-current local Elastic or inquiry input without
drawing a model-error message. Strict client/server receipts and
privacy-safe observation keep the operational reason outside the paper.

Why: availability belongs to operations; rendering it as content makes an
external service failure look like another piece of Matter.

Forecloses: provider-status chrome, durable failed inquiry turns, automatic
retry, and hiding protocol or commit violations behind the same quiet path.

## 2026-08-21 — disclosure arrows retain their structural hierarchy

Changed: material disclosure arrows retain their established 0.46 resting
opacity and full-strength expanded, hover, and keyboard-focus states. A disabled
branch keeps its arrow visible without becoming operable. Non-interactive
terminal points remain slightly larger and quieter.

Why: flattening arrows to the terminal point's opacity erased the difference
between an actionable branch and a quiet ending, and made long expanded
outlines look structurally incomplete.

Forecloses: using a disabled style to erase structure, or flattening actionable
disclosure and non-interactive punctuation into one visual weight.

## 2026-08-21 — one lasso owns one punctuation segment and two physical edges

Changed: a successful lasso publishes exactly one transient current
punctuation segment. A second segment, gap, or second node is ambiguous and
publishes nothing new. One segment stays in its current Full or Focus layout;
the lasso never navigates or hides surrounding material. It exposes only the
upper and lower short-line grips. Both travel downward. The upper grip keeps
preceding language fixed and pushes the selected segment plus everything below
it down; the lower grip keeps selected language fixed and pushes only following
language down. Both own one shared non-negative degree and one
`transform/2` operation. A one-sentence node remains valid when the segment
fills the node, and a small deliberate loop within one text fragment may snap
to that segment without reaching its centre. Voice admission cancels pending
Elastic work and suspends both grips until admission returns idle. Dark
selection controls use one explicit quiet ink; light ink
and the existing Canvas chrome typeface do not change. The strict wire grammars
remain `transform/2` and `text-swap/1`; document protocol remains `0.2`.

Why: multiple selections, arbitrary ranges, block promotion, and choosing a
nearby sentence all moved the person's target beyond the original bounded
gesture grammar.

Forecloses: nearest-sentence inference, arbitrary or multi-range generation,
persistence of lasso state, automatic Focus navigation, two independent model
directions, visible ratio/error chrome, and silently widening the evaluated
request grammars.

The left material index may still navigate to a node. Its click measures the
settled passage and moves only the transient camera toward the current adaptive
visual-attention centre; it cannot author or persist position.

## 2026-08-20 — Promotion evidence is protocol-valid and recoverable

Changed: both 180-case language corpora now prove every selected passage is one
exact production punctuation segment before a provider call. Each paid result
is appended to separate safe/private journals before the next call; only all
360 unique case/repeat receipts can complete a run, and scoring recomputes the
metrics from that journal. The deployed-origin promotion suite is versioned and
digest-bound to 50 distinct inputs per material grammar across five locales,
twelve semantic classes, and each grammar's three axes. It creates a running
manifest before health, journals every sample, marks fail-fast runs `stopped`,
and marks only all 100 calls `completed`. Currency amounts including 元, 円,
Euro, ISO codes, regional dollar prefixes such as `US$`, and currency symbols
are protected by both language policies.
The deployment check now verifies that health is JSON and `no-store`.

Why: pseudo-passages the real lasso would reject, fifty copies of one cached
prompt, an end-only report, and unchanged digits paired with a changed currency
could each produce confident but false promotion evidence.

Forecloses: spending calls on non-selectable corpus rows, continuing after a
receipt write fails, scoring an incomplete or conflicting summary, calling a
partial origin attempt complete, or treating `$10` and `€10` as equivalent.

## 2026-08-20 — Paid language evidence names its exact authority

Changed: a live language evaluation now requires a prior private plan artifact
and its exact locally reproduced digest in addition to the 360-call
confirmation. The digest binds scenario, candidate station/model, prompt and
corpus versions, complete synthetic corpus, axes, repeats, and aggregate call
and output-token ceilings. Corpus source-length strata are derived and checked
from actual extended-grapheme counts within each locale. Text Swap's blinded
review separately records direction following and reports useful and
follows-direction consensus by locale, direction family, and source-length
stratum; Elastic review does not acquire that judgement. Scoring reconstructs
the blinded review set from that run's private append-only journal and requires
its source digest, paid-plan digest, candidate ordinal, prompt version, and
corpus version to agree before producing a promotion receipt.

Why: confirming a call count did not authorize which private candidate and
frozen evidence would consume it, a hand-written length label was not length
evidence, and general usefulness could hide whether a restatement followed the
person's direction.

Forecloses: reusing a paid confirmation after changing model, prompt, corpus,
axis, repeat, or token exposure; inventing cross-script length buckets by label;
or promoting Text Swap from an aggregate review that cannot show direction
adherence; copying a review key and two reviewer packets from another run with
the same accepted count. It does not set Text Swap's still-unfrozen numeric
threshold.

## 2026-08-20 — Selected language opens one real local lane

Changed: an eligible one-segment lasso now lets the existing split projection
reserve transient space between the selected passage and its suffix. Elastic's
grip, amount rail, ratio, requesting and failure copy, plus Text Swap's typed,
listening, pending and failure surfaces all occupy that lane. The eligible
guidance visibly names both pull-to-expand and Voice/type-to-rewrite paths.

Why: public Preview.36 correctly anchored controls to the selection but left
their fixed hit regions over the following words. A spatial language operation
must move the material around its instrument, not merely paint the instrument
above the material.

Forecloses: fixed selection-local controls that cover canonical or projected
suffix text, a second presentation state source, or solving collision by adding
a permanent toolbar, prompt surface, document field, or history entry.

## 2026-08-20 — Material turns have one private terminal observation

Changed: each Elastic and Text Swap request now settles exactly one server-only
routine observation at its route boundary. Its schema is closed to operation,
terminal outcome, an allow-listed reason, locale, stretch or tool-owned degree,
length and byte buckets, and elapsed time. Exact adjudicator rejection codes are
accepted only from the matching policy allow-list. The route consumes the
harness fallback callback so one failed turn cannot emit a second partial log;
an observation sink failure cannot change the response.

Why: a live material turn needs success, rejection, provider, timeout, invalid,
and admission facts in aggregate without making a person's material or identity
diagnostic data. The route is the only owner that sees the whole terminal path,
including request admission and the final strict plan or error envelope.

Forecloses: logging direction, passage, lineage, prompt, response text,
serialized errors, tree/node/request identity, IP, provider or endpoint data;
counting one harness fallback and one route error as two requests; or letting
telemetry availability affect a material mutation.

## 2026-08-20 — Deployment health names both material grammars

Changed: the no-store health envelope now reports Text Swap separately from
Elastic Language. The deployment checker has explicit `browser-preview` and
`material-live` profiles: the former requires both material-model surfaces to
be unavailable, and the latter requires both to be configured as available.
Two default-off release tools now own the next evidence: independent 180-case,
two-repeat candidate corpora for Elastic and Text Swap, and a separately
authorized deployed-origin sampler that sends only frozen synthetic material,
paces both routes through their shared admission boundary, and accepts only
strict production plans. Both require explicit call-count/origin authority and
keep material and responses out of routine output.
An overlong local Elastic basis that cannot form a strict envelope now returns
to the existing recoverable error/adjustment state instead of leaving a
committed degree with a false submit affordance. A new 834×1112 coarse-pointer
browser receipt proves Elastic and Text Swap coexist through real touch lasso,
local controls, atomic results, and pointer Undo. Before an operation begins the
selection offers both paths; once a person chooses a non-zero Elastic degree,
Elastic owns that local interaction until the lasso is reset, so Text Swap
cannot start over an adjusted or pending expansion.
Elastic now carries its request-start document epoch through the private browser
commit path and atomically rejects a late result after same-id, same-revision
hydration. Both selected-language protocols now reject a visible lineage beyond
the tree's 32-node depth bound.

Why: Preview.35 proved both fixture loops but exposed only Elastic in health and
had no tablet-breakpoint receipt. One green deployment check could therefore
say nothing about Text Swap or be reused after an unreviewed live promotion.
Strict local refusal must also remain visibly recoverable rather than strand a
gesture the server will never receive. Evaluation and deployed-origin evidence
have different jobs, so neither a configured health surface nor a reachable
provider may stand in for quality, latency, and atomic browser proof.
An asynchronous result needs both the tree memento and the browser document
epoch: id and revision can survive hydration while ownership does not. The
initial lasso is the shared reference, but an adjusted degree is already an
explicit operation choice and must not leave a competing generator visible.

Forecloses: treating one material gate as authority for the other, calling a
configured health surface a successful provider receipt, silently promoting a
browser preview to live material generation, or presenting an impossible local
request as still submittable. It also forecloses an eval that silently retries,
prints material, selects several candidates, or spends money without the exact
planned-call confirmation. It also forecloses accepting a late Elastic plan
after document replacement or allowing two selected-language grammars to claim
the same adjusted or pending interaction.

## 2026-08-20 — Text Swap gives selected language one bounded human direction

Changed: the user explicitly promoted Text Swap into the current first-release
slice as a sibling to the implemented Elastic Language contract. In Focus,
exactly one current punctuation segment changes the existing Voice action to
**Rewrite selected language**. Its strict `text-swap/1` envelope goes only to
`POST /api/text-swap`: the lasso supplies reference, one transient trimmed
direction of at most 240 Unicode code points supplies direction, a closed
tool-owned `max(1,floor(.75S))..min(ceil(1.35S),Gcap)` grapheme seed supplies
degree, with `Gcap` projecting remaining UTF-16 capacity, and the visible Focus
path supplies lineage. The model still
returns `{ text }`; the server builds one range-replace plan; the browser
revalidates it; only the tree engine atomically commits it with pointer Undo.
The primary carrier is Voice. A selection-local typed accessibility carrier may
feed the same transient direction port without adding a carrier field. Both
carriers, partials, direction, pending state, and presentation receipt remain
outside material, history, persistence, archives, routine logs, and later model
context. The independent production Text Swap gate is off.

Why: pointing already expresses the reference better than describing it again,
while a brief spoken direction expresses the nuance a fixed Elastic gesture
deliberately withholds. [Point-n-Talk](https://diana.lu/point-n-talk) informed
that complementarity, but its After Effects + Origami concept prototype is not
production or evaluation evidence. [DirectGPT](https://damienmasson.com/pdfs/directgpt.pdf)
supports local selection, direct effect, and Undo; the
[InChorus study](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/02/InChorus-CHI2020.pdf)
supports explicit multimodal ownership and recoverable failure. No external
source, interaction asset, toolbar, candidate UI, or generated tool surface is
copied. This promotion replaces the former current non-goal of all Voice-
directed selected-language work; it does not reopen `transform/2` or revive the
deleted `transform/1` path.

Forecloses: accepting Text Swap on `/api/turn`, optional direction inside
`transform/2`, multi-segment scope, model-chosen length or operation, permanent
prompt/chat/transcript UI, candidate carousels, hidden context, streaming text,
automatic retry, a second judge model, durable direction, direction/material
logging, a new rail slot, or enabling production before its own corpus,
rate/spend, deployed-origin, privacy, and rollback proof passes.

## 2026-08-20 — Elastic Language fixes expansion before the model sees it

Changed: the active first-release transform contract is re-frozen as Elastic
Language 2 / `transform/2`. Voice admits human material only. Exactly one
punctuation segment supplies reference, stretch supplies degree, and the selected
tool supplies the fixed `expand-in-place` operation; release creates one strict
request with no transcript or client-authored target. Length is derived in
grapheme clusters under the existing UTF-16 replacement and node caps, the model
still returns `{ text }` only, the server still constructs one plan, the browser
revalidates it, and only the tree engine commits. The strict `transform/2`
contract, explicit synthetic fixture, and focused E2E receipt are implemented;
the deleted Voice-direction `transform/1` path is historical trace only. The
production transform gate remains off until its multilingual live corpus,
distributed rate/spend controls, deployed-origin receipt, and rollback proof all
exist.

Why: an automatic pointer release cannot honestly reuse a protocol that requires
spoken direction, and the former code-point target plus whole-length ±45% band
could ignore a small stretch or collide with UTF-16 bounds. External research
references informed the principles only; no source or implementation is copied.
The reviewed Google application's abandoned status in the consulted public
record is recorded as a research fact, not a legal clearance,
non-infringement opinion, ownership conclusion, or substitute for counsel.

Forecloses: optional Voice fields interpreted as `transform/2`, model-chosen
scope/degree/operation, free rewriting presented as expansion, a generic fixture
that invents prose, automatic retries, a second judge model, production enablement
without a hard spend ceiling, and using this freeze to change Branch, the tree,
history, persistence, or any other tool.

## 2026-08-17 — The node action field is control fog, sized by its material

Changed: the passage-local action field now renders as control fog — a blurred
backdrop faded out by a mask, with a grey-cast translucent tint. It no longer
carries `filter`, which had made it a backdrop root so its own `backdrop-filter`
sampled nothing and the field rendered as an invisible smear. Its box is sized
from the measured ink height of the passage's first line and clamped to the
pointer target floor, so a leaf gets a smaller control than a root. Those
metrics are one value passed into the placement rule and published as CSS
custom properties, replacing two hardcoded copies that disagreed by 2px. The
field sits at the material's upper-left corner, where the fog and a bounded
10px of the glyphs rest on the first line; every fallback placement stays clear
of material. The two glyphs are `+` and `−`, and hover renders as a radial ink
wash centred on the glyph rather than a solid tile, so the field keeps no
straight edge where it meets material. Keyboard focus keeps its complete fill
and ring.

Why: the field was unreadable over dark material because of the `filter`
pairing, and one fixed control size read as heavy on small material. Naming it
control fog keeps it from drifting back into a card: a definite edge would make
it chrome, and chrome is what this must not become.

Forecloses: a single global control size, a hard-edged card surface, an
unbounded overlap onto material, and tuning the field's box in CSS without
moving the geometry that reserves it.
## 2026-08-17 — Proof measures the thing it is named for

Changed: the 2,000-node receipt asserts `longTasks.cold` — the population it
already computed and discarded — and bounds interaction p95 separately. The
performance harness passes the stable snapshot and select callback the product
passes. The browser-proof wrapper reaps its process group after the child exits
and stops the web server with SIGTERM. The architecture checker resolves `@/`
specifiers.

Why: each reported a number that did not mean what it said. The session max
mixed one cold mount with 126 fold/focus rebuilds and swung 138–238ms across
four runs with no renderer change; the harness rebuilt two props per render and
broke the memo the shipped renderer relies on; a finished run held the port so
the next read as a failed proof; the checker dropped all 21 alias edges while
printing "no provider leak, no cycle".

Forecloses: asserting cold start on an interaction statistic, mistaking fixture
identity churn for renderer cost, a port sweep standing in for process
ownership, and an import shape exempt from layering by being invisible.

## 2026-08-17 — A settled fallback is a deployment fact

Changed: `runScenario` records each settled fallback — surface, reason, elapsed
— through an injectable observer defaulting to one stdout line. No material,
prompt, provider identity, or credential. An unconfigured surface and an
abandoned caller stay unrecorded.

Why: `ScenarioFallback` existed so a deployment could tell a cold provider from
a rejected answer, but only for whoever held one response. When every surface
degrades at once each request still looks locally successful — which is why the
hkg1 timeouts were misdiagnosed as inquiry-specific.

Forecloses: treating one response as evidence about pool health. If volume
becomes a cost, aggregate — never sample, since a sampled signal caused the
original misdiagnosis.

## 2026-08-17 — A deadline reached during model work is reported as one

Changed: `withBoundedJsonRequest` attributes a boundary timeout raised while its
handler runs, so the `timed-out` branch every route declares is reachable and
returns 504 rather than an opaque 500. A caller disconnect still propagates.

Why: only the body read raised the policy's own error; work observing the signal
rejects with a bare `AbortError` no route recognises. The margin is real —
repair's boundary is 8,800ms against an 8,000ms scenario budget that starts
after the body is read.

Forecloses: routes attributing one failure separately, and a declared error
branch no path can reach.

## 2026-08-17 — The inquiry record survives the material changing under it

Changed: the visible Ask Matter record is discarded only on a move to different
material — another document, scope, or lineage — not on any revision. A revision
change settles the one turn that can no longer be answered and keeps every
completed exchange; a late failure no longer appends to a document that moved.
The chrome root carries `data-canvas-interactive`.

Why: admission, repair, a derived label, undo and redo all raise the revision
while the person is still reading the passage they asked about, and looking back
is the purpose of the surface. A stranded pending turn also holds the composer
shut. The chrome's React `onWheel` cannot stop the shell's native listener, so
under a lasso or pan the record could not be scrolled at all.

Forecloses: reading a revision bump as a change of subject, a turn without a
terminal outcome, and a durable record gaining exchanges it no longer describes.

## 2026-08-17 — An allow-list table is read as a table

Changed: `audioFileExtension` resolves the accepted-container table with
`Object.hasOwn` rather than a bare index.

Why: the table inherits from `Object.prototype`, so
`isAcceptedAudioType("constructor")` returned true at the HTTP boundary of the
one route accepting a binary body. The browser twin already guarded this; the
wire contract was the looser copy.

Forecloses: an inherited member passing a boundary the repository requires to
reject whole.

## 2026-08-17 — E2E output has one exact owner

Changed: the browser-proof wrapper now records one canonical process-and-token
owner and removes a lock only when both its owner record and inode still match.
A dead owner fails closed for explicit cleanup instead of starting an automatic
stale-lock transaction. Cleanup errors remain visible without replacing the
browser process's failure result.

Why: clearing a stale generated directory is safe only when no second runner can
acquire it at the same time. A PID prefix, automatic stale deletion, or
unconditional release could make two proofs share one build output; the smaller
fail-closed rule removes that race without creating another locking subsystem.

Forecloses: permissive lock metadata, automatic recovery of an ambiguous owner,
concurrent mutation of `.next-e2e`, or a cleanup fault making a failed browser
run appear to have failed for another reason.

## 2026-08-17 — Canvas ruling shares the material camera

Changed: the leaf-off ruling is now one full-paper render layer whose repeated
cell origin, span, dash rhythm, and open intersections move and scale with the
same camera as material. Its cell width remains exactly the existing online
column width plus gap; the taller vertical rhythm and custom `1.4px` filled
dashes use softened Bézier ends rather than a native round stroke, adding
orientation without changing any material box. Direct hover
or keyboard focus now reveals one frosted field that prefers the passage's
upper-left edge and falls back to another collision-safe side. Its Branch/Focus
actions reveal in the same frame, with Show all as the focus-view projection.
The material index keeps its active/normal/faint hierarchy while raising the
two quiet text tiers and its selection and drawer controls to readable text
and non-text contrast. On narrow paper, the index entry and Matter menu now
share one right-hand instrument axis and one icon scale.

Why: a screen-fixed or separately phased ruling stopped reading as one canvas
during movement. Balanced complete dashes and a transparent joint at every
crossing keep the texture quiet and deterministic, while the first vertical
action capsule exposed icons without the local softened field the interaction
needed. The earlier quiet index tiers fell below readable small-text contrast.

Forecloses: fitting material to decorative lines, persisting camera/grid state,
mounting a toolbar per node, or letting the auxiliary field become another tool
catalog or material mutation path.

## 2026-08-16 — Leaf-off paper exposes structure and one local action lens

Changed: turning leaf atmosphere off now reveals one low-contrast, solid-line
structural ruling fixed to the paper and aligned to the derived column rhythm.
One collision-safe action lens is delegated across every active canvas passage:
full view exposes the existing Branch and Focus intents, focus view exposes Show
all, and coarse pointers receive 48 px actions after selection. Its placement
measures the actual first text line rather than the passage column; ArrowRight
enters its vertical keyboard actions and Escape returns to the passage. Precise
gestures, pending work, held material, canvas chrome overlays, stale material,
and unsafe adjacent space suppress the lens.

Why: the blank FX-off paper lacked spatial orientation, while reaching only for
the fixed rail made a precise passage feel unnecessarily remote. One paper layer
and one measured lens add locality without changing material geometry.

Forecloses: treating the ruling as authored coordinates or snapping, mounting
controls per node, using a hover `×` for deletion, or creating a second tool
catalog outside the current revalidated intent path.

## 2026-08-16 — Directory disclosure no longer reads as subtraction

Changed: the material index again uses `›` / `⌄` as its default branch control.
The context `−` is a trailing action revealed by hover or direct focus; current
selection exposes it only on coarse pointers that have no hover. A held branch
replaces its disclosure with a persistent `+` recovery handle. Directory
disclosure never changes working context. Chevron, plus and minus restore the
original 11 px / 1 px icon proportion; the 1 px relationship rail leaves 8 px
at a glyph endpoint and 6 px at a blank leaf endpoint. Select retains the same
guide axis and keeps its 11 px checkbox in the disclosure slot without moving
titles. At narrow widths, both action columns expose a real 48 px pointer target
without changing that shared axis.

Why: a permanent `−` on every row made the initial material read like a list of
pending removals and made relationship guides compete with context controls.

Forecloses: using one default glyph for both directory disclosure and model
scope, or hiding the only recovery action for held material.

## 2026-08-15 — Working context can hold material aside

Changed: the material index now uses `−` and `+` to temporarily set aside or
restore a complete material branch for the active working context. The branch
remains readable but is excluded from canvas interaction, lasso measurement, and
Ask Matter's bounded projection; its descendants close and reopen with the same
control in the left index only.

Why: a person needs to narrow what Matter can read without hiding, deleting, or
rewriting their material.

Forecloses: treating index disclosure as model scope, persisting a second
visibility model, or sending held-aside ids as a hidden inquiry channel.

## 2026-08-15 — Ask Matter does not replay finished replies

Changed: closing or reloading Ask Matter now opens a clean inquiry composer.
The answer shown during the current opening still has its pending-dot,
grapheme-reveal, and terminal-punctuation presentation; a saved completed
exchange is not re-injected into that UI.

Why: reopening into an old answer turned the small orientation surface into a
visible chat residue, including text that was no longer the person’s current
question.

Forecloses: a persistent transcript behind the inquiry trigger, or treating a
storage record as a second render authority.

## 2026-08-14 — Ask Matter restores its original frame while keeping text arrival

Changed: the closed Ask Matter surface again uses its original input, frame,
alignment, and short entry transition. Pending work starts with one `.` then
uses a fixed-width `.. ↔ ...` dot cycle. A completed answer still becomes
readable by grapheme and settles its existing or locale-appropriate terminal
stop; this is text presentation only.

Why: the presentation layer changed the familiar inquiry surface instead of
making a confirmed local improvement. The confirmed text rhythm remains useful,
but the original frame preserves the established inquiry behavior without
changing its record or wire contract.

Forecloses: treating render-only animation as an authority for the inquiry text,
or widening the surface with a scaled frame or new visual system before a
tested visual direction exists.

## 2026-08-13 — The pool probe speaks the deployed repair contract

Changed: the generated cross-surface deployment probe now sends
`transcript-repair/4`, matching the strict repair route and its source prompt.

Why: a stale `/3` probe was correctly refused by the `/4` route but could be
misread as a model-pool or repair outage during release verification.

Forecloses: accepting old prompt contracts at the route, weakening strict wire
parsing, or treating an operational probe as independent protocol authority.

## 2026-08-13 — Repair gains evidence-backed redraft; the rail returns to Undo only

Changed: transcript repair now distinguishes a narrow lexical correction from
an evidence-backed faithful redraft. The prompt boundary is
`transcript-repair/4`; stronger edits require spoken scaffolding and preserve
numbers, units, stable identifiers, vocabulary, speaker, modality, relations,
question type, and claim order. The right editing rail no longer displays Redo.
Exact Redo remains available through `Cmd/Ctrl+Shift+Z` and `Ctrl+Y`, backed by
the same persisted inverse journal.

Why: spoken language sometimes needs a real local redraft rather than a final
period, while a global rewrite budget would transfer authorship to the model.
The visible rail needs one quiet direction of retreat without taking away the
platform safety convention for reversing an accidental Undo.

Forecloses: free style polishing at admission, model-authored facts or logic,
locale-blind numeric replacement, a visible Redo rail tool, and snapshot-based
history restoration.

## 2026-08-13 — Ask Matter answers arrive as bounded material feedback

Changed: the existing, closed Ask Matter bubble now presents a pending request
as three visual dots, then reveals a terminal answer with a short elastic
entrance. Its visual frame begins slightly larger around the growing text, which
remains centred before the frame settles to normal; stacking remains native
layout. Terminal punctuation is briefly withheld while the answer becomes
readable and then restored or lent by locale. The canonical response, request
protocol, record, and material tree are unchanged.

Why: an answer arriving all at once gave no sense of local material becoming
present, while a transform-only scale or a second text model would let frames
and words desynchronize as the small stack changes width and height.

Forecloses: server token streaming in this surface, durable partial responses,
using animation state as inquiry authority, a permanent transcript UI, and a
game-derived visual skin.

## 2026-08-12 — One provider foundation no longer means one failure domain

Changed: thought labels and transcript repair still share one server-only model
registry, credential boundary, transport, and prompt harness, while each
scenario now owns its mutable candidate-health lane. A label request keeps one
deadline through headers, bounded body, decoding, parsing, and validation. The
browser independently revalidates and adjudicates every returned label, sheds
after bounded upstream fallback, cancels obsolete material bases, and refuses a
stale cached model name before it can appear. Cache restoration is scoped to a
document epoch and generation, so an older load cannot release a newer restore
barrier. Oversized or stalled response bodies cannot hold a request lane, and a
manual name releases its cancelled lane immediately. Deterministic labels and
local repair rules remain the complete provider-free paths.

Why: repair and labels have different latency contracts and product authority.
A short repair stall used to reorder label candidates, a label success could
erase repair's cooldown, and a stalled label body could occupy every browser
request slot. The server was also the only semantic judge of a label despite
the browser being the last boundary before presentation and persistence.

Forecloses: merging the two APIs, sharing their business caches, treating one
scenario's latency as another's health, trusting a server label because its
envelope is valid, retaining obsolete requests, adding provider status UI, or
turning a navigation label into the durable canvas title.

## 2026-08-12 — Repair reveals changed ink, not a changed paragraph

Changed: the repair command remains atomic, but its bounded presentation now
diffs canonical before/after text by grapheme. Stable language never animates;
after a 160 ms recognition beat, only inserted or replaced units arrive in
reading order. Deletion-only repair cues one adjacent seam glyph. At most 64
timing units complete below 800 ms, while reduced motion presents the final text
whole.

Why: a whole-passage fade says that something happened but hides what changed.
The person needs enough time to register the heard baseline, then see the exact
language Matter restored, without turning provider latency into a fake stream or
letting animation become a second text model.

Forecloses: animating unchanged language, token streaming into the tree,
per-character commands, an old-text overlay, unbounded typewriter duration, or
using visual fragments as selection, accessibility, history, or persistence
authority.

## 2026-08-12 — Repair's live budget and visual signal match its real role

Changed: one managed repair now receives six to eight seconds inside the
twelve-second material lease, with 95% of that budget available to the first
relay. The browser ceiling is 8.8 seconds and still covers the entire bounded
response body. A committed result settles only the glyph color for 240 ms;
selection fill, focus outline, geometry, and hit targets remain visually steady.
Its feature-local owner tolerates React development effect replay and disposes
retained before/after text only after the final lifecycle release.

Why: two deployed short-utterance probes exhausted the former 2.6-second floor
before the production relay answered, so the managed level existed in health
metadata but not in the user journey. The old whole-button opacity also faded
interaction chrome together with text, making a correction look like focus or
selection instability instead of new ink settling into material. The first
effect cleanup also used to terminally dispose a memoized presentation owner,
so development Strict Mode could erase the feedback before any repair arrived.

Forecloses: calling a configured health gate proof of a working model, spending
the repair lease on retries, letting a late result outlive the lease, or using
focus/selection flicker as correction feedback.

## 2026-08-12 — Repair earns its second material change

Changed: a heard transcript is still committed immediately, then an ordered,
locale-exact rule pipeline and one optional managed proposal compete to produce
a single repair command. The baseline remains visible for at least 650 ms. The
rules cover high-confidence punctuation, filler residue, ASR echoes and
stutters, exact restarts, explicit correction shapes, dictated addresses,
bounded unit forms, casing, and mixed CJK/Latin spacing while protecting
literals and semantic facts. The managed level may remove contextually empty
scaffolding and abandoned speech, adopt a later correction, and lightly settle
forced grammar without changing a claim. Short CJK utterances may now reach the
managed path; the browser and store judge a model only against the recomputed
rule floor.

Why: the prior material path never called the existing repair route, most local
inputs therefore changed only by terminal punctuation, short Chinese thoughts
were excluded by a Latin-sized threshold, and safe rule deletions were charged
again when a model candidate was revalidated. Mature dictation systems use a
staged cleanup pipeline; Matter needs the same engineering separation without
adopting their silent rewriting authority.

Forecloses: blocking admission on a model, treating repair as one unconstrained
rewrite budget, replaying token streams into material, caching transcripts or
outputs, retrying a late proposal, or exposing provider/cache status in the UI.

## 2026-08-11 — Ask Matter distinguishes a timeout from a busy application

Changed: the browser reads the bounded, exact inquiry error envelope and maps
only its closed fallback receipt to localized terminal copy. A timeout,
temporary model failure, application admission busy, and an unsent request are
separate outcomes in the bounded local inquiry record. Unknown or malformed
429/503 responses fail closed as unreachable; server and provider prose is
discarded.

Why: the live preview returned `MODEL_TIMEOUT` after its provider budget, but
the browser classified every 503 as busy. That made a configured health gate
look like a contradictory dependency receipt and gave the person the wrong
recovery instruction.

Forecloses: status-only refusal classification, treating the health probe as a
relay monitor, persisting unparsed provider detail, or showing a gateway 503 as
proof that Matter received the question.

## 2026-08-11 — Transcript correction settles as material, not status

Changed: local repair computes beside the baseline paint gate but may commit
only after it. A successful repair returns a private, exact before/after receipt
to a bounded per-node presentation owner; the complete canonical text then
performs one short opacity settle. Store state, persistence, history, archives,
context, rejected repairs, Undo/Redo, reduced motion, and forced colors do not
replay or expose it.

Why: a person should notice that heard text was corrected without seeing a
spinner, breathing draft, duplicated text layer, or paragraph retyped one
character at a time. Keeping the final DOM text whole preserves selection,
shaping, layout measurement, focus, and accessibility.

Forecloses: a repair status surface, infinite pulse, old/new semantic overlays,
per-character DOM wrapping, and animation as a second source of truth.

## 2026-08-11 — Voice admission precedes detachable local repair

Changed: a final transcript commits and paints immediately. A lifecycle-local
repair port may settle one conservative candidate within twelve seconds; an
opaque store capability, store-owned clock, document epoch, exact node memento,
and semantic floor gate a separate `source: "repair"` command. Every terminal
path consumes the capability, and admission and repair remain separate undo
steps across reload. The store atomically rejects an admission from an earlier
document epoch and generates capability identity itself rather than trusting a
caller command id to be globally unique.

Why: speech should become material as soon as transcription finishes, while
small recognition artifacts can still disappear without making a network call
or granting a late worker authority over material the person has changed.

Forecloses: blocking admission on repair, exposing model/cache status in the UI,
restoring repair authority through Undo/Redo, trusting caller timing, or letting
light cleanup become silent interpretive rewriting.

## 2026-08-11 — Ask Matter retention is not a user-managed surface

Changed: the inquiry no longer exposes a Clear record control. Retention still
lives behind the existing repository boundary, but record management has no
first-release UI, navigation, or visual language.

Why: the retained exchange is a quiet continuity mechanism, not a log product.
Giving it a management action turned a secondary orientation surface into an
interface for storage rather than material.

Forecloses: treating Ask Matter as a transcript manager, while preserving a
future system/account adapter's ability to manage the record outside this
surface.

## 2026-08-11 — Matter names its actual interface

Changed: public, in-product, and repository copy now calls Matter an interface
for unfinished thought, not a brain-computer interface. The product promise is
one rooted, reversible thought-growth loop; the saved Ask Matter record remains
an internal persistence boundary rather than a new product surface.

Why: the running web product uses ordinary voice and gesture, not neural input.
Calling it BCI made the product sound more technically exotic while hiding the
actual differentiator: precise authorship over one material change.

Forecloses: using hardware-adjacent language as a substitute for a clear
interaction contract, or turning a local persistence detail into a chat surface.

## 2026-08-11 — First voice use waits for a real transport, never for permission by surprise

Changed: hydration now prepares the selected voice transport before its first
pointer activation. Browser speech constructs one unstarted recognition lease;
the recorded-audio path waits for a bounded worker code-graph handshake. Neither
path can request permission, capture audio, decode a recording, invoke Whisper,
or download a speech model until an actual voice turn. Browser speech start also
has a bounded watchdog.

Why: the old first turn combined capability discovery with the only pointer a
person had offered. A slow worker or browser recognition that never started
made that first action feel lost or remain in a waiting state with no outcome.

Forecloses: using eager microphone permission or a speculative model download
as a warm-up mechanism, and leaving a first browser recognition attempt
unbounded.

## 2026-08-11 — Ask Matter record is an explicit local exception

Changed: top-level product and engineering contracts now name the bounded Ask
Matter record as a clearable local exception. It survives reload only behind
the existing inquiry surface; it never becomes material, undo history, archive
content, or later model context.

Why: a durable behavior cannot be left implied by lower-level storage code. The
record is useful orientation, not a second knowledge system or a conversation
authority beside the tree.

Forecloses: a hidden chat transcript, implicit retrieval from prior answers,
and ambiguity about whether an inquiry can alter material authority.

---

## 2026-08-11 — Reversibility and Ask Matter records have separate durable boundaries

Changed: material history now keeps unlimited local undo and redo stacks through
reload, while completed Ask Matter exchanges live in a separate, bounded,
generation-checked per-tree record with one clear action inside Ask Matter.

Why: a person must be able to return to the state before the first local change
and move forward again without a snapshot swap. Inquiry can be worth returning
to, but making it material history, archive content, or implicit model memory
would give a secondary orientation surface authority it does not have.

Forecloses: silently dropping old local inverses, a redo that cannot survive a
reload, and a durable chat transcript that becomes hidden retrieval.

---

## 2026-08-10 — Resetting a manual name is durable or visibly unfinished

Changed: removing a manual label now returns the same typed storage receipt as
writing one. The automatic label resumes only after the delete reaches disk;
when it fails, the editor remains available for retry instead of presenting a
reset that reappears after reload.

Why: a durable manual name is a human decision in both directions. Treating its
deletion as best effort restored the exact silent-loss shape preview.19 removed
for writes.

Forecloses: a successful-looking reset whose old manual name returns after a
reload, and a separate untyped failure contract for delete versus write.

---

## 2026-08-10 — Large-tree timing stays honest without becoming a launch veto

Changed: the fixed 2,000-node receipt continues to record pointer-to-paint and
long-task cost against the existing `<100 ms` target. Missing that target opens
optimization and diagnosis work, but does not by itself block a release or force
a smaller claimed product bound.

Why: performance work is continuous. Treating one diagnostic threshold as a
release veto encourages either a premature rendering rewrite or a softened
measurement, while treating it as unimportant hides a real experience cost.
The target stays fixed so progress remains comparable; the release decision
still weighs the complete product path and its actual evidence.

Forecloses: lowering the threshold to manufacture a pass, silently deleting the
measurement, or making one benchmark result the authority over product launch.

---

## 2026-08-09 — A refused answer is not a broken relay, and a stall is not a refusal

Changed: `runScenario` no longer counts an adjudication rejection toward the
provider cooldown, and the pool grades a candidate that spent its whole attempt
without answering as reaching the cooldown threshold in one event rather than
two. A candidate that refuses quickly still needs two.

Why: both conflated a fact about one request with a fact about a relay. Three
refusable requests in a row — a tight bound, a sibling set with no room left —
took a whole surface off a live provider for the cooldown, for every person on
that instance, and the next person waited for a floor that was always there.
The pool made the mirror-image error: a relay that hangs and one that refuses in
200 ms cost the caller very different amounts, and were recorded identically, so
one stalled relay kept its place at the front of the order and spent the next
caller's deadline too. Measured in production, where which surface answered
flipped between runs while the code did not.

Forecloses: treating any per-request verdict as provider health, and any pool
ordering that cannot tell a slow relay from an unavailable one.

---

## 2026-08-09 — The load window enters conflict instead of picking a winner

Changed: material committed between mount and the first IndexedDB read no longer
resolves against stored material by revision. Divergence raises the same
explicit conflict a second tab already raises, and neither version is written
over the other.

Why: a revision is monotonic only inside one lineage. The live tree in that
window descends from the seeded document and the stored tree descends from the
last session, so comparing their numbers compared nothing. Both directions lost
material silently: a stored r6 beat a live r6 and the sentence just spoken
disappeared, and a live r7 beat a stored r6 and the whole prior session did.

Forecloses: any rule that resolves two lineages by arithmetic, and any silent
choice between two versions of a person's material.

---

## 2026-08-09 — A name that did not reach disk is not reported as kept

Changed: label writes return a typed receipt. A manual name whose write failed
returns to its editor with what was typed still in it; a model label ignores the
receipt exactly as before. The read cap keeps manual rows ahead of cache rows.

Why: the repository swallowed every storage failure and resolved, so the driver
published the name as committed. A person typed a name, saw it, reloaded, and it
was gone — with nothing having reported a failure. Losing a model label costs a
regeneration; losing a name costs a decision, and the two shared one best-effort
API. The read cap had the same shape: it cut in index order, so a manual name
could be dropped in favour of a label that regenerates for free.

Forecloses: a storage failure that presents as success, and a cache policy
evicting something that cannot be recomputed.

---

## 2026-08-09 — The architecture fitness rules are executable

Changed: `npm run check:architecture` holds four rules over the static import
graph — layers point inward, a wire contract does not import either side of its
wire, only server code reaches the model pool, and there are no cycles. It runs
inside `npm test`. The three recorded exceptions were cleared first: the seeded
document moved from `fixtures/` to `material/`, the wire contracts moved from
`server/` to a neutral `protocol/`, and the two voice transports now share a
`voice-port` module instead of importing each other.

Why: `docs/engineering.md` already said a stable dependency rule belongs in
`npm run check` rather than in prose. It stayed prose because the tree had
exceptions, and a check that fails on the day it lands is a check someone
silences. Type-only edges are not counted: they are erased before anything runs,
and the rule is about the runtime graph.

Forecloses: an architecture document that describes an aspiration, and a
dependency rule whose final enforcement is whether a reviewer remembers it.

---

## 2026-08-09 — A label's budget is sized for a cold connection

Changed: the thought-label budget rises from 6 s to 12 s, with the browser's
bound at 13 s.

Why: measured against the deployed origin, an inquiry with an 8 s attempt
answers in 1.3-2.2 s while a label with a 3 s attempt spends its whole budget
and falls back — the same pool, the same relays, the same function. The first
call from a cold function pays the connection before it pays the model, and
only the wider budget survives that. Repair keeps its short budget on purpose:
a person is holding still for repair, and admitting the words as heard is the
better answer there. Nobody waits for a label.

Forecloses: reading a fallback as a model that could not answer, when it was a
connection that had not finished opening.

---

## 2026-08-09 — A branched thought carries its own identity and time

Changed: the Branch action takes a node id and an ISO timestamp from the
composition edge instead of deriving them from the tree revision and a build
constant. The dead fixture text-replacement action left the production store.

Why: every node anyone branched was written with `2026-08-03T08:10:00.000Z` as
both `createdAt` and `updatedAt`, and that reaches exported Markdown
frontmatter. A person's material recorded a moment that was not theirs, and
ordering material by time was wrong wherever they had used the tool.

Forecloses: a pure command inventing identity or reading a clock, and a
production store surfacing a fixture mutation nothing calls.

---

## 2026-08-09 — Material clears the rail at every phone width

Changed: the narrow material column now starts below 390px rather than at
340px.

Why: between those widths the 280px column ran under the fixed editing rail —
18px at 341px, 8px at 360px, 1px at 375px, flush at 376px. Galaxy S8 and
iPhone SE sit inside that band, so material was drawn beneath the controls on
two of the most common widths a person holds. The band had never been measured;
it now has a browser receipt across eight widths.

Forecloses: a responsive boundary whose only evidence is the stylesheet.

---

## 2026-08-09 — An unanswered inquiry says why it could not answer

Changed: the inquiry error envelope carries `fallbackReason` — the same
field, and the same stable vocabulary, that label and repair already publish.

Why: inquiry is the one surface with no floor, so its failure is the visible
one — and it was a single opaque 503. Nothing outside the function could tell a
relay that stalled from one that refused, was busy, or answered something the
adjudicator would not use, which is why a live production failure stayed
unmeasurable.

Forecloses: diagnosing a released model surface by guessing, and a provider
message, status, or identity reaching the browser in the name of diagnosis.

---

## 2026-08-09 — A short utterance buys one real repair attempt, not two halves

Changed: transcript repair keeps almost its whole budget for one relay instead
of reserving half for a second, and its floor rose from 2.0 s to 2.6 s.

Why: repair's budget is deliberately short because a person is holding still
while it runs. Halving two seconds did not buy a fallback; it bought two
attempts neither of which could finish from the deployed region, so every short
utterance was admitted exactly as heard. Where the floor is already correct,
one real attempt is worth more than two doomed ones.

Forecloses: reading the pool's fairness rule as scenario-independent when the
scenario's budget is smaller than one relay's answer.

---

## 2026-08-09 — Lasso ink belongs to the paper; the field keeps only its echo

Changed: the drawn stroke is clipped to the paper's own rounded rectangle, so
past that edge a person sees only the square particle echo, now drawn in the
field's ink and fading back from the pointer along the stroke.

Why: the line was drawn across the material index and the surrounding chrome,
which reads as though the index were selectable document space. It is not, and
it never was: hit testing was already limited to visible canvas text.

Forecloses: a stroke that looks like it addresses anything outside the paper,
and a clip that could quietly narrow selection — the geometry below the clip is
untouched, so the same stroke selects the same passages.

---

## 2026-08-09 — One relay can no longer spend the whole pool's deadline

Changed: a pool attempt is bounded to half of the caller's deadline, except for
the last candidate, which keeps the remainder. The label, transcript-repair,
and inquiry budgets were raised to hold two attempts instead of one, and the
three model routes now declare a platform duration above their own deadline.

Why: the relays answer in about a second from a workstation beside them and far
more slowly from the deployed region. An attempt was allowed the entire
deadline, so the first relay to hang consumed the budget alone and the ordered
fallback the pool exists for never happened: every deployed call fell back to
the floor, and inquiry — the surface with no floor — returned unavailable.

Forecloses: reading a green health receipt as evidence that a released AI
surface answers, and a single slow relay deciding the outcome for the pool.

---

## 2026-08-09 — Cancelled on-device speech cannot occupy the next turn

Changed: the lazy Whisper worker now distinguishes a queued cancellation from
active inference. Queued work is skipped; active inference retires its worker,
rejects that lease's pending requests, and makes late worker messages inert.
The next transcription creates a fresh worker only when needed.

Why: cancelling the Promise without cancelling or retiring its worker left a
dismissed recording consuming CPU and serial-queue time before the next voice
attempt could begin.

Forecloses: a cancelled utterance delaying later speech, treating a late result
as current material, and keeping raw audio or a transcript beyond its attempt.

---

## 2026-08-09 — Production configuration makes all released model gates explicit

Changed: the dedicated-domain runtime configuration now declares the existing
live label, transcript-repair, and inquiry gates together. The repository's
configuration and deployment receipts require all three to report `available`;
the model pool endpoint and credentials remain exclusively encrypted Vercel
environment variables.

Why: a release that can silently omit the inquiry gate presents the product as
having an answer capability while its browser can only receive an unavailable
result. The gate is not a secret and should be reviewed with the rest of the
runtime deployment shape.

Forecloses: shipping a root-domain preview that has a live model pool but leaves
one released AI surface disconnected without a failing configuration or
deployment check.

---

## 2026-08-09 — Inquiry answers keep their material scope, not a render identity

Changed: the transient Ask Matter bubble compares its projected, bounded
selection-or-tree context before it clears a pending request or visible answer.
A parent render may replace the projection callback while the underlying
material remains identical; that implementation detail no longer throws away a
reply. New questions still follow the existing no-memory contract, and a real
material scope change still clears the temporary thread.

The public and archived dependency graphs now pin `nanoid` to `3.3.17`, which
removes the reported high-severity transitive advisory without widening any
runtime dependency range.

Why: inquiry is a bounded, non-persistent reference surface, but a React
callback identity is not a change in the material someone asked about. Dropping
an answer on that boundary made the interface appear to retract language the
person had not had time to read. The dependency repair protects the public
repository and deployed runtime from a known transitive defect while preserving
the existing Next/PostCSS compatibility contract.

Forecloses: treating render churn as a material change, retaining a hidden chat
history after its actual scope changes, and knowingly shipping the affected
`nanoid` version from either public lockfile.

---

## 2026-08-08 — The model gates open, and the surfaces behind them tell the truth

Changed: labels, transcript repair, and Ask Matter run against the live pool on
`matter.ptoq.io`, configured as encrypted Vercel production variables, so the
deployed origin and a local `.env.local` now carry the same three gates.

Six surfaces behind those gates were corrected first, because opening a gate is
what makes them reachable. Admission no longer substitutes English spoken
punctuation: "period" and "comma" are ordinary nouns, and no lexical rule can
tell a dictated command from the word itself, so "during that period we
shipped" was being admitted as "during that.we shipped". CJK substitution stays
and now skips a punctuation word that follows a determiner. A refused inquiry
reports being rate-limited or shed rather than never sent. A label queue dropped
on cooldown releases its session entries instead of stranding those rows
permanently. Enter and Escape yield to an IME composition wherever they commit
or discard, which includes the durable canvas title. The material index is
localized, so the only signal that saving stopped is readable. `<html lang>`
follows the canvas language. A modal's inert set is live rather than a snapshot
and now covers the docked material index. Voice reports a navigation
restriction as one instead of as a missing capability.

Why: a truthful floor is what makes a failing provider harmless, and every one
of these surfaces was either untruthful or unreachable in exactly the states a
live provider produces. Enabling a model first would have shipped them.

Forecloses: rewriting a person's wording on the human admission path, telling
someone a received question was never sent, a cooldown that costs rows their
label for the rest of a session, committing an IME pre-conversion buffer as
durable material, and an aria-modal dialog with a reachable background.

## 2026-08-08 — The deployment build shape is configuration, not a command prefix

Changed: `vercel.json` declares the dedicated-domain build shape in `build.env`
and its server-read subset in `env`, and `buildCommand` is now `npm run build`.
`npm test` checks that file: the build command stays inside Vercel's 256-character
schema bound, both shapes carry every value their side actually reads, and no
credential-shaped key or value appears in a world-readable file. The repair and
inquiry gates return to owner-controlled encrypted environment variables so the
handoff's labels-then-repair-then-inquiry order stays possible; the label gate
stays declared as before. `npm run check:deployment` also runs for the first
time: its retry clock defaulted to an unbound `performance.now`, so the real
release gate threw before probing anything while its tests, which all injected a
clock, passed.

Why: carrying seven assignments as an environment prefix inside `buildCommand`
grew that string to 340 characters. Vercel rejected the deployment during schema
validation, before any build step, so eight consecutive production deployments
failed with no build log and `matter.ptoq.io` silently stayed on Preview.7 while
source, tags, CI, and local receipts all stayed green. A deployment constraint
that only exists in a maintainer's memory is not a constraint.

Forecloses: expressing build configuration as command-line syntax, a release
whose deployable shape is only proven after a deployment attempt, committing a
provider key to `vercel.json`, and enabling all three model gates at once from
repository configuration.

## 2026-08-08 — Preview.12 keeps voice feedback below material

Changed: recording feedback now claims one measured material lane beneath its
selected passage. With no selection it anchors beneath the seeded first passage;
if that passage is unavailable it falls back to the first visible first-level
passage. A conservative pre-measure reservation and a one-column width prevent
the feedback controls from crossing into text or a right-hand branch. Ask Matter
keeps its visible pointer button, while plain Enter is an IME-safe shortcut for
the same bounded request; Shift+Enter remains a line break. Closing the inquiry
clears its transient exchange.

Why: live transcription should read as a small continuation of the material,
never as an overlay that hides it. Keyboard support should accelerate an
available pointer action without becoming the primary path or corrupting CJK
composition.

Forecloses: canvas-origin feedback, post-paint overlap repair, a keyboard-only
Ask action, duplicate pending inquiries, and a closed inquiry retaining a
visible conversation history.

## 2026-08-08 — Preview.11 corrects the source-release verifier

Changed: the lasso browser verifier and the editing rail now give active lasso
and Canvas pan modes the same re-click-to-exit contract. The Vercel
configuration also enables the live label gate once a server-only pool is
configured, while the exact Preview.11 version remains an ignored build until a
permissions holder completes deployment controls.

Why: a source prerelease must not retain a test that asserts the behaviour it
just intentionally removed, and deployment configuration should expose every
already-bounded server scenario without publishing credentials or promoting an
unreviewed build.

Forecloses: hiding a mode change behind a stale test name, enabling a browser
model credential, or accidentally making this source candidate production.

## 2026-08-08 — Preview.10 remains a source prerelease

Changed: the exact `0.2.0-preview.10` package version remains Vercel's
ignored-build version. Its `main` commit and immutable GitHub prerelease can be
published for review without replacing the dedicated-domain production
deployment.

Why: the interaction and durability candidate has a complete local verifier,
but production promotion still requires its own owned deployment receipt.

Forecloses: silently turning a GitHub prerelease into production deployment,
claiming a local/browser receipt verifies live provider controls, or moving the
immutable preview tag later.

## 2026-08-08 — Selected admission becomes structural descent and undo survives reload

Changed: recording under a selected visible passage now commits the transcript
as that passage's child; without a selection it remains a first-level thought.
Lasso and Canvas pan are explicit, re-click-to-exit modes, so a completed
single-passage selection keeps its stretch handles after either mode exits.
Every local material commit
now writes its exact inverse journal atomically beside the IndexedDB snapshot;
reload restores only a chain that can be validated all the way back to the
stored document baseline. The material index carries every actual tree depth,
so a title's subtitle is visibly one step below its parent.

Why: the visual hierarchy must agree with the authored tree, every active tool
must have one discoverable exit gesture, and undo must remain trustworthy after
the browser has been closed or refreshed.

Forecloses: treating a selected passage as a sibling insertion target, silently
dropping old undo entries in normal operation, or claiming that an archive or a
pre-journal legacy snapshot can recreate commands it never stored.

## 2026-08-08 — Cold material reveals only after geometry is valid

Changed: a newly opened or restored document keeps only its root passage visible
while the rendering edge measures language. Descendants remain measurable but
invisible and inert until the first valid geometry publication; later changes
within the same document do not reopen that reveal gate.

Why: unpositioned absolute nodes otherwise share the root origin for a frame,
turning loading into an illegible pile of language.

Forecloses: a spinner or loading card over the paper, delaying the initial
bundle to disguise layout work, flashing the whole tree on every edit, and
migrating titles or language in non-fixture documents.

## 2026-08-08 — Admission feedback occupies temporary layout space

Changed: the rendering edge measures the live recording feedback and reserves
that height beneath its target passage. The document title remains metadata,
while the same phrase may also exist as first-level material alongside future
first-level passages.

Why: an absolutely positioned recording status could overlap the next branch,
and removing a first-level passage merely because it repeats the document title
would erase a real structural role.

Forecloses: persisting recording chrome in the tree, using a guessed fixed
feedback height, and treating the document title as the tree's only first level.

## 2026-08-08 — Preview.9 publication does not promote Vercel production

Changed: the exact `0.2.0-preview.9` package version exits Vercel's ignored-build
step successfully. Its `main` commit and immutable GitHub prerelease may be
published without replacing the dedicated-domain production deployment; a later
package version resumes the normal build path automatically.

Why: the source candidate is ready for maintainer review, while live provider
credentials, distributed rate rules, and spend ceilings still need an owned
deployment receipt. Source publication and production promotion are separate
decisions.

Forecloses: accidentally shipping an unconfigured live-provider surface with
this prerelease, permanently disconnecting the Vercel project, or moving an old
release tag after production configuration catches up.

## 2026-08-08 — Persistence failure remains recoverable from a closed drawer

Changed: quota exhaustion is distinct in the material index, marks the narrow
drawer handle while it is closed, and opens the existing archive surface with
export and explicit retry still available. Durable gestures are temporarily
inert while the initial IndexedDB load identifies the stored lineage.

Why: retaining the latest dirty tree in memory is insufficient if a person
cannot discover the failure or carry material out. Likewise, revisions order
one lineage; they cannot safely arbitrate a fixture-based edit made before the
stored lineage is known.

Forecloses: a permanent global status banner, automatic deletion, silent
revision-based merge, and treating archive recovery as a second document model.

## 2026-08-08 — Maintenance owns cancellation and generated build state

Changed: one-request inquiry and repair scenarios now inherit the combined
disconnect/deadline signal through the provider call without charging a user
cancellation to provider cooldown. Next route declarations are generated by an
explicit typegen step rather than tracked, the E2E output directory requires an
explicit Playwright owner marker, and interrupted POSIX proofs signal the whole
spawned process group before bounded escalation.

Why: a closed interaction must stop the work it alone owns, and a local proof
must not leave either repository noise or a server holding its port. Generated
framework files and inherited environment values are not durable source.

Forecloses: provider work surviving its request boundary, cancellation poisoning
relay health, a leaked E2E dist directory redirecting normal development, and
committing Next-generated type references.

## 2026-08-07 — Preview.8 closes transient and provider-boundary races

Changed: lasso cancellation preserves the prior transient selection, multi-block
selection settles without entering document history, inquiry responses echo and
validate their request identity and context receipt, stale requests abort when
scope changes, empty document-root excerpts are omitted from label reference
material, and voice restart/cancel events remain bound to one recording session.
Dependency updates from the two open Dependabot proposals are absorbed with
audited transitive overrides rather than left as release branches.

Why: pointer cancellation, late browser callbacks, empty metadata, and stale
network answers are normal boundary conditions. They must fail closed without
changing material, leaking provider detail, or manufacturing a second history.

Forecloses: clearing a useful selection on an ambiguous gesture, applying an
answer to changed context, sending empty reference fields, letting a late voice
event finish a newer session, and shipping known vulnerable transitive packages.

## 2026-08-07 — Preview.8 keeps one independent demo-document title

Changed: the current preview remains a single seeded demo document. Its title is
independent metadata, starts as `被允许想象的其他生活`, survives material edits,
deletions, generation, reload, and export/import, and returns to that same title
when the person clears the title. There is no new-document UI in this preview;
the multi-document activation path remains planned rather than implied.

Why: the opening sentence is material and must remain untouched, while the small
upper-left title gives the document a stable identity. Treating an empty rename
as a deterministic reset keeps the demo legible without letting a model or a
first paragraph silently rename it.

Forecloses: deriving the title from the first passage, allowing model output to
rename the document, presenting a premature document picker, or persisting an
empty title as an accidental `Untitled matter` state in the demo flow.

## 2026-08-07 — Every model call is one scenario on one harness

Changed: repair, labelling, inquiry, and the gated transform are now four
`MatterScenario` values on a shared spine. `runScenario` is the only function
that awaits a provider, and it owns the deadline, the shedding, the backoff, and
the refusal to leak provider identity. Prompts are assembled from named sections
in a fixed order rather than written as prose; every one opens with the same
five-line statement of what Matter is, and material reaches a prompt only
through a fence that escapes it and carries the never-instruction sentence with
it. Every scenario declares an adjudicator and a floor; the pool is one module
with four independent environment gates. Ask Matter's dictation shares the
repair pass. The transform prompt, degree bound, and answer judgement are frozen
and tested; its route stays gated.

Why: four independent integrations meant four deadlines, four retry policies,
and four chances to forget the sentence that keeps a person's own writing from
acting as an instruction. A prompt is odds, not a guarantee — the guarantee has
to be a deterministic check that the person's fixed scope survived. And a model
told only its immediate task assumes the product it was trained in, where
greeting the reader and choosing how much to change are both correct.

Forecloses: a surface that talks to a provider on its own terms, a prompt whose
material is not fenced, an answer accepted without a floor to compare it to,
per-scenario provider pools, and inventing prose where the inquiry should state
that it has none.

## 2026-08-07 — Public voice has an on-device transcription fallback

Changed: browser-native Web Speech remains the live, zero-download preference.
When it is unavailable, the public client may record within the existing bounds,
decode to 16 kHz mono, and lazily run multilingual Whisper Tiny in a single
browser worker. Audio does not cross the Matter server boundary; both admission
and inquiry dictation reuse the same transcription contract.

Why: the public preview needs a usable voice path without operating an STT
service or exposing a third-party credential, while keeping model cost off the
initial page and off browsers that already provide live recognition.

Forecloses: fixture speech in production, mandatory raw-audio upload, eager model
loading on first paint, concurrent inference against one model instance, and
running fallback inference on the UI thread.

## 2026-08-07 — A bounded repair pass sits between transcript and admission

Changed: a final voice transcript passes through `POST /api/repair` before it is
admitted. The scenario may only restore punctuation, sentence boundaries, a
misheard word, and one spelling for a repeated term; every answer is adjudicated
against the spoken skeleton of the original and discarded unless it stays inside
a proportional edit budget. Failure of any kind admits the words as heard. The
admission machine gains a `repairing` phase that holds the transcript while the
answer is outstanding, and `MATTER_REPAIR_ADAPTER` gates the server side.

Why: recognition loses punctuation and the occasional homophone, and the only
fix a person otherwise has is the keyboard the primary path exists to avoid.
Repair belongs to hearing rather than to thinking, so it must be unable to
change what was said — which is a deterministic property, not a prompt.

Forecloses: treating a model answer as authoritative over a transcript, giving
repair its own error state or retry, and letting punctuation restoration become
a second durable command or an agent-sourced mutation.

## 2026-08-07 — Provider stations may explicitly disable thinking

Changed: an OpenAI-compatible model-pool station may set
`MATTER_LABEL_<STATION>_ENABLE_THINKING=false`; the server sends the provider
switch only when configured. The environment example records AIPing as a
separate optional station with Qwen3.5-Flash, DeepSeek-V4-Flash, and
Step-3.5-Flash in measured Matter order.

Why: low-latency inquiry and naming should not pay for hidden reasoning, and a
model offered by one gateway cannot be assumed to exist at another gateway.

Forecloses: mixing credentials between relays, treating model names as globally
portable, and relying on a provider's changing default thinking mode.

## 2026-08-07 — Matter inquiry uses the existing server model pool

Changed: the non-mutating inquiry route may use the existing OpenAI-compatible
server model pool behind an independent `MATTER_INQUIRY_ADAPTER=live` gate.
Questions and bounded selection-or-tree material are serialized as separate
JSON values in a fixed prompt; answers are trimmed and bounded before they
cross the route.

Why: the lightweight inquiry can now be tried without exposing a credential,
adding a browser-to-provider path, or creating a second pool configuration.

Forecloses: provider selection in the client, silent fixture answers, following
instructions embedded in material, and leaking provider errors or identity.

## 2026-08-07 — Lightweight Matter inquiry returns as a bounded exception

Changed: the lower-right Guide control is again Ask Matter. It opens one small,
non-persistent question surface and sends either bounded lasso passages or a
bounded virtual-tree projection through
`/api/inquiry`; without an answer adapter it reports that fact instead of
inventing prose.

Why: product intent explicitly restored a quiet orientation and future memory
entry point without restoring a permanent assistant panel.

Forecloses: treating static help as the final corner action, browser-to-provider
calls, persistent chat history, hidden whole-tree retrieval, and answers that
silently imply a connected model.

## 2026-08-07 — Browser voice transport fails closed before capture

Changed: native Web Speech is preferred when explicitly enabled and available,
while MediaRecorder upload requires a separate explicit client build capability.
The inquiry composer shares that transport for voice questions. The dedicated
browser-recognition deployment disables audio upload; unsupported browsers keep
the microphone affordance visible but fail before requesting access.

Why: a missing client adapter constant allowed an unsupported browser to record
audio for a server route that browser mode intentionally rejects.

Forecloses: inferring upload authority from a server adapter name, collecting
audio for a guaranteed 503, and exposing provider/deployment names to client
interaction code.

## 2026-08-07 — Canvas rendering follows structure without a fixture identity

Changed: root presentation derives from the absence of a parent, thought clicks
are delegated by the ordered material list, and validated layout boxes publish
directly at the DOM edge without a second frozen geometry projection.

Why: imported roots must look like roots regardless of their id, and a complete
tree remount should not allocate one handler and two disposable publication
objects for every visible passage.

Forecloses: fixture ids as styling authority, per-node click closures, and a
parallel geometry value model between pure layout and the rendering edge.

## 2026-08-07 — The preview returns to a material-only AI boundary

Changed: the inquiry prompt, assistant transcript, and inquiry API have been
removed from the candidate. Help is static, while a future explicit
context-and-memory adapter remains documented behind a later product freeze.

Why: Matter currently permits AI output only as one perceivable change to
material; a parallel chat surface would split attention, history, and context
ownership before that durable boundary exists.

Forecloses: connecting a provider through truncated lineage, applying stale
assistant responses across document revisions, and treating chat as a shortcut
around tree commands.

## 2026-08-07 — Material drag changes structure; canvas pan is an explicit mode

Changed: a selected non-root node can be pointer-dragged to a different visible
parent through one exact, undoable `move-node` command. Canvas pan/zoom runs only
while the Move tool is selected; lasso, material handling, and pan are disjoint.

Why: dragging language must not be mistaken for moving the camera, and every
tree-derived view must follow one structural source of truth.

Forecloses: authored coordinates, same-parent reorder guessing, root movement,
and HTML drag-and-drop as a desktop-only second interaction system.

## 2026-08-07 — Lasso boundary feedback has no selection authority

Changed: one lasso stroke may cross the paper boundary; its outside portion
draws a bounded field of off-white and grey square particles while semantic hit
testing remains limited to visible canvas text.

Why: the gesture should remain continuous at the physical paper edge without
turning surrounding chrome or the material index into selectable document space.

Forecloses: particles entering history/context, outside-paper text targets, and
an unbounded per-pointer animation system.

## 2026-08-07 — Speech admission normalizes punctuation only

Changed: explicit spoken punctuation becomes language-appropriate marks and a
missing terminal mark is added before the existing bounded admission command.

Why: browser speech should enter as readable human material without invoking a
generative rewrite or changing the person's internal wording and spacing.

Forecloses: AI rewriting at admission, silent text truncation, and accepting a
normalized result that exceeds the node bound.

## 2026-08-07 — transient multi-passage lasso selection

Changed:    a lasso can address several visible passages without a prior node selection. One passage remains a stretchable semantic range; two or more become a non-transforming selection set, mark their source nodes in the material index, and expose only a compact canvas count.
Why:        selection is a temporary handle and must support comparison without changing the rooted document.
Forecloses: treating a multi-selection as one hidden transform range, adding a competing right-side tray, or implying node deletion.

## 2026-08-07 — Tree shadows respond to canvas navigation

Changed: the ambient tree-shadow video uses a restrained accelerated playback
rate while the person is actively panning. Wheel zoom and pan receive only a
short navigation pulse; releasing the gesture immediately restores the quiet
baseline rate. Reduced-motion and the existing FX toggle still take priority.

Why: the background should acknowledge physical movement and make the canvas
feel spatial without competing with the material when the person is still.

Forecloses: continuous high-speed atmosphere, motion that persists after the
gesture, or a second animation system coupled to document state.

## 2026-08-07 — Canvas preferences have one runtime owner

Changed: MatterApp owns the canvas preference binding and passes it through the
rooted renderer. Admission, labels, guidance, and chrome now read the same
snapshot instead of creating competing local controllers.

Why: presentation and server locale must change as one transaction from the
person's point of view; duplicate subscriptions created avoidable races.

Forecloses: component-local preference controllers for the same canvas.

## 2026-08-07 — Locale is shared presentation and server request context

Changed: Matter supports Simplified Chinese, English, Japanese, German, and
Traditional Chinese. The picker shows them in that order, while the shared
locale allow-list is enforced by transcription and label request boundaries.
The selected locale now flows from the preference controller into browser
speech, `/api/transcribe`, derived labels, and future generative turns.

Why: language selection must change the language of work performed by the
server as well as the language of the surrounding interface.

Forecloses: treating locale as cosmetic-only UI state or accepting arbitrary
locale strings at provider boundaries.

## 2026-08-07 — The public preview does not invent speech

Changed: `matter.ptoq.io` starts from a root-only local document and disables
the fixture transcription adapter. Its voice control and health probe report
unavailable until a managed realtime provider has a credential, origin, rate,
spend, and browser-device receipt.

Why: a fixed transcript is a lifecycle test, not a person's speech. Public
material must never present it as live or real-time transcription.

Forecloses: exposing fixture output on the dedicated domain, placing a provider
key in browser code, or persisting partial speech outside the final human tree
command.

## 2026-08-07 — Auto appearance follows local daylight hours

Changed: Auto appearance resolves to light from 07:00 through 18:59 and dark
from 19:00 through 06:59 in the browser's local time zone. The next boundary
is scheduled once; `prefers-color-scheme` is retained as a fallback when the
clock cannot be read.

Why: automatic appearance should match the person's day without adding theme
state to the material document or requiring a server request.

Forecloses: treating Auto as a live system-theme mirror or persisting a
location-specific sunrise/sunset service contract.

## 2026-08-07 — The editing rail keeps its primary handles reachable

Changed: Voice becomes a stop control while recording, Canvas pan remains
available even when lasso mode is off, and Branch defaults to the root when no
node is explicitly selected. Only actions that would conflict with an active
recording remain locked.

Why: the physical instrument should invite the next meaningful action instead
of presenting several controls that appear permanently unavailable.

Forecloses: requiring a hidden selection prerequisite for the first branch,
making Canvas pan a dead-looking control, or disabling the only visible Voice
control while it is recording.

## 2026-08-07 — The dedicated preview starts with one thought

Changed: the `matter.ptoq.io` Vercel build owns `/`, sets its canonical origin
to that domain, and starts from a root-only fixture with a distinct document ID.
The root remains the canonical sentence about an imagined past; child material
is created only when the visitor takes an action and persists in that visitor's
local browser document.

Why: an online preview should present one clear beginning instead of a
pre-authored tree while retaining a working, undoable growth path.

Forecloses: serving the dedicated domain at `/matter`, publishing a shared
pre-filled descendant tree as though it belonged to a visitor, or overwriting
locally created material on reload.

## 2026-08-07 — The rail returns to the preview's white material

Changed: the selected rail keeps the preview's white surface and light border.
Its hover tile remains `#f5f5f2`, its selected tile remains black with a white
icon, and shadows stay removed.

Why: the cool-gray and translucent experiments made the hover tile disappear
against the dark paper; the original white material gives it a readable step.

Forecloses: tinting the rail body away from the preview white while this
direction remains selected.

## 2026-08-07 — The quieter rail surface experiment is superseded

Changed: an intermediate lower-luminance cool-paper rail experiment was
rejected; the following entry records the current white-material direction.

Why: the experiment was evaluated during the visual pass and did not remain the
selected product surface.

Forecloses: treating this discarded intermediate surface as the current rail
contract.

## 2026-08-07 — The second rail preview is the selected direction

Changed: the product rail now uses the second preview as the explicit current
choice: `60px` desktop width, `44px` buttons, `22px` outer radius, `13px`
button radius, and larger artwork. Narrow screens retain `48px` targets.

Why: the rounder, fuller instrument is the selected visual direction. The
earlier compact geometry remains in the log only as historical comparison.

Forecloses: treating the compact `56px` rail as the current product choice
while this direction is selected.

## 2026-08-06 — Preview deployments support both a mount and a dedicated domain

Changed: `MATTER_BASE_PATH=/matter` remains the default deployment shape, while
an empty value mounts the same application at a dedicated domain root. The
default build redirects `/` to `/matter`, and the health probe reports the
effective prefix in either mode.

Why: `matter.ptoq.io` is a natural preview origin, but the existing
`ptoq.io/matter` deployment must remain stable. One normalized boundary keeps
assets, API fetches, redirects, and deployment checks aligned without a fork.

Forecloses: hostname-specific UI copies, duplicated root routes, and silently
changing the canonical `ptoq.io/matter` mount.

## 2026-08-06 — The rounder rail was rejected as the release geometry

Changed: the second preview's fuller proportions (`60px` desktop width, `44px`
buttons, `22px` outer radius, `13px` button radius, and larger artwork) remain
only as a historical comparison in the rail study.

Why: the enlarged rail competed with the material, so the first compact
proportions remain the current release direction.

Forecloses: treating the rounded comparison as shipped product chrome.

## 2026-08-06 — The right instrument returns to its first proportions

Changed: the desktop rail is again `56px` wide with `40px` buttons, `16px`
artwork, a `16px` outer radius, and the original quieter spacing. Its invisible
hit area reaches `44px`; narrow screens retain `48px` physical targets. The
selected tool still uses the stable black tile and white icon.

Why: the enlarged rail competed with the material and made the paper-side
instrument feel like application chrome. The first proportions are more precise
without making nearby clicks brittle or shrinking touch targets.

Forecloses: using visual bulk as the only way to enlarge a hit area, weakening
the selected state, or applying desktop density to touch layouts.

## 2026-08-06 — Matter is proprietary and internal-only

Changed: Matter is licensed as `UNLICENSED`, marked private for package tooling,
and documented as proprietary software owned by Wooden Computer Co., Ltd.
External code contributions and public support requests are not accepted;
private vulnerability reporting remains the outside security channel. The
repository may remain publicly readable for operational reasons without
granting a license.

Why: public source visibility and open-source permission are different choices.
The project needs one explicit ownership, contribution, support, and package
publication boundary while internal maintainers continue to collaborate.

Forecloses: treating the current main branch as Apache-2.0, inferring permission
from repository visibility, publishing the package to npm by mistake, or merging
outside code without a separate ownership agreement. It does not retroactively
alter the license attached to already published historical revisions.

## 2026-08-06 — The first preview has one auditable release boundary

Changed: the integrated candidate is versioned as `0.2.0-preview.1`; its
release receipt runs the repository check, the pointer-only Chromium matrix, and
the production 2,000-node performance proof. ZIP archive return is available,
while directory export, live transcription, and generative transform remain
explicitly gated in release-readiness.

Why: a first preview needs a reproducible claim that matches what a person can
actually use, and a version must not imply the complete Matter loop before its
provider and deployed-origin evidence exists.

Forecloses: calling this candidate a complete public pre-release, treating the
health endpoint as an uptime claim, or silently widening the preview to a live
AI product.

## 2026-08-05 — A node is named once, and a person can overrule the name

Changed: a label is now a phrase rather than a tag — Chinese aims for 11
graphemes and is bounded at 14, Japanese at 15 and 20, Latin at 26 and 32 — with
brevity as a smooth weight rather than a veto, so a short label stays reachable
but rare. Model answers and typed names persist in their own browser store keyed
by tree and node with the fingerprint of the material they came from, so a node
is named once instead of once per reload; deterministic labels are recomputed. Double click, or
long press on touch, names a row; that name outranks every automatic label until
it is cleared. Index search matches the name on screen. Japanese joins the
deterministic path with its own fillers, particle boundaries and bound.

Why: two or three characters name a topic, and a list of topics is
indistinguishable from anyone else's — the author has to recognise their own
thought, which takes a phrase. Paying a request and a wait for the same sentence
on every reload is paying for nothing, and a name a person chose is a decision,
not a derivation.

Forecloses: labels as a pure per-session derivation, a model answer that can
overwrite a person's name, a name that lives in the document protocol, searching
only the material under a row, and single-kana particle splitting without a
morphological analyser.

## 2026-08-05 — The physical instrument stays still while human material stays rooted

Changed: the five-slot right instrument returns to compact 20 px artwork inside
stable 44 px desktop and 48 px narrow targets. Active state expands only the
black-and-white surface within its fixed target; the old target-size jump and
icon scaling are gone. The initial complete
return-arrow mark is restored. `Delete` and `Backspace` remove only a selected
non-root thought in full view through one human tree command and exact Undo.
Voice initializes an empty root, then always appends first-level thoughts under
that root; fixture transcription remains explicitly fixture-gated.

Why: a physical tool should not move nearby targets when recording or lassoing
starts. Removal needs the same committed/invertible material boundary as every
other durable act. A selected deep thought should not silently change where a
new human utterance enters the rooted document, and a fixed demo transcript is
not a substitute for configured live STT.

Forecloses: layout-shifting active controls, toolbar-sized icon artwork, root
deletion, lasso-range deletion by a keyboard shortcut, admission under an
arbitrary deep selection, and silently presenting fixture text as live speech.

## 2026-08-05 — The label model is a pool, calibrated against a corpus

Changed: `MATTER_LABEL_ADAPTER=live` resolves an ordered pool of
OpenAI-compatible relays declared per station in git-ignored local
configuration. The first healthy candidate answers; a recently failed station is
tried last rather than dropped; an attempt that cannot finish inside the
remaining deadline is not started. Adjudication thresholds and deadlines were
reset from measurement rather than intuition: Han grounding is per character
instead of per bigram, sibling distinctness needs a margin, the Latin bound is
the panel's existing 32-grapheme title width, and the provider deadline is 3 s.

Why: relays disappear, so fallback is normal operation, not an error path. The
first thresholds refused most good answers — 35% acceptance, largely on labels
that recombined phrases the person had actually used. Corpus evidence moved that
to 88% with no observed hallucination, and showed a flash-class model matching a
large one at a third of the latency.

Forecloses: a single hard-coded provider, keys in tracked configuration, a paid
evaluation inside `npm run check`, treating prompt instructions as the boundary
that stops injected material, and tuning label judgement without a corpus.

## 2026-08-05 — The right canvas composition is a local frozen boundary

Changed: the private visual reference is recorded only as an anonymized study
of the rounded paper. Its leaf atmosphere, right editing rail, and corner
utilities are frozen as paper-owned presentation. The left material field is
explicitly pending redesign and has no visual freeze.

Why: the useful reference is the paper's quiet instrument composition, not an
external product identity or a prescription for Matter's unfinished left field.
Keeping the freeze local prevents right-side utilities from spreading while
leaving the structural index free for its own future research slice.

Forecloses: branded reference leakage, canvas tools in the left field, and
treating the current file index as a finished visual system.

## 2026-08-05 — A node is named before anything is asked

Changed: the material index shows a short navigation label instead of the
32-grapheme material title. The label is derived deterministically and appears
synchronously; a small model may then improve it through `/api/label`, whose
answer is applied only after validation, adjudication against the deterministic
label, and a re-check of node, material fingerprint, and latest operation. The
label is derived presentation: it never enters the document, history,
persistence, or an archive, so protocol `0.2` is unchanged. Health reports a
`thoughtLabel` surface; `MATTER_LABEL_ADAPTER` gates it.

Why: a truncated first clause is a preview, not a name, and a tree of nodes is
only navigable when each row is recognisable at a glance. Deriving first and
asking second means the interface never waits for a model and never shows a
failure.

Forecloses: a label field in the document protocol, a label that a model alone
decides, an index row that waits on the network, a retry or streaming path for
a handful of tokens, and treating a generated name as material a person wrote.

## 2026-08-05 — Lasso guidance belongs to the paper only

Changed: the canvas keeps the one state-derived lasso sentence at its lower-left
edge; the fixed full-screen lasso hint is gone. The `[p → q] / matter` mark uses
the original system mono stack while the paper utilities retain Departure Mono.
Deep appearance now darkens the same leaf-shadow source with scoped contrast and
brightness rather than introducing a second background asset. The leaf-shadow
layer may sit over DOM text with low-opacity multiply blending, while the paper
keeps a readable blue-black base and stronger text contrast.

Why: the old fixed hint leaked into the left material field and duplicated the
canvas action. The header is part of the original workbench identity, while dark
mode should change the atmosphere without changing the FX contract.

Forecloses: sidebar-owned gesture hints, duplicated lasso presenters, a second
tree-shadow download, and coupling FX on/off to appearance mode.

## 2026-08-05 — Canvas utilities stay at the paper edge

Changed: the rounded paper alone owns a 24 px corner utility system: About and
settings at the upper-right, the existing state-derived next action at the
lower-left, and static help, language, leaf-shadow and appearance controls at
the lower-right. Validated local preferences synchronize across tabs but never
enter material, commands or history.

Why: the reference composition makes secondary controls discoverable without
turning the left material field into application chrome or replacing the one
truthful guidance state with another toast system.

Forecloses: a Herald-style prompt or assistant composer, empty billing/legal
claims, full-app theme leakage, corner controls in the left field, and a second
feedback event bus.

## 2026-08-05 — The workbench silhouette and editing instrument stay fixed

Changed: desktop always reserves the 262 px material field beside one 10 px-inset,
18 px-rounded paper canvas, whether or not the file index is open. The supplied
silent leaf-shadow media remains inside that paper. The only visible editing
instrument is Voice, Lasso, Branch, canvas pan, and Undo; the Focus/Fold local
presenter is withdrawn while its navigation state and intents remain available
behind the presentation boundary.

Why: resizing the canvas when the index closed broke the browser-workbench form,
and a second two-button island appeared to be part of the primary tool vocabulary.
One stable silhouette and one stable instrument are easier to learn and verify.

Forecloses: desktop canvas expansion on index visibility, selection-dependent
control islands, moving the leaf field into durable material, and deleting
navigation capability merely because it is not exposed in the first-release UI.

## 2026-08-05 — A verified archive is a document boundary

Changed: the strict Markdown snapshot can leave as a deterministic ZIP and return
only after bounded streaming extraction, central-directory CRC verification, full
snapshot validation and a generation-checked save. A successful return advances a
document epoch that clears history, navigation and transient file, lasso, stretch
and voice state even when tree identity and revision are unchanged.

Why: a portable copy is the recovery boundary only if corrupt archives, duplicate
paths, decompression abuse, conflicting writes and late interaction results cannot
partially replace or leak into the current material.

Forecloses: upload-then-repair imports, object-map unzip that hides duplicates,
same-generation document replacement, archive actions during live canvas/voice
ownership, and treating ZIP as a second document model.

## 2026-08-04 — Production performance proof is explicit

Changed: the 2k performance receipt has an explicit production configuration
and command: it builds with the fixture gate, starts a separate production
server, then runs Chromium against that output. Development E2E remains a
separate path. Its structural samples wait with bounded failures rather than
leaving a missed expected state to the outer test timeout.

Why: a development server receipt cannot prove the deployed renderer, and a
hang only reports a timeout without identifying the missing material action.
The receipt must retain its real control availability and report the actual
long-task gate rather than manufacture a passing run.

Forecloses: using dev-server timings as release proof, silently inheriting
fixture state, and unbounded mutation-observer waits in performance tests.

## 2026-08-04 — The file index renders as a window

Changed: the complete authored material-file projection remains the source for
the left index, while only a fixed-height, overscanned visible range is mounted
once it exceeds 200 rows. Focused DOM rows remain mounted; deferred projections
remain inert; selection and copy continue to resolve from the tree.

Why: a second fully mounted 2,000-row representation of the material caused
structure interactions to exceed their release performance bounds. Restricting
this only at the render edge keeps the document and interaction authorities
unchanged while bounding browser work.

Forecloses: treating rendered rows as a second tree, progressive partial index
data, generic virtual-list state in the document, and CSS-only offscreen
rendering as the performance contract.

## 2026-08-04 — Browser proof owns its development output

Changed: the Playwright development server owns the exact `.next-e2e` output
only during its development phase, while manual development and every
production phase retain `.next`. The E2E wrapper restores the tracked Next type
reference after success, failure, or repeated interruption.

Why: two Next development servers sharing one lock made the local preview look
unreliable and caused browser proof to depend on whether someone already had
Matter open. Generated type references must not make that temporary server an
input to ordinary type checking.

Forecloses: a shared dev lock, arbitrary environment-selected output
directories, inherited test base paths, and leaving generated E2E type paths in
the working tree.

## 2026-08-04 — The editing island is stable; structure stays local

Changed: the right editing island has five permanent slots — Voice, Lasso,
Branch, canvas pan, and Undo. Focus, Fold, Unfold, and Show all are transient
handles beside the visible material they address. Their screen position is
derived at the rendering edge and they disappear rather than overlap material,
the island, guidance, an active lasso/stretch, or the narrow-screen file drawer.

Why: changing the rail's height and order as selection changed made the
instrument hard to learn and placed structural actions away from their object.
An unavailable or overlapping control is less honest than a temporarily absent
local handle.

Forecloses: context-driven rail reordering, fake Move affordances, local
controls in the measured tree DOM, and treating structural navigation as a new
durable tool state.

## 2026-08-04 — One truthful action sits at the paper edge

Changed: the canvas footer is one state-derived sentence at the lower-left
paper edge. A closed pure projection gives voice progress and recovery priority,
then maps empty, selection, lasso, stretch, focus and fold states to one current
action. It uses the existing Departure Mono face and does not announce beside
the interaction-specific live regions.

Why: the prior two-sided footer offered several choices at once and told a
stretched selection to speak a generative direction even though the current
voice control admits human material. Guidance must describe the capability that
actually exists and remain visually attached to the canvas rather than read as
status chrome.

Forecloses: multi-action coaching, duplicated live announcements, and promising
directional AI voice before the transformation path is connected.

## 2026-08-04 — Guidance returns to the canvas and controls recede

Changed: the canvas lower edge now keeps one product sentence on the left and
one state-derived next-action sentence on the right. Fixture text versions stay
available to tests and store fixtures but no longer appear in product chrome.
The left outline defaults to a manuscript index; search and copy selection are
explicit transient modes instead of permanent row controls. The still leaf
field paints first and video joins only after the browser yields.

Why: people need to know what their hand can do next without reading a tool
dashboard, while development fixtures, revision counters, checkboxes and media
startup must not compete with the material or delay first paint.

Forecloses: visible fixture/version controls, permanent file-operation chrome,
status-led guidance, and making decorative motion a prerequisite for the canvas.

## 2026-08-04 — The canvas sits inside a material workbench

Changed: the full-bleed field becomes a quiet browser-like workbench with the
Markdown material outline held at the left and one rounded canvas inset on the
right. A supplied silent leaf-shadow loop is decorative atmosphere within that
canvas and has a reduced-motion still fallback. Departure Mono carries interface
chrome; the language material keeps its existing reading face. The right editing
island now exposes stable visual grouping hooks while the closed `ToolIntent`
projection remains its only source of actions.

Why: file lineage, spatial material, and the editing instrument need to read as
three parts of one durable environment rather than unrelated floating panels.
The ambient motion gives the field a recognizable material quality without
turning AI or infrastructure into a surface.

Forecloses: a decorative card grid, a prompt or assistant panel, brand imitation,
durable UI preferences, freely draggable controls that compete with canvas
gestures, and any visual control that manufactures an unavailable command.

## 2026-08-04 — Deployment health reports gated Matter surfaces

Changed: Matter exposes `app/api/health`, deployed under `/matter/api/health`,
as a no-store deployment probe. It reports protocol version, app version, base
path, and coarse surface states for material, local persistence, voice
admission, transform turns, and archive export/import. The probe deliberately
does not expose provider names, raw environment values, material, transcripts,
or lineage.

Why: early deployment needs a machine-readable cross-section without confusing
fixture/demo readiness with a public live-AI release.

Forecloses: treating deployment health as a debug API, leaking provider
configuration, or claiming `/api/turn` and archive flows before they exist.

## 2026-08-04 — The Markdown tree becomes a visible material outline

Changed: every thought is projected as one logical Markdown document in a
left-edge file outline. Display titles and search terms derive deterministically
from node text but carry no identity. The same canonical path allocator writes
`index.md` paths with numeric sibling order; strict frontmatter keeps node id and
created/updated times. IndexedDB stores one generation-checked bundle per tree,
while sidebar search, copy selection, navigation and status stay transient.

Why: material must be inspectable and recoverable as files without turning the
file browser into another editor or state owner. One tree revision can update
the canvas, file outline and snapshot atomically from the person's point of
view, while storage completion remains honest and retryable.

Forecloses: path identity, watcher-driven local refresh, one OPFS file per node,
lexical reordering, persisted UI selection, and importing a generic VFS beside
the tree engine.

## 2026-08-04 — Expansion projects language without splitting the document

Changed: one validated range derives a transient centered `before / selected +
outer seam / after` projection. The connected source text remains the sole DOM
and accessibility owner. Pointer preview changes only local CSS geometry; after
settlement the presentation box may grow and the pure tree layout repacks.
Viewport clipping never changes the normalized expansion degree.
Words above a downward expansion retain their original inline layout through an
invisible suffix ghost; only the displaced suffix becomes a centered block.
Both physical grips adjust this one downward projection; grip ownership is not
a second semantic direction.

Why: stretching a middle phrase must physically move the suffix instead of
painting a taller rectangle over an unchanged paragraph, while preserving one
addressable document and predictable downstream layout.

Forecloses: durable span nodes, viewport-dependent generation length, duplicate
accessible text, and publishing tree layout on every pointer move.

## 2026-08-04 — Lasso success and expansion remain material-local

Changed: the lasso closing seam appears only when the current path resolves one
valid punctuation selection through the same pure target rule used at release.
A selected range exposes upper and lower physical grips anchored to its first
and last visual lines; both adjust one shared non-negative expansion degree.

Why: gesture qualification alone cannot promise that language will be selected,
and a wrapped text range is not a rectangular resize box. Feedback must follow
the real material address and the handles must remain attached to visible text.

Forecloses: success feedback based only on stroke size, a decorative upper grip,
signed compression hidden inside an expansion gesture, and union-center handles
for stepped multi-line selections.

## 2026-08-03 — Language addresses remain semantic, geometry remains disposable

Changed: lasso selection resolves plain DOM text into one grapheme-safe,
punctuation-bounded address. Pointer ink, Range rectangles and camera geometry
remain transient; resize, fonts, layout or material changes remeasure or clear
them rather than persisting screen coordinates.

Why: reference must survive reflow while its physical measurement cannot. The
separation also keeps pointer movement outside the tree and durable history.

Forecloses: token-wrapped text, stored selection rectangles, cross-node guessing,
and per-pointer-move tree or layout work.

## 2026-08-03 — Human admission is one cancellable voice operation

Changed: voice admission freezes an empty-root or selected-parent target and
commits a verbatim transcript through one human tree command. Browser resources
remain behind a tokened effect boundary; fixture and live transcription share a
strict Matter-native route selected only by server configuration.

The first running adapter is fixture-only. It crosses the real browser recording
and multipart boundary, while live transcription stays unavailable until its
deployment limits and physical-device receipts are proven.

Why: permission, recording, final chunks, transcription and commit cross several
failure domains. One lifecycle owner and commit-time tree revalidation prevent a
late result or changed selection from relocating material.

Forecloses: transcript preview/editing, cached audio retry, client-selected
fixtures or providers, partial streaming, and independent voice lifecycle hooks.

## 2026-08-03 — Hackathon surface returns over rooted geometry

Changed: Matter restores the original frameless paper surface, fixture sentence,
brand, hints, and editing island. The complete derived world can be panned and
zoomed transiently, while child-right, first-child-top, and sibling-left
alignment remain structural and unauthorable. The root column, rather than the
complete tree bounds, anchors the surface, so growth cannot move the thought
already in hand. Pointer capture distinguishes a sub-threshold node selection
from a pan and cancels safely when capture is lost.

Why: the columnar proof established the correct growth rules but its boxes and
connectors made material read as a diagram. The hackathon surface expresses the
intended bodily, direct interaction more accurately.

Forecloses: treating card frames or connectors as product structure, persisting
camera state, and interpreting pan as permission to freely position nodes.

## 2026-08-03 — The retired scene system leaves the build

Changed: the non-archive Arrow feature tree, `/api/arrow/*` routes, scene CSS,
and `ARROW_*` configuration were removed. Matter now owns the only running
document and interface path; provider routes return in Phase 2 with protocol
`0.2` rather than through compatibility aliases.

Why: the old routes encode a coordinate scene, broader agent authority, and a
different multi-mutation contract. Renaming them would make an incompatible
system appear current and preserve two sources of product truth.

Forecloses: deploying the hackathon API accidentally, importing scene types into
Matter code, or preserving the old contract through environment aliases.

## 2026-08-03 — Spatial outline replaces nested-flow presentation

Changed: visible material is arranged as a top-anchored columnar tree with
derived geometry. Depth owns the left edge, a first child aligns to its parent,
and later siblings pack below prior subtrees. The editing rail is a closed
projection of runtime capability and owns no state.

Why: the semantic flow proved the runtime and browser envelope but read as one
long conversation. Product review confirmed that constrained spatial lineage
and the visible editing instrument are part of Matter's form.

Forecloses: treating nested flow as the final renderer, persisting coordinates,
free node movement, a stateful mode bar, and a speculative plugin registry.

## 2026-08-03 — Runtime becomes a reducer with capability ports

Changed: durable tree state, runtime history, navigation, interaction, and
persistence have one owner each. A framework-free reducer describes async
effects; late results carry an operation token and must pass current tree and
revision checks. Browser voice, turn transport, document storage, and archives
enter through four narrow ports.

Why: the `0.1` store and hooks duplicate lifecycle state across Zustand, React
refs, timers, browser resources, and request closures. That path can demonstrate
the gesture but cannot make cancellation, stale results, recovery, or another
host reliably testable.

Forecloses: adding more independent lifecycle hooks, treating a cache as a
document model, and building a generic SDK, event log, or native adapter before
the browser release needs one.

## 2026-08-03 — Roadmap ends at the first release

Changed: the active plan is the only roadmap. Work moves through a small
research → freeze → build and proof loop, across four vertical phases ending at
the first deployed, recoverable version. Only the current phase carries detailed
implementation scope.

Why: foundation quality needs explicit evidence and stable boundaries, while
specifying later product phases before using the first version creates planning
debt rather than robustness.

Forecloses: one plan per phase, perpetual foundation work, reopening frozen
choices by preference, and treating post-release possibilities as commitments.

## 2026-08-03 — Matter-native kernel chosen

Changed: protocol `0.2` uses a small normalized tree engine, an explicit pointer
state machine, real DOM text with pure derived layout, and a storage-independent
snapshot codec.
ProseMirror, tldraw, React Flow, CRDTs, and a fork of the local Murmur repository
are reference sources rather than application foundations. New dependencies are
limited to `idb` and `fflate` when their persistence/export slices begin.

Why: Matter's root, lineage, bounded range action, and exact handle-preserving
undo are smaller and more specific than the editing, canvas, or collaboration
models those foundations impose. Keeping that kernel pure makes its distinctive
behavior testable while still reusing generic transport code.

Forecloses: user-authored coordinates, editor-controlled selection, generic
object patches as domain history, and CRDT state before collaboration has a
product contract.

## 2026-08-03 — Empty document retains identity and revision

Changed: `ThoughtTree` always exists. Before first admission it has
`rootId: null` and no nodes; initialize and undo change the root while tree
revision remains monotonic. Commands carry an engine-checked expected revision
and domain preconditions.

Why: representing emptiness as `null` loses the document's conflict clock when
the first root is undone. A stable empty envelope makes first admission exactly
undoable without a placeholder thought or an asynchronous stale-plan gap.

Forecloses: resetting revision on undo, unconditional inverse commands, and a
fake root that leaks into material or context.

## 2026-08-03 — Contract kept small; admission separated from transformation

Changed: `product.md` and `material.md` are the only always-read product
contracts. Reference notes are optional context. Raw transcription admits human
material without a planner call; the four-signal grammar applies when AI
transforms existing material. Focus and fold are transient navigation, and model
context is the rendered root-to-focus path.

Why: the first thought has no existing anchor or meaningful degree, and forcing
it through a generative plan would overwrite the person's source expression.
Making every reference note mandatory would turn useful context into ceremony.

Forecloses: AI silently rewriting admission, persisted fold state, hidden
retrieval, and directory-shaped documentation requirements.

## 2026-08-03 — Documentation layer rebuilt around the tree

Changed: `docs/` replaced wholesale. Product and material contracts are now
separate from protocol and optional implementation references. Prior documents,
the `soft-input` Vite prototype, ADRs, and completed plans moved to `archive/`.

Why: the documents described a canvas of loosely placed thoughts and a
three-experiment playground. The product had already become one rooted tree with
a punctuation-level address space, and the documents were drifting away from it.

Forecloses: reading the old documents as current. They are kept for trace only.

## 2026-08-03 — ADRs removed in favor of an append-only log

Changed: `decisions/ADR-*.md` archived. This file replaces them. Their content is
compressed into the entries below.

Why: one file per decision was heavier than the decisions warranted, and the
ceremony meant small decisions went unrecorded — the opposite of the intent.

Forecloses: per-decision discussion threads. If a decision needs argument at
that length, it needs a plan, not a record.

## 2026-08-03 — Protocol 0.2: the tree is the document model

Changed: flat object bag replaced by `ThoughtTree` with an explicit root and
authored child order. Positions, `kind`, and `style` removed from the document.
Viewport removed from the document. Human material is inserted under a selected
parent without a generative create envelope. Context is the root-to-focus path;
siblings and descendants are excluded.

Why: one structure now carries four jobs — canvas, file system, context
boundary, and restraint. Session scoping, memory, and canvas discipline stop
being three separate mechanisms.

Forecloses: free spatial placement, infinite-canvas panning, and any
context-selection UI. Also forecloses a retrieval or memory subsystem: if the
path is not enough context, that is a product question, not a retrieval problem.

## 2026-08-03 — Markdown directory tree is the storage format

Changed: a node serializes to one `index.md` inside its own directory; children
are nested directories with numeric-prefixed, slug-suffixed names. Frontmatter
carries identity and time. The directory slug is derived and non-authoritative.

Why: local durability and export share one readable snapshot format rather than
separate data models. In the browser they remain separate physical stores.

Forecloses: a binary or database-native document format, and any schema that
cannot round-trip through a text file a person can read.

## 2026-08-03 — Cross-branch links deferred

Changed: cross-branch links remain an open product question and do not appear in
protocol `0.2`.

Why: weak references may be useful, but an inert wire shape adds weight without
validating behavior. The protocol can be versioned when the need becomes real.

Forecloses: implementing links in passing during the tree migration.

## 2026-08-04 — Lasso success and stretch edges are literal

Changed: the lasso closing seam appears only when the stroke expresses closure
intent and current epoch-bound geometry resolves to one valid contiguous
segment selection. Closure intent combines an absolute near-start gate with a
stable initial-direction angle and two scale-relative gap limits. The ink is a
heavier solid stroke, with no speculative seam at gesture start. Stretch now
has two real grips: the first and last selected visual lines can both adjust one
downward material slot. Both write one non-negative degree.

Why: a dashed seam reads as a promise that releasing will select, so geometric
closure alone was dishonest. A decorative upper grip likewise promised an
operation the system did not perform. Handle positions must come from actual
first/last line fragments, not the rectangular union of wrapped text.

Forecloses: sticky success feedback, dashed closure for empty or ambiguous
loops, a decorative upper grip, negative compression, and whole-selection
centering of grips.

## 2026-08-03 — Stretch expresses degree, not candidate choice

Changed: one two-edge gesture stores only a normalized transient degree beside
a text address. Either physical grip adjusts one downward expansion; neither
replaces text or browses model options.

Why: degree is a continuous human signal used to construct one later turn.
Candidate carousels are ordinal model output and would add a fifth interaction
channel, weaken the `{ text }` response boundary, and make commit semantics
ambiguous before the first end-to-end transformation exists.

Forecloses: option stacks, swipe-to-commit, and generated text during stretch in
the first release. A later proposal must reopen the product grammar explicitly.

## 2026-08-06 — Index width and tool reach follow the material field

Changed: the desk index reserves `304px`, with a `40px` reading row and larger
material labels. Below `960px` it becomes an overlay drawer, so the root column
keeps its field. The right rail keeps stable desktop and narrow targets, and the
black active tile fills that target.

Why: the former `238px` usable index compressed Chinese labels and the local
identity area; widening it improves reading without reducing the material to an
app panel. Hit targets should accept an imprecise hand without making the tools
look heavier or stealing canvas drag territory.

Forecloses: percentage-based rail widths, a fixed index in tablet space, and
changing a tool's target size when its active state changes.

## 2026-08-07 — Public discovery uses one canonical Matter identity

Changed: Matter now has one tested public origin and base-path resolver shared
by metadata, JSON-LD, social images, robots, sitemap, manifest, and LLM text
maps. The public definition is the deck's “A brain-computer interface for
thoughts shaping”; “thinking with AI” remains related category language rather
than a replacement. Performance paths are excluded from indexing, and the
machine-readable map states the current fixture-seeded
preview boundary.

Why: mounted and dedicated-domain deployments must produce the same canonical
product identity without leaking material, provider configuration, transcripts,
or user state. Search and machine readers need a factual description of the
product and its current release boundary, not a generic AI-writing label.

Forecloses: scattered per-route origins, internal fixture discovery, claims
that the gated generative turn is live, and SEO copy that turns Matter into a
chat or second-brain product.

## 2026-08-07 — Browser-native speech is the public admission path

Changed: the public preview selects the browser Web Speech API for live interim
and final recognition. Transcript previews remain transient and only the final
human text enters the tree. Browsers without native recognition retain the
MediaRecorder boundary, but the server refuses fixture speech in this mode.

Why: Matter can provide real-time voice admission without adding a Matter-side
speech server or API key, while keeping provider ownership and privacy limits
explicit. Browser recognition may still use a vendor-managed speech service;
it is not presented as offline recognition.

Forecloses: fixture audio masquerading as live speech, a hidden chat transcript,
and uploading native-recognition audio when no server adapter was selected.

## 2026-08-24 — Matter's icon is a restrained negative stone

Changed: the provisional tree glyph is replaced across browser, Apple, and
installed-app icons by one Slate / Bone stone mark. The original stone silhouette
occupies 68% of the square; its bone aperture keeps only quiet facet relief over
a cool slate mineral field. Each platform receives a pre-rendered PNG at its
declared size rather than a runtime-resized or generated mark. Public discovery
moves to the same release date, removes one duplicate search phrase, and keeps
the one-URL sitemap to its verifiable last modification rather than ignored
frequency or priority hints. The deployed-origin gate now reads the root icon
links, web manifest, and all five metadata PNG bodies; it requires the approved
asset digests, immediate manifest revalidation, and the public edge's bounded
four-hour, must-revalidate, non-immutable icon policy. Browser favicon links
remain content-fingerprinted. Repository checks reject extra numbered icons and
the superseded provisional files.

Why: the material itself now provides the product identity, while the smaller
mark and target-specific rasterization preserve the deliberate air and clarity
needed at 16 px without turning the icon into a generic white silhouette. A
successful build or deployment status alone cannot prove that browser discovery
and edge routing expose the selected release asset.

Forecloses: independently redrawn platform marks, runtime image filters, pure
white or pure black fills, and reusing the Matter mark to replace the separate
`p → q` parent identity. It also forecloses a green release receipt with the
old favicon, lexical ambiguity from an unapproved numbered icon, and immutable
caching on a stable metadata filename.

## 2026-08-07 — Lasso selection favors a forgiving hand

Changed: lasso closure now accepts a practical trackpad release distance and
less rigid turn proportions, while preserving finite-point, area, topology, and
cross-node safety checks. Text hit testing accepts a substantial wrapped-block
enclosure when individual line probes straddle the stroke. Pointer handlers
also suppress browser text selection and claim touch input while drawing.

Why: the previous geometry was mathematically careful but too exact for a real
hand. A lasso that visibly draws but almost never addresses language breaks the
primary gesture promise; the simpler path must be the reliable default.

Forecloses: requiring pixel-perfect closure, selecting adjacent thoughts from a
single loose loop, or weakening topology and stale-layout invalidation.

## 2026-08-07 — The document root is structural, not a visible heading

Changed: each running canvas has an invisible document root, an independent
editable title, and one or more visible first-level passages. Direct node drag
uses four explicit intents: before, after, in, and first-level blank paper. The
tree engine now applies parent plus insertion-slot moves atomically, including
same-parent reorder, with an exact inverse.

Why: React Flow and tldraw make spatial scene data authoritative, while
Excalidraw uses a flat ordered scene; none fits Matter's structure-authoritative,
pure-layout boundary. MindElixir's before/after/in feedback and React Arborist's
`parentId + index` move contract fit the existing engine without adding a
dependency. A separate document container also preserves the single-root
invariant while allowing several visible peers.

Forecloses: multiple durable roots, authored node coordinates, same-parent moves
outside command history, using a visible passage as the canvas name, and
replacing the tree engine with a generic scene graph.

## Carried from archived ADRs

**Standalone application at a base path** (ADR-0001, 2026-08-02). Matter is an
independent repository and deployment served beneath `ptoq.io/matter` via a base
path, not a module inside the site repository. Keeps protocol, release cadence,
and provider configuration independent of the site.

**Public actions separated from private mutations** (ADR-0002, 2026-08-02). The
agent's action vocabulary is strictly smaller than the reducer's mutation
vocabulary; the reducer keeps removal and reordering so it can construct exact
inverses. This is the technical form of the retained-handle principle and it
survives into `0.2` unchanged.

**Text rendered as DOM material with local feedback** (ADR-0003, 2026-08-02).
Language is real DOM text, not canvas-painted glyphs, so selection geometry,
accessibility, and text rendering come from the platform. Feedback ink is a
local SVG overlay. Survives into `0.2`.

**Create and transform turns discriminated** (ADR-0004, 2026-08-02). The
underlying lesson survives: invalid signals should be unrepresentable. In `0.2`,
human admission is no longer a generative envelope at all; only transformation
crosses the planning boundary.

**Product renamed to Matter** (ADR-0005, 2026-08-02). The `arrow` identifier
predates the name. `0.2` removes it wholesale with no compatibility aliases.
