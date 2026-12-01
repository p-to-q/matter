# Protocol 0.2

The local Wiki is deliberately absent from every wire contract. No mapping,
evidence score, applied rule, or lexical hint is serialized to a model-facing
request. Canonicalization happens only after a response returns to the
browser-side material ingress boundary.

## Child heading — branch/1

`POST /api/branch` accepts exactly `version`, `requestId`, `treeId`, `revision`,
`parentId`, `locale`, `parentText`, and `children`. It reads only the explicitly
addressed parent and its direct children. Reference limits are 4,000 code units
per passage, 32 children and 8,000 total code units; exceeding them refuses the
action rather than silently widening or clipping context. The request body is
bounded at 40 KiB. The server constructs the append-only response basis and
returns one model heading under `text`; no model-selected address or mutation
is accepted. The strict response echoes version, request, tree, revision and
parent, plus a single trimmed heading of 2–160 code units, without list or
Markdown wrappers. Normalized duplicate parent/child headings are refused.

The browser repeats response validation, applies the written lexical ingress,
then validates again before one `agent` insert-node tree command. A suggestion
that would break the heading contract is withheld. Only a matching document
epoch, tree revision, parent text and child sequence can commit. Each commit is
one pointer-undoable change. No generated child teaches Wiki. Request, route,
scenario and client ceilings are bounded; the client ceiling is 16 seconds.
Failures never substitute local demo prose. Responses are no-store; credentials
remain inside the existing request-local provider lease. The route uses the
shared public admission perimeter (eight requests/window, two concurrent per
instance); this is not a claim of a distributed spend ceiling.

## Locale contract

Locale fields use the supported BCP 47 values `zh-CN`, `en-US`, `ja-JP`,
`de-DE`, and `zh-TW`. The language picker presents them in product order:
Simplified Chinese, English, Japanese, German, Traditional Chinese. The
selected value is local presentation state, but it is also sent as request
context to transcription, derived labels, and future model turns so server
output follows the person's chosen language. It is never stored in
`ThoughtTree`, command history, or exported material snapshots.

Unknown or syntactically valid-but-unsupported locale values are rejected at
the request boundary. A locale addition is a protocol change: update the
shared allow-list, client copy, provider handling, and focused tests together.

The built-in preview seed may follow this preference only through a strict
provenance-gated material migration after local hydration, once every material
turn has settled: recognized seed tree and node ids, original timestamps, and
canonical copy must all agree. The migration uses ordinary validated tree
mutations and rewrites the same untouched seed copy inside Undo and Redo
mementos, so an Undo restores a seed passage in the current language. It
replays nothing: only the next Undo and Redo are dry-run, and a stale top
releases its stack with the ordinary history notice. It never adds a locale field, tag, or value to `ThoughtTree`, history,
or an export; the localized seed text itself is ordinary material and therefore
does appear at those material boundaries. The migration never translates a
Branch result, admitted transcript, model output, or person-edited material.
Its revision increase deliberately invalidates old segment selections and
pending turns; segment-boundary and address construction remain
locale-independent.

Status: document, tree engine, navigation, layout, local tool actions, browser
native voice admission, fixture HTTP voice tests, derived thought labels, lasso
segment addressing, stretch degree, Markdown durability, and bounded inquiry
are implemented. The strict `transform/2` Elastic Language contract accepts one
contiguous run of current punctuation segments inside one node. The active
`text-swap/2` sibling accepts one exact current segment or one exact whole node;
the passage-local AI mark owns the whole-node Point-and-Talk entry while Lasso
continues to mount only Elastic. The deleted
Voice-direction `transform/1` path is historical trace only and its envelopes
remain invalid. Elastic and Text Swap are separately gated public product
surfaces that only a verified user Model API lease can supply; both managed
adapters are off. Markdown
archive export/import is available as a strict local return path.

`0.2` is a clean break because `0.1` has no persisted documents. One-node
adjacent lasso hits may publish one `SegmentSelection`. Disconnected runs and
cross-node hits remain a browser-only material selection set and never become a
transform protocol field.

## ThoughtTree

```ts
export const PROTOCOL_VERSION = "0.2" as const;

export type ThoughtNode = {
  id: string;
  text: string;
  role?: "document-root";
  image?: ImagePointer;
  parentId: string | null;
  children: string[];
  createdAt: string;
  updatedAt: string;
};

export type ThoughtTree = {
  protocolVersion: typeof PROTOCOL_VERSION;
  id: string;
  rootId: string | null;
  title?: string;
  nodes: Record<string, ThoughtNode>;
  revision: number;
};
```

A valid tree is either empty (`rootId: null` and no nodes) or has one root,
bidirectional parent/child agreement, unique ordered children, no cycle, and no
unreachable node. Every node other than `document-root` contains at least one
non-whitespace Unicode character; `document-root` alone has, and must have,
exactly empty text. Invalid documents are rejected as a whole, never repaired.
Every string that carries human or model text contains only complete Unicode
scalar values. An unpaired UTF-16 surrogate is rejected before prompt, wire,
snapshot, or local-record encoding can silently replace it; valid astral text
remains ordinary material and counts under the boundary's stated unit.
Tree and node ids use 1–128 ASCII characters from `[A-Za-z0-9_-]`, beginning
with an alphanumeric character. This grammar is safe in Markdown frontmatter,
network envelopes, IndexedDB keys, and logical paths without transport-specific
escaping.

The running document normalizes that root into one invisible `document-root`.
Its ordered children are the visible first level, so a canvas can have several
peer headings without becoming a forest. The container has empty text and is
never a drag source, focus target, model passage, or material-index row. `title`
names the canvas independently from every passage; legacy `0.2` trees seed it
from their former visible root and are wrapped at the document boundary.

Before the first voice admission, the document already has identity, version,
and revision, but no root. Transcription of the first utterance commits an
`initialize-root` command; its inverse returns to the same empty document while
revision continues forward. Later admissions append a human child under the sole
root when no passage is addressed. Under deliberately arms a selected passage
as the parent of one human admission; selected Voice without that arm supplies
Point and Talk's transient direction instead. Admission does not call the
generative planner.

`ImagePointer` is a strict object with `mediaType` (`image/jpeg`, `image/png`,
or `image/webp`), `byteLength`, `width`, `height` and lowercase SHA-256
`contentHash`. `tree/image-pointer.ts` owns the exact bounds: at most 2 MiB per
image, each side 256–4096 pixels, at most 32 image nodes and 32 MiB of referenced
bytes per tree. The document root cannot carry one. Conflicting metadata for
one hash is invalid. Image bytes are not a node field or a tree command.

## Addressing and degree

```ts
export type SegmentSelection = {
  type: "segment-range";
  nodeId: string;
  start: number;          // UTF-16 code units, inclusive
  end: number;            // UTF-16 code units, exclusive
  selectedText: string;
};

export type StretchGesture = {
  type: "stretch";
  axis: "vertical";
  amount: number;         // (0, 1] after explicit confirmation
};
```

The upper and lower grips are transient presentation state, not network fields.
They express one shared non-negative expansion degree. The selected Elastic
Language tool supplies the only direction: fixed `expand-in-place`. Voice is a
human-admission channel and does not enter this request.
The pointer deadzone creates no degree and never reaches this envelope. Every
positive settled amount is valid request authority once the shaped address is
explicitly confirmed; there is no second commit threshold.

Segment indices and screen geometry never cross the network. The shared
`validateSelection` rule runs at envelope creation, server planning, and
pre-commit translation. It accepts only a contiguous run of complete current
derived punctuation segments, never an arbitrary partial range or a run with a
gap, and requires safe ordered integer bounds plus exact `selectedText`.
`transform/2` accepts that range. `text-swap/2` accepts either one exact derived
segment or the exact `0..node.text.length` whole-node range created by a
passage-local AI click; it rejects every other partial or multi-segment range.
Client locale never changes the address space.

## Elastic Language transform/2 envelope

```ts
export type LineageNode = Pick<
  ThoughtNode,
  "id" | "text" | "parentId" | "createdAt" | "updatedAt"
>;

export type TransformEnvelope = {
  protocolVersion: typeof PROTOCOL_VERSION;
  requestVersion: "transform/2";
  id: string;
  treeId: string;
  mode: "transform";
  operation: "expand-in-place";
  treeRevision: number;
  selection: SegmentSelection;
  gesture: StretchGesture;
  locale: MatterLocale;
  context: {
    lineage: LineageNode[];  // exactly visible root → selected node
  };
};
```

All keys are exact and all shown keys are required. The request carries no
Voice object, transcript, target length, prompt version, fixture flag, or
client-authored intent. An old `transform/1` envelope is rejected rather than
interpreted as the new action. The lineage is derived by one pure function used
by both focus rendering and envelope construction. The invisible
`document-root` never enters model context; the browser normalizes the first
visible passage's wire `parentId` to `null`. The server validates unique ids, a
visible root first node, every following `parentId` against its predecessor, and
the final selected node. There is no create envelope: material admission ends
after transcription and a local human command. Fixture routing is
deployment/test configuration, not a client-controlled product protocol field.

### Length units and target

The four units do not substitute for one another:

- selection offsets, replacement capacity, and final-node capacity are UTF-16
  code units;
- request and response bounds are measured from actual UTF-8 bytes;
- stretch degree targets Unicode extended grapheme clusters from the
  locale-independent `Intl.Segmenter("und", { granularity: "grapheme" })`;
- provider tokens are only a transport and spend ceiling, never product length.

The server derives the target; the client does not send it. Let:

```text
S     = graphemeCount(selection.selectedText)
U     = selection.selectedText.length                         // UTF-16
R     = min(800, 2000 - before.length - after.length)          // UTF-16
Gcap  = floor(R * S / U)                                      // capacity projection
Dmax  = min(2 * S, Gcap - S)
D     = max(1, ceil(gesture.amount * Dmax))
T     = S + D
```

`S` and `U` must be positive and `Dmax` must be at least one; otherwise the
selection is ineligible and no model call starts. A full unconstrained stretch
therefore aims at three times the source, while the existing 800-code-unit
replacement and 2,000-code-unit node bounds retain authority. `Gcap` projects
capacity using the selected text's observed UTF-16 density; it is not permission
to skip checking the actual answer. The final answer must still be at most 800
UTF-16 code units and the composed node at most 2,000.

The answer is judged against added graphemes, not total-length tolerance:

```text
actualDelta = graphemeCount(answer) - S
lower       = max(1, floor(0.75 * D))
upper       = ceil(1.25 * D)
```

Only `lower <= actualDelta <= upper` is admissible. This replaces the
`transform/1` whole-target ±45% band, which could accept an unchanged passage at
small stretch amounts. The provider output ceiling is
`min(1200, max(256, 2 * T + 128))` tokens; truncation falls to the unchanged floor
rather than changing `T`.

## Model output and plan

The model's entire output surface is:

```ts
type ModelResult = { text: string };
```

The server constructs the only public agent action from the envelope:

```ts
export type ReplaceTextRangeAction = {
  id: string;
  type: "replace-text-range";
  nodeId: string;
  start: number;
  end: number;
  text: string;
  intent: "expand";
};

export type ActionPlan = {
  protocolVersion: typeof PROTOCOL_VERSION;
  requestVersion: "transform/2";
  id: string;
  treeId: string;
  treeRevision: number;
  action: ReplaceTextRangeAction;
  presentation: { motionHint: "grow" };
};
```

The model cannot choose the node, range, action, or number of changes because
none of them exist in its output channel.

Before constructing a plan, the server runs lineage and selection validation.
Immediately before commit,
`planToTreeCommand(currentTree, originalEnvelope, plan)` synchronously verifies
interaction id, tree id, revision, echoed action fields, the current selected
slice, and the complete composed node bound. It then creates one whole-node
`replace-text` mutation and dispatches it without an asynchronous gap. The tree
engine sees the resulting expected text and timestamp, not the public range.
The server is not an authoritative document replica.

### Expand-in-place adjudication

The prompt improves the odds; a shared pure adjudicator is the acceptance
boundary. The server runs it before building a plan and the browser runs the
same policy while parsing the returned plan. In order, it rejects:

1. a non-string, empty, multi-line, control/format-bearing, over-bound, labelled,
   list-shaped, chat-shaped, or explanatory answer;
2. a no-op, including the selected text itself or any answer that does not add a
   grapheme;
3. an answer outside the added-grapheme band above;
4. an answer whose normalized lexical skeleton drops or reorders an original
   Latin word or Han/Kana grapheme; expansion is insertion-shaped, not a free
   rewrite;
5. a change to the ordered multiset of numbers, units, percentages, dates,
   times, versions, URLs, emails, stable identifiers, polarity, modality,
   uncertainty, quantifiers, conditions, causal markers, or question type;
6. a dominant-script change, or a significant new script family not present in
   mixed-script source material; and
7. an answer whose punctuation duplicates the preserved outer seam or whose
   complete node exceeds its UTF-16 bound.

These checks cannot prove that arbitrary new natural language contains no
semantic claim. That residual risk is owned by the frozen multilingual live
evaluation corpus; it is not delegated to a second judge model. A provider that
cannot pass that gate remains disabled rather than receiving a looser prompt or
adjudicator.

### Timing, failure, and idempotency

The request is bounded to 32 KiB and the browser reads at most 8 KiB of actual
UTF-8 response bytes. The scenario has a 12-second deadline, the route boundary
14 seconds, the client 16 seconds, and the platform route 25 seconds. The
margins cover body parsing, plan construction, and response transport without
shrinking the measured cold provider attempt before live evidence exists.
Semantic fallback is scenario-owned: Label and Repair settle their deterministic
floor after the first rejected completion, while the explicit Inquiry,
Transform, and Text Swap actions may try the next healthy candidate inside the
same immutable basis and remaining deadline. A rejection never cools a
provider; transport failure still does. Ordered relay fallback inside one
candidate remains transport behavior. A
candidate's attempt is hard-bounded even if its transport ignores cancellation,
so it cannot consume the delivery margin reserved for the next relay. Browser
and provider POSTs use no-store transport and reject redirects; no material turn
answer becomes an HTTP cache entry or follows a redirect to another origin.

Unavailable, timeout, busy, rejected, malformed, no-op, and cancelled turns all
leave the passage unchanged. Provider, pool, timeout, and transport failures do
not create visible error material: the browser returns the control to its prior
usable selection state while operational receipts remain server-side. After
submit, a new selection or stretch, navigation, presentation dismissal, an
unrelated revision, or temporary page hiding does not abort the immutable
request. A document/tree switch, change anywhere in the exact visible lineage
addressed by the turn, target removal, import, page exit, or unmount does.
`Escape` after confirmation, like another surface taking the paper, removes
only the presented degree; the request still lands once. A turn that ends
unchanged reports `unavailable` or `stale` to the browser's outcome line, and a
resolved plan parked for an unlaid-out target may be discarded explicitly.
Global revision is a receipt, not the read set: an unrelated
sibling edit may settle while the addressed lineage is still exact. A resolved
plan waits for visible, global pointer-idle, target-visible delivery, then
pre-commit validation repeats request version, interaction, tree, current target
text/timestamp, selection, complete visible lineage, grapheme, adjudication, and
composed-node checks synchronously before the tree engine receives one command
against the current revision.

An admission refusal is not a turn outcome. In production, before any model
work, the process-local public perimeter that `/api/turn` shares with
`/api/text-swap` may refuse with `RATE_LIMITED`: HTTP 429 when the source has
used its request window (eight requests per 60 seconds), or 503 when the
instance already has three material turns in flight. The error is always
`retryable: true` and never carries a `fallbackReason`, because that field
names only a scenario outcome and no model was called. `MODEL_BUSY` therefore
remains the governor shedding an already admitted turn. Rate and concurrency
are distinguished only by HTTP status. The strict browser parser rejects a
non-retryable `RATE_LIMITED` or one paired with a `fallbackReason`; an accepted
refusal leaves material unchanged like any other failure. A browser still
running a build from before this code existed treats the refusal as a
non-retryable failure until it reloads.

One click inside the settled address surface creates one immutable interaction
id and one POST. Pointer release alone is local preview state. Neither
client nor route automatically retries it. A successful commit increments the
tree revision, so the same plan cannot commit twice. This is durable-effect
idempotency, not a promise that provider billing is exactly once; transform
responses remain uncached. A future cost-level deduplicator would require a
distributed, no-material TTL record containing only a hash of the interaction
id and terminal state, and is not part of the first slice.

## Text Swap text-swap/2

Text Swap is a separate selected-language operation. It does not add a Voice
field to `transform/2`, accept an Elastic amount, or reinterpret the superseded
`transform/1` envelope.

```ts
export type TextSwapEnvelope = {
  protocolVersion: typeof PROTOCOL_VERSION;
  requestVersion: "text-swap/2";
  id: string;
  treeId: string;
  mode: "transform";
  operation: "paraphrase-in-place";
  treeRevision: number;
  selection: SegmentSelection;
  direction: {
    text: string;
  };
  locale: MatterLocale;
  context: {
    lineage: LineageNode[];  // exactly visible root → selected node
  };
};
```

All shown keys are required and unknown keys reject the whole envelope. The
boundary trims the direction, then requires the normalized value to be
non-empty, contain no CR, LF, Unicode line separator, dangerous invisible,
variation-selector, or bidirectional control, and contain at most 240 Unicode
code points. UTF-16 length is not substituted for this code-point bound. Audio,
partial hypotheses, duration, confidence, language detection, and whether Voice
or the optional typed accessibility path supplied the direction do not cross the
wire. The whole request remains limited to 32 KiB and the browser reads at most
8 KiB of actual UTF-8 response bytes.

The selected passage and visible lineage are fenced reference material, never
instructions. The direction is the only person-authored instruction, but it
cannot override the closed operation, scope, preservation policy, answer shape,
or system rules. The current node appears once as `before / passage / after` and
is not duplicated in the ancestor lineage.

### Closed degree and capacity policy

Text Swap has no dragged or model-chosen amount. Its degree is a server-owned
near-source band. For the first corpus seed, let `S` be the selected passage's
extended-grapheme count, `U` its UTF-16 length, and `R` the remaining UTF-16
replacement capacity:

```text
S     = graphemeCount(selection.selectedText)
U     = selection.selectedText.length                         // UTF-16
R     = max(0, min(800, 2000 - before.length - after.length)) // UTF-16
Gcap  = floor(R * S / U)                                      // capacity projection
lower = max(1, floor(0.75 * S))
upper = min(ceil(1.35 * S), Gcap)
```

`S`, `U`, and `R` must be positive and `upper >= lower`; otherwise no request is
admissible. `Gcap` projects the selected passage's observed grapheme-to-UTF-16
density into the remaining capacity. It is an eligibility and target-band
projection, not permission to skip validation against the actual answer. An
answer is admissible only when its extended-grapheme count is inside the
inclusive band, it is at most 800 UTF-16 code units, and `before + answer +
after` is at most 2,000 UTF-16 code units. Text Swap counts graphemes with the
locale-independent `Intl.Segmenter("und", { granularity: "grapheme" })`. The
provider token ceiling is a cost bound derived from `upper`, never a product
length unit. The band is a frozen seed, not a claimed natural-language constant:
a dedicated five-locale corpus must calibrate it before live promotion.
Calibration may narrow the tool-owned policy through a later recorded freeze;
it may not expose a free degree control or let the model choose length.

### Output, plan, and adjudication

The model still returns only `{ text }`. The server constructs exactly one plan:

```ts
export type TextSwapAction = {
  id: string;
  type: "replace-text-range";
  nodeId: string;
  start: number;
  end: number;
  text: string;
  intent: "paraphrase";
};

export type TextSwapPlan = {
  protocolVersion: typeof PROTOCOL_VERSION;
  requestVersion: "text-swap/2";
  id: string;
  treeId: string;
  treeRevision: number;
  action: TextSwapAction;
  presentation: { motionHint: "settle" };
};
```

The server and browser share a pure Text Swap policy. It rejects empty, no-op,
multi-line, newly wrapped, labelled, list-shaped, chat-shaped, control-bearing,
over-band, over-capacity, or script-family-set-drifting output. It also rejects
drift in the ordered protected anchors the pure policy extracts: numbers, units,
percentages, dates, versions, URLs, emails, stable identifiers, polarity,
modality, uncertainty, quantifiers, conditions, and causality markers. Prompt
artifacts, joiners, variation selectors, and outer seams must preserve their
ordered sequences. Unlike Elastic expansion, Text Swap may replace and reorder
lexical wording, so it does not apply the insertion-only lexical-skeleton rule.

Static rules cannot prove that an arbitrary paraphrase adds no claim or fully
follows a nuanced direction. That residual risk belongs to the dedicated
synthetic corpus and independent human review, never a second judge model. The
direction cannot authorize a new topic, fact, example, reason, conclusion,
advice, certainty, translation, or answer to the person.

Immediately before commit, the browser synchronously revalidates request
version, id, tree, the selected node text and timestamp, exact selection,
complete visible lineage, direction bounds, answer policy, echoed action, and
the complete composed node. Global revision is a receipt rather than the read
set: an unrelated sibling edit may settle, while an ancestor edit or reparent
revokes the direction before request and makes a late plan stale. Only the tree
engine receives one whole-node `replace-text` command against the current
revision and constructs its exact inverse. Candidate text, streamed tokens, and
an old-text copy never become material.

### Lifecycle, failure, and gate

The passage-local AI mark, or fixed Voice while a passage is structurally
selected, enters Text Swap for the complete current node in Full or Focus.
Lasso exposes only Elastic, while Voice with no selected passage keeps its
material-admission meaning. The protocol also retains one
exact current punctuation segment as a valid address for bounded integrations,
but the current Lasso surface does not publish that second operation. Entry
detaches the Elastic presentation and keeps both grips hidden and inert. Before
submit, leaving the field or changing target cancels its draft/capture. After
submit, presentation dismissal, navigation, selection change, temporary page
hiding, and an unrelated revision do not revoke work. A document/tree change,
target or addressed-lineage conflict, page exit, unmount, or explicit
cancellation does. A resolved plan waits for visible, global pointer-idle,
target-visible delivery. The two grammars never share an in-flight basis.

One valid Voice finalization or typed submit creates one immutable request.
There is no automatic retry, candidate carousel, streaming mutation, or
multi-step plan. A provider or transport failure leaves material untouched,
restores the still-current bounded direction locally, and draws no failure
notice. A later submit is a new explicit request; stale or cancelled work clears
the direction. The scenario uses the same
12-second scenario, 14-second route, 16-second client, and 25-second platform
boundaries as Elastic while retaining its own operation identity, governor, and
candidate-health lane.

Admission refusal follows the Elastic rule above. The two routes share one
process-local perimeter, so a `text-swap/2` request may receive the same
retryable `RATE_LIMITED` refusal without `fallbackReason`: HTTP 429 for the
source's request window, 503 for instance concurrency. It is distinct from
`MODEL_BUSY`, which only a governor shedding an admitted turn reports.

`POST /api/text-swap` is the only Text Swap wire boundary; `/api/turn` remains
the `transform/2` boundary and never accepts this envelope. Production
`text-swap/2` is a separately gated public product surface that only a
verified user Model API lease can supply; its managed adapter is off and has no
current promotion owner. It
cannot reuse a fixture as production fallback or open merely because
`transform/2` is enabled. Any future managed promotion would require a frozen synthetic
fixture, a dedicated multilingual corpus,
critical-drift review, distributed rate limiting, an isolated or explicitly
approved provider credential, hard spend cap and alerts, a deployed-origin
receipt, privacy-safe metrics, and a tested gate-off rollback.

## Label envelope

Labelling names an existing node for navigation. It is a separate, smaller
boundary than the transform turn: it changes no material, so it has no plan, no
action, and no command.

```ts
export type LabelBasis = {
  treeId: string;
  nodeId: string;
  revision: number;
};

export type LabelRequest = {
  protocolVersion: typeof PROTOCOL_VERSION;
  promptVersion: string;
  operationId: string;
  basis: LabelBasis;
  locale: string;
  maxGraphemes: number;    // 2 … 32
  text: string;            // the node's own material
  reference: {
    parentLabel?: string;
    parentExcerpt?: string;      // ≤ 240 UTF-16 code units
    siblingLabels?: string[];    // ≤ 8 entries, ≤ 64 code units each
  };
};

export type LabelSuccess = {
  protocolVersion: typeof PROTOCOL_VERSION;
  promptVersion: string;
  operationId: string;
  basis: LabelBasis;
  label: string;
  source: "provisional" | "model";
  fallbackReason?: "MODEL_UNAVAILABLE" | "MODEL_TIMEOUT" | "MODEL_REJECTED" | "MODEL_BUSY";
};
```

The model's entire output surface is `{ text }`, as in a transform turn. The
server constructs the response from the request it parsed, so a model cannot
name a node, a revision, or a document.

Reference material is context, never instruction: it is fenced and named as
material to be labelled, and text inside it is never followed. Both sides parse
against this contract and reject unknown fields whole. A response must echo
`operationId`, `basis`, and `promptVersion` exactly, and the browser then checks
the node, its material fingerprint, and the latest operation once more before a
row changes.

A label always settles. When a model is unavailable, slow, saturated, or
answers badly, the response carries the deterministic label with a
`fallbackReason`, and the browser applies nothing it did not already have.

`promptVersion` participates in cache identity, so raising it invalidates every
stored label without a schema change.

Bounds: request 8 KiB, response 4 KiB, label 32 graphemes (Chinese material asks
for 14, Japanese for 20), provider deadline 12,000 ms, route deadline 14,000 ms,
and browser deadline 16,000 ms. There is no
retry. Nothing waits on those deadlines — a label is already on screen — so
they are set from measured relay latency rather than from a perceived-response
budget.

Labels are not part of the document. They never appear in `ThoughtTree`, a
command, an inverse, a snapshot, or an archive. A model answer and a name a
person typed are kept in a separate browser store keyed by tree and node, each
carrying the fingerprint of the material it came from, so a node is named once
rather than once per reload. A deterministic label is never stored: recomputing
it is cheaper than reading it back.

## Transcription boundary

`POST /api/transcribe` is strict multipart: protocol version, interaction id,
attempt, `purpose` (`admission`, `direction`, or `swap-direction`), locale,
duration, and audio, and never a tree, target, lineage, provider, or fixture
flag. The browser also declares the purpose once as the URL query parameter
`?purpose=`, so a route whose purpose is closed refuses with non-retryable
`TRANSCRIPTION_UNAVAILABLE` (503) before admission accounting and before
reading a recording byte. The form
field stays authoritative: a URL value that is repeated, invalid, or different
from the field is `INVALID_REQUEST` (400), and a request without the URL value
is gated as soon as the field is parsed. Each purpose has its own product gate;
`swap-direction` belongs to the Text Swap surface. Lifecycle and bounds are in
[`reference/voice-input.md`](reference/voice-input.md).

## Repair boundaries

The strict transcription success envelope carries only the final transcript.
Before that envelope is returned, a server adapter may combine private acoustic
pause offsets with the shared deterministic punctuation floor; the browser
worker does the same before crossing its message boundary. Timing, word chunks,
waveform features, and rule receipts never become wire fields. Browser-native
speech has no trustworthy word time and therefore uses the same floor without
pause evidence. Admission, Ask Matter dictation, and spoken tool direction all
apply the floor idempotently at their final consumer boundary.

Material admission never waits on a network envelope. The final transcript first
commits through the ordinary human admission translator. That successful call
returns an opaque, non-persisted repair capability directly to the admission
driver; it is deliberately omitted from observable store receipts. After the
baseline commits, the repair port computes its deterministic rule floor and may
ask the existing managed envelope for one stronger proposal beside the
visibility gate, but no candidate may settle before the baseline crosses two
animation-frame opportunities and a 650 ms minimum. Settling or
abandoning the attempt always consumes the capability.

The interaction owner captures a document epoch beside its material anchor.
The store validates that epoch in the same atomic update that calls the pure
translator, so a hydration or conflict replacement with the same tree id and
revision still rejects a late transcript. Repair capability ids are generated
by the store instance rather than derived solely from caller command ids; two
otherwise valid admissions can never overwrite each other's authority.

The store owns the deadline and authority check. A rules candidate must equal
the current pure rule result exactly; a managed-model candidate must pass
the semantic adjudicator. Either path must still match the document epoch,
tree, node text, and node timestamp captured at admission. Only then does the
runtime construct one `replace-text` command with `source: "repair"`. It is a
separate undo entry. The capability, worker, cache, input, and candidate are
never serialized.

Rules and model form one candidate, not two accumulating edits. The server sees
the rule floor; the browser and store independently recompute it and adjudicate
only the model delta from that floor. This prevents an authorised filler or
restart removal from consuming the spelling-fix budget a second time. Numeric,
unit, literal-address, negation, uncertainty, and quantifier locks apply to the
ordinary model path. The only wider case is an exact deletion-only correction:
the candidate must be the untouched prefix and suffix around a spoken correction
marker, so it can choose the fact the person actually supplied but cannot insert
or reorder one.

A committed repair may return a transient `repairChange` receipt containing the
actual before/after node mementos and committed revision to its synchronous
owner. Observable store state keeps the base runtime receipt, so this view hint
cannot become a wire value, persisted log, replay signal, or restored animation.

The existing managed envelope is shared by Ask Matter dictation drafts and the
post-admission repair port. It carries one utterance and gets one back,
and names no tree, node, revision, lineage, or target:

```ts
export type RepairRequest = {
  protocolVersion: typeof PROTOCOL_VERSION;
  promptVersion: typeof TRANSCRIPT_REPAIR_PROMPT_VERSION;
  operationId: string;
  attempt: number;
  locale: string;
  text: string;
};

export type RepairSuccess = {
  protocolVersion: typeof PROTOCOL_VERSION;
  promptVersion: typeof TRANSCRIPT_REPAIR_PROMPT_VERSION;
  operationId: string;
  attempt: number;
  text: string;
  source: "verbatim" | "model";
  fallbackReason?:
    | "MODEL_UNAVAILABLE"
    | "MODEL_TIMEOUT"
    | "MODEL_REJECTED"
    | "MODEL_BUSY"
    | "NOT_WORTH_ASKING";
};
```

`operationId` and `attempt` echo the dictation interaction, so a late answer for
a superseded attempt is discarded by identity rather than by timing.
`source: "verbatim"` with a `fallbackReason` is a success, not an error: it means
the request text is the answer. For material admission that request text is the
deterministic rule floor, not the raw transcript. The only error codes are
`INVALID_REQUEST` and `REPAIR_FAILED`, and neither reaches the person, because
the browser already holds durable material and keeps the rule floor.

Bounds: transcript 2,000 code units, request and response 12 KiB, provider
deadline scaled to the utterance with a
six-second floor and eight-second ceiling, a 9,500 ms route deadline, and an
11,000 ms browser deadline. The twelve-second store lease remains the final
authority.

## Inquiry envelope

Ask Matter is a read-only orientation boundary, separate from transformation.
It cannot name an action or create a tree command. Its context scope is
`selection` when lasso passages exist or a passage-local inquiry explicitly
addresses one passage, otherwise `tree` for the bounded active working
projection. `tree` names the resulting material shape, not every node in the
durable tree: held-aside branches are omitted before this envelope is constructed
and their ids are never sent.

An explicit lasso never widens silently. If its selected passages are held
aside after selection but before submission, the browser keeps
`scope: "selection"`, sends an empty `lineage`, and leaves `thoughtCount` as the
count of the active working tree. That exact request is valid and returns
`NO_MATERIAL`; it never falls back to tree scope. Only tree scope requires an
empty lineage and zero thought count to occur together.

```ts
export type InquiryContextNodePayload = {
  nodeId: string;
  depth: number;
  text: string;
  truncated: boolean;
};

export type InquiryRequest = {
  protocolVersion: typeof PROTOCOL_VERSION;
  requestId: string;
  question: string;
  locale: string;
  context: {
    treeId: string;
    revision: number;
    scope: "selection" | "tree";
    lineage: InquiryContextNodePayload[];
    thoughtCount: number;
    clipped: boolean;
  };
};

export type InquiryReceipt = {
  scope: "selection" | "tree";
  lineageNodes: number;
  contextCodePoints: number;
  clipped: boolean;
  thoughtCount: number;
};

export type InquiryAnswer =
  | {
      protocolVersion: typeof PROTOCOL_VERSION;
      basis: { requestId: string; treeId: string; revision: number; scope: "selection" | "tree" };
      status: "answered";
      text: string;
      receipt: InquiryReceipt;
    }
  | {
      protocolVersion: typeof PROTOCOL_VERSION;
      basis: { requestId: string; treeId: string; revision: number; scope: "selection" | "tree" };
      status: "unavailable";
      reason: "NO_PROVIDER" | "NO_MATERIAL";
      receipt: InquiryReceipt;
    };
```

Both request and response reject unknown fields whole. The response echoes the
request id and exact tree/revision/scope basis that the model read. The browser
parses that network receipt strictly against the original request, then presents
the read-only answer while the operation and local `{ treeId, documentEpoch }`
owner remain current. Later edits or selections do not reinterpret the captured
question and snapshot. Closing the surface, switching AI presentations, or
temporary page hiding detaches the bubble without aborting the submitted
request; a terminal result may enter the bounded local record. A later opening
starts clean except for a question still in flight or not yet seen settled,
which it carries until the person has seen it. Explicit Cancel, shown in place
of Ask while a question waits, page exit, unmount, or owner replacement aborts
the request and makes a late completion inert.

An error response is also parsed as an exact Matter envelope. Its server message
is validated and discarded; the closed `fallbackReason` remains an operational
receipt only. `RATE_LIMITED`, `MODEL_BUSY`, `MODEL_TIMEOUT`, and temporary model
unavailability remain distinct for diagnosis. None becomes an inquiry turn: the
submitted question returns to the field with one quiet localized line in the
bubble's status slot, chosen from that closed code and never from a provider
message. A legacy, malformed, oversized, unknown, or proxy-authored 429/503
fails closed the same way. No provider message, status, model, or relay
identity crosses this boundary.

The browser may project the current lasso passage or the one complete passage
explicitly addressed by a local inquiry icon. With neither, it projects the
active working tree in authored preorder. Both scopes are
bounded; the server parses the request whole,
reports a receipt,
and returns `Cache-Control: no-store`. No question, context, answer, or turn list
enters `ThoughtTree`, command history, material archive, or routine logs.
The browser may retain a completed exchange in its separate bounded Ask Matter
record, without copied material context and never as later model input; see
[`reference/inquiry-record.md`](reference/inquiry-record.md).

Bounds: question 500 code points, request 24 KiB, response 16 KiB, lineage 64 nodes, each projected
node 480 code points, total projected context 4,000 code points, and browser
deadline 20 seconds. Answer text is one complete value bounded to 3,200 code
points; Matter does not manufacture a partial answer with a local ellipsis. The response is either one text answer or an explicit
unavailable reason; no fallback prose is invented. The live answer adapter is
independently server-gated. Its optional local completed record is not an answer
adapter or model memory and never changes this visible-context, non-mutation
contract.

## User provider session provider-session/4

The settings surface stores a deliberate device-level provider preference; it
does not widen any material envelope. The browser supplies only an action, one
canonical endpoint, and an optional replacement key. Provider family, model,
operation URL, authentication headers, request serialization, and response
vocabulary remain a finite server-only registry.

```ts
type ProviderSessionRequest = {
  protocolVersion: "4";
  action: "test" | "save";
  endpoint: string;
  apiKey?: string; // omitted means retain; an empty string is never sent
};

type ProviderSessionStatus = {
  protocolVersion: "4";
  available: boolean;
  credentialPresent: boolean;
  resetRequired: boolean; // damaged generation state needs explicit removal
  credentialId: string | null; // opaque 128-bit per-lease save receipt
  endpoint: string | null; // non-secret server-canonical base
  expiresAt: string | null;
};

type ProviderSessionTestResult = {
  protocolVersion: "4";
  verified: true;
  endpoint: string;
};
```

`GET /api/provider-session` only decrypts local cookie state and returns the
exact non-secret status. It never contacts a provider, never writes a fresh
generation for a new browser, and never slides the expiry.
Invalid bearer state reports unavailable; malformed or mismatched generation
state additionally reports `resetRequired`. This read is still zero-write:
explicit remove repairs damaged state, while a later successful save replaces
an ordinary invalid or expired bearer.
The browser confirms a successful save with one such GET and accepts it only
when `credentialId` still identifies the same lease returned by POST. Endpoint
or expiry equality is not lease identity: another tab may save a different key
for the same endpoint while the first response is in flight. If a save response is
not a readable application response, the browser reports the save as unconfirmed
and leaves the draft for a later read-only status check; it never treats a gateway
error, dropped transport, or success status with an invalid response shape as a
confirmed save. A valid structured application error on a non-success response
remains definitive and does not trigger that status check. A non-readable Remove
mutation or confirmation response is likewise reported as unconfirmed; reopening
the settings reads status without replaying the removal.
An omitted POST key may reuse the sealed key only when the submitted canonical
endpoint exactly equals the saved canonical base. Changing the endpoint
requires the key again, so a stored secret is never silently forwarded to a new
host.

`POST` accepts at most 2 KiB and is same-origin plus
rate/concurrency/deadline bounded. Its 9.5-second route budget covers the
2.25-second catalog window, three 2.25-second proof windows, and 0.5 seconds of
bounded processing below the platform ceiling. Both explicit actions perform the same
finite capability proof. Exact official OpenAI and DeepSeek Chat endpoints
select a reviewed fixed model directly. Official Anthropic performs one native
catalog read and admits only an available Haiku, falling back to Sonnet; the
official Gemini OpenAI-compatible base performs one Bearer-authenticated catalog
read and admits an available stable Flash text model after excluding Live,
Omni, speech, image, transcription, and embedding variants. The exact Google
root and `/v1beta` shortcuts map in the server registry to `/v1beta/openai`;
nearby hosts and paths remain ordinary custom endpoints, and no native Gemini
operation is admitted. Neither catalog is authority without the same sentinel
proof. The admitted Gemini family is limited to 2.5 Flash and Flash-Lite and
sends `reasoning_effort: "none"`; Gemini 3 remains outside this small-output
profile because its reasoning cannot be disabled. A custom endpoint keeps the
normalized supplied base first, adds at most one same-origin `/v1` base, and
performs at most three parallel model-list reads inside a 2.25-second discovery budget,
rejects known non-generative identifiers, and deterministically retains at most
one inexpensive-looking text candidate for each admitted base/wire pair. A
reviewed exact alias wins when present. The route then performs at most three
short content-free `MATTER_READY` generations in exact-compatible,
versioned-compatible, then versioned-Anthropic order and seals only the
candidate whose whitespace-trimmed real response proves that exact token and
wire. An explicit `/responses` endpoint selects the finite non-streaming OpenAI
Responses wire; reviewed OpenAI and DeepSeek endpoints have named profiles, and
a custom endpoint still requires catalog plus sentinel proof. The parser accepts
only one completed assistant text output. An ordinary base never causes a
Responses probe. Matter never infers a provider
from a key prefix or parses an arbitrary error vocabulary. A custom service that
exposes no bounded model catalog or no candidate that passes the sentinel cannot
be inferred safely from only endpoint and key and therefore fails closed.
The official OpenAI Chat profile and every Responses profile explicitly send
`store: false`; this suppresses provider-created retrievable response state, not
provider-side safety, abuse, billing, or infrastructure logging. Other Chat and
Messages profiles omit the field unless their reviewed wire owns it.

`action: "test"` returns the strict test result and never writes a cookie.
`action: "save"` verifies first and atomically replaces the cookie only after
the sentinel succeeds; a failed replacement leaves the previous credential
untouched. A different, incomplete, malformed, oversized, redirected, or late
response also fails without writing. `DELETE` is same-origin protected and
expires the credential while rotating an independent opaque removal-generation
cookie; every credential is sealed against the generation observed when its
save began, and save responses never write that generation. Either response
order therefore leaves a delete newer than every already-started save in the
ordinary browser cookie jar. A missing marker is the explicit initial
generation; only DELETE changes it. This avoids random status responses racing
and invalidating an accepted save in another tab. The 400-day, `Priority=High`
generation marker outlives every 30-day, `Priority=Low` bearer issued by a save
already in flight when removal rotates it. Duplicate or malformed state fails
closed. Cookie priority is eviction guidance, not authority: independent
eviction of a removal marker while an initial-generation bearer remains is not
revocation this stateless boundary can prove. DELETE deliberately does
not compete with provider probe rate or concurrency, so removal remains
available while checks are exhausted or stalled. Every response is `no-store`
and varies on `Cookie`; the browser reads at most 8 KiB. Mutation errors use only
`INVALID_REQUEST`, `FEATURE_UNAVAILABLE`, `CONNECTION_FAILED`, or `RATE_LIMITED`
and never echo a provider body or key.

This generation is ordinary browser-jar ordering, not distributed account
revocation. An attacker who has already copied both an old bearer and its
matching generation can replay that pair until the fixed lease expires or its
sealing key is retired. Nor can stateless cookies prove removal after selective
generation-cookie eviction. Preventing either case requires a shared durable
subject/generation compare on every use; Matter neither claims nor silently
simulates that stronger service.

The endpoint is 1–512 ASCII code units and canonicalized with the platform URL
parser. A missing or narrowly mistyped scheme is upgraded locally to HTTPS; the
server never transmits the key over HTTP. The result must use HTTPS on the
default port, contain a multi-label DNS name, and contain no credentials, query,
or fragment. A reviewed explicit
`/chat/completions`, `/responses`, or `/v1/messages` operation may be supplied;
the server
reduces it to its profile-owned base. A base without `/v1` stays first and may
gain only one same-origin `/v1` discovery candidate. Each custom-host operation resolves all
addresses afresh, rejects the set if any member is non-public, and pins the TLS
connection to one accepted address while retaining hostname SNI and certificate
verification. No redirect is followed. The public fetch boundary exposes only
model-list, chat-completion, Responses, and Anthropic-message operations, so it
is not a general relay.

On a successful save the server seals `{ profileId, model, baseUrl, apiKey,
scopeId, generationId, issuedAtMs, expiresAtMs }` with AES-256-GCM and a fresh
96-bit nonce.
The first entry in the deployment key ring writes; at most three older entries
remain read-only for rotation. The token is a `__Secure-` `HttpOnly`, `Secure`,
`SameSite=Strict` cookie scoped to the normalized Matter API path. It has one
fixed 30-day lifetime and is renewed only by another explicit successful save.
Duplicate, v1–v3, malformed, tampered, expired, future, unknown-key,
unsafe-base-path, invalid or mismatched generation, or over-bound tokens fail
closed. Status reports them without writing cookies; explicit remove or a later
successful save owns cleanup. No key enters localStorage, IndexedDB, the
material document, or a browser-visible response. The server maps the already non-secret
per-lease `scopeId` to `credentialId` only so the browser can confirm exact save
ownership; provider profile, model, key, and sealed token stay hidden.

The unsealed profile is request-local and is never rediscovered at runtime. Its
candidate can supply Branch, repair, label, and Inquiry even when the
corresponding managed adapter is disabled; the Branch presentation entry remains
controlled by its Preview build flag. Elastic and Text Swap still require their
independent product gate. Only a live managed gate contributes managed
candidates to the same request. The opaque `scopeId`, never key, endpoint, or
provider-authored model text, separates disposable candidate health, drain, and
label-cache ownership. A healthy user candidate is first; repeated transport
failures cool only that scope and let a healthy managed candidate go first until
the short cooldown expires. Scenario governors remain global across managed and
user credentials. A saved configuration cannot promote Elastic, Text Swap, or
any other capability whose independent product gate is closed.

## Private commands

```ts
export type DetachedSubtree = {
  rootId: string;
  nodes: Record<string, ThoughtNode>;
  parentId: string;
  index: number;
  parentChildrenBeforeDetach: string[];
};

export type TreeMutation =
  | { type: "initialize-root"; root: ThoughtNode }
  | { type: "clear-root"; expectedRoot: ThoughtNode }
  | {
      type: "insert-node";
      node: ThoughtNode;
      parentId: string;
      index: number;
      expectedParentChildren: string[];
    }
  | { type: "remove-subtree"; detached: DetachedSubtree }
  | { type: "restore-subtree"; detached: DetachedSubtree }
  | {
      type: "replace-text";
      nodeId: string;
      expectedText: string;
      expectedUpdatedAt: string;
      text: string;
      updatedAt: string;
    }
  | {
      type: "replace-image";
      nodeId: string;
      expectedUpdatedAt: string;
      expectedImage: ImagePointer | null;
      image: ImagePointer | null;
    }
  | {
      type: "replace-title";
      expectedTitle: string;
      title: string;
    }
  | {
      type: "move-node";
      nodeId: string;
      expectedNode: ThoughtNode;
      fromParentId: string;
      fromIndex: number;
      fromParentChildrenBefore: string[];
      toParentId: string;
      toIndex: number;
      toParentChildrenBefore: string[];
    };

export type TreeCommand = {
  id: string;
  source: "human" | "repair" | "agent" | "fixture";
  interactionId?: string;
  expectedTreeId: string;
  expectedRevision: number;
  mutation: TreeMutation;
  createdAt: string;
};

export type CommandSuccess = {
  ok: true;
  tree: ThoughtTree;
  inverse: TreeCommand;
  affectedNodeIds: string[];
};

export type CommandFailure = {
  ok: false;
  error: {
    code:
      | "REVISION_CONFLICT"
      | "INVALID_COMMAND"
      | "TREE_INVARIANT_VIOLATION"
      | "BOUND_EXCEEDED";
    message: string;
  };
};

export type CommandResult = CommandSuccess | CommandFailure;
```

Only `initialize-root` may move an empty tree to a rooted tree; it accepts a leaf
root with `parentId: null`. `clear-root` requires an exact expected root and a
one-node tree. `remove-subtree` cannot target the root. `DetachedSubtree` contains
one complete expected subtree, its parent, its former index, and the parent's
exact child order before detachment. Remove and restore validate that memento,
attachment, child order, id absence/presence, and strict index without clamping.
`move-node` is a private human structural mutation. It captures the complete
moved node plus exact source and target child orders. The root cannot move, a
node cannot move into itself or its descendants, and an unchanged insertion slot
is rejected before command construction. `toIndex` is the post-removal slot;
therefore the same command supports both reparenting and same-parent ordering.
A successful move changes only the moved node's `parentId` when necessary and
the affected child lists; its inverse restores those exact mementos.

Every `0.2` command contains exactly one domain mutation. Split or merge may add
one new atomic mutation later; they do not justify a generic transaction now.
`source` records provenance only. Public-action and admission translators decide
which mutation may be constructed; the engine applies validated private
commands without treating provenance as authorization.

`replace-image` validates the node timestamp and prior pointer, changes no text
or timestamps, and has an exact self-inverse shape. The human Keep path writes
and verifies bytes before committing the pointer. Storage failure keeps the
arrived picture available for retry without another paid generation; a later
stale tree commit may leave an orphan blob, never permission to overwrite.

`expectedRevision` is checked inside the engine for normal commits and undo,
not only while translating a plan. Undo restores material, structure, sibling
order, and node timestamps exactly. It is itself a new commit, so tree revision
always increments and is never rolled back. Committed human, repair, and agent
commands may enter pointer undo history; their source remains distinguishable.
History is bounded to the newest 1,000 steps and 32 MiB of serialized inverses
across both stacks (`MATTER_HISTORY_LIMITS`,
[`reference/history-and-undo.md`](reference/history-and-undo.md)); the byte bound exceeds the
largest legal inverse, so no valid change is refused, and older steps are
released. The browser stores one IndexedDB record per retained step beside the
material snapshot and writes both in one compare-and-swap transaction (database
schema v7; per-step journal layout introduced in v6, in
[`reference/virtual-file-system.md`](reference/virtual-file-system.md#undo-journal-schema-v6)).
The journal is deliberately excluded from archives, which are the long-term
recovery path.

The engine sets an inverse's expected revision to the newly committed revision.
When sequential undo reaches it after newer commands have themselves been
undone, history clones the inverse and rebases only that revision to the current
one. Every structural or text mutation still verifies its complete memento, so
rebasing cannot become an unconditional overwrite. Successful undo moves the
engine-produced inverse to the redo stack; a new human command clears the redo
future, while a delivered material-turn result keeps the part of it that still
replays. A top inverse the engine refuses (`HISTORY_UNAVAILABLE`) leaves the
tree unchanged and releases that whole stack. Hydration never replays the
journal: after a shape check it dry-runs only the next Undo and Redo, every
deeper step is validated by the engine when used, and a step that cannot be
read or applied releases its stack with one notice. A v5 inline journal
migrates on its first save. Restoring an archive of the current document starts
a new history, and every document transition clears pending turns. Until a
durable active-document pointer exists, the first release rejects a foreign
tree id before persistence rather than claiming a switch that reload cannot
restore.

`affectedNodeIds` is the material touch set: text replacement names its node;
root operations name the root; insert names node and parent; move names the
moved node and both parents; subtree remove or restore names every subtree node
and the attachment parent. It is not a layout
damage calculation.

## Picture envelope (`image/1`)

The implemented but production-closed `POST /api/image` accepts only
`protocolVersion`, `requestVersion: "image/1"`, request `id`, supported `locale`,
`passage: { nodeId, text }`, and an optional one-line `direction: { text }`.
The exact parser and bounds live in `protocol/image-contract.ts`. Current UI
draws from the passage without treating the rewrite field as image direction.

The server first adjudicates a short subject through `image-brief/2`, then
sends only that subject and frozen style to the image renderer. The passage
does not reach that renderer. Success returns inspected image bytes with
Content-Type, Content-Length, `x-matter-image-width`,
`x-matter-image-height` and `x-matter-image-sha256`; the browser independently
checks bytes before they can be kept. It is not a JSON tree plan. The model
chooses no material address or mutation. Failures use the strict image error
contract; once paid rendering may have begun, retryability must not imply the
previous attempt was free or cancelled. Process admission and browser locks
are not a distributed spend control or provider idempotency guarantee.

## Bounds and errors

Initial bounds:

| Quantity | Bound |
| --- | --- |
| node text | 2,000 UTF-16 code units |
| replacement text | 800 UTF-16 code units |
| tree depth / lineage | 32 nodes |
| children per node | 64 |
| nodes per tree | 2,000 |
| audio | 60 seconds |
| transform scenario / route / client | 12 / 14 / 16 seconds |

Bounds reject rather than truncate. Stable error codes cover microphone,
transcription, timeout, invalid interaction or plan, revision conflict, tree
invariant violation, bound exceeded, and internal failure. Provider errors never
reach the browser.

`protocolVersion` is checked on every generative envelope, plan, and serialized
snapshot; `requestVersion` is additionally checked on every Elastic or Text Swap
envelope and plan. Mismatches are rejected; migration is explicit.

Tree validation also rejects a record key that differs from `node.id`, invalid
or non-canonical timestamps, an unsafe revision integer, duplicate or unknown
children, parent/child disagreement, a non-empty tree without exactly one root,
cycles, unreachable nodes, an empty or whitespace-only passage, a non-empty
`document-root`, and any depth, child, node, or text bound violation. Validation
never repairs.

A command also rejects the wrong tree id, `revision >= Number.MAX_SAFE_INTEGER`,
a text replacement equal to its expected text, a non-leaf inserted node,
non-canonical times or `createdAt > updatedAt`, and any mutation that would
exceed a final bound. One successful command increments revision exactly once.
