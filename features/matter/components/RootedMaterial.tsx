"use client";

import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { CSSProperties, MouseEvent as ReactMouseEvent } from "react";
import type { NavigationState } from "../runtime/navigation";
import { admissionTargetExists } from "../runtime/admission";
import { previewBranchEnabled } from "../config/preview-branch";
import { createUnderAnchor, underBlockReason } from "../runtime/under-child";
import { routeVoiceTool, voiceToolIsAvailable } from "../runtime/voice-tool-route";
import type { TextSwapInteractionState } from "../runtime/text-swap-interaction";
import { layoutColumnarTree } from "../layout/columnar-layout";
import type { ColumnarLayout, LayoutNode } from "../layout/model";
import type { TypographyHeightAuthorityToken } from "../layout/typography-height-ledger";
import { projectVerticalPresentationBand } from "../layout/vertical-presentation-band";
import type { ThoughtTree } from "../tree/model";
import { isDocumentRoot, isEmptyMaterialDocument } from "../tree/document-root";
import { projectTools } from "../tools/project-tools";
import { projectToolSurface } from "../tools/project-tool-surface";
import { isCurrentToolIntent } from "../tools/validate-intent";
import type { ToolIntent } from "../tools/model";
import { ToolRail } from "./ToolRail";
import { PaperTexture } from "./PaperTexture";
import {
  planCanvasViewportForClientRect,
  projectCanvasAttentionField,
  reduceCanvasViewport,
  type CanvasPointerType,
  type CanvasTouchContact,
  type CanvasViewportState,
} from "../interaction/canvas-viewport";
import {
  createCanvasNavigationSession,
  reconcileCanvasNavigationSession,
} from "../interaction/canvas-navigation-session";
import type { AdmissionController } from "../interaction/use-admission";
import {
  admissionCaptureIsActive,
  admissionHoldsTranscript,
  type AdmissionAnchor as InteractionAdmissionAnchor,
} from "../runtime/admission-interaction";
import { useLasso } from "../interaction/use-lasso";
import {
  fontFamiliesFromLoadingEvent,
  fontLoadAffectsMaterialGeometry,
} from "../interaction/lasso-font-ownership";
import { useStretch } from "../interaction/use-stretch";
import type { StretchPreviewSignal } from "../interaction/use-stretch";
import {
  isStretchInteractionKey,
} from "../runtime/stretch-interaction";
import type { StretchHandle } from "../runtime/stretch-interaction";
import {
  prepareElasticPreviewSource,
  projectElasticPreview,
  resolveElasticLayoutReceipt,
  type ElasticPreviewSource,
  type ProjectedElasticLayoutReceipt,
} from "../interaction/elastic-preview";
import {
  createProjectedLayoutReceipt,
  projectMaterialAddress,
  projectedLayoutReceiptBounds,
} from "../interaction/projected-layout-receipt";
import { measureTextRange, normalizeClientRects } from "../interaction/range-measurement";
import { useNativeMaterialSelection } from "../interaction/use-native-material-selection";
import { useStructuralMaterialSelection } from "../interaction/use-structural-material-selection";
import { projectStructuralMaterialGeometryBasis } from "../interaction/structural-material-geometry";
import {
  createPointTalkOwner,
  currentPointTalkNodeId,
  type PointTalkOwner,
} from "../interaction/point-talk-owner";
import { subscribePageSuspension } from "../interaction/page-suspension";
import {
  admissionFocusRestorationIsCurrent,
  type AdmissionFocusRestorationBasis,
} from "../interaction/admission-focus-restoration";
import { projectFocusedMaterialRevealField } from "../interaction/focused-material-visibility";
import {
  pointTalkFocusRestorationIsCurrent,
  type PointTalkFocusRestorationBasis,
} from "../interaction/point-talk-focus-restoration";
import { projectLanguageAroundSelection } from "../material/language-projection";
import type { LanguageProjection } from "../material/language-projection";
import {
  validateSelection,
  type SegmentSelection,
} from "../material/text-segments";
import { deriveExpandInPlaceLength } from "../protocol/expand-in-place-policy";
import {
  clientDepthToWorld,
  projectLanguageFlow,
} from "../interaction/language-flow";
import type { MaterialArchiveActions } from "./MaterialFiles";
import { AmbientWorkbench } from "./AmbientWorkbench";
import {
  localizeCanvasGuidance,
  localizeOutcome,
  localizeParkedRelease,
  outcomeGuidanceId,
  projectCanvasGuidance,
  type CanvasLanguageGuidanceState,
  type CanvasMaterialGuidanceState,
  type CanvasTurnGuidanceState,
} from "./canvas-guidance";
import { useOutcomeAcknowledgement, useOutcomeLine } from "./use-outcome-line";
import type { PictureHold, PictureOutcomeReason } from "./picture-surface";
import type { PersistenceStatus } from "../persistence/persistence-controller";
import type { StoredReloadOutcome } from "../persistence/persistence-status";
import {
  createLayoutProjectionInput,
  layoutProjectionKey,
  projectLayoutProjection,
  type LayoutProjectionItem,
  type LayoutNavigation,
} from "./layout-projection";
import {
  findAdmissionFeedbackParentBox,
  projectAdmissionFeedbackPresentation,
} from "./admission-feedback-geometry";
import {
  CanvasChrome,
  canvasOverlayOwnsSurface,
  preloadWikiSettings,
  type CanvasChromeHandle,
  type CanvasChromeOverlay,
} from "./CanvasChrome";
import { preloadableComponent } from "./preloadable-component";
import { WikiOccurrenceLayer } from "./wiki-occurrence-layer-chunk";
import { preloadNow, preloadWhenIdle } from "../interaction/idle-preload";
import { CanvasRuling } from "./CanvasRuling";
import { operationTarget, trailPresentation } from "./operation-target";
import {
  MaterialAddressLayer,
  materialAddressVariantOutline,
  publishMaterialAddressProjection,
} from "./MaterialAddressLayer";
import type { CanvasPreferencesBinding } from "./use-canvas-preferences";
import type { CanvasLanguage } from "./canvas-preferences";
import {
  materialHeightIsReusable,
  materialLayoutDocumentKey,
  reconcileMaterialHeightCache,
  retainMaterialHeight,
  type MaterialHeightCacheBasis,
  type MaterialHeightMeasurement,
  type MaterialHeightSubject,
} from "./material-height-cache";
import { LazyPassagePicture } from "./LazyPassagePicture";
import { pictureLayoutKey } from "./passage-picture-box";
import {
  canMoveNodeToParent,
  createNodeMovePolicy,
  type NodeMovePolicy,
} from "../runtime/move";
import { useVoiceReadiness } from "../interaction/use-voice-readiness";
import { projectInquiryContext } from "../material/inquiry-context";
import {
  createHeldAsideNodeIds,
  isNodeHeldAside,
  projectActiveViewContext,
  projectWorkingContext,
  reconcileHeldAsideNodeIds,
  restoreHeldAsideLineage,
  toggleHeldAsideBranch,
} from "../material/working-context";
import {
  projectNodeDropLanes,
  resolveBlankNodeDropTarget,
  type NodeDropBounds,
  type NodeDropLane,
  type NodeDropMode,
} from "../interaction/node-drop-target";
import { clientMatterBasePath } from "../config/base-path";
import { useInquiryRecord } from "../interaction/use-inquiry-record";
import type { TransformEnvelope, TransformPlan } from "../protocol/transform-contract";
import type { TextSwapEnvelope, TextSwapPlan } from "../protocol/text-swap-contract";
import { MAX_REPLACEMENT_TEXT_CODE_UNITS } from "../tree/invariants";
import type { MaterialTurnCommitResult } from "../interaction/material-turn-result";
import { useFixedExpandTurn } from "./use-fixed-expand-turn";
import {
  IDLE_PAPER_ACTIVITY,
  samePaperActivity,
  type PaperActivity,
} from "./material-turn-activity";
import {
  isTransformPresentationCurrent,
  useTransformPresentation,
} from "../interaction/use-transform-presentation";
import type {
  MaterialTextCommittedChange,
  TextSwapCommittedChange,
  TransformCommittedChange,
} from "../store/matter-store";
import { isRepairPresentationCurrent } from "../interaction/use-repair-presentation";
import { RepairingMaterialText } from "./RepairingMaterialText";
import { TransformingMaterialText } from "./TransformingMaterialText";
import {
  admissionFeedbackActions,
  admissionFeedbackMessage,
  admissionPhaseMessage,
  admissionPlacementLabel,
  admissionWithdrawLabel,
} from "./admission-feedback-copy";
import {
  createPresenceHandoff,
  PRESENCE_TIMING,
  presenceReservesSpace,
  type PresenceClose,
  type PresenceFrame,
  type PresenceLive,
} from "./presence";
import type { PointTalkSurfaceView } from "./PointTalkComposer";
import type { PointTalkOrigin } from "./point-talk-placement";
import type { PointTalkReleasedOutcome } from "./PointTalkTurn";
import { pointTalkPresenceClose, type PointTalkCloseReason } from "./point-talk-close";
import { usePresence, useSettledStatus } from "./use-presence";
import { lassoAccessibilityCopy } from "./lasso-accessibility-copy";
import { voiceToolCopy } from "./voice-tool-copy";
import type { TypographyHeightAuthority } from "./typography-height-authority";
import { isCancelEscape, isImeKeydown } from "./composition-safe-keys";
import { canvasRegionCopy } from "./canvas-region-copy";
import {
  canvasPressDismissal,
  createCanvasPointerArbiter,
  isPalmPress,
  type ArbitratedPointer,
} from "../runtime/canvas-pointer-arbitration";
import { deferUntilTouchCommits } from "./touch-commitment";
import { useEscapeLayer } from "./escape-layers";
import type {
  WikiOccurrenceDriver,
  WikiOccurrenceView,
} from "../interaction/wiki-occurrence-driver";
import type { NodeActionWikiReview } from "./NodeActionLens";
import { wikiOccurrenceDescription } from "./wiki-occurrence-description-copy";

// Point and Talk, the node action lens, and the Wiki occurrence layer mount
// on a gesture. Their chunks load after first paint, or at the first pointer
// or focus on the paper if sooner, and a loaded one renders in the gesture's
// own commit, so the gesture never waits on a fetch.
const PointTalkTurn = preloadableComponent(
  () => import("./PointTalkTurn").then((module) => module.PointTalkTurn),
);
const PointTalkExit = preloadableComponent(
  () => import("./PointTalkComposer").then((module) => module.PointTalkExit),
);
const NodeActionLens = preloadableComponent(
  () => import("./NodeActionLens").then((module) => module.NodeActionLens),
);
// The trail mounts with the first selection, so its chunk loads with the rest.
const OperationTrailLayer = preloadableComponent(
  () => import("./OperationTrail").then((module) => module.OperationTrailLayer),
);
const MaterialFilesWithLabels = dynamic(
  () => import("./MaterialFilesWithLabels").then((module) => module.MaterialFilesWithLabels),
  { ssr: false },
);
// The settle, the mark, and the takeover mount with the first live occurrence;
// the occurrence driver loads the same cell as part of one disclosure.
const PAPER_GESTURE_CHUNKS = Object.freeze([
  PointTalkTurn.preload,
  PointTalkExit.preload,
  NodeActionLens.preload,
  WikiOccurrenceLayer.preload,
  OperationTrailLayer.preload,
]);
// Keep the complete grapheme and candidate policy behind the lazy turn. This
// cheap bound admits every ordinary passage the exact policy can safely size;
// the turn still owns the authoritative validation before it exposes input.
const POINT_TALK_FAST_SOURCE_LIMIT = Math.ceil(MAX_REPLACEMENT_TEXT_CODE_UNITS / .75);
const EMPTY_NODE_IDS: ReadonlySet<string> = new Set<string>();
const EMPTY_NODE_ID_LIST: readonly string[] = Object.freeze([]);
const ACTIVE_LAYOUT_NODE_SELECTOR = "[data-layout-node-id][data-thought-id]";
// The CSS fade of every leaving surface lasts exactly as long as its unmount.
const PRESENCE_EXIT_STYLE = Object.freeze({
  "--presence-exit-duration": `${PRESENCE_TIMING.exitMs}ms`,
}) as CSSProperties;

export type RootedMaterialProps = {
  admission: AdmissionController;
  admissionAnchor: InteractionAdmissionAnchor | null;
  archive?: MaterialArchiveActions;
  canUndo: boolean;
  canRedo: boolean;
  canvasPreferences: CanvasPreferencesBinding;
  documentEpoch: number;
  locale: CanvasLanguage;
  navigation: NavigationState;
  onExitFocus: () => void;
  onFocusNode: (nodeId: string) => void;
  onInsertChild: (parentNodeId: string) => void;
  branchStatus?: "idle" | "pending" | "failed" | "stale";
  branchParentId?: string | null;
  onBranchDeliveryAvailableChange?: (available: boolean) => void;
  onBranchStatusDismiss?: () => void;
  onRemoveSelected: () => void;
  onMoveNode: (nodeId: string, targetParentId: string, targetIndex?: number) => void;
  onRenameDocument: (title: string) => void;
  onClearSelection: () => void;
  onSelectNode: (nodeId: string) => void;
  onToggleFold: (nodeId: string) => void;
  onTransformCommit: (
    envelope: TransformEnvelope,
    plan: TransformPlan,
    expectedDocumentEpoch: number,
  ) => MaterialTurnCommitResult<TransformCommittedChange>;
  /** Reports what the paper holds (its turns, Ask Matter, a name editor) to the product root. */
  onPaperActivityChange?: (activity: PaperActivity) => void;
  onTextSwapCommit: (
    envelope: TextSwapEnvelope,
    plan: TextSwapPlan,
    expectedDocumentEpoch: number,
  ) => MaterialTurnCommitResult<TextSwapCommittedChange>;
  onUndo: () => void;
  onRedo: () => void;
  tree: ThoughtTree;
  persistence: Readonly<{
    status: PersistenceStatus;
    retry: () => void;
    resolveConflict: () => Promise<StoredReloadOutcome> | void;
    acknowledgeHistoryNotice?: () => void;
    storagePersisted?: boolean | null;
  }>;
  /** Fixture-only timing marks expose the cold canvas path without changing it. */
  performanceMarking?: boolean;
  /** Research fixture only. The product renderer remains the complete DOM path. */
  performanceViewport?: Readonly<{
    batchSize: 32;
    source: "viewport-research";
  }>;
  /** Committed Wiki occurrences: disclosure, takeover, and informed silence. */
  wikiOccurrences?: WikiOccurrenceDriver;
};

type PublishedGeometry = {
  baseLayout: ColumnarLayout;
  heightBasis?: TypographyHeightAuthorityToken;
  key: string;
  layout: ColumnarLayout;
  nodeIds?: readonly string[];
};

type ViewportResearchRuntime = typeof import("./viewport-research-runtime");

type RenderedViewportCamera = Readonly<{
  epoch: string;
  x: number;
  y: number;
  zoom: number;
}>;

type ViewportWindowBasis = Readonly<{
  completePublication: PublishedGeometry;
  documentEpoch: number;
  projection: readonly LayoutProjectionItem[];
  renderedCamera: RenderedViewportCamera;
  windowEpoch: number;
}>;

type ViewportRenderWindow = Readonly<{
  basis: ViewportWindowBasis;
  nodeIds: readonly string[];
}>;

type ViewportGeometryAcknowledgement = Readonly<{
  basis: ViewportWindowBasis;
  nodeIds: readonly string[];
}>;

type PresentationDamage = Readonly<{
  nodeId: string;
  topExtent: number;
  bottomExtent: number;
}>;

type ProjectionHandleReceipt = Readonly<{
  selectedTopClient: number;
  selectedBottomClient: number;
  selectedTopWorld: number;
  selectedBottomWorld: number;
  naturalProjectedHeightWorld: number;
  sourceHeightWorld: number;
}>;

type SelectionPreviewMode = "neutral" | "expand";

type IndexCenterRequest = Readonly<{
  afterLayoutEpoch: number;
  documentEpoch: number;
  mode: "full" | "focus";
  nodeId: string;
}>;

type KeyboardFocusRevealRequest = Readonly<{
  documentEpoch: number;
  frameId: number;
  nodeId: string;
  target: HTMLElement;
  treeId: string;
}>;

function sameViewportCamera(left: CanvasViewportState, right: CanvasViewportState): boolean {
  return left.x === right.x && left.y === right.y && left.zoom === right.zoom && left.gesture === null;
}

function clearIndexCameraMotion(world: HTMLDivElement | null): void {
  if (world === null) return;
  delete world.dataset.cameraMotion;
  world.style.removeProperty("--index-camera-duration");
}

function readRenderedAnimatedCamera(
  world: HTMLDivElement | null,
  basis: CanvasViewportState,
): CanvasViewportState | null {
  if (world?.dataset.cameraMotion === undefined) return null;
  try {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(world).transform);
    const zoom = (matrix.a + matrix.d) / 2;
    if (
      !Number.isFinite(matrix.e) ||
      !Number.isFinite(matrix.f) ||
      !Number.isFinite(zoom) ||
      zoom <= 0 ||
      Math.abs(matrix.b) > .001 ||
      Math.abs(matrix.c) > .001 ||
      Math.abs(matrix.a - matrix.d) > .001
    ) return null;
    return Object.freeze({
      ...basis,
      x: Math.round(matrix.e * 1_000) / 1_000,
      y: Math.round(matrix.f * 1_000) / 1_000,
      zoom: Math.round(zoom * 1_000) / 1_000,
      userMoved: true,
    });
  } catch {
    return null;
  }
}

type NodeDragGesture = {
  pointerId: number;
  sourceId: string | null;
  sourceElement: HTMLElement | null;
  policy: NodeMovePolicy | null;
  originNodeId: string | null;
  startX: number;
  startY: number;
  zoom: number;
  dragging: boolean;
  targetId: string | null;
  targetIndex: number | null;
  targetMode: NodeDropMode | null;
  targetElement: HTMLElement | null;
  dropLanes: readonly NodeDropLane[];
  documentBounds: NodeDropBounds | null;
};

export function RootedMaterial(props: RootedMaterialProps) {
  const {
    canRedo,
    canUndo,
    documentEpoch,
    navigation,
    onClearSelection,
    onExitFocus,
    onFocusNode,
    onRedo,
    onRemoveSelected,
    onSelectNode,
    onUndo,
    tree,
  } = props;
  if (props.performanceViewport !== undefined && props.performanceMarking !== true) {
    throw new Error("Viewport research requires the explicit performance fixture.");
  }
  const viewportRenderer = props.performanceViewport?.source === "viewport-research";
  const matterBasePath = clientMatterBasePath();
  const { canvasPreferences } = props;
  const inquiryRecord = useInquiryRecord(tree.id, props.performanceMarking !== true);
  const canvasChromeRef = useRef<CanvasChromeHandle>(null);
  const [canvasOverlay, setCanvasOverlay] = useState<CanvasChromeOverlay>(null);
  const materialPresentationAvailable = !canvasOverlayOwnsSurface(canvasOverlay);
  const [pagePresentationAvailable, setPagePresentationAvailable] = useState(true);
  const outcomePresentationAvailable = materialPresentationAvailable && pagePresentationAvailable;
  const setAdmissionPresentationAvailable = props.admission.setPresentationAvailable;
  const [pointTalkOwner, setPointTalkOwner] = useState<PointTalkOwner | null>(null);
  const [pointTalkPresented, setPointTalkPresented] = useState(false);
  const [pointTalkOpeningId, setPointTalkOpeningId] = useState(0);
  // Where the person summoned the current opening; its entrance grows there.
  const [pointTalkOrigin, setPointTalkOrigin] = useState<PointTalkOrigin | null>(null);
  useEffect(() => subscribePageSuspension(
    () => setPagePresentationAvailable(false),
    () => setPagePresentationAvailable(true),
  ), []);
  const wikiOccurrences = props.wikiOccurrences;
  const wikiViews = useSyncExternalStore(
    wikiOccurrences?.subscribe ?? subscribeNothing,
    wikiOccurrences?.getSnapshot ?? noWikiViews,
    noWikiViews,
  );
  // The word's takeover owns the passage while open; its lens would compete.
  const wikiTakeoverOpen = wikiViews.some((view) => view.takeover);
  // A takeover can open the Wiki dialog on its word; that is its intent signal.
  useEffect(() => {
    if (wikiTakeoverOpen) preloadWikiSettings();
  }, [wikiTakeoverOpen]);
  // Once loaded for a live occurrence, the layer stays for the session.
  const [wikiLayerMounted, setWikiLayerMounted] = useState(false);
  if (!wikiLayerMounted && wikiViews.length > 0) setWikiLayerMounted(true);
  const wikiReviews = useMemo(() => projectWikiReviews(wikiViews), [wikiViews]);
  // Keyed by content, so the measured list re-renders only when a count moves.
  const wikiDescriptionKey = wikiDescriptionCountsKey(wikiViews);
  const wikiDescriptionCounts = useMemo(
    () => parseWikiDescriptionCounts(wikiDescriptionKey),
    [wikiDescriptionKey],
  );
  // The press that dismissed a takeover, so its release never reopens that word.
  const wikiDismissingPressRef = useRef<Readonly<{ pointerId: number; occurrenceId: string }> | null>(null);
  const outcomeLine = useOutcomeLine(props.documentEpoch);
  const reportOutcome = outcomeLine.report;
  const dismissBranchStatus = props.onBranchStatusDismiss;
  useEffect(() => {
    if (props.branchStatus !== "failed" && props.branchStatus !== "stale") return;
    reportOutcome({ owner: "branch", reason: props.branchStatus === "stale" ? "stale" : "unavailable" });
    dismissBranchStatus?.();
  }, [props.branchStatus, reportOutcome, dismissBranchStatus]);
  useEffect(() => wikiOccurrences?.subscribeUnsaved(() => {
    reportOutcome({ owner: "wiki", reason: "unsaved" });
  }), [reportOutcome, wikiOccurrences]);
  useEffect(() => {
    // A modal that owns the paper hides every word from perception.
    wikiOccurrences?.setSurfaceAvailable(materialPresentationAvailable);
  }, [materialPresentationAvailable, wikiOccurrences]);
  const [pointTalkPhase, setPointTalkPhase] = useState<TextSwapInteractionState["phase"]>("idle");
  // Whether the open field holds a picture turn a press elsewhere must not end.
  const [pointTalkPictureHold, setPointTalkPictureHold] = useState<PictureHold>("free");
  const [pictureAnnouncement, setPictureAnnouncement] = useState<Readonly<{
    id: number;
    text: string;
    /** The outcome line's last report when this was said. */
    afterOutcomeId: number;
  }> | null>(null);
  const lastOutcomeIdRef = useRef(0);
  const reportPictureAnnouncement = useCallback((text: string) => {
    setPictureAnnouncement((current) => ({
      id: (current?.id ?? 0) + 1,
      text,
      afterOutcomeId: lastOutcomeIdRef.current,
    }));
  }, []);
  const reportPictureOutcome = useCallback((reason: PictureOutcomeReason) => {
    reportOutcome({ owner: "picture", reason });
  }, [reportOutcome]);
  const [pointTalkExitHandoff] = useState(() => createPresenceHandoff<PointTalkSurfaceView>());
  const reportPointTalkOutcome = useCallback((reason: PointTalkReleasedOutcome) => {
    reportOutcome({ owner: "rewrite", reason });
  }, [reportOutcome]);
  const reportWikiRestoreRefused = useCallback(() => {
    reportOutcome({ owner: "wiki", reason: "passage-changed" });
  }, [reportOutcome]);
  const [releaseParkedPointTalk, setReleaseParkedPointTalk] = useState<(() => void) | null>(null);
  const reportPointTalkParked = useCallback((release: (() => void) | null) => {
    setReleaseParkedPointTalk(() => release);
  }, []);
  const [pointTalkVoiceCommand, setPointTalkVoiceCommand] = useState<Readonly<{
    id: number;
    type: "start" | "stop";
  }> | null>(null);
  const pointTalkVoiceCommandIdRef = useRef(0);
  // A revision orders one known lineage; it cannot reconcile edits made before
  // IndexedDB has identified that lineage. Keep durable gestures inert during
  // bootstrap so hydration can never discard a load-window edit.
  const persistenceLoading = props.persistence.status.phase === "loading";
  const [workingContextState, setWorkingContextState] = useState<Readonly<{
    documentEpoch: number;
    epoch: number;
    heldAsideRootIds: ReadonlySet<string>;
  }>>(() => ({
    documentEpoch: props.documentEpoch,
    epoch: 0,
    heldAsideRootIds: createHeldAsideNodeIds(),
  }));
  const heldAsideRootIds = useMemo(
    () => reconcileHeldAsideNodeIds(
      tree,
      workingContextState.documentEpoch === props.documentEpoch
        ? workingContextState.heldAsideRootIds
        : createHeldAsideNodeIds(),
    ),
    [props.documentEpoch, tree, workingContextState.documentEpoch, workingContextState.heldAsideRootIds],
  );
  if (
    workingContextState.documentEpoch !== props.documentEpoch ||
    heldAsideRootIds !== workingContextState.heldAsideRootIds
  ) {
    // Commit reconciliation before children observe this render. Once a durable
    // edit removes a held root, Undo must not resurrect that obsolete decision.
    setWorkingContextState({
      documentEpoch: props.documentEpoch,
      epoch: workingContextState.epoch + 1,
      heldAsideRootIds,
    });
  }
  const workingContext = useMemo(
    () => projectWorkingContext(tree, heldAsideRootIds),
    [heldAsideRootIds, tree],
  );
  const toggleHeldAside = useCallback((nodeId: string) => {
    const next = toggleHeldAsideBranch(tree, heldAsideRootIds, nodeId);
    if (next === heldAsideRootIds) return;
    if (
      navigation.selectedNodeId !== null &&
      isNodeHeldAside(tree, next, navigation.selectedNodeId)
    ) onClearSelection();
    if (
      navigation.mode === "focus" &&
      isNodeHeldAside(tree, next, navigation.focusNodeId)
    ) onExitFocus();
    setWorkingContextState((current) => ({
      documentEpoch,
      epoch: current.epoch + 1,
      heldAsideRootIds: next,
    }));
  }, [
    heldAsideRootIds,
    navigation.focusNodeId,
    navigation.mode,
    navigation.selectedNodeId,
    documentEpoch,
    onClearSelection,
    onExitFocus,
    tree,
  ]);
  const focusWorkingNode = useCallback((nodeId: string) => {
    setWorkingContextState((current) => {
      const currentIds = current.documentEpoch === documentEpoch
        ? current.heldAsideRootIds
        : createHeldAsideNodeIds();
      const next = restoreHeldAsideLineage(tree, currentIds, nodeId);
      return next === currentIds && current.documentEpoch === documentEpoch
        ? current
        : {
            documentEpoch,
            epoch: current.epoch + 1,
            heldAsideRootIds: next,
          };
    });
    onFocusNode(nodeId);
  }, [documentEpoch, onFocusNode, tree]);
  const restoreWorkingNode = useCallback((nodeId: string) => {
    setWorkingContextState((current) => {
      const currentIds = current.documentEpoch === documentEpoch
        ? current.heldAsideRootIds
        : createHeldAsideNodeIds();
      const next = restoreHeldAsideLineage(tree, currentIds, nodeId);
      return next === currentIds && current.documentEpoch === documentEpoch
        ? current
        : {
            documentEpoch,
            epoch: current.epoch + 1,
            heldAsideRootIds: next,
          };
    });
    onSelectNode(nodeId);
  }, [documentEpoch, onSelectNode, tree]);
  const shellRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const cancelIdle = preloadWhenIdle(PAPER_GESTURE_CHUNKS);
    const shell = shellRef.current;
    const onIntent = () => {
      for (const load of PAPER_GESTURE_CHUNKS) preloadNow(load);
    };
    shell?.addEventListener("pointerover", onIntent, { capture: true, once: true });
    shell?.addEventListener("focusin", onIntent, { capture: true, once: true });
    return () => {
      cancelIdle();
      shell?.removeEventListener("pointerover", onIntent, { capture: true });
      shell?.removeEventListener("focusin", onIntent, { capture: true });
    };
  }, []);
  const documentRef = useRef<HTMLElement>(null);
  const materialPlaneRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [indexOverlayOpen, setIndexOverlayOpen] = useState(false);
  const layoutEpochRef = useRef(0);
  const typographyAuthorityRef = useRef<TypographyHeightAuthority | null>(null);
  const viewportWindowEpochRef = useRef(0);
  const revealedDocumentEpochRef = useRef<number | null>(null);
  const measuredLayoutCacheRef = useRef(new Map<string, ColumnarLayout>());
  const measuredLayoutMetricsRef = useRef<Readonly<{
    canvas: HTMLDivElement;
    columnGap: number;
    columnWidth: number;
    measureRevision: number;
    siblingGap: number;
  }> | null>(null);
  const measuredHeightCacheRef = useRef(new Map<string, MaterialHeightMeasurement>());
  const measuredHeightCacheBasisRef = useRef<MaterialHeightCacheBasis | null>(null);
  const initialPerformanceMarksRef = useRef({
    canvasCommitted: false,
    heightReadStarted: false,
    heightReadComplete: false,
    pureLayoutStarted: false,
    pureLayoutComplete: false,
    geometryPublished: false,
    published: false,
  });
  const measurementRetryRef = useRef<{
    key: string | null;
    attempts: number;
    frame: number | null;
  }>({ key: null, attempts: 0, frame: null });
  const [measureRevision, requestMeasurement] = useReducer((value) => value + 1, 0);
  const [published, setPublished] = useState<PublishedGeometry | null>(null);
  const [viewportResearchRuntime, setViewportResearchRuntime] =
    useState<ViewportResearchRuntime | null>(null);
  const [viewportWindow, setViewportWindow] = useState<ViewportRenderWindow | null>(null);
  const [viewportGeometryAcknowledgement, setViewportGeometryAcknowledgement] =
    useState<ViewportGeometryAcknowledgement | null>(null);
  const failViewportCandidate = useCallback((canvas: HTMLDivElement, code: string) => {
    // Research rendering is fail-closed: stale geometry must lose interaction
    // authority in the same task that detects damage, before React reconciles.
    canvas.inert = true;
    markViewportRendererFailure(canvas, code);
    setViewportGeometryAcknowledgement(null);
    setViewportWindow(null);
    setPublished(null);
  }, []);
  const [languagePresentationDamage, setLanguagePresentationDamage] = useState<PresentationDamage | null>(null);
  const languagePresentationDamageRef = useRef<PresentationDamage | null>(null);
  const [admissionFeedbackHeight, setAdmissionFeedbackHeight] = useState(0);
  const [canvasNavigationState, setCanvasNavigationState] = useState(
    () => createCanvasNavigationSession(props.documentEpoch),
  );
  const indexCenterRequestRef = useRef<IndexCenterRequest | null>(null);
  const keyboardFocusRevealRef = useRef<KeyboardFocusRevealRequest | null>(null);
  const canvasNavigation = reconcileCanvasNavigationSession(
    canvasNavigationState,
    props.documentEpoch,
  );
  if (canvasNavigation !== canvasNavigationState) {
    // Reconcile before children can observe a camera from another document.
    setCanvasNavigationState(canvasNavigation);
  }
  const { canvasMode, viewport, wheelMotionActive } = canvasNavigation;
  const setViewport = useCallback((update: (current: CanvasViewportState) => CanvasViewportState) => {
    setCanvasNavigationState((current) => {
      if (current.documentEpoch !== props.documentEpoch) return current;
      const next = update(current.viewport);
      return next === current.viewport ? current : Object.freeze({ ...current, viewport: next });
    });
  }, [props.documentEpoch]);
  const setCanvasMode = useCallback((canvasMode: "material" | "pan") => {
    setCanvasNavigationState((current) => current.documentEpoch !== props.documentEpoch || current.canvasMode === canvasMode
      ? current
      : Object.freeze({ ...current, canvasMode }));
  }, [props.documentEpoch]);
  const setWheelMotionActive = useCallback((wheelMotionActive: boolean) => {
    setCanvasNavigationState((current) =>
      current.documentEpoch !== props.documentEpoch || current.wheelMotionActive === wheelMotionActive
        ? current
        : Object.freeze({ ...current, wheelMotionActive }));
  }, [props.documentEpoch]);
  useLayoutEffect(() => {
    indexCenterRequestRef.current = null;
    clearIndexCameraMotion(worldRef.current);
  }, [props.documentEpoch]);
  const voiceReadiness = useVoiceReadiness();
  const wheelMotionTimerRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const canvasTouchContactsRef = useRef(new Map<number, CanvasTouchContact>());
  const multiTouchNavigationRef = useRef(false);
  const pointerOriginNodeRef = useRef<string | null>(null);
  const lassoClickOriginNodeRef = useRef<string | null>(null);
  const nodeDragRef = useRef<NodeDragGesture | null>(null);
  // One gesture owner and pen-active palm rejection; see the module contract.
  const [pointerArbiter] = useState(createCanvasPointerArbiter);
  // Work-dismissing effects of a touch that may still be a palm; see
  // `touchCommitment`. Mouse and pen founders act at once.
  const pendingTouchEffectsRef = useRef<Readonly<{
    pointerId: number;
    effects: (() => void)[];
    discard: () => void;
  }> | null>(null);
  const settleTouchFounderEffects = useCallback((run: boolean) => {
    const pending = pendingTouchEffectsRef.current;
    if (pending === null) return;
    pendingTouchEffectsRef.current = null;
    pending.discard();
    if (run) for (const effect of pending.effects) effect();
  }, []);
  useEffect(() => () => settleTouchFounderEffects(false), [settleTouchFounderEffects]);
  const clearNodeDrag = useCallback(() => {
    const gesture = nodeDragRef.current;
    if (gesture?.targetElement) delete gesture.targetElement.dataset.dragOver;
    if (gesture?.sourceElement) {
      delete gesture.sourceElement.dataset.dragSource;
      gesture.sourceElement.style.removeProperty("--node-drag-x");
      gesture.sourceElement.style.removeProperty("--node-drag-y");
    }
    if (shellRef.current) {
      delete shellRef.current.dataset.nodeDragging;
      delete shellRef.current.dataset.nodeDropMode;
    }
    nodeDragRef.current = null;
  }, []);
  const cancelNodeDragOwnership = useCallback(() => {
    const gesture = nodeDragRef.current;
    if (gesture === null) return;
    // Retire the transient owner before releasing capture: lostpointercapture
    // may re-enter the shell, but it must never revive or settle this drag.
    suppressClickRef.current = true;
    clearNodeDrag();
    const shell = shellRef.current;
    if (shell?.hasPointerCapture(gesture.pointerId)) {
      shell.releasePointerCapture(gesture.pointerId);
    }
  }, [clearNodeDrag]);
  const markPerformance = useCallback((name: string) => {
    if (!props.performanceMarking || typeof window === "undefined") return;
    window.performance.mark(name);
  }, [props.performanceMarking]);
  const layoutNavigation = useMemo<LayoutNavigation>(
    () => navigation.mode === "focus"
      ? {
          mode: "focus",
          focusNodeId: navigation.focusNodeId,
          foldedNodeIds: navigation.foldedNodeIds,
        }
      : {
          mode: "full",
          focusNodeId: null,
          foldedNodeIds: navigation.foldedNodeIds,
        },
    [navigation.foldedNodeIds, navigation.focusNodeId, navigation.mode],
  );
  const layoutInput = useMemo(
    () => createLayoutProjectionInput(tree, layoutNavigation),
    [layoutNavigation, tree],
  );
  const projectionKey = useMemo(
    () => layoutProjectionKey(layoutInput),
    [layoutInput],
  );
  const projection = useMemo(
    () => projectLayoutProjection(layoutInput),
    [layoutInput],
  );
  // Focus and fold change the active address, not the bounded document. Keep
  // one native geometry owner per live thought so returning to full view does
  // not destroy and rebuild the same 2,000-node render edge.
  const residentProjection = useMemo(
    () => projectLayoutProjection(createLayoutProjectionInput(tree, {
      mode: "full",
      focusNodeId: null,
      foldedNodeIds: EMPTY_NODE_IDS,
    })),
    [tree],
  );
  const layoutDocumentKey = materialLayoutDocumentKey(
    props.documentEpoch,
    props.locale,
    projectionKey,
  );
  const publicationKey = viewportRenderer
    ? `${layoutDocumentKey}:${measureRevision}:viewport-research`
    : `${layoutDocumentKey}:${measureRevision}`;
  // The active view's two inputs, once: Inquiry reads them as a projection and
  // the Receipt download as a working-tree address, so both see the same view.
  const activeTreeReceiptBasis = useMemo(
    () => Object.freeze({ view: projection, activeNodeIds: workingContext.activeNodeIds }),
    [projection, workingContext.activeNodeIds],
  );
  const activeWorkingProjection = useMemo(
    () => projectActiveViewContext(activeTreeReceiptBasis.view, activeTreeReceiptBasis.activeNodeIds),
    [activeTreeReceiptBasis],
  );
  const completePublication = published?.key === publicationKey ? published : null;
  const completeLayout = completePublication?.layout ?? null;
  const viewportWindowIsCurrent = viewportRenderer && completeLayout !== null &&
    viewportWindow?.basis.documentEpoch === props.documentEpoch &&
    viewportWindow.basis.completePublication === completePublication &&
    viewportWindow.basis.projection === projection;
  const viewportGeometryIsCurrent = viewportWindowIsCurrent &&
    viewportGeometryAcknowledgement?.basis === viewportWindow.basis &&
    viewportGeometryAcknowledgement.nodeIds === viewportWindow.nodeIds;
  const activeLayout = viewportRenderer
    ? viewportGeometryIsCurrent ? completeLayout : null
    : completeLayout;
  const renderedProjection = useMemo(() => {
    if (!viewportRenderer) return projection;
    if (!viewportWindowIsCurrent || viewportWindow === null) return Object.freeze([]);
    const visible = new Set(viewportWindow.nodeIds);
    return Object.freeze(projection.filter(({ node }) => visible.has(node.id)));
  }, [projection, viewportRenderer, viewportWindow, viewportWindowIsCurrent]);
  useLayoutEffect(() => {
    const request = indexCenterRequestRef.current;
    if (request === null) return;
    if (
      request.documentEpoch !== props.documentEpoch ||
      tree.nodes[request.nodeId] === undefined
    ) {
      indexCenterRequestRef.current = null;
      return;
    }
    const navigationReady = request.mode === "focus"
      ? navigation.mode === "focus" && navigation.focusNodeId === request.nodeId
      : navigation.mode === "full" && navigation.selectedNodeId === request.nodeId;
    if (!navigationReady || activeLayout === null) return;
    if (wheelMotionActive) return;
    if (activeLayout.layoutEpoch <= request.afterLayoutEpoch) return;
    // The initial font settlement republishes layout below. Centring against a
    // fallback-font column would become stale as soon as that publication lands.
    if (document.fonts?.status === "loading") return;
    if (!activeLayout.boxes.some((box) => box.nodeId === request.nodeId)) {
      indexCenterRequestRef.current = null;
      return;
    }
    const canvas = canvasRef.current;
    const world = worldRef.current;
    if (canvas === null || world === null) return;
    const owner = Array.from(canvas.querySelectorAll<HTMLElement>(ACTIVE_LAYOUT_NODE_SELECTOR))
      .find((element) => element.dataset.layoutNodeId === request.nodeId);
    const target = owner?.querySelector<HTMLElement>(".spatial-thought__text") ?? null;
    const visual = clientViewport();
    if (target === null || visual === undefined) {
      indexCenterRequestRef.current = null;
      return;
    }
    const rect = target.getBoundingClientRect();
    const targetFontCssPx = Number.parseFloat(getComputedStyle(target).fontSize);
    const worldRect = world.getBoundingClientRect();
    const documentRect = documentRef.current?.getBoundingClientRect();
    const openIndexRect = shellRef.current
      ?.querySelector<HTMLElement>('.material-files[data-open="true"]')
      ?.getBoundingClientRect();
    const returnCentering = shellRef.current === null
      ? false
      : readCssPixels(
          getComputedStyle(shellRef.current),
          "--index-navigation-return-centering",
          0,
        ) === 1;
    const basis = viewport;
    const visualRect = {
      left: visual.left,
      top: visual.top,
      width: visual.right - visual.left,
      height: visual.bottom - visual.top,
    };
    const attentionPoint = documentRect === undefined
      ? undefined
      : projectCanvasAttentionField(
          visualRect,
          {
            left: documentRect.left,
            top: documentRect.top,
            width: documentRect.width,
            height: documentRect.height,
          },
          openIndexRect === undefined
            ? undefined
            : {
                left: openIndexRect.left,
                top: openIndexRect.top,
                width: openIndexRect.width,
                height: openIndexRect.height,
              },
          returnCentering && openIndexRect !== undefined ? openIndexRect.width : 0,
        ) ?? undefined;
    const plan = planCanvasViewportForClientRect(
      basis,
      {
        fontCssPx: targetFontCssPx,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
      visualRect,
      { x: worldRect.left - basis.x, y: worldRect.top - basis.y },
      attentionPoint,
    );
    if (plan === null) {
      indexCenterRequestRef.current = null;
      return;
    }
    if (!viewportRenderer && plan.motion === "smooth" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      world.dataset.cameraMotion = "index";
      world.style.setProperty("--index-camera-duration", `${plan.durationMs}ms`);
      // Commit the transition rule before React publishes the new camera.
      void world.getBoundingClientRect();
    } else {
      clearIndexCameraMotion(world);
    }
    setViewport((current) => sameViewportCamera(current, basis) ? plan.state : current);
    if (indexCenterRequestRef.current === request) indexCenterRequestRef.current = null;
  }, [
    activeLayout,
    navigation.focusNodeId,
    navigation.mode,
    navigation.selectedNodeId,
    props.documentEpoch,
    setViewport,
    tree.nodes,
    viewport,
    viewportRenderer,
    wheelMotionActive,
  ]);
  const keyboardFocusContextRef = useRef({
    documentEpoch: props.documentEpoch,
    tree,
    viewport,
  });
  const cancelKeyboardFocusReveal = useCallback(() => {
    const pending = keyboardFocusRevealRef.current;
    keyboardFocusRevealRef.current = null;
    if (pending !== null) cancelAnimationFrame(pending.frameId);
  }, []);
  useLayoutEffect(() => {
    keyboardFocusContextRef.current = {
      documentEpoch: props.documentEpoch,
      tree,
      viewport,
    };
    const pending = keyboardFocusRevealRef.current;
    if (
      pending !== null &&
      (
        pending.documentEpoch !== props.documentEpoch ||
        pending.treeId !== tree.id ||
        tree.nodes[pending.nodeId] === undefined
      )
    ) cancelKeyboardFocusReveal();
  }, [cancelKeyboardFocusReveal, props.documentEpoch, tree, viewport]);
  useEffect(() => {
    const unsubscribe = subscribePageSuspension(cancelKeyboardFocusReveal);
    return () => {
      unsubscribe();
      cancelKeyboardFocusReveal();
    };
  }, [cancelKeyboardFocusReveal]);
  const liveLanguageLayoutBasisRef = useRef<ColumnarLayout | null>(null);
  useLayoutEffect(() => {
    liveLanguageLayoutBasisRef.current = viewportRenderer
      ? null
      : completePublication?.baseLayout ?? null;
  }, [completePublication, viewportRenderer]);
  const publishLiveLanguageLayout = useCallback((damage: PresentationDamage | null) => {
    const basis = liveLanguageLayoutBasisRef.current;
    const canvas = canvasRef.current;
    if (basis === null || canvas === null) return;
    const layout = damage === null
      ? basis
      : projectVerticalPresentationBand(basis, damage);
    if (layout === null) return;
    publishCanvasGeometry(
      canvas,
      canvas.querySelectorAll<HTMLElement>(ACTIVE_LAYOUT_NODE_SELECTOR),
      layout,
    );
  }, []);
  const admissionActiveState = props.admission.state.phase === "idle" ? null : props.admission.state;
  const admissionActiveAnchor = admissionActiveState?.anchor ?? null;
  const admissionActiveBox = useMemo(
    () => findAdmissionFeedbackParentBox(
      admissionActiveAnchor,
      activeLayout?.boxes ?? null,
      navigation.selectedNodeId,
    ),
    [activeLayout?.boxes, admissionActiveAnchor, navigation.selectedNodeId],
  );
  const admissionLive = useMemo<PresenceLive<AdmissionFeedbackView>>(
    () => admissionActiveState === null || !outcomePresentationAvailable
      ? null
      : {
          identity: admissionActiveState.token,
          view: { state: admissionActiveState, box: admissionActiveBox },
        },
    [admissionActiveBox, admissionActiveState, outcomePresentationAvailable],
  );
  const admissionFrame = usePresence(
    admissionLive,
    admissionPresenceClose(outcomePresentationAvailable, props.admission.settlement),
  );
  // A leaving box owns its lane only as the presence rules allow; work still in
  // flight behind modal chrome keeps its lane so nothing reflows underneath.
  const admissionReservedNodeId = presenceReservesSpace(admissionFrame)
    ? admissionFrame?.view.box?.nodeId ?? null
    : admissionActiveBox?.nodeId ?? null;
  const admissionPresentationDamage = useMemo<PresentationDamage | null>(
    () => projectAdmissionFeedbackPresentation(
      admissionReservedNodeId,
      admissionFeedbackHeight,
    ),
    [admissionFeedbackHeight, admissionReservedNodeId],
  );
  // Voice admission and selected-language work are mutually exclusive. Giving
  // admission precedence still makes the rendering boundary deterministic if
  // a stale local-lane receipt survives until the next layout publication.
  const presentationDamage = admissionPresentationDamage ?? languagePresentationDamage;
  const stretchInvalidationRef = useRef<() => void>(() => undefined);
  const invalidateStretchGeometry = useCallback((pointerId: number | null) => {
    const shell = shellRef.current;
    if (pointerId !== null && shell?.hasPointerCapture(pointerId)) {
      shell.releasePointerCapture(pointerId);
    }
    stretchInvalidationRef.current();
  }, []);
  const lassoEligibleNodeIds = useMemo<ReadonlySet<string>>(() => {
    if (navigation.mode === "full") return workingContext.activeNodeIds;
    const focusNodeId = navigation.focusNodeId;
    return focusNodeId !== null && workingContext.activeNodeIds.has(focusNodeId)
      ? new Set([focusNodeId])
      : new Set<string>();
  }, [navigation.focusNodeId, navigation.mode, workingContext.activeNodeIds]);
  const lasso = useLasso({
    tree,
    documentEpoch: props.documentEpoch,
    canvasRef,
    surfaceRef: documentRef,
    layout: activeLayout,
    epoch: {
      treeRevision: tree.revision,
      layoutEpoch: activeLayout?.layoutEpoch ?? 0,
      viewportX: viewport.x,
      viewportY: viewport.y,
      viewportZoom: viewport.zoom,
    },
    navigationKey: `${navigation.mode}:${navigation.focusNodeId ?? ""}:${navigation.selectedNodeId ?? ""}:${Array.from(navigation.foldedNodeIds).sort().join(",")}:${workingContextState.epoch}`,
    eligibleNodeIds: lassoEligibleNodeIds,
    onGeometryInvalidated: invalidateStretchGeometry,
  });
  const deactivateLasso = lasso.deactivate;
  const clearLassoSelection = lasso.clearSelection;
  const exitLasso = useCallback(() => {
    const pointerId = deactivateLasso();
    clearLassoSelection();
    const shell = shellRef.current;
    if (pointerId !== null && shell?.hasPointerCapture(pointerId)) {
      shell.releasePointerCapture(pointerId);
    }
    setCanvasMode("material");
  }, [clearLassoSelection, deactivateLasso, setCanvasMode]);
  // Lasso is a mode: every surface opened above it closes first.
  useEscapeLayer(lasso.active, "mode", () => {
    // A field with no Escape of its own is still the person's current text.
    if (isEditableEventTarget(document.activeElement)) return false;
    exitLasso();
    return true;
  });
  // Node drag is armed from pointer-down, before any React state changes, so
  // this gesture layer stays registered and reads the live gesture owner.
  useEscapeLayer(true, "gesture", () => {
    if (nodeDragRef.current === null) return false;
    cancelNodeDragOwnership();
    return true;
  });
  useEffect(
    () => () => cancelNodeDragOwnership(),
    [cancelNodeDragOwnership, props.documentEpoch, navigation.mode, tree.revision],
  );
  const elasticRef = useRef<HTMLDivElement>(null);
  const actionableAddressLayerRef = useRef<HTMLDivElement>(null);
  const splitProjectionRef = useRef<HTMLDivElement>(null);
  const projectionHandleReceiptRef = useRef<ProjectionHandleReceipt | null>(null);
  const projectedLayoutReceiptRef = useRef<ProjectedElasticLayoutReceipt | null>(null);
  const [projectedLayoutReceipt, setProjectedLayoutReceipt] = useState<ProjectedElasticLayoutReceipt | null>(null);
  const stretchSelectionRef = useRef<SegmentSelection | null>(null);
  const stretchPreviewSignalRef = useRef<StretchPreviewSignal>({
    amount: 0,
    handle: null,
    dragging: false,
  });
  const [stretchFocusRestore, setStretchFocusRestore] = useState<Readonly<{
    handle: StretchHandle;
    selection: SegmentSelection;
  }> | null>(null);
  const requestStretchFocusRestore = useCallback((handle: StretchHandle) => {
    if (lasso.selection === null) return;
    setStretchFocusRestore({ handle, selection: lasso.selection });
  }, [lasso.selection]);
  const finishStretchFocusRestore = useCallback((handle: StretchHandle) => {
    setStretchFocusRestore((current) => current?.handle === handle ? null : current);
  }, []);
  useEffect(() => {
    if (stretchFocusRestore === null) return;
    const abandon = (event: PointerEvent | FocusEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".stretch-handle") !== null) return;
      setStretchFocusRestore(null);
    };
    window.addEventListener("pointerdown", abandon, true);
    window.addEventListener("focusin", abandon, true);
    return () => {
      window.removeEventListener("pointerdown", abandon, true);
      window.removeEventListener("focusin", abandon, true);
    };
  }, [stretchFocusRestore]);
  // Freeze measured range geometry and its receipt until the lasso geometry
  // epoch changes. Pointer movement then projects cached rows without reading
  // layout or rebuilding the address source.
  const elasticPreviewSource = useMemo(
    () => prepareElasticPreviewSource(
      lasso.selectionRects,
      lasso.selectionColumn ?? undefined,
      {
        addressKey: lasso.selection === null
          ? "elastic-selection"
          : `${lasso.selection.nodeId}:${lasso.selection.start}:${lasso.selection.end}`,
        documentEpoch: props.documentEpoch,
        layoutEpoch: activeLayout?.layoutEpoch ?? 0,
        nodeId: lasso.selection?.nodeId ?? "elastic-selection",
        partitionKey: "selection",
        treeId: tree.id,
        viewportKey: `${viewport.x}:${viewport.y}:${viewport.zoom}`,
      },
      lasso.selectionTextDirection ?? "",
      lasso.selectionWritingMode ?? "",
    ),
    [
      activeLayout?.layoutEpoch,
      lasso.selection,
      lasso.selectionColumn,
      lasso.selectionRects,
      lasso.selectionTextDirection,
      lasso.selectionWritingMode,
      props.documentEpoch,
      tree.id,
      viewport.x,
      viewport.y,
      viewport.zoom,
    ],
  );
  const stretchFocusRestoreHandle = lasso.active && stretchFocusRestore?.selection === lasso.selection
    ? stretchFocusRestore.handle
    : null;
  const updateElasticPreview = useCallback((signal: StretchPreviewSignal) => {
    // A receipt can arrive while a pointer preview is still hot. Remember the
    // last signal at the event boundary so that re-publishing the new receipt
    // cannot fall back to React's older settled degree.
    stretchPreviewSignalRef.current = signal;
    const element = elasticRef.current;
    const split = splitProjectionRef.current;
    const layoutReceipt = resolveElasticLayoutReceipt({
      handle: signal.handle,
      mode: signal.amount > 0 ? "expand" : "neutral",
      projected: projectedLayoutReceiptRef.current,
      source: elasticPreviewSource,
    });
    const preview = elasticPreviewSource === null || layoutReceipt === null
      ? null
      : projectElasticPreview(
          elasticPreviewSource,
          signal.amount,
          clientViewport(),
          signal.handle,
          signal.handle,
          hasCoarsePointer(),
          layoutReceipt,
        );
    if (preview === null) {
      publishMaterialAddressProjection(actionableAddressLayerRef.current, null);
      publishLiveLanguageLayout(null);
      if (element === null) {
        if (signal.dragging) stretchInvalidationRef.current();
        return;
      }
      element.inert = true;
      element.style.visibility = "hidden";
      element.removeAttribute("data-preview-mode");
      split?.removeAttribute("data-preview-mode");
      const addressLayer = element.closest<HTMLElement>(".lasso-layer");
      addressLayer?.style.removeProperty("--address-displacement-y");
      if (signal.dragging) stretchInvalidationRef.current();
      return;
    }
    if (element === null) return;
    element.inert = false;
    element.style.removeProperty("visibility");
    const addressPainted = publishMaterialAddressProjection(
      actionableAddressLayerRef.current,
      preview.addressProjection,
    );
    if (!addressPainted) {
      publishLiveLanguageLayout(null);
      element.inert = true;
      element.style.visibility = "hidden";
      element.removeAttribute("data-preview-mode");
      split?.removeAttribute("data-preview-mode");
      const addressLayer = element.closest<HTMLElement>(".lasso-layer");
      addressLayer?.style.removeProperty("--address-displacement-y");
      if (signal.dragging) stretchInvalidationRef.current();
      return;
    }
    element.dataset.previewMode = preview.mode;
    const handle = signal.handle ?? "bottom";
    element.dataset.stretchHandle = handle;
    const receipt = projectionHandleReceiptRef.current;
    const neutral = preview.mode === "neutral";
    const travelDepth = neutral ? 0 : preview.pocketDepth;
    let worldDepth = 0;
    if (split !== null) {
      split.dataset.previewMode = neutral ? "neutral" : "expand";
      split.dataset.stretchHandle = handle;
      worldDepth = clientDepthToWorld(travelDepth, viewport.zoom) ?? 0;
      const selectedTopWorld = receipt?.selectedTopWorld ?? 0;
      const selectedBottomWorld = receipt?.selectedBottomWorld ?? 0;
      const pocketTop = handle === "top"
        ? selectedTopWorld
        : selectedBottomWorld;
      split.style.setProperty("--split-depth", `${worldDepth ?? 0}px`);
      split.style.setProperty("--split-pocket-top", `${pocketTop}px`);
      split.style.setProperty("--split-pocket-depth", `${worldDepth}px`);
    }
    if (neutral) {
      publishLiveLanguageLayout(null);
    } else if (split !== null && receipt !== null) {
      const flow = projectLanguageFlow({
        naturalProjectedHeight: receipt.naturalProjectedHeightWorld,
        slotDepth: worldDepth,
        sourceHeight: receipt.sourceHeightWorld,
      });
      const nodeId = stretchSelectionRef.current?.nodeId;
      if (flow !== null && nodeId !== undefined) {
        publishLiveLanguageLayout({
          nodeId,
          topExtent: flow.topExtent,
          bottomExtent: flow.bottomExtent,
        });
      }
    }
    const topY = preview.topHandle.y;
    const bottomY = preview.bottomHandle.y;
    const rawTopCenter = (preview.topHandle.x1 + preview.topHandle.x2) / 2;
    const rawBottomCenter = (preview.bottomHandle.x1 + preview.bottomHandle.x2) / 2;
    element.style.setProperty("--elastic-anchor-top", `${topY}px`);
    element.style.setProperty("--elastic-handle-top", `${bottomY}px`);
    element.style.setProperty("--elastic-top-center", `${preview.topControlCenter}px`);
    element.style.setProperty("--elastic-bottom-center", `${preview.bottomControlCenter}px`);
    element.style.setProperty(
      "--elastic-top-cue-offset",
      `${rawTopCenter - preview.topControlCenter}px`,
    );
    element.style.setProperty(
      "--elastic-bottom-cue-offset",
      `${rawBottomCenter - preview.bottomControlCenter}px`,
    );
    const addressLayer = element.closest<HTMLElement>(".lasso-layer");
    addressLayer?.style.setProperty(
      "--address-displacement-y",
      `${handle === "top" ? travelDepth : 0}px`,
    );
    const controls = element.querySelectorAll<HTMLElement>(".stretch-handle");
    for (const control of controls) {
      control.dataset.stretchAmount = String(Number(signal.amount.toFixed(3)));
      control.setAttribute("aria-valuenow", String(Number(signal.amount.toFixed(3))));
      control.setAttribute("aria-valuetext", stretchValueText(signal.amount, props.locale, signal.dragging));
      if (signal.amount > 0) control.dataset.stretchCommitReady = "true";
      else delete control.dataset.stretchCommitReady;
    }
  }, [elasticPreviewSource, props.locale, publishLiveLanguageLayout, viewport.zoom]);
  const navigationKey = `${navigation.mode}:${navigation.focusNodeId ?? ""}:${navigation.selectedNodeId ?? ""}:${Array.from(navigation.foldedNodeIds).sort().join(",")}`;
  const pointTalkEligibleNodeIds = useMemo(() => new Set(
    Array.from(workingContext.activeNodeIds).filter((nodeId) => {
      const node = tree.nodes[nodeId];
      return node !== undefined && node.role !== "document-root" &&
        node.text.length > 0 && node.text.length <= POINT_TALK_FAST_SOURCE_LIMIT;
    }),
  ), [tree, workingContext.activeNodeIds]);
  const visiblyLaidOutNodeIds = useMemo(
    () => new Set(activeLayout === null ? [] : renderedProjection.map(({ node }) => node.id)),
    [activeLayout, renderedProjection],
  );
  const setAdmissionDeliveryVisibleNodeIds = props.admission.setDeliveryVisibleNodeIds;
  const setBranchDeliveryAvailable = props.onBranchDeliveryAvailableChange;
  useLayoutEffect(() => {
    setBranchDeliveryAvailable?.(materialPresentationAvailable && props.branchParentId != null &&
      visiblyLaidOutNodeIds.has(props.branchParentId));
  }, [materialPresentationAvailable, props.branchParentId, setBranchDeliveryAvailable, visiblyLaidOutNodeIds]);
  useLayoutEffect(() => {
    setAdmissionDeliveryVisibleNodeIds(visiblyLaidOutNodeIds);
  }, [setAdmissionDeliveryVisibleNodeIds, visiblyLaidOutNodeIds]);
  const pointTalkHostNodeIds = useMemo(() => new Set(
    Object.values(tree.nodes).filter((node) => node.role !== "document-root" &&
      node.text.length > 0 && node.text.length <= POINT_TALK_FAST_SOURCE_LIMIT)
      .map((node) => node.id),
  ), [tree.nodes]);
  const pointTalkHostNodeId = currentPointTalkNodeId(
    pointTalkOwner,
    props.documentEpoch,
    tree.id,
    pointTalkHostNodeIds,
  );
  const activePointTalkNodeId = pointTalkPresented ? pointTalkHostNodeId : null;
  const pointTalkSelectionCurrent = pointTalkHostNodeId !== null;
  // Selecting another passage ends an unsent draft, but not a picture that is
  // being drawn or waits for Keep: its scope is fixed for the rest of the
  // opening once it holds paid work. The passage's own words still end it.
  const livePointTalkScopeKey = `${navigationKey}:${workingContextState.epoch}:point-talk`;
  const [pointTalkScopeHold, setPointTalkScopeHold] = useState<Readonly<{
    openingId: number;
    key: string;
  }> | null>(null);
  if (pointTalkPictureHold === "paid" && pointTalkScopeHold?.openingId !== pointTalkOpeningId) {
    setPointTalkScopeHold({ openingId: pointTalkOpeningId, key: livePointTalkScopeKey });
  }
  const pointTalkScopeKey = pointTalkScopeHold?.openingId === pointTalkOpeningId
    ? pointTalkScopeHold.key
    : livePointTalkScopeKey;
  // One opening of the field, owned by the turn's target so it outlives that
  // target: a vanished passage still names the field that must leave.
  const pointTalkPresenceIdentity = pointTalkOwner === null
    ? null
    : `${pointTalkOwner.documentEpoch}:${pointTalkOwner.nodeId}:${pointTalkOpeningId}`;
  /**
   * The one way the Point and Talk field leaves. Every close names one of the
   * reasons in `point-talk-close.ts`, and that reason alone decides how the
   * field is painted as it goes. Submitted work continues through any close.
   */
  const closePointTalk = useCallback((reason: PointTalkCloseReason) => {
    const close = pointTalkPresenceClose(reason);
    if (close === "preempted") pointTalkExitHandoff.preempt();
    else if (pointTalkPresented && pointTalkPresenceIdentity !== null) {
      pointTalkExitHandoff.intend(pointTalkPresenceIdentity, close);
    }
    setPointTalkPresented(false);
    setPointTalkVoiceCommand(null);
  }, [pointTalkExitHandoff, pointTalkPresenceIdentity, pointTalkPresented]);
  if (pointTalkOwner !== null && pointTalkHostNodeId === null) {
    // Reconcile before a removed, replaced, or held target can later return
    // under an obsolete local-turn owner. The derived target already keeps
    // this render fail-closed. A passage that vanished from this document is
    // said once; a document switch belongs to the new document and cuts.
    const sameDocument = pointTalkOwner.documentEpoch === props.documentEpoch &&
      pointTalkOwner.treeId === tree.id;
    if (sameDocument && (
      pointTalkPresented || pointTalkPhase === "pending" || pointTalkPhase === "transcribing"
    )) {
      reportOutcome(pointTalkPictureHold === "free"
        ? { owner: "rewrite", reason: "stale" }
        : { owner: "picture", reason: "stale" });
    }
    closePointTalk(sameDocument ? "target-changed" : "cut");
    setPointTalkOwner(null);
    if (pointTalkPhase !== "idle") setPointTalkPhase("idle");
    if (pointTalkPictureHold !== "free") setPointTalkPictureHold("free");
  }
  const stretchSelection = eligibleStretchSelection({
    candidate: lasso.selections.length === 1 && lasso.selection?.type === "segment-range"
      ? lasso.selection
      : null,
    currentText: lasso.sourceText,
    view: navigation.mode,
    focusNodeId: navigation.focusNodeId,
    activeNodeIds: workingContext.activeNodeIds,
    tree,
  });
  useLayoutEffect(() => {
    stretchSelectionRef.current = stretchSelection;
  }, [stretchSelection]);
  const transformPresentation = useTransformPresentation({
    treeId: tree.id,
    documentEpoch: props.documentEpoch,
  });
  const { publish: publishTransformPresentation } = transformPresentation;
  const publishMaterialTextChange = useCallback((change: MaterialTextCommittedChange) => {
    publishTransformPresentation(change);
  }, [publishTransformPresentation]);
  const pointTalkFocusContextRef = useRef({ tree, documentEpoch: props.documentEpoch });
  const pointTalkFocusFrameRef = useRef<Readonly<{
    basis: PointTalkFocusRestorationBasis;
    frameId: number;
  }> | null>(null);
  const cancelPointTalkFocusRestore = useCallback(() => {
    const pending = pointTalkFocusFrameRef.current;
    pointTalkFocusFrameRef.current = null;
    if (pending !== null) cancelAnimationFrame(pending.frameId);
  }, []);
  useLayoutEffect(() => {
    pointTalkFocusContextRef.current = { tree, documentEpoch: props.documentEpoch };
    const pending = pointTalkFocusFrameRef.current;
    if (pending === null) return;
    if (!pointTalkFocusRestorationIsCurrent(pending.basis, tree, props.documentEpoch)) {
      cancelPointTalkFocusRestore();
    }
  }, [cancelPointTalkFocusRestore, props.documentEpoch, tree]);
  useEffect(() => {
    const unsubscribe = subscribePageSuspension(cancelPointTalkFocusRestore);
    return () => {
      unsubscribe();
      cancelPointTalkFocusRestore();
    };
  }, [cancelPointTalkFocusRestore]);
  const finishPointTalk = useCallback((basis: PointTalkFocusRestorationBasis) => {
    // The changed passage is the ending: the field fades over it.
    closePointTalk("result");
    setPointTalkOwner(null);
    setPointTalkPhase("idle");
    setPointTalkVoiceCommand(null);
    cancelPointTalkFocusRestore();
    if (!pointTalkFocusRestorationIsCurrent(basis, tree, props.documentEpoch)) return;
    const frameId = requestAnimationFrame(() => {
      const pending = pointTalkFocusFrameRef.current;
      if (pending === null || pending.frameId !== frameId) return;
      pointTalkFocusFrameRef.current = null;
      const context = pointTalkFocusContextRef.current;
      if (!pointTalkFocusRestorationIsCurrent(
        pending.basis,
        context.tree,
        context.documentEpoch,
      )) return;
      const canvas = canvasRef.current;
      if (canvas === null || document.visibilityState !== "visible") return;
      if (documentFocusIsOwned()) return;
      for (const candidate of canvas.querySelectorAll<HTMLElement>(
        `${ACTIVE_LAYOUT_NODE_SELECTOR} > [data-thought-text-id]`,
      )) {
        if (candidate.dataset.thoughtTextId !== pending.basis.nodeId) continue;
        candidate.focus({ preventScroll: true });
        break;
      }
    });
    pointTalkFocusFrameRef.current = Object.freeze({ basis, frameId });
  }, [cancelPointTalkFocusRestore, closePointTalk, props.documentEpoch, tree]);
  const publishPointTalkChange = useCallback((change: TextSwapCommittedChange) => {
    publishMaterialTextChange(change);
    finishPointTalk(Object.freeze({
      documentEpoch: change.documentEpoch,
      nodeId: change.nodeId,
      treeId: change.treeId,
    }));
  }, [finishPointTalk, publishMaterialTextChange]);
  const admissionLifecycleState = props.admission.state;
  const setAdmissionDeliveryTarget = props.admission.setDeliveryTarget;
  useLayoutEffect(() => {
    if (admissionLifecycleState.phase === "idle") return;
    // Undo and Delete stay live after Stop. A vanished parent is reported, not
    // cancelled: the driver keeps submitted words as a visible conflict.
    const anchor = admissionLifecycleState.anchor;
    if (!admissionTargetExists(tree, anchor)) {
      setAdmissionDeliveryTarget(anchor, "missing");
      return;
    }
    const targetVisible = navigation.mode === "full" && activeLayout !== null && (
      anchor.kind === "root" ||
      anchor.parentNodeId === tree.rootId ||
      visiblyLaidOutNodeIds.has(anchor.parentNodeId)
    );
    setAdmissionDeliveryTarget(anchor, targetVisible ? "visible" : "hidden");
  }, [
    activeLayout,
    admissionLifecycleState,
    navigation.mode,
    setAdmissionDeliveryTarget,
    tree,
    visiblyLaidOutNodeIds,
  ]);
  const stretchRecoveryRef = useRef<() => void>(() => undefined);
  const admissionCapturePending = admissionCaptureIsActive(props.admission.state);
  // Under arms ONE utterance: the attempt it began owns the capture until it
  // returns to idle, and the token is how nothing else can claim it.
  const [underToken, setUnderToken] = useState<string | null>(null);
  const underAdmission = props.admission.state.phase !== "idle" &&
    props.admission.state.token === underToken &&
    props.admission.state.anchor.kind === "child"
    ? props.admission.state
    : null;
  const underOwnsCapture = underAdmission !== null && admissionCapturePending;
  const underRecordingNodeId = underAdmission !== null && underAdmission.anchor.kind === "child" &&
      (underAdmission.phase === "requesting" || underAdmission.phase === "recording")
    ? underAdmission.anchor.parentNodeId
    : null;
  // Escape withdraws the armed recording before any layer beneath it closes.
  const cancelAdmission = props.admission.cancel;
  useEscapeLayer(underRecordingNodeId !== null, "gesture", () => {
    cancelAdmission();
    return true;
  });
  const elasticSelection = persistenceLoading || admissionCapturePending
    ? null
    : stretchSelection;
  const transform = useFixedExpandTurn({
    tree,
    documentEpoch: props.documentEpoch,
    selection: elasticSelection,
    locale: props.locale,
    enabled: elasticSelection !== null,
    deliveryWindowAvailable: materialPresentationAvailable,
    deliveryVisibleNodeIds: visiblyLaidOutNodeIds,
    commit: props.onTransformCommit,
    onCommitted: publishMaterialTextChange,
    onOutcome: (reason) => reportOutcome({ owner: "expansion", reason }),
    onUnavailable: () => stretchRecoveryRef.current(),
  });
  const {
    cancel: cancelTransform,
    start: startTransform,
    state: transformState,
  } = transform;
  const reportPaperActivity = props.onPaperActivityChange;
  const reportedPaperActivityRef = useRef(IDLE_PAPER_ACTIVITY);
  // Ask Matter and the index's name editors report what they hold so the root
  // never replaces the document instance underneath them.
  const [inquiryHeld, setInquiryHeld] = useState(false);
  const [editingHeld, setEditingHeld] = useState(false);
  useLayoutEffect(() => {
    const activity: PaperActivity = Object.freeze({
      elastic: transformState.phase,
      textSwap: pointTalkPhase,
      pictureHeld: pointTalkPictureHold === "paid",
      inquiryHeld,
      editingHeld,
    });
    if (samePaperActivity(reportedPaperActivityRef.current, activity)) return;
    reportedPaperActivityRef.current = activity;
    reportPaperActivity?.(activity);
  }, [
    editingHeld,
    inquiryHeld,
    pointTalkPhase,
    pointTalkPictureHold,
    reportPaperActivity,
    transformState.phase,
  ]);
  useLayoutEffect(() => () => {
    // Unmounting the paper releases what it held, so the root must not keep
    // waiting on activity nobody will report again.
    reportedPaperActivityRef.current = IDLE_PAPER_ACTIVITY;
    reportPaperActivity?.(IDLE_PAPER_ACTIVITY);
  }, [reportPaperActivity]);
  // What the canvas trail shows, derived in render and never stored: it joins
  // the root to the passage an AI operation is addressed at, else to the
  // selected passage, and only for the layout epoch that is published. Hover and
  // focus never name a passage.
  const activeOperation = operationTarget({
    elastic: {
      nodeId: transformState.basis?.documentEpoch === props.documentEpoch
        ? transformState.basis.selection.nodeId
        : null,
      phase: transformState.phase,
    },
    pointTalk: {
      hostNodeId: pointTalkHostNodeId,
      phase: pointTalkPhase,
      pictureHold: pointTalkPictureHold,
      presented: pointTalkPresented,
    },
  });
  const operationTrailPresentation = trailPresentation({
    selectedNodeId: navigation.selectedNodeId,
    operationTargetNodeId: activeOperation?.nodeId ?? null,
    operationWorking: activeOperation?.working ?? false,
    viewMode: navigation.mode === "focus" ? "focus" : "full",
    // The one source of what Ask Matter is addressed to: the lassoed passages
    // `projectInquiryPayload` reads, while its bubble is open. A whole-tree
    // inquiry names no passage.
    inquiryNodeIds: canvasOverlay === "inquiry" ? lasso.selections.map(({ nodeId }) => nodeId) : EMPTY_NODE_ID_LIST,
    lassoActive: lasso.active,
    layoutEpoch: activeLayout?.layoutEpoch ?? null,
    publishedEpoch: completePublication?.layout.layoutEpoch ?? null,
    nodeExists: (nodeId) => Object.hasOwn(tree.nodes, nodeId),
  });
  const startFixedExpansion = useCallback((basis: Parameters<typeof startTransform>[0]) => {
    canvasChromeRef.current?.closeInquiry();
    startTransform(basis);
  }, [startTransform]);
  const stretch = useStretch({
    selection: elasticSelection,
    treeId: tree.id,
    revision: tree.revision,
    documentEpoch: props.documentEpoch,
    navigationKey,
    layoutKey: `${activeLayout?.layoutEpoch ?? 0}:${viewport.x}:${viewport.y}:${viewport.zoom}`,
    onPreview: updateElasticPreview,
    onCommit: startFixedExpansion,
  });
  const stretchKeyDown = stretch.keyDown;
  useLayoutEffect(() => {
    stretchRecoveryRef.current = stretch.reopen;
  }, [stretch.reopen]);
  const changeCanvasOverlay = useCallback((next: CanvasChromeOverlay) => {
    const nextOwnsSurface = canvasOverlayOwnsSurface(next);
    if (nextOwnsSurface) setAdmissionPresentationAvailable(false);
    if (materialPresentationAvailable && nextOwnsSurface) {
      // A modal may arrive from another pointer while a surface gesture still
      // owns capture. Roll back only that unfinished gesture; settled intent,
      // submitted work, and the semantic lasso address remain owned.
      const lassoPointerId = lasso.cancelActiveStroke();
      stretch.cancelActiveDrag();
      const shell = shellRef.current;
      if (lassoPointerId !== null && shell?.hasPointerCapture(lassoPointerId)) {
        shell.releasePointerCapture(lassoPointerId);
      }
    }
    setCanvasOverlay(next);
  }, [lasso, materialPresentationAvailable, setAdmissionPresentationAvailable, stretch]);
  useLayoutEffect(() => {
    // Reopen delivery only after React has removed modal ownership from the
    // committed tree. Opening remains synchronous in changeCanvasOverlay.
    if (materialPresentationAvailable) {
      setAdmissionPresentationAvailable(true);
    }
  }, [materialPresentationAvailable, setAdmissionPresentationAvailable]);
  const releasePointTalkJob = useCallback(() => {
    // The field already left through `closePointTalk`; this only frees the
    // turn's owner, so it never closes anything by itself.
    setPointTalkOwner(null);
    setPointTalkPhase("idle");
    setPointTalkVoiceCommand(null);
  }, []);
  const issuePointTalkVoiceCommand = useCallback((type: "start" | "stop") => {
    pointTalkVoiceCommandIdRef.current += 1;
    setPointTalkVoiceCommand(Object.freeze({
      id: pointTalkVoiceCommandIdRef.current,
      type,
    }));
  }, []);
  // Elastic presentation follows the degree on the paper, not the request. A
  // submitted turn may lose its presented degree to Escape or another slot
  // owner and still deliver; its address then stays painted in the neutral
  // armed shape with both grips at zero instead of an expand projection that
  // no longer has a degree or grip to project from.
  const elasticLanguageActive = stretch.dragging || stretch.amount > 0;
  const abortElasticExpansion = useCallback(() => {
    // Presentation can close while an immutable submitted turn keeps owning
    // its exact material basis. Conflict/page-exit handling lives in the turn.
    stretchKeyDown("Escape");
  }, [stretchKeyDown]);
  // Dismissing a presentation and yielding the paper's one presentation slot
  // are different closes. Submitted work continues through either; only the
  // way a leaving Point Talk field is painted differs.
  /** The person acted elsewhere: presentations leave as the person's close. */
  const dismissPaperPresentations = useCallback(() => {
    // A picture that is being drawn, or waits for Keep, is paid work: a press
    // elsewhere does not end it. Only its own controls, or another owner
    // taking the slot, do.
    if (pointTalkPictureHold !== "paid") closePointTalk("person");
    abortElasticExpansion();
  }, [abortElasticExpansion, closePointTalk, pointTalkPictureHold]);
  /** Another owner takes the paper's slot: a Point Talk field fades quickly. */
  const yieldPaperPresentations = useCallback(() => {
    closePointTalk("slot");
    abortElasticExpansion();
  }, [abortElasticExpansion, closePointTalk]);
  // A document switch owns the paper outright, so nothing of the old one fades.
  useLayoutEffect(() => () => pointTalkExitHandoff.preempt(), [
    pointTalkExitHandoff,
    props.documentEpoch,
  ]);
  const beginStretchAdjustment = useCallback(() => {
    // A grip adjustment takes the slot from Inquiry and any Point Talk field;
    // the adjustment itself is what now owns Elastic presentation.
    canvasChromeRef.current?.closeInquiry();
    closePointTalk("slot");
  }, [closePointTalk]);
  const stretchReopen = stretch.reopen;
  const discardParkedExpansion = useCallback(() => {
    // An explicit release of a result whose passage is not shown. Only a
    // degree still committed to it reopens; other material stays untouched.
    cancelTransform();
    stretchReopen();
  }, [cancelTransform, stretchReopen]);
  const selectionPreviewMode: SelectionPreviewMode = elasticSelection !== null && elasticLanguageActive
    ? "expand"
    : "neutral";
  const visibleAddressMode: SelectionPreviewMode = stretch.amount > 0
    ? "expand"
    : "neutral";
  const renderedElasticPreviewSource = useMemo(() => {
    const receipt = resolveElasticLayoutReceipt({
      handle: stretch.activeHandle ?? stretch.lastHandle,
      mode: visibleAddressMode,
      projected: projectedLayoutReceipt,
      source: elasticPreviewSource,
    });
    if (elasticPreviewSource === null || receipt === null) return null;
    return receipt === elasticPreviewSource.layoutReceipt
      ? elasticPreviewSource
      : Object.freeze({ ...elasticPreviewSource, layoutReceipt: receipt });
  }, [
    elasticPreviewSource,
    projectedLayoutReceipt,
    visibleAddressMode,
    stretch.activeHandle,
    stretch.lastHandle,
  ]);
  const paintableElasticPreviewSource = useMemo(() => {
    if (renderedElasticPreviewSource === null) return null;
    const preview = projectElasticPreview(
      renderedElasticPreviewSource,
      stretch.amount,
      undefined,
      stretch.activeHandle,
      stretch.lastHandle,
      false,
    );
    return preview !== null &&
        materialAddressVariantOutline(preview.addressProjection, "actionable") !== null
      ? renderedElasticPreviewSource
      : null;
  }, [
    renderedElasticPreviewSource,
    stretch.activeHandle,
    stretch.amount,
    stretch.lastHandle,
  ]);
  const visibleSplitPreviewMode: SelectionPreviewMode =
    visibleAddressMode === "expand" && paintableElasticPreviewSource !== null
      ? "expand"
      : "neutral";
  // An unfinished grip drag rolls back to its prior degree.
  useEscapeLayer(true, "gesture", () => stretch.cancelActiveDrag() !== null);
  // Escape after an Elastic submit only removes the committed degree from the
  // paper. The submitted request keeps its immutable basis and may still
  // deliver; dismissing a presentation is never cancellation after submit.
  // The degree is a paper surface: a menu, dialog, Ask Matter, or the overlay
  // index above it outranks it and closes first.
  useEscapeLayer(transformState.phase === "requesting", "paper", () => {
    if (stretch.mode !== "committed") return false;
    stretchKeyDown("Escape");
    return true;
  });
  const currentTransformChange = isTransformPresentationCurrent(
    transformPresentation.change,
    { treeId: tree.id, documentEpoch: props.documentEpoch },
    tree,
  ) ? transformPresentation.change : null;
  const lassoHasSelectionGeometry = lasso.selectionRects.length > 0;
  const interactionPending = persistenceLoading || admissionCapturePending || props.branchStatus === "pending";
  const nativeSelectionPresentation = useNativeMaterialSelection({
    documentEpoch: props.documentEpoch,
    enabled: !lasso.active && !lassoHasSelectionGeometry &&
      activePointTalkNodeId === null,
    layoutEpoch: activeLayout?.layoutEpoch ?? 0,
    positioningRef: materialPlaneRef,
    scopeRef: canvasRef,
    treeId: tree.id,
    viewportKey: `${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}`,
  });
  const nativeSelectionReceipt = nativeSelectionPresentation.phase === "custom"
    ? nativeSelectionPresentation.receipt
    : null;
  const nativeOwnsAddress = nativeSelectionPresentation.phase !== "none";
  const nativeAddressProjection = useMemo(
    () => nativeSelectionReceipt === null
      ? null
      : projectMaterialAddress({
          amount: 0,
          handle: null,
          maximumDepth: 0,
          receipt: nativeSelectionReceipt,
        }),
    [nativeSelectionReceipt],
  );
  const pointTalkGeometryBasis = useMemo(
    () => projectStructuralMaterialGeometryBasis(
      activeLayout,
      renderedProjection,
      activePointTalkNodeId,
      props.locale,
      measureRevision,
      navigation.selectedNodeId === activePointTalkNodeId ? "label" : "root",
      `${props.documentEpoch}:point-talk:${pointTalkOpeningId}`,
    ),
    [
      activeLayout,
      activePointTalkNodeId,
      measureRevision,
      navigation.selectedNodeId,
      pointTalkOpeningId,
      props.documentEpoch,
      props.locale,
      renderedProjection,
    ],
  );
  const pointTalkSelectionReceipt = useStructuralMaterialSelection({
    documentEpoch: props.documentEpoch,
    enabled: !lasso.active && !lassoHasSelectionGeometry && activePointTalkNodeId !== null,
    geometryBasis: pointTalkGeometryBasis,
    layoutEpoch: activeLayout?.layoutEpoch ?? 0,
    nodeId: activePointTalkNodeId,
    positioningRef: materialPlaneRef,
    scopeRef: canvasRef,
    source: "point-talk",
    treeId: tree.id,
    viewportKey: `${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}`,
  });
  const pointTalkAddressProjection = useMemo(
    () => pointTalkSelectionReceipt === null
      ? null
      : projectMaterialAddress({
          amount: 0,
          handle: null,
          maximumDepth: 0,
          receipt: pointTalkSelectionReceipt,
        }),
    [pointTalkSelectionReceipt],
  );
  const pointTalkTargetBounds = useMemo(
    () => pointTalkSelectionReceipt === null
      ? null
      : projectedLayoutReceiptBounds(pointTalkSelectionReceipt),
    [pointTalkSelectionReceipt],
  );
  const structuralGeometryBasis = useMemo(
    () => projectStructuralMaterialGeometryBasis(
      activeLayout,
      renderedProjection,
      navigation.selectedNodeId,
      props.locale,
      measureRevision,
      "label",
      `${props.documentEpoch}:structural`,
    ),
    [
      activeLayout,
      measureRevision,
      navigation.selectedNodeId,
      props.documentEpoch,
      props.locale,
      renderedProjection,
    ],
  );
  const structuralSelectionReceipt = useStructuralMaterialSelection({
    documentEpoch: props.documentEpoch,
    enabled: !lasso.active && !lassoHasSelectionGeometry && activePointTalkNodeId === null,
    geometryBasis: structuralGeometryBasis,
    layoutEpoch: activeLayout?.layoutEpoch ?? 0,
    nodeId: navigation.selectedNodeId,
    positioningRef: materialPlaneRef,
    scopeRef: canvasRef,
    source: "structural-selection",
    treeId: tree.id,
    viewportKey: `${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}`,
  });
  const structuralAddressProjection = useMemo(
    () => structuralSelectionReceipt === null
      ? null
      : projectMaterialAddress({
          amount: 0,
          handle: null,
          maximumDepth: 0,
          receipt: structuralSelectionReceipt,
        }),
    [structuralSelectionReceipt],
  );
  const visibleStructuralAddressProjection = nativeOwnsAddress
    ? null
    : structuralAddressProjection;
  const materialAddressOwner = activePointTalkNodeId !== null
    ? "point-talk"
    : lasso.selections.length > 0
    ? "actionable"
    : nativeOwnsAddress
      ? "native"
      : navigation.selectedNodeId === null
        ? "none"
        : "structural";
  const interruptIndexCameraMotion = useCallback(() => {
    const basis = viewport;
    const world = worldRef.current;
    const rendered = readRenderedAnimatedCamera(world, basis);
    const plannedTransform = world?.style.transform ?? "";
    if (rendered !== null && world !== null) {
      // Pointer ownership and its render-edge measurements continue in this
      // event. Freeze the sampled matrix synchronously so they cannot observe
      // the unpainted destination before React commits the same camera.
      world.style.transform = `translate3d(${rendered.x}px, ${rendered.y}px, 0) scale(${rendered.zoom})`;
    }
    clearIndexCameraMotion(world);
    let adopted = false;
    if (rendered !== null) {
      // Hand a person's next gesture the camera they can actually see, not the
      // unpainted destination React already owns during the CSS transition.
      // Lasso snapshots its viewport epoch in this same pointer event, so the
      // sampled camera must commit before pointer ownership continues.
      flushSync(() => {
        setViewport((current) => {
          if (!sameViewportCamera(current, basis)) return current;
          adopted = true;
          return rendered;
        });
      });
    }
    if (!adopted && rendered !== null && world !== null) {
      world.style.transform = plannedTransform;
    }
    return adopted && rendered !== null ? rendered : basis;
  }, [setViewport, viewport]);
  const directManipulationOwnsCamera = useCallback(() => (
    lasso.drawing ||
    stretch.dragging ||
    nodeDragRef.current !== null ||
    viewport.gesture !== null ||
    wheelMotionActive ||
    wheelMotionTimerRef.current !== null
  ), [lasso.drawing, stretch.dragging, viewport.gesture, wheelMotionActive]);
  const revealKeyboardFocusedMaterial = useCallback((nodeId: string, target: HTMLElement) => {
    cancelKeyboardFocusReveal();
    if (
      viewportRenderer ||
      document.visibilityState !== "visible" ||
      !target.matches(":focus-visible") ||
      directManipulationOwnsCamera()
    ) return;

    // A newly focused passage owns the camera even when it already fits. Adopt
    // the pixels currently on screen before testing visibility so an older
    // focus transition cannot finish at its obsolete destination.
    interruptIndexCameraMotion();
    const request = {
      documentEpoch: props.documentEpoch,
      frameId: 0,
      nodeId,
      target,
      treeId: tree.id,
    };
    const frameId = requestAnimationFrame(() => {
      const pending = keyboardFocusRevealRef.current;
      if (pending === null || pending.frameId !== frameId) return;
      keyboardFocusRevealRef.current = null;
      const context = keyboardFocusContextRef.current;
      if (
        pending.documentEpoch !== context.documentEpoch ||
        pending.treeId !== context.tree.id ||
        context.tree.nodes[pending.nodeId] === undefined ||
        !pending.target.isConnected ||
        pending.target.dataset.thoughtTextId !== pending.nodeId ||
        document.activeElement !== pending.target ||
        document.visibilityState !== "visible" ||
        !pending.target.matches(":focus-visible") ||
        directManipulationOwnsCamera()
      ) return;
      const paper = documentRef.current;
      const world = worldRef.current;
      const visual = clientViewport();
      if (paper === null || world === null || visual === undefined) return;
      const targetRect = pending.target.getBoundingClientRect();
      const paperRect = paper.getBoundingClientRect();
      const occluders = [
        shellRef.current?.querySelector<HTMLElement>(".tool-rail") ?? null,
        shellRef.current?.querySelector<HTMLElement>('.material-files[data-open="true"]') ?? null,
      ].flatMap((element) => element === null ? [] : [clientRect(element.getBoundingClientRect())]);
      const visualRect = {
        left: visual.left,
        top: visual.top,
        width: visual.right - visual.left,
        height: visual.bottom - visual.top,
      };
      const attention = projectFocusedMaterialRevealField({
        target: clientRect(targetRect),
        paper: clientRect(paperRect),
        visualViewport: visualRect,
        occluders,
      });
      if (attention === null) return;
      const worldRect = world.getBoundingClientRect();
      const plan = planCanvasViewportForClientRect(
        context.viewport,
        {
          ...clientRect(targetRect),
          fontCssPx: Number.parseFloat(getComputedStyle(pending.target).fontSize),
        },
        visualRect,
        { x: worldRect.left - context.viewport.x, y: worldRect.top - context.viewport.y },
        attention,
      );
      if (plan === null) return;
      if (
        plan.motion === "smooth" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        world.dataset.cameraMotion = "focus";
        world.style.setProperty("--index-camera-duration", `${plan.durationMs}ms`);
        void world.getBoundingClientRect();
      } else {
        clearIndexCameraMotion(world);
      }
      setViewport((current) => sameViewportCamera(current, context.viewport) ? plan.state : current);
    });
    keyboardFocusRevealRef.current = Object.freeze({ ...request, frameId });
  }, [
    cancelKeyboardFocusReveal,
    directManipulationOwnsCamera,
    interruptIndexCameraMotion,
    props.documentEpoch,
    setViewport,
    tree.id,
    viewportRenderer,
  ]);
  const selectNodeDismissingPresentations = useCallback((nodeId: string) => {
    dismissPaperPresentations();
    interruptIndexCameraMotion();
    indexCenterRequestRef.current = null;
    onSelectNode(nodeId);
  }, [dismissPaperPresentations, interruptIndexCameraMotion, onSelectNode]);
  /**
   * A settled tap on a marked Wiki word opens its takeover instead of selecting
   * the passage; it never starts Point and Talk or a passage selection.
   */
  const openWikiTakeoverAt = (
    nodeId: string | null,
    clientX: number,
    clientY: number,
    pointerId: number,
  ): boolean => {
    const dismissing = wikiDismissingPressRef.current;
    wikiDismissingPressRef.current = null;
    if (wikiOccurrences === undefined || nodeId === null || lasso.active) return false;
    const occurrenceId = wikiOccurrences.hitTest(nodeId, clientX, clientY);
    // The second press of a double-click closed this word's takeover; it
    // selects the passage like any press instead of reopening the word.
    if (
      occurrenceId === null ||
      (dismissing?.pointerId === pointerId && dismissing.occurrenceId === occurrenceId) ||
      !wikiOccurrences.openTakeover(occurrenceId)
    ) return false;
    yieldPaperPresentations();
    return true;
  };
  const focusIndexNode = useCallback((nodeId: string) => {
    yieldPaperPresentations();
    interruptIndexCameraMotion();
    indexCenterRequestRef.current = Object.freeze({
      afterLayoutEpoch: layoutEpochRef.current,
      documentEpoch,
      mode: "focus",
      nodeId,
    });
    requestMeasurement();
    focusWorkingNode(nodeId);
  }, [documentEpoch, focusWorkingNode, interruptIndexCameraMotion, yieldPaperPresentations]);
  const restoreIndexNode = useCallback((nodeId: string) => {
    yieldPaperPresentations();
    interruptIndexCameraMotion();
    indexCenterRequestRef.current = Object.freeze({
      afterLayoutEpoch: layoutEpochRef.current,
      documentEpoch,
      mode: "full",
      nodeId,
    });
    requestMeasurement();
    restoreWorkingNode(nodeId);
  }, [documentEpoch, interruptIndexCameraMotion, yieldPaperPresentations, restoreWorkingNode]);
  const selectIndexNode = useCallback((nodeId: string) => {
    yieldPaperPresentations();
    interruptIndexCameraMotion();
    indexCenterRequestRef.current = Object.freeze({
      afterLayoutEpoch: layoutEpochRef.current,
      documentEpoch,
      mode: "full",
      nodeId,
    });
    requestMeasurement();
    onSelectNode(nodeId);
  }, [documentEpoch, interruptIndexCameraMotion, onSelectNode, yieldPaperPresentations]);
  const indexArchive = useMemo<MaterialArchiveActions | undefined>(() => {
    if (props.archive === undefined) return undefined;
    return Object.freeze({
      exportCopy: () => {
        dismissPaperPresentations();
        return props.archive!.exportCopy();
      },
      validateImport: (file: File) => {
        dismissPaperPresentations();
        return props.archive!.validateImport(file);
      },
      replaceImport: (file: File, options: Readonly<{ replaceUnsaved: boolean }>) => {
        dismissPaperPresentations();
        return props.archive!.replaceImport(file, options);
      },
      deploymentUpdate: props.archive.deploymentUpdate,
    });
  }, [dismissPaperPresentations, props.archive]);
  useEffect(() => {
    const removeSelected = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        isImeKeydown(event) ||
        (event.key !== "Delete" && event.key !== "Backspace") ||
        interactionPending ||
        lasso.active ||
        lasso.drawing ||
        navigation.mode !== "full" ||
        navigation.selectedNodeId === null ||
        navigation.selectedNodeId === tree.rootId ||
        isEditableEventTarget(event.target) ||
        hasNativeTextSelection()
      ) return;
      event.preventDefault();
      dismissPaperPresentations();
      onRemoveSelected();
    };
    window.addEventListener("keydown", removeSelected);
    return () => window.removeEventListener("keydown", removeSelected);
  }, [dismissPaperPresentations, interactionPending, lasso.active, lasso.drawing, navigation.mode, navigation.selectedNodeId, onRemoveSelected, tree.rootId]);
  useEffect(() => {
    const undoFromKeyboard = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        isImeKeydown(event) ||
        event.altKey ||
        event.shiftKey ||
        (!event.metaKey && !event.ctrlKey) ||
        event.key.toLowerCase() !== "z" ||
        !canUndo ||
        interactionPending ||
        isEditableEventTarget(event.target) ||
        hasNativeTextSelection()
      ) return;
      event.preventDefault();
      dismissPaperPresentations();
      onUndo();
    };
    window.addEventListener("keydown", undoFromKeyboard);
    return () => window.removeEventListener("keydown", undoFromKeyboard);
  }, [dismissPaperPresentations, canUndo, interactionPending, onUndo]);
  useEffect(() => {
    const redoFromKeyboard = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented || isImeKeydown(event) || event.altKey ||
        (!event.metaKey && !event.ctrlKey) || !canRedo || interactionPending ||
        isEditableEventTarget(event.target) || hasNativeTextSelection()
      ) return;
      const key = event.key.toLowerCase();
      if ((key !== "z" || !event.shiftKey) && key !== "y") return;
      event.preventDefault();
      dismissPaperPresentations();
      onRedo();
    };
    window.addEventListener("keydown", redoFromKeyboard);
    return () => window.removeEventListener("keydown", redoFromKeyboard);
  }, [dismissPaperPresentations, canRedo, interactionPending, onRedo]);
  useLayoutEffect(() => {
    stretchInvalidationRef.current = stretch.layoutInvalidated;
  }, [stretch.layoutInvalidated]);
  useLayoutEffect(() => {
    const projectionElement = splitProjectionRef.current;
    const address = projectionElement?.querySelector<HTMLElement>(".language-split-address-copy");
    const flowRoot = projectionElement?.querySelector<HTMLElement>(".language-split-flow");
    const witness = projectionElement?.querySelector<HTMLElement>(".language-split-witness");
    const moving = projectionElement?.querySelector<HTMLElement>(".language-split-moving");
    const slot = projectionElement?.querySelector<HTMLElement>(".language-split-slot");
    const clearReceipts = () => {
      projectionHandleReceiptRef.current = null;
      projectedLayoutReceiptRef.current = null;
      setProjectedLayoutReceipt(null);
    };
    if (
      projectionElement == null || address == null || flowRoot == null ||
      witness == null || moving == null || slot == null
    ) {
      clearReceipts();
      return;
    }
    const currentHandle = stretch.activeHandle ?? stretch.lastHandle;
    const ownerText = projectionElement.closest<HTMLElement>(".spatial-thought")
      ?.querySelector<HTMLElement>(".spatial-thought__text") ?? null;
    const columnRect = ownerText?.getBoundingClientRect() ?? null;
    const currentSelection = stretchSelectionRef.current;
    const ownerTextStyle = ownerText === null ? null : getComputedStyle(ownerText);
    const canonicalText = currentSelection === null
      ? null
      : props.tree.nodes[currentSelection.nodeId]?.text ?? null;
    if (
      elasticPreviewSource === null || ownerText === null || columnRect === null || currentSelection === null ||
      ownerTextStyle === null || canonicalText === null
    ) {
      clearReceipts();
      return;
    }

    // The witness ends on the fixed partition's last canonical line, so the
    // slot opens on a line boundary and never splits a line. Its hidden tail
    // preserves the original line breaking and centring of that last line.
    const seamLength = Number(projectionElement.dataset.outerSeamLength);
    if (!Number.isSafeInteger(seamLength) || seamLength < 0) {
      clearReceipts();
      return;
    }
    const fixedLength = Math.min(
      currentHandle === "top"
        ? currentSelection.start
        : currentSelection.end + seamLength,
      canonicalText.length,
    );
    // An empty fixed partition is not a failed measurement: the slot opens at
    // the very top and the witness must take no room at all.
    const witnessMeasurement = fixedLength === 0
      ? null
      : measureTextRange(ownerText, canonicalText, {
          start: 0,
          end: fixedLength,
          selectedText: canonicalText.slice(0, fixedLength),
        });
    if (fixedLength > 0 && witnessMeasurement?.ok !== true) {
      clearReceipts();
      return;
    }
    const witnessBottomClient = fixedLength === 0
      ? columnRect.top
      : witnessMeasurement?.ok === true
        ? Math.max(...witnessMeasurement.rects.map((rect) => rect.y + rect.height))
        : columnRect.top;
    const witnessBlockSizeWorld = fixedLength === 0
      ? 0
      : clientDepthToWorld(Math.max(0, witnessBottomClient - columnRect.top), viewport.zoom);
    if (witnessBlockSizeWorld === null) {
      clearReceipts();
      return;
    }

    // A receipt freezes the partition's closed-slot line grid. Hot pointer
    // frames add the current depth with pure arithmetic; measuring an already
    // open slot here would apply the same depth twice after release or resize.
    const previousDepth = projectionElement.style.getPropertyValue("--split-depth");
    projectionElement.style.setProperty("--witness-block-size", `${witnessBlockSizeWorld}px`);
    projectionElement.style.setProperty("--split-depth", "0px");
    const projectionRect = projectionElement.getBoundingClientRect();
    const flowRect = flowRoot.getBoundingClientRect();
    const selectedRange = rangeBoundsAroundContents(address);
    const selectedRects = rangeClientRectsAroundContents(address);
    const naturalProjectedHeightWorld = clientDepthToWorld(flowRect.height, viewport.zoom);
    const sourceHeightWorld = clientDepthToWorld(columnRect.height, viewport.zoom);
    const nextProjectedLayoutReceipt = createProjectedLayoutReceipt({
      basis: {
        addressKey: `${currentSelection.nodeId}:${currentSelection.start}:${currentSelection.end}`,
        documentEpoch: props.documentEpoch,
        layoutEpoch: activeLayout?.layoutEpoch ?? 0,
        nodeId: currentSelection.nodeId,
        partitionKey: selectionPreviewMode === "expand"
          ? `projected-${currentHandle ?? "bottom"}`
          : "selection",
        treeId: tree.id,
        viewportKey: `${viewport.x}:${viewport.y}:${viewport.zoom}`,
      },
      column: {
        left: columnRect.left,
        top: columnRect.top,
        right: columnRect.right,
        bottom: Math.max(columnRect.bottom, flowRect.bottom),
      },
      rects: selectedRects,
      textDirection: ownerTextStyle.direction,
      writingMode: ownerTextStyle.writingMode,
    });
    if (
      nextProjectedLayoutReceipt === null || selectedRange === null ||
      naturalProjectedHeightWorld === null || sourceHeightWorld === null
    ) {
      if (previousDepth.length === 0) projectionElement.style.removeProperty("--split-depth");
      else projectionElement.style.setProperty("--split-depth", previousDepth);
      clearReceipts();
      return;
    }
    const projectedReceipt = Object.freeze({
      receipt: nextProjectedLayoutReceipt,
      sourceReceipt: elasticPreviewSource.layoutReceipt,
    });
    projectedLayoutReceiptRef.current = projectedReceipt;
    setProjectedLayoutReceipt(projectedReceipt);
    const selectedTopClient = selectedRange.top;
    const selectedBottomClient = selectedRange.bottom;
    const selectedTop = clientDepthToWorld(
      Math.max(0, selectedTopClient - projectionRect.top),
      viewport.zoom,
    ) ?? 0;
    const selectedBottom = clientDepthToWorld(
      Math.max(0, selectedBottomClient - projectionRect.top),
      viewport.zoom,
    ) ?? selectedTop;
    projectionHandleReceiptRef.current = Object.freeze({
      selectedTopClient,
      selectedBottomClient,
      selectedTopWorld: selectedTop,
      selectedBottomWorld: selectedBottom,
      naturalProjectedHeightWorld,
      sourceHeightWorld,
    });
  }, [
    activeLayout?.layoutEpoch,
    elasticPreviewSource,
    lasso.selection,
    props.documentEpoch,
    props.tree.nodes,
    selectionPreviewMode,
    stretch.activeHandle,
    stretch.lastHandle,
    tree.id,
    viewport.x,
    viewport.y,
    viewport.zoom,
  ]);
  useLayoutEffect(() => {
    // React owns settled state, while pointer movement owns the live frame.
    // A projected receipt can also remount the controls after a keyboard
    // adjustment. Republish every visible expanded frame after each commit so
    // neither case is left with a zero-depth split or an older SVG projection.
    if (stretch.dragging || visibleAddressMode === "expand") {
      updateElasticPreview(stretchPreviewSignalRef.current);
    }
  });
  useLayoutEffect(() => {
    const projectionElement = splitProjectionRef.current;
    const owner = projectionElement?.closest<HTMLElement>(".spatial-thought");
    // Hot pointer movement publishes disposable DOM geometry through the same
    // pure layout policy. A React layout receipt would invalidate the gesture,
    // so canonical state publication still waits for pointer settlement.
    if (visibleSplitPreviewMode === "expand" && stretch.dragging) return;
    let nextDamage: PresentationDamage | null = null;
    // Layout staging may reflow the hidden split solely to obtain a receipt.
    // Only a paintable visible address may displace surrounding material;
    // otherwise a failed outline would leave an empty lane after its text and
    // controls have already fallen back.
    if (visibleSplitPreviewMode === "expand") {
      if (projectionElement == null || owner == null) return;
      const source = owner.querySelector<HTMLElement>(".spatial-thought__text");
      const slot = projectionElement.querySelector<HTMLElement>(".language-split-slot");
      const receipt = projectionHandleReceiptRef.current;
      if (source === null || slot === null || receipt === null) return;
      const flow = projectLanguageFlow({
        naturalProjectedHeight: receipt.naturalProjectedHeightWorld,
        slotDepth: slot.offsetHeight,
        sourceHeight: source.offsetHeight,
      });
      if (flow === null) return;
      nextDamage = Object.freeze({
        nodeId: lasso.selection?.nodeId ?? "",
        topExtent: flow.topExtent,
        bottomExtent: flow.bottomExtent,
      });
    }
    const frame = requestAnimationFrame(() => {
      if (samePresentationDamage(languagePresentationDamageRef.current, nextDamage)) return;
      languagePresentationDamageRef.current = nextDamage;
      setLanguagePresentationDamage(nextDamage);
      requestMeasurement();
    });
    return () => cancelAnimationFrame(frame);
  }, [
    lasso.selection?.nodeId,
    stretch.amount,
    stretch.activeHandle,
    stretch.dragging,
    stretch.lastHandle,
    visibleSplitPreviewMode,
    viewport.zoom,
  ]);
  const selectedNode =
    navigation.selectedNodeId === null ? null : tree.nodes[navigation.selectedNodeId] ?? null;
  const toolTargetNode = resolveToolTargetNode(navigation, tree);
  const selectedRewriteNodeId = selectedNode !== null && pointTalkEligibleNodeIds.has(selectedNode.id)
    ? selectedNode.id
    : null;
  const admissionVoiceAvailable = props.admissionAnchor !== null &&
    voiceAdmissionIsEnabled() &&
    voiceReadiness.status === "ready";
  const pointTalkVoiceStartable = activePointTalkNodeId !== null &&
    pointTalkPictureHold === "free" &&
    (pointTalkPhase === "eligible" || pointTalkPhase === "ready" || pointTalkPhase === "error");
  const pointTalkVoiceRecording = activePointTalkNodeId !== null && pointTalkPhase === "recording";
  const selectedRewriteAvailable = selectedRewriteNodeId !== null &&
    pointTalkHostNodeId === null &&
    voiceReadiness.status === "ready";
  const voiceAvailable = activePointTalkNodeId !== null
    ? voiceReadiness.status === "ready" && (pointTalkVoiceStartable || pointTalkVoiceRecording)
    : selectedNode !== null
      ? selectedRewriteAvailable
      : admissionVoiceAvailable;
  const admissionVoiceToolAvailable = admissionVoiceAvailable &&
    (props.admission.state.phase === "idle" || props.admission.state.phase === "recording");
  const voiceToolAvailable = voiceToolIsAvailable({
    admissionPhase: props.admission.state.phase,
    pointTalkHosted: pointTalkHostNodeId !== null,
    pointTalkActive: activePointTalkNodeId !== null,
    targetVoiceAvailable: voiceAvailable,
    passageSelected: selectedNode !== null,
    admissionToolAvailable: admissionVoiceToolAvailable,
  });
  const admissionFocusContextRef = useRef({ tree, documentEpoch: props.documentEpoch });
  const admissionFocusFrameRef = useRef<Readonly<{
    basis: AdmissionFocusRestorationBasis;
    frameId: number;
  }> | null>(null);
  const cancelAdmissionFocusRestore = useCallback(() => {
    const pending = admissionFocusFrameRef.current;
    admissionFocusFrameRef.current = null;
    if (pending !== null) cancelAnimationFrame(pending.frameId);
  }, []);
  useLayoutEffect(() => {
    admissionFocusContextRef.current = { tree, documentEpoch: props.documentEpoch };
    const pending = admissionFocusFrameRef.current;
    if (pending === null) return;
    if (!admissionFocusRestorationIsCurrent(
      pending.basis,
      tree,
      props.documentEpoch,
      document.visibilityState === "visible",
    )) cancelAdmissionFocusRestore();
  }, [cancelAdmissionFocusRestore, props.documentEpoch, tree]);
  useEffect(() => {
    const unsubscribe = subscribePageSuspension(cancelAdmissionFocusRestore);
    return () => {
      unsubscribe();
      cancelAdmissionFocusRestore();
    };
  }, [cancelAdmissionFocusRestore]);
  const restoreVoiceToolFocus = useCallback((
    basis: AdmissionFocusRestorationBasis | null,
    focusWasInside: boolean,
  ) => {
    cancelAdmissionFocusRestore();
    if (basis === null) return;
    if (!admissionFocusRestorationIsCurrent(
      basis,
      tree,
      props.documentEpoch,
      document.visibilityState === "visible",
    )) return;
    const voiceTool = shellRef.current?.querySelector<HTMLButtonElement>('[data-tool-id="voice"]');
    if (focusWasInside && voiceTool !== null && voiceTool !== undefined) {
      // The leaving feedback is about to become inert. Move focus in this
      // commit so it follows the live phase instead of falling to the body.
      voiceTool.focus({ preventScroll: true });
      if (document.activeElement === voiceTool) return;
    }
    const frameId = requestAnimationFrame(() => {
      const pending = admissionFocusFrameRef.current;
      if (pending === null || pending.frameId !== frameId) return;
      admissionFocusFrameRef.current = null;
      const context = admissionFocusContextRef.current;
      if (!admissionFocusRestorationIsCurrent(
        pending.basis,
        context.tree,
        context.documentEpoch,
        document.visibilityState === "visible",
      )) return;
      if (documentFocusIsOwned()) return;
      shellRef.current
        ?.querySelector<HTMLButtonElement>('[data-tool-id="voice"]')
        ?.focus({ preventScroll: true });
    });
    admissionFocusFrameRef.current = Object.freeze({ basis, frameId });
  }, [cancelAdmissionFocusRestore, props.documentEpoch, tree]);
  const underBlocked = (nodeId: string) => underBlockReason({
    tree,
    nodeId,
    voiceAdmissionAvailable: admissionVoiceAvailable,
    heldAside: heldAsideRootIds.has(nodeId) || !workingContext.activeNodeIds.has(nodeId),
    interactionBusy: persistenceLoading || props.admission.state.phase !== "idle",
  });
  const startUnder = (nodeId: string) => {
    // The mark is a toggle: while its utterance is armed, tapping it withdraws.
    if (underRecordingNodeId === nodeId) {
      props.admission.cancel();
      return;
    }
    if (underBlocked(nodeId) !== null) return;
    const handle = createUnderAnchor(tree, navigation, nodeId);
    if (!handle.ok || handle.anchor.target !== "child") return;
    dismissPaperPresentations();
    if (lasso.active) lasso.deactivate();
    // The mark may sit on a passage that is only hovered. Selecting it keeps
    // the rule that speaking again appends the next child to the same parent.
    if (navigation.selectedNodeId !== nodeId) props.onSelectNode(nodeId);
    setUnderToken(props.admission.start({
      kind: "child",
      treeId: handle.anchor.treeId,
      baseRevision: handle.anchor.baseRevision,
      parentNodeId: handle.anchor.parentNodeId,
    }));
  };
  const previewBranch = previewBranchEnabled();
  const tools = useMemo(
    () =>
      projectTools({
        previewBranch,
        view: navigation.mode,
          selected:
          toolTargetNode === null
            ? null
            : {
                nodeId: toolTargetNode.id,
                hasChildren: toolTargetNode.children.length > 0,
                isFolded: navigation.foldedNodeIds.has(toolTargetNode.id),
              },
        canUndo,
        interaction: interactionPending ? "pending" : "idle",
      }),
    [canUndo, interactionPending, navigation.foldedNodeIds, navigation.mode, previewBranch, toolTargetNode],
  );
  const toolSurface = useMemo(() => projectToolSurface(tools), [tools]);
  const projectInquiryPayload = useCallback(
    () => projectInquiryContext(
      tree,
      activeWorkingProjection,
      lasso.selections,
    ),
    [activeWorkingProjection, lasso.selections, tree],
  );
  const inquiryOwner = useMemo(
    () => ({ treeId: tree.id, documentEpoch: props.documentEpoch }),
    [props.documentEpoch, tree.id],
  );
  const firstAdmission = isEmptyMaterialDocument(tree);
  const materialGuidance: CanvasMaterialGuidanceState = firstAdmission
    ? { kind: "empty" }
    : navigation.mode === "focus"
      ? { kind: "focus" }
      : {
          kind: "full",
          selected: selectedNode === null
            ? null
            : { folded: navigation.foldedNodeIds.has(selectedNode.id) },
        };
  const selectedLanguageNodeId = stretchSelection?.nodeId ?? null;
  const selectedLanguageIsCurrent = selectedLanguageNodeId !== null &&
    projection.some(({ node }) => node.id === selectedLanguageNodeId);
  let languageGuidance: CanvasLanguageGuidanceState;
  if (lasso.drawing) {
    languageGuidance = { kind: "lasso-drawing" };
  } else if (selectedLanguageIsCurrent) {
    languageGuidance = {
      kind: "selected",
      stretch: transformState.phase === "requesting"
        ? { kind: "pending", amount: transformState.basis?.amount ?? stretch.amount }
        : stretch.dragging
          ? { kind: "dragging", amount: stretch.amount }
          : stretch.amount > 0
            ? { kind: "adjusted", amount: stretch.amount }
            : { kind: "armed", amount: 0 },
    };
  } else if (lasso.active) {
    languageGuidance = { kind: "lasso-ready" };
  } else {
    languageGuidance = { kind: "none" };
  }
  // Parking is shown only against a settled layout: a relayout briefly
  // empties the laid-out set without the passage having left the paper.
  const expansionGuidance: CanvasTurnGuidanceState =
    transformState.phase === "requesting" && transformState.parked && activeLayout !== null
      ? { kind: "parked" }
      : { kind: "none" };
  const rewriteGuidance: CanvasTurnGuidanceState =
    releaseParkedPointTalk !== null && activeLayout !== null
      ? { kind: "parked" }
      : { kind: "none" };
  const guidance = localizeCanvasGuidance(
    projectCanvasGuidance({
      branchPending: props.branchStatus === "pending",
      admission: props.admission.state,
      camera: !lasso.active && canvasMode === "pan"
        ? { kind: "pan", zoom: viewport.zoom }
        : { kind: "none" },
      expansion: expansionGuidance,
      rewrite: rewriteGuidance,
      outcome: outcomeLine.current,
      language: languageGuidance,
      material: materialGuidance,
      deploymentChanged: props.archive?.deploymentUpdate?.canReload === true &&
        outcomePresentationAvailable && !interactionPending && !pointTalkPresented &&
        !inquiryHeld && !editingHeld && pointTalkPictureHold !== "paid",
    }),
    canvasPreferences.preferences.language,
  );
  // An outcome counts as shown only while the line says it on a paper the
  // person can see; only then may their next action retire it.
  const shownOutcome = outcomeLine.current !== null && outcomePresentationAvailable &&
      guidance.id === outcomeGuidanceId(outcomeLine.current)
    ? outcomeLine.current
    : null;
  useOutcomeAcknowledgement(shownOutcome, outcomeLine.acknowledge);
  useEffect(() => {
    lastOutcomeIdRef.current = outcomeLine.lastId;
  });
  const parkedRelease = guidance.id === "expansion-parked"
    ? discardParkedExpansion
    : guidance.id === "text-swap-parked"
      ? releaseParkedPointTalk
      : null;
  const lassoSelectedNodeIds = useMemo(
    () => new Set(lasso.selections.map((selection) => selection.nodeId)),
    [lasso.selections],
  );

  useEffect(() => {
    if (!viewportRenderer) return;
    let active = true;
    void import("./viewport-research-runtime").then((runtime) => {
      if (active) setViewportResearchRuntime(runtime);
    }).catch(() => {
      const canvas = canvasRef.current;
      if (active && canvas !== null) failViewportCandidate(canvas, "runtime-unavailable");
    });
    return () => {
      active = false;
    };
  }, [failViewportCandidate, viewportRenderer]);

  useLayoutEffect(() => {
    if (!viewportRenderer) {
      typographyAuthorityRef.current?.destroy();
      typographyAuthorityRef.current = null;
      return;
    }
    if (viewportResearchRuntime === null) return;
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const authority = new viewportResearchRuntime.TypographyHeightAuthority({
      container: canvas,
      context: {
        dir: readWritingDirection(canvas),
        documentEpoch: props.documentEpoch,
        grammarEpoch: 1,
        locale: props.locale,
        styleEpoch: 0,
      },
      document,
      onInvalidated: () => requestMeasurement(),
    });
    typographyAuthorityRef.current = authority;
    requestMeasurement();
    return () => {
      if (typographyAuthorityRef.current === authority) {
        typographyAuthorityRef.current = null;
      }
      authority.destroy();
    };
  }, [props.documentEpoch, props.locale, viewportRenderer, viewportResearchRuntime]);

  useLayoutEffect(() => {
    if (!viewportRenderer || viewportResearchRuntime === null) return;
    const canvas = canvasRef.current;
    const authority = typographyAuthorityRef.current;
    if (canvas === null || authority === null || projection.length === 0) return;
    canvas.removeAttribute("data-layout-ready");
    if (revealedDocumentEpochRef.current !== props.documentEpoch) {
      canvas.removeAttribute("data-layout-revealed");
    }
    if (presentationDamage !== null) {
      failViewportCandidate(canvas, "presentation-damage");
      return;
    }
    if (!initialPerformanceMarksRef.current.canvasCommitted) {
      initialPerformanceMarksRef.current.canvasCommitted = true;
      markPerformance("matter:performance:initial-canvas-committed");
    }
    const style = getComputedStyle(canvas);
    const columnWidth = readRequiredCssPixels(style, "--matter-column-width");
    const columnGap = readRequiredCssPixels(style, "--matter-column-gap");
    const siblingGap = readRequiredCssPixels(style, "--matter-sibling-gap");
    if (columnWidth === null || columnGap === null || siblingGap === null) {
      failViewportCandidate(canvas, "layout-grammar-missing");
      return;
    }
    const direction = readWritingDirection(canvas);
    authority.setContext({
      dir: direction,
      documentEpoch: props.documentEpoch,
      grammarEpoch: 1,
      locale: props.locale,
      styleEpoch: measureRevision,
    });
    // The typography ledger measures text alone, so a passage that carries a
    // picture would be published too short. Fail closed until it learns the box.
    if (projection.some((item) => item.node.image !== undefined)) {
      failViewportCandidate(canvas, "picture-unsupported");
      return;
    }
    const token = authority.begin(publicationKey);
    if (token === null) {
      failViewportCandidate(canvas, "typography-not-ready");
      return;
    }
    if (!initialPerformanceMarksRef.current.heightReadStarted) {
      initialPerformanceMarksRef.current.heightReadStarted = true;
      markPerformance("matter:performance:height-read-start");
    }
    let snapshot;
    try {
      snapshot = authority.measure({
        batchSize: props.performanceViewport?.batchSize ?? 32,
        items: projection.map((item) => Object.freeze({
          columnWidthPx: columnWidth,
          dir: direction,
          locale: props.locale,
          nodeId: item.node.id,
          root: item.parentId === null,
          text: item.node.text,
        })),
        token,
      });
    } catch {
      failViewportCandidate(canvas, "typography-rejected");
      return;
    }
    if (snapshot === null || !authority.isCurrent(snapshot.basis)) {
      failViewportCandidate(canvas, "typography-stale");
      return;
    }
    if (!initialPerformanceMarksRef.current.heightReadComplete) {
      initialPerformanceMarksRef.current.heightReadComplete = true;
      markPerformance("matter:performance:height-read-complete");
    }
    if (!initialPerformanceMarksRef.current.pureLayoutStarted) {
      initialPerformanceMarksRef.current.pureLayoutStarted = true;
      markPerformance("matter:performance:pure-layout-start");
    }
    const result = viewportResearchRuntime.publishCompleteLayout({
      expectedBasis: snapshot.basis,
      layout: {
        columnGap,
        columnWidth,
        layoutEpoch: layoutEpochRef.current + 1,
        origin: { x: 0, y: 0 },
        siblingGap,
      },
      projection,
      snapshot,
    });
    if (!initialPerformanceMarksRef.current.pureLayoutComplete) {
      initialPerformanceMarksRef.current.pureLayoutComplete = true;
      markPerformance("matter:performance:pure-layout-complete");
    }
    if (!result.ok || !authority.isCurrent(result.publication.basis)) {
      failViewportCandidate(canvas, result.ok ? "layout-stale" : "layout-rejected");
      return;
    }
    delete canvas.dataset.viewportRendererError;
    layoutEpochRef.current = result.publication.layout.layoutEpoch;
    setPublished({
      baseLayout: result.publication.layout,
      heightBasis: result.publication.basis,
      key: publicationKey,
      layout: result.publication.layout,
      nodeIds: result.publication.nodeIds,
    });
  }, [
    failViewportCandidate,
    markPerformance,
    measureRevision,
    presentationDamage,
    projection,
    publicationKey,
    props.documentEpoch,
    props.locale,
    props.performanceViewport?.batchSize,
    viewportRenderer,
    viewportResearchRuntime,
  ]);

  useEffect(() => {
    let mounted = true;
    let remeasureFrame: number | null = null;
    const remeasure = () => {
      remeasureFrame = null;
      if (!mounted) return;
      measuredLayoutCacheRef.current.clear();
      measuredHeightCacheRef.current.clear();
      requestMeasurement();
    };
    const scheduleRemeasure = () => {
      if (mounted && remeasureFrame === null) remeasureFrame = requestAnimationFrame(remeasure);
    };
    const remeasureAfterPageRestore = (event: PageTransitionEvent) => {
      if (event.persisted) scheduleRemeasure();
    };
    const remeasureForMaterialFont = (event: Event) => {
      const canvas = canvasRef.current;
      const materialFonts = canvas === null
        ? []
        : Array.from(canvas.querySelectorAll<HTMLElement>(
            `${ACTIVE_LAYOUT_NODE_SELECTOR} > [data-thought-text-id]`,
          )).map((root) => getComputedStyle(root).fontFamily);
      if (fontLoadAffectsMaterialGeometry(
        fontFamiliesFromLoadingEvent(event),
        materialFonts,
      )) scheduleRemeasure();
    };
    const fonts = document.fonts;
    window.addEventListener("resize", scheduleRemeasure);
    window.addEventListener("pageshow", remeasureAfterPageRestore);
    fonts?.addEventListener?.("loadingdone", remeasureForMaterialFont);
    fonts?.addEventListener?.("loadingerror", remeasureForMaterialFont);
    if (fonts?.status === "loading") void fonts.ready.then(scheduleRemeasure);
    return () => {
      mounted = false;
      if (remeasureFrame !== null) cancelAnimationFrame(remeasureFrame);
      window.removeEventListener("resize", scheduleRemeasure);
      window.removeEventListener("pageshow", remeasureAfterPageRestore);
      fonts?.removeEventListener?.("loadingdone", remeasureForMaterialFont);
      fonts?.removeEventListener?.("loadingerror", remeasureForMaterialFont);
    };
  }, []);

  useLayoutEffect(() => {
    if (viewportRenderer) return;
    const canvas = canvasRef.current;
    if (canvas === null || projection.length === 0) {
      setPublished(null);
      return;
    }
    if (revealedDocumentEpochRef.current !== props.documentEpoch) {
      canvas.removeAttribute("data-layout-revealed");
    }
    // A new material projection is not ready until the current geometry has
    // reached the DOM. This stays imperative because React has already
    // committed these 2,000 material nodes once for measurement.
    canvas.removeAttribute("data-layout-ready");

    if (!initialPerformanceMarksRef.current.canvasCommitted) {
      initialPerformanceMarksRef.current.canvasCommitted = true;
      markPerformance("matter:performance:initial-canvas-committed");
    }

    const cachedMetrics = measuredLayoutMetricsRef.current;
    const metrics = cachedMetrics?.canvas === canvas &&
      cachedMetrics.measureRevision === measureRevision
      ? cachedMetrics
      : (() => {
          const style = getComputedStyle(canvas);
          const measured = Object.freeze({
            canvas,
            columnWidth: readCssPixels(style, "--matter-column-width", 300),
            columnGap: readCssPixels(style, "--matter-column-gap", 72),
            measureRevision,
            siblingGap: readCssPixels(style, "--matter-sibling-gap", 28),
          });
          measuredLayoutMetricsRef.current = measured;
          return measured;
        })();
    const { columnWidth, columnGap, siblingGap } = metrics;
    const elements = canvas.querySelectorAll<HTMLElement>(ACTIVE_LAYOUT_NODE_SELECTOR);
    if (elements.length !== projection.length) return;
    for (let index = 0; index < projection.length; index += 1) {
      if (elements[index]?.dataset.layoutNodeId !== projection[index]?.node.id) return;
    }
    const layoutCacheKey = presentationDamage === null
      ? `${layoutDocumentKey}:${columnWidth}:${columnGap}:${siblingGap}`
      : null;
    const cachedLayout = layoutCacheKey === null
      ? undefined
      : measuredLayoutCacheRef.current.get(layoutCacheKey);
    if (cachedLayout !== undefined) {
      // Reuse only immutable pure geometry; every publication still receives
      // a fresh epoch, and resize/font invalidation clears this bounded cache.
      retainBoundedCache(measuredLayoutCacheRef.current, layoutCacheKey!, cachedLayout);
      const layout = Object.freeze({
        ...cachedLayout,
        layoutEpoch: layoutEpochRef.current + 1,
      });
      if (!publishCanvasGeometry(canvas, elements, layout)) return;
      layoutEpochRef.current = layout.layoutEpoch;
      setPublished({ baseLayout: layout, key: publicationKey, layout });
      return;
    }
    const baseNodes: LayoutNode[] = [];
    const admissionNodes: LayoutNode[] | null = admissionPresentationDamage === null
      ? null
      : [];
    const previousHeightBasis = measuredHeightCacheBasisRef.current;
    const nextHeightBasis = Object.freeze({
      documentEpoch: props.documentEpoch,
      locale: props.locale,
      tree,
    });
    reconcileMaterialHeightCache(
      measuredHeightCacheRef.current,
      previousHeightBasis,
      nextHeightBasis,
    );
    measuredHeightCacheBasisRef.current = nextHeightBasis;
    if (!initialPerformanceMarksRef.current.heightReadStarted) {
      initialPerformanceMarksRef.current.heightReadStarted = true;
      markPerformance("matter:performance:height-read-start");
    }
    for (let index = 0; index < projection.length; index += 1) {
      const item = projection[index];
      if (item === undefined) return;
      const element = elements[index];
      const root = item.parentId === null;
      const cachedHeight = measuredHeightCacheRef.current.get(item.node.id);
      const subject = {
        columnWidth,
        picture: pictureLayoutKey(item.node.image),
        root,
        text: item.node.text,
      } satisfies MaterialHeightSubject;
      const heightCacheHit = materialHeightIsReusable(cachedHeight, subject);
      // Viewport transforms must never leak camera scale into world geometry.
      // `offsetHeight` is the untransformed CSS box height; bounding rects are
      // screen-space and would apply zoom once here and again on publication.
      const height = heightCacheHit ? cachedHeight.height : element?.offsetHeight ?? 0;
      if (!Number.isFinite(height) || height <= 0) {
        // A cold page can reach layout before type metrics settle. Retry a
        // bounded pair of frames; an unbounded zero-height loop would compete
        // with real browser resize/font invalidation forever.
        const retry = measurementRetryRef.current;
        if (retry.key !== publicationKey) {
          if (retry.frame !== null) cancelAnimationFrame(retry.frame);
          retry.key = publicationKey;
          retry.attempts = 0;
          retry.frame = null;
        }
        if (retry.attempts < 2 && retry.frame === null) {
          retry.attempts += 1;
          retry.frame = requestAnimationFrame(() => {
            retry.frame = requestAnimationFrame(() => {
              retry.frame = null;
              requestMeasurement();
            });
          });
        }
        return;
      }
      if (!heightCacheHit) {
        retainMaterialHeight(measuredHeightCacheRef.current, item.node.id, Object.freeze({
          ...subject,
          height,
        }));
      }
      const baseNode = {
        id: item.node.id,
        parentId: item.parentId,
        depth: item.depth,
        size: { width: columnWidth, height },
      } satisfies LayoutNode;
      baseNodes.push(baseNode);
      admissionNodes?.push(admissionPresentationDamage?.nodeId === item.node.id
        ? {
            ...baseNode,
            presentation: {
              topExtent: admissionPresentationDamage.topExtent,
              bottomExtent: admissionPresentationDamage.bottomExtent,
            },
          }
        : baseNode);
    }
    if (!initialPerformanceMarksRef.current.heightReadComplete) {
      initialPerformanceMarksRef.current.heightReadComplete = true;
      markPerformance("matter:performance:height-read-complete");
    }

    if (!initialPerformanceMarksRef.current.pureLayoutStarted) {
      initialPerformanceMarksRef.current.pureLayoutStarted = true;
      markPerformance("matter:performance:pure-layout-start");
    }
    const baseResult = layoutColumnarTree({
      nodes: baseNodes,
      origin: { x: 0, y: 0 },
      layoutEpoch: layoutEpochRef.current + 1,
      columnWidth,
      columnGap,
      siblingGap,
    });
    const displayResult = admissionNodes === null
      ? baseResult
      : layoutColumnarTree({
          nodes: admissionNodes,
          origin: { x: 0, y: 0 },
          layoutEpoch: layoutEpochRef.current + 1,
          columnWidth,
          columnGap,
          siblingGap,
        });
    if (!initialPerformanceMarksRef.current.pureLayoutComplete) {
      initialPerformanceMarksRef.current.pureLayoutComplete = true;
      markPerformance("matter:performance:pure-layout-complete");
    }
    if (!baseResult.ok || !displayResult.ok) return;
    const baseLayout = baseResult.layout;
    const layout = admissionPresentationDamage === null && languagePresentationDamage !== null
      ? projectVerticalPresentationBand(baseLayout, languagePresentationDamage)
      : displayResult.layout;
    if (layout === null) return;
    const retry = measurementRetryRef.current;
    if (retry.frame !== null) cancelAnimationFrame(retry.frame);
    retry.key = publicationKey;
    retry.attempts = 0;
    retry.frame = null;
    if (layoutCacheKey !== null) {
      retainBoundedCache(measuredLayoutCacheRef.current, layoutCacheKey, baseLayout);
    }
    if (!publishCanvasGeometry(canvas, elements, layout)) return;
    layoutEpochRef.current = layout.layoutEpoch;
    if (!initialPerformanceMarksRef.current.geometryPublished) {
      initialPerformanceMarksRef.current.geometryPublished = true;
      markPerformance("matter:performance:geometry-dom-published");
    }
    setPublished({ baseLayout, key: publicationKey, layout });
  }, [admissionPresentationDamage, languagePresentationDamage, layoutDocumentKey, markPerformance, measureRevision, presentationDamage, projection, props.documentEpoch, props.locale, publicationKey, tree, viewportRenderer]);

  useLayoutEffect(() => {
    if (!viewportRenderer || viewportResearchRuntime === null) return;
    const paper = documentRef.current;
    const world = worldRef.current;
    const canvas = canvasRef.current;
    if (completePublication === null || paper === null || world === null || canvas === null) {
      setViewportWindow(null);
      setViewportGeometryAcknowledgement(null);
      return;
    }
    const renderedCamera = readRenderedViewportCamera(world);
    if (renderedCamera === null) {
      failViewportCandidate(canvas, "camera-invalid");
      return;
    }
    const paperRect = paper.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    const completeIds = new Set(completePublication.nodeIds ?? []);
    const pinLeases: Array<Readonly<{
      documentEpoch: number;
      ids: readonly string[];
      layoutEpoch: number;
      ownerId: string;
    }>> = [];
    const addPinLease = (ownerId: string, nodeId: string | null) => {
      if (nodeId === null || !completeIds.has(nodeId)) return;
      pinLeases.push(Object.freeze({
        documentEpoch: props.documentEpoch,
        ids: Object.freeze([nodeId]),
        layoutEpoch: completePublication.layout.layoutEpoch,
        ownerId,
      }));
    };
    addPinLease("navigation:selected", navigation.selectedNodeId);
    addPinLease("navigation:focus", navigation.mode === "focus" ? navigation.focusNodeId : null);
    addPinLease("camera:index-target", indexCenterRequestRef.current?.nodeId ?? null);
    const activeNodeId = document.activeElement instanceof Element
      ? document.activeElement.closest<HTMLElement>("[data-thought-id]")?.dataset.thoughtId ?? null
      : null;
    addPinLease("dom:active-focus", activeNodeId);
    const result = viewportResearchRuntime.projectSpatialViewport({
      cameraZoom: renderedCamera.zoom,
      completePreorderNodeIds: completePublication.nodeIds ?? [],
      expectedBasis: {
        documentEpoch: props.documentEpoch,
        layoutEpoch: completePublication.layout.layoutEpoch,
      },
      layout: completePublication.layout,
      pinLeases,
      screenPaperViewport: {
        x: paperRect.left + paper.clientLeft - canvasRect.left,
        y: paperRect.top + paper.clientTop - canvasRect.top,
        width: paper.clientWidth,
        height: paper.clientHeight,
      },
    });
    if (!result.ok) {
      failViewportCandidate(canvas, "window-rejected");
      return;
    }
    setViewportWindow((current) => {
      if (
        current?.basis.documentEpoch === props.documentEpoch &&
        current.basis.completePublication === completePublication &&
        current.basis.projection === projection &&
        sameRenderedViewportCamera(current.basis.renderedCamera, renderedCamera) &&
        sameOrderedIds(current.nodeIds, result.projection.nodeIds)
      ) return current;
      viewportWindowEpochRef.current += 1;
      return Object.freeze({
        basis: Object.freeze({
          completePublication,
          documentEpoch: props.documentEpoch,
          projection,
          renderedCamera,
          windowEpoch: viewportWindowEpochRef.current,
        }),
        nodeIds: result.projection.nodeIds,
      });
    });
  }, [
    completePublication,
    failViewportCandidate,
    navigation.focusNodeId,
    navigation.mode,
    navigation.selectedNodeId,
    projection,
    props.documentEpoch,
    viewport.x,
    viewport.y,
    viewport.zoom,
    viewportRenderer,
    viewportResearchRuntime,
  ]);

  useLayoutEffect(() => {
    if (!viewportRenderer) return;
    const canvas = canvasRef.current;
    const world = worldRef.current;
    const authority = typographyAuthorityRef.current;
    if (
      canvas === null || world === null || authority === null || completePublication === null ||
      completePublication.heightBasis === undefined || completePublication.nodeIds === undefined ||
      viewportWindow === null || !viewportWindowIsCurrent
    ) {
      canvas?.removeAttribute("data-layout-ready");
      setViewportGeometryAcknowledgement(null);
      return;
    }
    canvas.removeAttribute("data-layout-ready");
    const elements = canvas.querySelectorAll<HTMLElement>(ACTIVE_LAYOUT_NODE_SELECTOR);
    const cameraBeforeWrite = readRenderedViewportCamera(world);
    if (
      cameraBeforeWrite === null ||
      !sameRenderedViewportCamera(cameraBeforeWrite, viewportWindow.basis.renderedCamera) ||
      !authority.isCurrent(completePublication.heightBasis) ||
      !publishViewportCanvasGeometry(
        canvas,
        elements,
        completePublication.layout,
        viewportWindow.nodeIds,
      ) ||
      !authority.isCurrent(completePublication.heightBasis) ||
      !sameRenderedViewportCamera(
        readRenderedViewportCamera(world),
        viewportWindow.basis.renderedCamera,
      )
    ) {
      failViewportCandidate(canvas, "window-geometry-rejected");
      return;
    }
    delete canvas.dataset.viewportRendererError;
    canvas.dataset.completeLayoutNodeCount = String(completePublication.nodeIds.length);
    canvas.dataset.viewportNodeCount = String(viewportWindow.nodeIds.length);
    canvas.dataset.viewportWindowEpoch = String(viewportWindow.basis.windowEpoch);
    setViewportGeometryAcknowledgement((current) =>
      current?.basis === viewportWindow.basis && current.nodeIds === viewportWindow.nodeIds
        ? current
        : Object.freeze({ basis: viewportWindow.basis, nodeIds: viewportWindow.nodeIds }),
    );
    if (!initialPerformanceMarksRef.current.geometryPublished) {
      initialPerformanceMarksRef.current.geometryPublished = true;
      markPerformance("matter:performance:geometry-dom-published");
    }
  }, [
    completePublication,
    failViewportCandidate,
    markPerformance,
    renderedProjection,
    viewportRenderer,
    viewportWindow,
    viewportWindowIsCurrent,
  ]);

  useLayoutEffect(() => {
    if (activeLayout === null) return;
    canvasRef.current?.setAttribute("data-layout-ready", "true");
    canvasRef.current?.setAttribute("data-layout-revealed", "true");
    revealedDocumentEpochRef.current = props.documentEpoch;
    if (!props.performanceMarking || initialPerformanceMarksRef.current.published) return;
    initialPerformanceMarksRef.current.published = true;
    markPerformance("matter:performance:published-canvas-commit");
  }, [activeLayout, markPerformance, props.documentEpoch, props.performanceMarking]);

  useEffect(() => () => {
    const retry = measurementRetryRef.current;
    if (retry.frame !== null) cancelAnimationFrame(retry.frame);
    if (wheelMotionTimerRef.current !== null) window.clearTimeout(wheelMotionTimerRef.current);
  }, [props.documentEpoch]);

  const worldStyle = {
    transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.zoom})`,
  } as CSSProperties;
  const nodeActionsEnabled = activeLayout !== null &&
    canvasMode === "material" &&
    !persistenceLoading &&
    (!admissionCapturePending || underOwnsCapture) &&
    !lasso.active &&
    !lasso.drawing &&
    !stretch.dragging &&
    stretch.amount === 0 &&
    transformState.phase === "idle" &&
    pointTalkHostNodeId === null &&
    !wikiTakeoverOpen &&
    !wheelMotionActive &&
    viewport.gesture?.dragging !== true;

  const updateViewport = useCallback((event: Parameters<typeof reduceCanvasViewport>[1]) => {
    indexCenterRequestRef.current = null;
    interruptIndexCameraMotion();
    setViewport((current) => {
      const result = reduceCanvasViewport(current, event);
      return result.ok ? result.state : current;
    });
  }, [interruptIndexCameraMotion, setViewport]);

  const cancelLassoPointer = lasso.pointerCancel;
  const cancelLassoStroke = lasso.cancelActiveStroke;
  const cancelCanvasPointerOwnership = useCallback(() => {
    pointerArbiter.reset();
    settleTouchFounderEffects(false);
    const touchPointerIds = Array.from(canvasTouchContactsRef.current.keys());
    canvasTouchContactsRef.current.clear();
    multiTouchNavigationRef.current = false;
    const shell = shellRef.current;
    for (const pointerId of touchPointerIds) {
      cancelLassoPointer(pointerId);
      if (shell?.hasPointerCapture(pointerId)) shell.releasePointerCapture(pointerId);
    }
    const lassoPointerId = cancelLassoStroke();
    if (lassoPointerId !== null && shell?.hasPointerCapture(lassoPointerId)) {
      shell.releasePointerCapture(lassoPointerId);
    }
    lassoClickOriginNodeRef.current = null;
    pointerOriginNodeRef.current = null;
    cancelNodeDragOwnership();
    updateViewport({ type: "gesture-cancel" });
  }, [
    cancelLassoPointer,
    cancelLassoStroke,
    cancelNodeDragOwnership,
    pointerArbiter,
    settleTouchFounderEffects,
    updateViewport,
  ]);

  // A pen that lands anywhere just after a palm revokes it: the palm's lasso
  // stroke restores its prior selection, its pan returns the camera to where it
  // began, and its node drag and tap never settle.
  const revokeTouchesForPen = useCallback((pointerIds: readonly number[]) => {
    // The palm never committed, so nothing it would have dismissed is lost.
    settleTouchFounderEffects(false);
    const shell = shellRef.current;
    for (const pointerId of pointerIds) {
      canvasTouchContactsRef.current.delete(pointerId);
      if (cancelLassoPointer(pointerId)) lassoClickOriginNodeRef.current = null;
      if (nodeDragRef.current?.pointerId === pointerId) cancelNodeDragOwnership();
      updateViewport({ type: "pointer-revert", pointerId });
      if (shell?.hasPointerCapture(pointerId)) shell.releasePointerCapture(pointerId);
    }
    multiTouchNavigationRef.current = false;
    pointerOriginNodeRef.current = null;
  }, [cancelLassoPointer, cancelNodeDragOwnership, settleTouchFounderEffects, updateViewport]);

  // The window listeners below live as long as the paper. They reach the
  // current owners through refs, so a render or a camera change never
  // detaches and re-attaches them mid-gesture.
  const revokeTouchesForPenRef = useRef(revokeTouchesForPen);
  const cancelCanvasPointerOwnershipRef = useRef(cancelCanvasPointerOwnership);
  useLayoutEffect(() => {
    revokeTouchesForPenRef.current = revokeTouchesForPen;
    cancelCanvasPointerOwnershipRef.current = cancelCanvasPointerOwnership;
  });

  useEffect(() => {
    // Capture phase: a control that stops propagation must not strand a pen
    // "in contact" or a canvas owner. The arbiter keeps an ended pointer's
    // disposition until the next contact, so the canvas handlers that run
    // after this still recognise it.
    const noteDown = (event: PointerEvent) => {
      // Seen before the takeover's own capture listener dismisses it.
      const takeover = wikiOccurrences?.getSnapshot().find((view) => view.takeover);
      wikiDismissingPressRef.current = takeover === undefined
        ? null
        : Object.freeze({ pointerId: event.pointerId, occurrenceId: takeover.id });
      const revoked = pointerArbiter.notePointerDown(arbitratedPointer(event));
      if (revoked.length > 0) revokeTouchesForPenRef.current(revoked);
    };
    const noteMove = (event: PointerEvent) => pointerArbiter.notePointerMove(arbitratedPointer(event));
    const noteEnd = (event: PointerEvent) => pointerArbiter.notePointerEnd(arbitratedPointer(event));
    window.addEventListener("pointerdown", noteDown, true);
    window.addEventListener("pointermove", noteMove, true);
    window.addEventListener("pointerup", noteEnd, true);
    window.addEventListener("pointercancel", noteEnd, true);
    return () => {
      window.removeEventListener("pointerdown", noteDown, true);
      window.removeEventListener("pointermove", noteMove, true);
      window.removeEventListener("pointerup", noteEnd, true);
      window.removeEventListener("pointercancel", noteEnd, true);
    };
  }, [pointerArbiter, wikiOccurrences]);

  useEffect(() => {
    const cancelOwnership = () => cancelCanvasPointerOwnershipRef.current();
    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") cancelOwnership();
    };
    window.addEventListener("blur", cancelOwnership);
    window.addEventListener("pagehide", cancelOwnership);
    window.addEventListener("orientationchange", cancelOwnership);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.screen.orientation?.addEventListener?.("change", cancelOwnership);
    return () => {
      window.removeEventListener("blur", cancelOwnership);
      window.removeEventListener("pagehide", cancelOwnership);
      window.removeEventListener("orientationchange", cancelOwnership);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.screen.orientation?.removeEventListener?.("change", cancelOwnership);
    };
  }, []);

  const cancelViewportGesture = () => {
    // A tool transfer ends the old camera owner and its browser capture as one
    // boundary; later events from that pointer cannot enter the new tool.
    const gesture = viewport.gesture;
    if (gesture === null) return;
    if (gesture.kind === "pinch") {
      cancelCanvasPointerOwnership();
      return;
    }
    const pointerId = gesture.pointerId;
    pointerOriginNodeRef.current = null;
    updateViewport({ type: "pointer-cancel", pointerId });
    const shell = shellRef.current;
    if (shell?.hasPointerCapture(pointerId)) shell.releasePointerCapture(pointerId);
  };

  useEffect(() => {
    const shell = shellRef.current;
    if (shell === null) return;
    const handleWheel = (event: WheelEvent) => {
      cancelKeyboardFocusReveal();
      if ((event.target as HTMLElement).closest("[data-canvas-interactive]")) return;
      if (lasso.active) {
        event.preventDefault();
        return;
      }
      if (canvasMode !== "pan") return;
      event.preventDefault();
      const materialPlane = materialPlaneRef.current;
      if (materialPlane === null) return;
      const materialPlaneRect = materialPlane.getBoundingClientRect();
      // Wheel navigation has no persistent gesture state, so give atmosphere
      // one short pulse and let repeated events extend it without polling.
      indexCenterRequestRef.current = null;
      interruptIndexCameraMotion();
      setWheelMotionActive(true);
      if (wheelMotionTimerRef.current !== null) window.clearTimeout(wheelMotionTimerRef.current);
      wheelMotionTimerRef.current = window.setTimeout(() => {
        wheelMotionTimerRef.current = null;
        setWheelMotionActive(false);
      }, 180);
      setViewport((current) => {
        const result = reduceCanvasViewport(current, {
          type: "wheel",
          // The narrow drawer translates material without mutating its camera.
          // Sample the translated render plane so pointer-centred zoom remains
          // anchored to the material people can actually see.
          surfaceX: event.clientX - materialPlaneRect.left,
          surfaceY: event.clientY - materialPlaneRect.top,
          deltaX: event.deltaX,
          deltaY: event.deltaY,
          deltaMode: normalizeDeltaMode(event.deltaMode),
          ctrlKey: event.ctrlKey || event.metaKey,
        });
        return result.ok ? result.state : current;
      });
    };
    // React delegates wheel passively in current browsers. Matter owns the
    // field gesture, so this boundary must be explicitly non-passive.
    shell.addEventListener("wheel", handleWheel, { passive: false });
    return () => shell.removeEventListener("wheel", handleWheel);
  }, [cancelKeyboardFocusReveal, canvasMode, interruptIndexCameraMotion, lasso.active, setViewport, setWheelMotionActive]);

  // One stable status object per pending turn keeps memoized rows from
  // re-rendering on every paper render while a request is outstanding.
  const transformStatusNodeId = transformState.phase === "idle"
    ? null
    : transformState.basis?.selection.nodeId ?? null;
  const transformStatusPhase = transformState.phase;
  const transformStatus = useMemo(
    () => transformStatusNodeId === null || transformStatusPhase === "idle"
      ? null
      : Object.freeze({
          nodeId: transformStatusNodeId,
          phase: transformStatusPhase,
          text: stretchStatusText(props.locale),
          announce: !lassoHasSelectionGeometry,
        }),
    [lassoHasSelectionGeometry, props.locale, transformStatusNodeId, transformStatusPhase],
  );

  return (
    <main
      className="matter-shell"
      lang={props.locale}
      data-canvas-theme={canvasPreferences.resolvedAppearance}
      data-dragging={viewport.gesture?.dragging || undefined}
      data-canvas-mode={lasso.active ? "lasso" : canvasMode}
      data-interaction-pending={interactionPending || undefined}
      data-lasso-mode={lasso.active || undefined}
      data-material-presentation={materialPresentationAvailable ? "available" : "occluded"}
      data-material-address-owner={materialAddressOwner}
      data-native-address-ready={nativeAddressProjection !== null || undefined}
      data-structural-address-ready={visibleStructuralAddressProjection !== null || undefined}
      data-point-talk-node-id={activePointTalkNodeId ?? undefined}
      data-stretching={stretch.dragging || undefined}
      data-transform-phase={transformState.phase === "idle" ? undefined : transformState.phase}
      data-tree-revision={tree.revision}
      data-view={navigation.mode}
      data-viewport-x={viewport.x}
      data-viewport-y={viewport.y}
      data-viewport-zoom={viewport.zoom}
      ref={shellRef}
      style={PRESENCE_EXIT_STYLE}
      onClickCapture={(event) => {
        const clickPointerId = (event.nativeEvent as Partial<PointerEvent>).pointerId;
        if (
          clickPointerId !== undefined &&
          pointerArbiter.consumeRejectedClick(clickPointerId, event.timeStamp)
        ) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (!suppressClickRef.current) return;
        suppressClickRef.current = false;
        if ((event.target as HTMLElement).closest("[data-canvas-interactive]")) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      onLostPointerCapture={(event) => {
        if (pointerArbiter.isRejected(event.pointerId)) return;
        const trackedTouch = canvasTouchContactsRef.current.has(event.pointerId);
        if (trackedTouch) canvasTouchContactsRef.current.delete(event.pointerId);
        if (trackedTouch && multiTouchNavigationRef.current) {
          suppressClickRef.current = true;
          if (canvasTouchContactsRef.current.size === 0) multiTouchNavigationRef.current = false;
          updateViewport({ type: "lost-pointer-capture", pointerId: event.pointerId });
          return;
        }
        if (stretch.pointerCancel(event.pointerId)) return;
        if (lasso.pointerCancel(event.pointerId)) {
          lassoClickOriginNodeRef.current = null;
          return;
        }
        if (nodeDragRef.current?.pointerId === event.pointerId) clearNodeDrag();
        pointerOriginNodeRef.current = null;
        updateViewport({ type: "lost-pointer-capture", pointerId: event.pointerId });
      }}
      onPointerCancel={(event) => {
        // A palm's cancel beside a pen would otherwise clear the pen's origin.
        if (pointerArbiter.ignoresCancel(arbitratedPointer(event))) return;
        const trackedTouch = canvasTouchContactsRef.current.has(event.pointerId);
        if (trackedTouch) canvasTouchContactsRef.current.delete(event.pointerId);
        if (trackedTouch && multiTouchNavigationRef.current) {
          suppressClickRef.current = true;
          if (canvasTouchContactsRef.current.size === 0) multiTouchNavigationRef.current = false;
          updateViewport({ type: "pointer-cancel", pointerId: event.pointerId });
          return;
        }
        if (stretch.pointerCancel(event.pointerId)) return;
        if (lasso.pointerCancel(event.pointerId)) {
          lassoClickOriginNodeRef.current = null;
          return;
        }
        if (nodeDragRef.current?.pointerId === event.pointerId) clearNodeDrag();
        pointerOriginNodeRef.current = null;
        updateViewport({ type: "pointer-cancel", pointerId: event.pointerId });
      }}
      onPointerDown={(event) => {
        cancelKeyboardFocusReveal();
        if (interactionPending) return;
        if ((event.target as HTMLElement).closest("[data-canvas-interactive], a")) return;
        // Only a primary-button contact can start a canvas gesture, so no other
        // button may become the gesture owner or be refused by it.
        const claim = event.pointerType === "touch" || event.button === 0
          ? pointerArbiter.claim(arbitratedPointer(event))
          : null;
        if (claim?.kind === "reject") {
          // Before the contact registry, capture, Lasso, drag, or camera.
          event.preventDefault();
          return;
        }
        // Interrupting camera motion loses nothing and stays immediate.
        const pointerViewport = interruptIndexCameraMotion();
        if (canvasPressDismissal(event.pointerType, claim) === "when-touch-commits") {
          // A resting palm must not close Point and Talk or drop a committed
          // degree before the pen that follows it can take over.
          settleTouchFounderEffects(false);
          const effects: (() => void)[] = [dismissPaperPresentations];
          const pointerId = event.pointerId;
          pendingTouchEffectsRef.current = {
            pointerId,
            effects,
            discard: deferUntilTouchCommits(
              { pointerId, clientX: event.clientX, clientY: event.clientY },
              () => {
                if (pendingTouchEffectsRef.current?.pointerId === pointerId) settleTouchFounderEffects(true);
              },
            ),
          };
        } else {
          dismissPaperPresentations();
        }
        if (event.pointerType === "touch") {
          const contact = projectCanvasTouchContact(
            event.pointerId,
            event.clientX,
            event.clientY,
            materialPlaneRef.current,
          );
          if (contact !== null) canvasTouchContactsRef.current.set(event.pointerId, contact);
          if (canvasTouchContactsRef.current.size >= 2) {
            // A second finger makes it a pinch: a real gesture, not a palm.
            settleTouchFounderEffects(true);
            for (const pointerId of canvasTouchContactsRef.current.keys()) {
              if (lasso.pointerCancel(pointerId)) lassoClickOriginNodeRef.current = null;
            }
            if (nodeDragRef.current !== null) clearNodeDrag();
            pointerOriginNodeRef.current = null;
            suppressClickRef.current = true;
            multiTouchNavigationRef.current = true;
            updateViewport({
              type: "pinch-start",
              contacts: Array.from(canvasTouchContactsRef.current.values()),
            });
            event.preventDefault();
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {
              canvasTouchContactsRef.current.delete(event.pointerId);
              updateViewport({ type: "pointer-cancel", pointerId: event.pointerId });
              if (canvasTouchContactsRef.current.size === 0) multiTouchNavigationRef.current = false;
            }
            return;
          }
        }
        if (lasso.pointerDown(event)) {
          const originNodeId = (event.target as HTMLElement)
            .closest<HTMLElement>("[data-thought-id]")?.dataset.thoughtId ?? null;
          lassoClickOriginNodeRef.current = originNodeId !== null && workingContext.activeNodeIds.has(originNodeId)
            ? originNodeId
            : null;
          const pendingTouchEffects = pendingTouchEffectsRef.current;
          if (pendingTouchEffects?.pointerId === event.pointerId) {
            pendingTouchEffects.effects.push(props.admission.clearRepairPresentations);
          } else {
            props.admission.clearRepairPresentations();
          }
          event.preventDefault();
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // A detached capture target cannot own a trustworthy lasso stroke.
            lasso.pointerCancel(event.pointerId);
            canvasTouchContactsRef.current.delete(event.pointerId);
          }
          return;
        }
        // One gesture owner replaces the per-type `isPrimary` test: a touch
        // that joined an existing touch owner belongs to its pinch, never to a
        // second drag or pan.
        if (claim === null || (claim.kind === "accept" && !claim.founder)) return;
        const pointerCandidateId =
          (event.target as HTMLElement).closest<HTMLElement>("[data-thought-id]")?.dataset
            .thoughtId ?? null;
        pointerOriginNodeRef.current = pointerCandidateId !== null && workingContext.activeNodeIds.has(pointerCandidateId)
          ? pointerCandidateId
          : null;
        const originNodeId = pointerOriginNodeRef.current;
        if (canvasMode === "material") {
          const sourceId = navigation.mode === "full" && originNodeId !== null &&
            originNodeId === navigation.selectedNodeId &&
            tree.nodes[originNodeId]?.parentId !== null
              ? originNodeId
              : null;
          const sourceElement = sourceId === null
            ? null
            : (event.target as HTMLElement).closest<HTMLElement>("[data-thought-id]");
          const policy = sourceId === null ? null : createNodeMovePolicy(tree, sourceId);
          const canvasBounds = canvasRef.current?.getBoundingClientRect() ?? null;
          const documentBounds = documentRef.current?.getBoundingClientRect() ?? null;
          nodeDragRef.current = {
            pointerId: event.pointerId,
            sourceId,
            sourceElement,
            policy,
            originNodeId,
            startX: event.clientX,
            startY: event.clientY,
            zoom: pointerViewport.zoom,
            dragging: false,
            targetId: null,
            targetIndex: null,
            targetMode: null,
            targetElement: null,
            dropLanes: activeLayout === null || canvasBounds === null
              ? []
              : projectNodeDropLanes(tree, activeLayout, canvasBounds, pointerViewport.zoom),
            documentBounds: documentBounds === null
              ? null
              : {
                  left: documentBounds.left,
                  top: documentBounds.top,
                  right: documentBounds.right,
                  bottom: documentBounds.bottom,
                },
          };
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            clearNodeDrag();
            canvasTouchContactsRef.current.delete(event.pointerId);
          }
          return;
        }
        const touchContact = canvasTouchContactsRef.current.get(event.pointerId);
        updateViewport({
          type: "pointer-down",
          pointerId: event.pointerId,
          pointerType: normalizePointerType(event.pointerType),
          isPrimary: event.isPrimary,
          button: event.button,
          clientX: touchContact?.x ?? event.clientX,
          clientY: touchContact?.y ?? event.clientY,
        });
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // A detached capture target cannot own a trustworthy pan gesture;
          // drop the half-started drag so moves can never arrive for it.
          pointerOriginNodeRef.current = null;
          canvasTouchContactsRef.current.delete(event.pointerId);
          updateViewport({ type: "pointer-cancel", pointerId: event.pointerId });
        }
      }}
      onPointerMove={(event) => {
        if (pointerArbiter.isRejected(event.pointerId)) return;
        let touchContact: CanvasTouchContact | null = null;
        if (canvasTouchContactsRef.current.has(event.pointerId)) {
          touchContact = projectCanvasTouchContact(
            event.pointerId,
            event.clientX,
            event.clientY,
            materialPlaneRef.current,
          );
          if (touchContact !== null) {
            canvasTouchContactsRef.current.set(event.pointerId, touchContact);
          }
        }
        if (multiTouchNavigationRef.current && touchContact !== null) {
          event.preventDefault();
          updateViewport({
            type: "pointer-move",
            pointerId: event.pointerId,
            clientX: touchContact.x,
            clientY: touchContact.y,
          });
          return;
        }
        if (interactionPending) return;
        if (lasso.pointerMove(event)) {
          event.preventDefault();
          return;
        }
        const nodeDrag = nodeDragRef.current;
        if (nodeDrag?.pointerId === event.pointerId) {
          if (!nodeDrag.dragging && Math.hypot(event.clientX - nodeDrag.startX, event.clientY - nodeDrag.startY) >= (event.pointerType === "touch" ? 8 : 4)) {
            nodeDrag.dragging = true;
            if (nodeDrag.sourceId !== null && nodeDrag.policy !== null && nodeDrag.sourceElement !== null) {
              props.admission.clearRepairPresentations();
              event.currentTarget.dataset.nodeDragging = "true";
              nodeDrag.sourceElement.dataset.dragSource = "true";
            }
          }
          if (
            !nodeDrag.dragging ||
            nodeDrag.sourceId === null ||
            nodeDrag.policy === null ||
            nodeDrag.sourceElement === null
          ) return;
          event.preventDefault();
          nodeDrag.sourceElement.style.setProperty(
            "--node-drag-x",
            `${(event.clientX - nodeDrag.startX) / nodeDrag.zoom}px`,
          );
          nodeDrag.sourceElement.style.setProperty(
            "--node-drag-y",
            `${(event.clientY - nodeDrag.startY) / nodeDrag.zoom}px`,
          );
          const hitElement = document.elementFromPoint(event.clientX, event.clientY)
            ?.closest<HTMLElement>("[data-thought-id]") ?? null;
          const hitId = hitElement?.dataset.thoughtId ?? null;
          const directTargetId = hitId !== null &&
            workingContext.activeNodeIds.has(hitId) &&
            nodeDrag.policy.validTargetIds.has(hitId)
            ? hitId
            : null;
          const blankTarget = directTargetId === null && hitId === null
            ? resolveBlankNodeDropTarget({
                clientX: event.clientX,
                clientY: event.clientY,
                documentBounds: nodeDrag.documentBounds,
                lanes: nodeDrag.dropLanes,
                policy: nodeDrag.policy,
                rootId: tree.rootId,
                startX: nodeDrag.startX,
                startY: nodeDrag.startY,
              })
            : null;
          const targetCandidateId = directTargetId ?? blankTarget?.targetId ?? null;
          const targetId = targetCandidateId !== null && (
            targetCandidateId === tree.rootId || workingContext.activeNodeIds.has(targetCandidateId)
          )
            ? targetCandidateId
            : null;
          const targetMode = directTargetId !== null ? "nest" : blankTarget?.mode ?? null;
          const targetIndex = directTargetId !== null
            ? null
            : blankTarget?.targetIndex === Number.MAX_SAFE_INTEGER && targetId !== null
              ? tree.nodes[targetId]?.children.length ?? null
              : blankTarget?.targetIndex ?? null;
          const indicatorId = directTargetId ?? blankTarget?.indicatorId ?? null;
          const targetElement = indicatorId === null
            ? null
            : event.currentTarget.querySelector<HTMLElement>(`[data-thought-id="${CSS.escape(indicatorId)}"]`);
          publishNodeDragTarget(nodeDrag, targetElement, targetId, targetIndex, targetMode, event.currentTarget);
          return;
        }
        if (viewport.gesture?.kind !== "pan" || viewport.gesture.pointerId !== event.pointerId) return;
        updateViewport({
          type: "pointer-move",
          pointerId: event.pointerId,
          clientX: touchContact?.x ?? event.clientX,
          clientY: touchContact?.y ?? event.clientY,
        });
      }}
      onPointerUp={(event) => {
        if (pointerArbiter.isRejected(event.pointerId)) return;
        const trackedTouch = canvasTouchContactsRef.current.get(event.pointerId) ?? null;
        const finalTrackedTouch = trackedTouch === null
          ? null
          : projectCanvasTouchContact(
              event.pointerId,
              event.clientX,
              event.clientY,
              materialPlaneRef.current,
            ) ?? trackedTouch;
        if (trackedTouch !== null && multiTouchNavigationRef.current) {
          canvasTouchContactsRef.current.delete(event.pointerId);
          suppressClickRef.current = true;
          updateViewport(interactionPending
            ? { type: "pointer-cancel", pointerId: event.pointerId }
            : {
                type: "pointer-up",
                pointerId: event.pointerId,
                clientX: finalTrackedTouch?.x ?? event.clientX,
                clientY: finalTrackedTouch?.y ?? event.clientY,
              });
          if (canvasTouchContactsRef.current.size === 0) multiTouchNavigationRef.current = false;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          return;
        }
        if (trackedTouch !== null) canvasTouchContactsRef.current.delete(event.pointerId);
        if (interactionPending) {
          lasso.pointerCancel(event.pointerId);
          lassoClickOriginNodeRef.current = null;
          if (nodeDragRef.current?.pointerId === event.pointerId) clearNodeDrag();
          pointerOriginNodeRef.current = null;
          updateViewport({ type: "pointer-cancel", pointerId: event.pointerId });
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          return;
        }
        const lassoSettlement = lasso.pointerUp(event);
        if (lassoSettlement !== null) {
          event.preventDefault();
          suppressClickRef.current = true;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          if (lassoSettlement === "click") {
            const nodeId = lassoClickOriginNodeRef.current;
            exitLasso();
            if (nodeId !== null && workingContext.activeNodeIds.has(nodeId)) {
              selectNodeDismissingPresentations(nodeId);
            } else {
              dismissPaperPresentations();
              props.onClearSelection();
            }
          }
          lassoClickOriginNodeRef.current = null;
          return;
        }
        const nodeDrag = nodeDragRef.current;
        if (nodeDrag?.pointerId === event.pointerId) {
          const targetId = nodeDrag.targetId;
          const targetIndex = nodeDrag.targetIndex;
          const sourceParentId = nodeDrag.sourceId === null ? null : tree.nodes[nodeDrag.sourceId]?.parentId ?? null;
          const shouldMove = nodeDrag.sourceId !== null &&
            nodeDrag.dragging &&
            targetId !== null &&
            (targetId !== sourceParentId || targetIndex !== null) &&
            canMoveNodeToParent(tree, nodeDrag.sourceId, targetId);
          clearNodeDrag();
          suppressClickRef.current = true;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          if (shouldMove && nodeDrag.sourceId !== null) {
            dismissPaperPresentations();
            props.onMoveNode(nodeDrag.sourceId, targetId, targetIndex ?? undefined);
          }
          else if (!nodeDrag.dragging) {
            if (openWikiTakeoverAt(nodeDrag.originNodeId, event.clientX, event.clientY, event.pointerId)) return;
            if (nodeDrag.originNodeId !== null && tree.nodes[nodeDrag.originNodeId] !== undefined) selectNodeDismissingPresentations(nodeDrag.originNodeId);
            else {
              dismissPaperPresentations();
              props.onClearSelection();
            }
          }
          return;
        }
        if (viewport.gesture?.kind !== "pan" || viewport.gesture.pointerId !== event.pointerId) return;
        const releaseX = finalTrackedTouch?.x ?? event.clientX;
        const releaseY = finalTrackedTouch?.y ?? event.clientY;
        const dragged =
          viewport.gesture.dragging ||
          Math.hypot(
            releaseX - viewport.gesture.startX,
            releaseY - viewport.gesture.startY,
          ) >= (event.pointerType === "touch" ? 8 : 4);
        const originNodeId = pointerOriginNodeRef.current;
        pointerOriginNodeRef.current = null;
        // Pointer capture keeps dragging reliable over text, but retargets the
        // browser click. Resolve a sub-threshold gesture here as node selection.
        if (!dragged && !openWikiTakeoverAt(originNodeId, releaseX, releaseY, event.pointerId)) {
          setCanvasMode("material");
          if (originNodeId !== null && tree.nodes[originNodeId] !== undefined) {
            selectNodeDismissingPresentations(originNodeId);
          } else {
            dismissPaperPresentations();
            props.onClearSelection();
          }
        }
        suppressClickRef.current = true;
        updateViewport({
          type: "pointer-up",
          pointerId: event.pointerId,
          clientX: releaseX,
          clientY: releaseY,
        });
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
    >
      {currentTransformChange === null ? null : (
        <span className="visually-hidden" key={currentTransformChange.id} role="status">
          {materialTextSuccessAnnouncement(currentTransformChange.motionHint, props.locale)}
        </span>
      )}
      {/* Mounted empty first, so assistive technology observes each insertion.
          The explicit politeness matches every other outcome region, since not
          every screen reader derives it from the status role alone. */}
      <span aria-atomic="true" aria-live="polite" className="visually-hidden" role="status">
        {shownOutcome !== null ? (
          <span key={`outcome_${shownOutcome.id}`}>{localizeOutcome(shownOutcome, props.locale)}</span>
        ) : guidance.id === "branch-wait" || guidance.id === "expansion-parked" || guidance.id === "text-swap-parked" ? (
          <span key={guidance.id}>{guidance.text}</span>
        ) : pictureAnnouncement === null || pictureAnnouncement.afterOutcomeId !== outcomeLine.lastId
          // An outcome reported since supersedes it; said once, it is not said again.
          ? null
          : (
          <span key={`picture_${pictureAnnouncement.id}`}>{pictureAnnouncement.text}</span>
        )}
      </span>
      <PaperTexture />
      <header className="matter-header" data-canvas-interactive>
        <a className="matter-brand" href="https://www.ptoq.io/" aria-label="p to q — Matter">
          <Image
            alt="[p → q]"
            className="matter-brand__logo"
            height={235}
            src={`${matterBasePath}/matter-ui/ptoq-logo.png`}
            unoptimized
            width={726}
          />
        </a>
        <span aria-hidden="true" className="matter-brand__divider">/</span>
        <span className="matter-brand__product">matter</span>
      </header>
      <MaterialFilesWithLabels
        activeWorkingTree={activeTreeReceiptBasis}
        archive={indexArchive}
        documentEpoch={props.documentEpoch}
        interactionPending={interactionPending || lasso.active}
        lassoSelectedNodeIds={lassoSelectedNodeIds}
        labelsEnabled={props.performanceMarking !== true}
        locale={props.canvasPreferences.preferences.language}
        navigation={navigation}
        heldAsideNodeIds={workingContext.heldAsideNodeIds}
        heldAsideRootIds={heldAsideRootIds}
        onFocusNode={(nodeId) => {
          focusIndexNode(nodeId);
        }}
        onMaterialCopied={props.wikiOccurrences?.noteMaterialCopied}
        onOpenOverlay={() => {
          dismissPaperPresentations();
          indexCenterRequestRef.current = null;
          interruptIndexCameraMotion();
          if (lasso.active) exitLasso();
        }}
        onEditingChange={setEditingHeld}
        onOverlayChange={setIndexOverlayOpen}
        onRenameDocument={(title) => {
          dismissPaperPresentations();
          props.onRenameDocument(title);
        }}
        onRestoreNode={(nodeId) => {
          restoreIndexNode(nodeId);
        }}
        onSelectNode={selectIndexNode}
        onToggleHeldAside={(nodeId) => {
          dismissPaperPresentations();
          toggleHeldAside(nodeId);
        }}
        persistence={props.persistence}
        tree={tree}
      />
      <ToolRail
        interactionPending={interactionPending}
        lassoActive={lasso.active}
        lassoAvailable={lassoEligibleNodeIds.size > 0 && (lasso.active || activeLayout !== null)}
        locale={props.locale}
        onLasso={() => {
          dismissPaperPresentations();
          cancelNodeDragOwnership();
          if (lasso.active) {
            exitLasso();
            return;
          }
          if (activeLayout !== null) {
            // Entering Lasso transfers control of the visible coordinate space
            // to the person before their first stroke. Cancel both a pending
            // centre request and a transition already in flight: either one
            // could otherwise move the coordinate space after the tool is
            // chosen but before its first measured pointer event.
            indexCenterRequestRef.current = null;
            interruptIndexCameraMotion();
            cancelViewportGesture();
            setCanvasMode("material");
            lasso.activate();
          }
        }}
        onMove={() => {
          dismissPaperPresentations();
          cancelNodeDragOwnership();
          if (canvasMode === "pan" && !lasso.active) {
            cancelViewportGesture();
            setCanvasMode("material");
            return;
          }
          exitLasso();
          setCanvasMode("pan");
        }}
        onIntent={(intent) => {
          dismissPaperPresentations();
          dispatchToolIntent(intent, props);
        }}
        onVoice={() => {
          const action = routeVoiceTool({
            admissionPhase: props.admission.state.phase,
            pointTalkHosted: pointTalkHostNodeId !== null,
            pointTalkActive: activePointTalkNodeId !== null,
            pointTalkRecording: pointTalkVoiceRecording,
            pointTalkStartable: pointTalkVoiceStartable,
            rewriteTargeted: selectedRewriteNodeId !== null,
            admissionStartable: props.admissionAnchor !== null,
          });
          if (action === "none") return;
          if (action === "stop-point-talk") {
            issuePointTalkVoiceCommand("stop");
            return;
          }
          if (action === "start-point-talk") {
            issuePointTalkVoiceCommand("start");
            return;
          }
          if (action === "open-point-talk" && selectedRewriteNodeId !== null) {
            canvasChromeRef.current?.closeInquiry();
            abortElasticExpansion();
            if (lasso.active) exitLasso();
            props.admission.clearRepairPresentations();
            setPointTalkPhase("idle");
            setPointTalkOpeningId((current) => current + 1);
            setPointTalkOrigin(null);
            setPointTalkOwner(createPointTalkOwner(
              props.documentEpoch,
              tree.id,
              selectedRewriteNodeId,
            ));
            setPointTalkPresented(true);
            issuePointTalkVoiceCommand("start");
            return;
          }
          dismissPaperPresentations();
          if (action === "stop-admission") {
            props.admission.stop();
          } else if (action === "start-admission" && props.admissionAnchor !== null) {
            // Admission temporarily owns the surface, while the validated
            // lasso address stays available to re-arm after cancellation.
            if (lasso.active) lasso.deactivate();
            props.admission.start(props.admissionAnchor);
          }
        }}
        surface={toolSurface}
        panActive={!lasso.active && canvasMode === "pan"}
        previewBranch={previewBranch}
        voiceActive={props.admission.state.phase === "recording" ||
          pointTalkVoiceRecording ||
          (activePointTalkNodeId !== null && pointTalkPhase === "permission")}
        voiceAvailable={voiceToolAvailable}
        // A navigation restriction must be named as one. The generic build
        // limitation is the last branch, because reaching for it first told a
        // person in focus view that the preview cannot record at all — and left
        // both navigation explanations unreachable.
        voiceLabel={voiceToolLabel({
          anchor: props.admissionAnchor,
          firstAdmission,
          isPreviewReady: voiceAdmissionIsEnabled() && voiceReadiness.status === "ready",
          isRecording: props.admission.state.phase === "recording",
          isVoiceChecking: voiceReadiness.status === "checking",
          locale: props.locale,
          navigationMode: navigation.mode,
          rewriteRecording: pointTalkVoiceRecording,
          rewriteTargeted: activePointTalkNodeId !== null || selectedRewriteNodeId !== null,
          rootId: tree.rootId,
        })}
      />
      <section
        aria-label={canvasRegionCopy(props.locale).material}
        className="matter-document"
        data-canvas-theme={canvasPreferences.resolvedAppearance}
        data-canvas-theme-preference={canvasPreferences.preferences.appearance}
        data-leaf-fx={canvasPreferences.preferences.leafFx ? "on" : "off"}
        ref={documentRef}
      >
        <div
          className="matter-material-plane"
          data-index-disclosure={indexOverlayOpen ? "open" : "closed"}
          ref={materialPlaneRef}
        >
        {lasso.selections.length > 1 ? (
          <div
            aria-live="polite"
            className="lasso-selection-count"
            data-canvas-interactive
            data-selection-count={lasso.selections.length}
          >
            {selectedPassageCount(lasso.selections.length, props.locale)}
          </div>
        ) : null}
        <AmbientWorkbench
          enabled={canvasPreferences.preferences.leafFx}
          navigationActive={wheelMotionActive || viewport.gesture?.dragging === true}
        />
        <CanvasRuling
          active={!canvasPreferences.preferences.leafFx}
          viewport={{ x: viewport.x, y: viewport.y, zoom: viewport.zoom }}
        />
        {projection.length === 0 ? (
          navigation.mode === "focus" ? (
            <p className="matter-document__empty">{canvasRegionCopy(props.locale).focusUnavailable}</p>
          ) : null
        ) : (
          <div
            className="matter-world"
            onTransitionEnd={(event) => {
              if (event.currentTarget === event.target && event.propertyName === "transform") {
                clearIndexCameraMotion(event.currentTarget);
              }
            }}
            ref={worldRef}
            style={worldStyle}
          >
          <div
            aria-busy={activeLayout === null || persistenceLoading || undefined}
            className="matter-canvas"
            data-renderer-source={viewportRenderer ? "viewport-research" : undefined}
            inert={viewportRenderer && activeLayout === null ? true : undefined}
            ref={canvasRef}
          >
            <OperationTrailLayer
              key={props.documentEpoch}
              canvasRef={canvasRef}
              currentLayoutEpoch={completePublication?.layout.layoutEpoch ?? null}
              layout={activeLayout}
              pointTalkPhase={pointTalkPhase}
              presentation={operationTrailPresentation}
              tree={tree}
              viewport={viewport}
            />
            {viewportRenderer && renderedProjection.length === 0 ? (
              <ViewportMaterialGlimpse text={projection[0]?.node.text ?? ""} />
            ) : (
            <CanvasThoughtList
              activeProjection={renderedProjection}
              documentEpoch={props.documentEpoch}
              interactionPending={interactionPending}
              lassoActive={lasso.active}
              lassoEligibleNodeIds={lassoEligibleNodeIds}
              lassoSelection={stretchSelection}
              lassoSourceText={lasso.sourceText}
              locale={props.locale}
              selectionMovingHandle={stretch.activeHandle ?? stretch.lastHandle ?? "bottom"}
              selectionLayoutMode={selectionPreviewMode}
              selectionPreviewMode={visibleSplitPreviewMode}
              navigation={navigation}
              onKeyboardFocus={revealKeyboardFocusedMaterial}
              onSelectNode={selectNodeDismissingPresentations}
              onSelectLassoSegment={lasso.selectKeyboardSegment}
              activeNodeIds={workingContext.activeNodeIds}
              heldAsideRootIds={heldAsideRootIds}
              heldAsideNodeIds={workingContext.heldAsideNodeIds}
              projection={viewportRenderer ? renderedProjection : residentProjection}
              repairPresentations={props.admission.repairPresentations}
              splitProjectionRef={splitProjectionRef}
              transformChange={currentTransformChange}
              transformStatus={transformStatus}
              tree={tree}
              wikiDescriptionCounts={wikiDescriptionCounts}
            />
            )}
            <AdmissionFeedback
              frame={admissionFrame}
              controller={props.admission}
              locale={props.locale}
              onDismiss={() => {
                props.admission.dismiss();
              }}
              onReturnFocus={restoreVoiceToolFocus}
              onHeightChange={setAdmissionFeedbackHeight}
              placeAnchor={props.admissionAnchor}
              presented={outcomePresentationAvailable}
              rootId={tree.rootId}
            />
          </div>
          </div>
        )}
        {nodeActionsEnabled ? (
          <NodeActionLens
            zoom={viewport.zoom}
            activeNodeIds={workingContext.activeNodeIds}
            canvasRef={canvasRef}
            documentRef={documentRef}
            enabled
            geometryKey={`${activeLayout?.layoutEpoch ?? 0}:${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}`}
            heldAsideRootIds={heldAsideRootIds}
            interaction="idle"
            key={`${props.documentEpoch}:${tree.revision}:${workingContextState.epoch}:${navigation.mode}`}
            locale={props.locale}
            navigation={navigation}
            onOpenPointTalk={(nodeId, origin) => {
              if (pointTalkHostNodeId !== null || props.admission.state.phase !== "idle") return;
              canvasChromeRef.current?.closeInquiry();
              abortElasticExpansion();
              props.admission.clearRepairPresentations();
              setPointTalkPhase("idle");
              setPointTalkVoiceCommand(null);
              setPointTalkOpeningId((current) => current + 1);
              setPointTalkOrigin(origin);
              setPointTalkOwner(createPointTalkOwner(props.documentEpoch, tree.id, nodeId));
              setPointTalkPresented(true);
            }}
            onOpenWikiReview={wikiOccurrences === undefined ? undefined : (occurrenceId) => {
              if (wikiOccurrences.openTakeover(occurrenceId)) yieldPaperPresentations();
            }}
            onToggleHeldAside={(nodeId) => {
              dismissPaperPresentations();
              toggleHeldAside(nodeId);
            }}
            pointTalkEligibleNodeIds={pointTalkEligibleNodeIds}
            positioningRef={materialPlaneRef}
            previewBranch={previewBranch}
            tree={tree}
            under={{
              blockedReason: underBlocked,
              recordingNodeId: underRecordingNodeId,
              onActivate: startUnder,
            }}
            wikiReviews={wikiReviews}
          />
        ) : null}
        <footer
          aria-label={canvasRegionCopy(props.locale).guidance}
          className="matter-guidance"
          data-canvas-interactive
          data-guidance-action={parkedRelease === null ? undefined : true}
          data-guidance-kind={guidance.kind}
          data-guidance-state={guidance.id}
          data-optical-clearance="guidance"
          key={guidance.id}
        >
          <p
            className={guidance.kind === "readout"
              ? "matter-guidance__next matter-guidance__next--readout"
              : "matter-guidance__next"}
            data-canvas-zoom-value={guidance.kind === "readout" ? guidance.percent : undefined}
          >
            {guidance.text}
          </p>
          {parkedRelease === null ? null : (
            <button
              className="matter-guidance__action"
              onClick={parkedRelease}
              type="button"
            >
              {localizeParkedRelease(canvasPreferences.preferences.language)}
            </button>
          )}
        </footer>
        </div>
        <CanvasChrome
          {...canvasPreferences}
          inquiryContext={projectInquiryPayload}
          inquiryOwner={inquiryOwner}
          inquiryRecord={inquiryRecord}
          onInquiryOpen={yieldPaperPresentations}
          onInquiryHoldChange={setInquiryHeld}
          onOverlayChange={changeCanvasOverlay}
          overlay={canvasOverlay}
          ref={canvasChromeRef}
        />
      </section>
      <div
        aria-hidden={!materialPresentationAvailable || undefined}
        className="material-interaction-presentation"
        data-available={materialPresentationAvailable || undefined}
        inert={!materialPresentationAvailable || undefined}
      >
        <MaterialAddressLayer
          projection={materialPresentationAvailable ? nativeAddressProjection : null}
          variant="native"
        />
        <MaterialAddressLayer
          projection={materialPresentationAvailable ? visibleStructuralAddressProjection : null}
          variant="structural"
        />
        {activePointTalkNodeId === null ? null : (
          <MaterialAddressLayer
            projection={materialPresentationAvailable ? pointTalkAddressProjection : null}
            variant="actionable"
          />
        )}
        {pointTalkHostNodeId === null || pointTalkPresenceIdentity === null ? null : (
          <PointTalkTurn
            boundaryRef={documentRef}
            canvasRef={canvasRef}
            canvasZoom={viewport.zoom}
            commit={props.onTextSwapCommit}
            documentEpoch={props.documentEpoch}
            enabled={pointTalkSelectionCurrent && !persistenceLoading}
            geometryKey={`${activeLayout?.layoutEpoch ?? 0}:${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}:${materialPresentationAvailable ? "surface" : "occluded"}`}
            exitHandoff={pointTalkExitHandoff}
            interactionPending={interactionPending || transformState.phase === "requesting"}
            interactionScopeKey={pointTalkScopeKey}
            key={`${props.documentEpoch}:${pointTalkHostNodeId}:${pointTalkOpeningId}`}
            locale={props.locale}
            nodeId={pointTalkHostNodeId}
            onClose={closePointTalk}
            onCommitted={publishPointTalkChange}
            onDeliveryParkedChange={reportPointTalkParked}
            onPhaseChange={setPointTalkPhase}
            onPictureAnnouncement={reportPictureAnnouncement}
            onPictureHoldChange={setPointTalkPictureHold}
            onPictureKept={finishPointTalk}
            onPictureOutcome={reportPictureOutcome}
            onReleased={releasePointTalkJob}
            onReleasedOutcome={reportPointTalkOutcome}
            origin={pointTalkOrigin}
            penActive={pointerArbiter.penActive}
            presenceIdentity={pointTalkPresenceIdentity}
            presented={pointTalkPresented}
            positioningRef={materialPlaneRef}
            surfaceAvailable={outcomePresentationAvailable}
            targetBounds={pointTalkTargetBounds}
            tree={tree}
            deliveryVisibleNodeIds={visiblyLaidOutNodeIds}
            voiceCommand={pointTalkVoiceCommand}
            voiceAvailable={voiceReadiness.status === "ready"}
          />
        )}
        {wikiOccurrences === undefined || !wikiLayerMounted ? null : (
          <WikiOccurrenceLayer
            blocked={lasso.active || stretch.dragging || interactionPending ||
              activePointTalkNodeId !== null || indexOverlayOpen || !outcomePresentationAvailable}
            boundaryRef={documentRef}
            driver={wikiOccurrences}
            geometryKey={`${activeLayout?.layoutEpoch ?? 0}:${viewport.x}:${viewport.y}:${viewport.zoom}:${navigation.mode}:${indexOverlayOpen ? "index-open" : "index-closed"}`}
            locale={props.locale}
            onOpenWiki={(term, trigger) => canvasChromeRef.current?.openWiki(term, trigger)}
            onRestoreRefused={reportWikiRestoreRefused}
            penActive={pointerArbiter.penActive}
            positioningRef={materialPlaneRef}
            surfaceAvailable={outcomePresentationAvailable}
            tree={tree}
          />
        )}
        {pointTalkOpeningId === 0 ? null : (
          <PointTalkExit
            available={outcomePresentationAvailable}
            handoff={pointTalkExitHandoff}
            locale={props.locale}
          />
        )}
        <LassoOverlay
          active={lasso.active}
          addressVisible={materialPresentationAvailable && activePointTalkNodeId === null}
          addressLayerRef={actionableAddressLayerRef}
          drawing={lasso.drawing}
          closurePathRef={lasso.closurePathRef}
          inkRef={lasso.inkRef}
          inkPathRef={lasso.inkPathRef}
          particleCanvasRef={lasso.particleCanvasRef}
          rects={lasso.selections.length > 1 ? lasso.selectionSetRects : lasso.selectionRects}
          previewMode={visibleSplitPreviewMode}
          selectedText={lasso.selections.length === 1 ? lasso.selection?.selectedText ?? null : null}
          selectionCount={lasso.selections.length}
          elasticRef={elasticRef}
          previewSource={paintableElasticPreviewSource}
          locale={props.locale}
          onBeginAdjustment={beginStretchAdjustment}
          onFocusRestored={finishStretchFocusRestore}
          onPreciseGesture={props.admission.clearRepairPresentations}
          onRequestFocusRestore={requestStretchFocusRestore}
          penActive={pointerArbiter.penActive}
          restoreFocusHandle={stretchFocusRestoreHandle}
          status={transformState.phase}
          stretchVisible={materialPresentationAvailable && elasticSelection !== null}
          stretch={stretch}
        />
      </div>
    </main>
  );
}

function ViewportMaterialGlimpse({ text }: Readonly<{ text: string }>) {
  return (
    <div aria-hidden="true" data-viewport-bootstrap inert>
      <ol className="spatial-thoughts">
        <li className="spatial-thought">
          <span className="spatial-thought__text">{text}</span>
        </li>
      </ol>
    </div>
  );
}

/**
 * The material list deliberately has no geometry prop. A layout publication
 * can update its DOM positions without asking React to reconcile every
 * measured passage for a second time; material and interaction props still
 * retain their normal declarative ownership.
 */
const CanvasThoughtList = memo(function CanvasThoughtList({
  activeProjection,
  documentEpoch,
  interactionPending,
  lassoActive,
  lassoEligibleNodeIds,
  lassoSelection,
  lassoSourceText,
  locale,
  selectionMovingHandle,
  selectionLayoutMode,
  selectionPreviewMode,
  navigation,
  onKeyboardFocus,
  onSelectNode,
  onSelectLassoSegment,
  activeNodeIds,
  heldAsideRootIds,
  heldAsideNodeIds,
  projection,
  repairPresentations,
  splitProjectionRef,
  transformChange,
  transformStatus,
  tree,
  wikiDescriptionCounts,
}: {
  activeProjection: readonly LayoutProjectionItem[];
  documentEpoch: number;
  interactionPending: boolean;
  lassoActive: boolean;
  lassoEligibleNodeIds: ReadonlySet<string>;
  lassoSelection: SegmentSelection | null;
  lassoSourceText: string | null;
  locale: CanvasLanguage;
  selectionMovingHandle: StretchHandle;
  selectionLayoutMode: SelectionPreviewMode;
  selectionPreviewMode: SelectionPreviewMode;
  navigation: NavigationState;
  onKeyboardFocus: (nodeId: string, target: HTMLElement) => void;
  onSelectNode: (nodeId: string) => void;
  onSelectLassoSegment: (nodeId: string, direction: "next" | "previous") => boolean;
  activeNodeIds: ReadonlySet<string>;
  heldAsideRootIds: ReadonlySet<string>;
  heldAsideNodeIds: ReadonlySet<string>;
  projection: readonly LayoutProjectionItem[];
  repairPresentations: AdmissionController["repairPresentations"];
  splitProjectionRef: React.RefObject<HTMLDivElement | null>;
  transformChange: MaterialTextCommittedChange | null;
  transformStatus: Readonly<{
    nodeId: string;
    phase: "requesting";
    text: string;
    announce: boolean;
  }> | null;
  tree: ThoughtTree;
  /** Disclosed Wiki changes per passage, described to assistive technology. */
  wikiDescriptionCounts: ReadonlyMap<string, number>;
}) {
  const repairPresentationScope = { treeId: tree.id, documentEpoch };
  const lassoKeyboardDescriptionId = useId();
  const wikiDescriptionId = useId();
  const wikiDescribedCounts = new Set(wikiDescriptionCounts.values());
  const activeProjectionById = new Map(activeProjection.map((item) => [item.node.id, item]));
  const handleThoughtClick = useCallback((event: ReactMouseEvent<HTMLOListElement>) => {
    if (interactionPending) return;
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>("[data-thought-text-id]")
      : null;
    const nodeId = target?.dataset.thoughtTextId;
    if (nodeId === undefined || target === null || !event.currentTarget.contains(target)) return;
    // Keep a held root's address in the always-loaded material layer. The
    // secondary lens may arrive later on a slow connection and can reconcile
    // this focus without asking a touch-only person to tap the passage twice.
    if (heldAsideRootIds.has(nodeId)) {
      target.focus({ preventScroll: true });
      return;
    }
    if (activeNodeIds.has(nodeId)) onSelectNode(nodeId);
  }, [activeNodeIds, heldAsideRootIds, interactionPending, onSelectNode]);

  return (
    <>
    {lassoActive ? (
      <span className="visually-hidden" id={lassoKeyboardDescriptionId}>
        {lassoAccessibilityCopy(locale).keyboardSelectionHint}
      </span>
    ) : null}
    {/* One description per count, shared by every passage with that many
        changes; the words themselves are never wrapped. */}
    {[...wikiDescribedCounts].map((count) => (
      <span className="visually-hidden" id={`${wikiDescriptionId}-${count}`} key={count}>
        {wikiOccurrenceDescription(locale, count)}
      </span>
    ))}
    <ol className="spatial-thoughts" onClick={handleThoughtClick}>
      {projection.map(({ node, parentId }) => {
        const activeProjectionItem = activeProjectionById.get(node.id);
        const projectionActive = activeProjectionItem !== undefined;
        const isSelected = node.id === navigation.selectedNodeId;
        const isHeldAside = heldAsideNodeIds.has(node.id);
        const isHeldAsideRoot = heldAsideRootIds.has(node.id);
        const isFocused = navigation.mode === "focus" && node.id === navigation.focusNodeId;
        const isProjected = lassoSelection?.nodeId === node.id && lassoSourceText === node.text;
        const isLassoSelected = lassoSelection?.nodeId === node.id;
        const isLassoKeyboardEligible = lassoActive && lassoEligibleNodeIds.has(node.id);
        const wikiCount = wikiDescriptionCounts.get(node.id);
        const describedBy = [
          isLassoKeyboardEligible ? lassoKeyboardDescriptionId : null,
          wikiCount === undefined ? null : `${wikiDescriptionId}-${wikiCount}`,
        ].filter((id) => id !== null).join(" ");
        const repairChange = repairPresentations.get(node.id);
        const isRepairSettling = repairPresentations.size > 0 &&
          isRepairPresentationCurrent(repairChange, repairPresentationScope, tree);
        const isTransformSettling = transformChange?.nodeId === node.id &&
          isTransformPresentationCurrent(transformChange, repairPresentationScope, tree);
        const isTransformPending = transformStatus?.nodeId === node.id;
        const materialText = isTransformSettling
          ? <TransformingMaterialText change={transformChange} text={node.text} />
          : (
              <RepairingMaterialText
                change={isRepairSettling ? repairChange : undefined}
                text={node.text}
              />
            );
        const languageProjection = isProjected && lassoSelection !== null
          ? projectLanguageAroundSelection(node.text, lassoSelection)
          : null;
        return (
          <li
            className="spatial-thought"
            dir="auto"
            data-focused={isFocused || undefined}
            data-context-excluded={isHeldAside || undefined}
            data-context-restore-target={isHeldAsideRoot || undefined}
            data-layout-node-id={node.id}
            data-selected={isSelected || undefined}
            data-lasso-selected={isLassoSelected || undefined}
            data-thought-id={projectionActive ? node.id : undefined}
            data-parent-id={(projectionActive ? activeProjectionItem.parentId : parentId) ?? undefined}
            data-tree-parent-id={node.parentId ?? undefined}
            data-movable={node.parentId !== null || undefined}
            data-material-motion={isTransformSettling ? "transform" : isRepairSettling ? "repair" : undefined}
            data-transform-phase={isTransformPending ? transformStatus.phase : undefined}
            key={node.id}
          >
            <button
              aria-describedby={describedBy === "" ? undefined : describedBy}
              aria-pressed={isSelected}
              aria-keyshortcuts={isHeldAside
                ? isHeldAsideRoot ? "ArrowRight" : undefined
                : isLassoKeyboardEligible ? "ArrowLeft ArrowRight" : "ArrowRight"}
              className="spatial-thought__text"
              data-thought-text-id={node.id}
              data-visual-projection={isProjected || undefined}
              disabled={isHeldAside && !isHeldAsideRoot}
              onFocus={(event) => onKeyboardFocus(node.id, event.currentTarget)}
              onKeyDown={(event) => {
                if (
                  !isLassoKeyboardEligible || event.altKey || event.ctrlKey ||
                  event.metaKey || event.shiftKey ||
                  (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                ) return;
                if (!onSelectLassoSegment(
                  node.id,
                  event.key === "ArrowRight" ? "next" : "previous",
                )) return;
                // preventDefault is the claim; no keydown stops propagation.
                event.preventDefault();
              }}
              tabIndex={isHeldAside && !isHeldAsideRoot ? -1 : undefined}
              type="button"
            >
              {isSelected
                ? <span className="spatial-thought__label">{materialText}</span>
                : materialText}
            </button>
            {node.image === undefined ? null : <LazyPassagePicture locale={locale} pointer={node.image} />}
            {isTransformPending && transformStatus.announce ? (
              <span aria-atomic="true" aria-live="polite" className="visually-hidden" role="status">
                {transformStatus.text}
              </span>
            ) : null}
            {languageProjection?.ok ? (
              <LanguageSplitProjection
                layoutMode={selectionLayoutMode}
                movingHandle={selectionMovingHandle}
                previewMode={selectionPreviewMode}
                projection={languageProjection.projection}
                projectionRef={splitProjectionRef}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
    </>
  );
});

function publishNodeDragTarget(
  gesture: NodeDragGesture,
  targetElement: HTMLElement | null,
  targetId: string | null,
  targetIndex: number | null,
  targetMode: NodeDropMode | null,
  shell: HTMLElement,
): void {
  if (gesture.targetElement !== targetElement || gesture.targetMode !== targetMode) {
    if (gesture.targetElement !== null) delete gesture.targetElement.dataset.dragOver;
    if (targetElement !== null && targetMode !== null) targetElement.dataset.dragOver = targetMode;
  }
  gesture.targetElement = targetElement;
  gesture.targetId = targetId;
  gesture.targetIndex = targetIndex;
  gesture.targetMode = targetMode;
  if (targetMode === null) delete shell.dataset.nodeDropMode;
  else shell.dataset.nodeDropMode = targetMode;
}

function publishCanvasGeometry(
  canvas: HTMLDivElement,
  elements: NodeListOf<HTMLElement>,
  layout: ColumnarLayout,
): boolean {
  // Do not mark a partial DOM as geometrically valid. This cannot happen for
  // one synchronous React commit, but the guard makes a future render-edge
  // refactor fail closed rather than offer stale pointer geometry.
  if (elements.length !== layout.boxes.length) return false;
  for (let index = 0; index < layout.boxes.length; index += 1) {
    if (elements[index]?.dataset.layoutNodeId !== layout.boxes[index]?.nodeId) return false;
  }

  canvas.style.setProperty("--matter-canvas-width", `${layout.bounds.width}px`);
  canvas.style.setProperty("--matter-canvas-height", `${layout.bounds.height}px`);
  for (let index = 0; index < layout.boxes.length; index += 1) {
    const box = layout.boxes[index];
    const element = elements[index];
    if (box !== undefined && element !== undefined) {
      element.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    }
  }
  return true;
}

function publishViewportCanvasGeometry(
  canvas: HTMLDivElement,
  elements: NodeListOf<HTMLElement>,
  completeLayout: ColumnarLayout,
  windowNodeIds: readonly string[],
): boolean {
  if (elements.length !== windowNodeIds.length) return false;
  const boxesById = new Map(completeLayout.boxes.map((box) => [box.nodeId, box]));
  if (boxesById.size !== completeLayout.boxes.length) return false;
  const ordered: Array<Readonly<{ box: ColumnarLayout["boxes"][number]; element: HTMLElement }>> = [];
  for (let index = 0; index < windowNodeIds.length; index += 1) {
    const nodeId = windowNodeIds[index];
    const element = elements[index];
    const box = nodeId === undefined ? undefined : boxesById.get(nodeId);
    if (
      nodeId === undefined || element === undefined || box === undefined ||
      !element.isConnected || element.dataset.layoutNodeId !== nodeId
    ) return false;
    ordered.push({ box, element });
  }

  canvas.style.setProperty("--matter-canvas-width", `${completeLayout.bounds.width}px`);
  canvas.style.setProperty("--matter-canvas-height", `${completeLayout.bounds.height}px`);
  for (const { box, element } of ordered) {
    element.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
  }
  // DOM ownership can change synchronously through a nested render boundary.
  // Revalidate after writes so a detached or reordered partial window never
  // receives interaction authority.
  for (let index = 0; index < ordered.length; index += 1) {
    const entry = ordered[index]!;
    if (!entry.element.isConnected || entry.element.dataset.layoutNodeId !== windowNodeIds[index]) {
      return false;
    }
  }
  return true;
}

function readRenderedViewportCamera(
  world: HTMLDivElement,
): RenderedViewportCamera | null {
  try {
    const transform = getComputedStyle(world).transform;
    const matrix = transform === "none"
      ? new DOMMatrixReadOnly()
      : new DOMMatrixReadOnly(transform);
    const zoom = (matrix.a + matrix.d) / 2;
    if (
      !Number.isFinite(matrix.e) || !Number.isFinite(matrix.f) ||
      !Number.isFinite(zoom) || zoom <= 0 ||
      Math.abs(matrix.b) > .001 || Math.abs(matrix.c) > .001 ||
      Math.abs(matrix.a - matrix.d) > .001
    ) return null;
    const round = (value: number) => Math.round(value * 1_000) / 1_000;
    const x = round(matrix.e);
    const y = round(matrix.f);
    const roundedZoom = round(zoom);
    return Object.freeze({
      epoch: `${x}:${y}:${roundedZoom}`,
      x,
      y,
      zoom: roundedZoom,
    });
  } catch {
    return null;
  }
}

function sameRenderedViewportCamera(
  left: RenderedViewportCamera | null,
  right: RenderedViewportCamera,
): boolean {
  return left !== null && left.epoch === right.epoch && left.x === right.x &&
    left.y === right.y && left.zoom === right.zoom;
}

function readWritingDirection(element: HTMLElement): "ltr" | "rtl" {
  return getComputedStyle(element).direction === "rtl" ? "rtl" : "ltr";
}

function sameOrderedIds(left: readonly string[], right: readonly string[]): boolean {
  return left.length === right.length && left.every((id, index) => id === right[index]);
}

function markViewportRendererFailure(canvas: HTMLDivElement, code: string): void {
  canvas.removeAttribute("data-layout-ready");
  canvas.removeAttribute("data-layout-revealed");
  delete canvas.dataset.completeLayoutNodeCount;
  delete canvas.dataset.viewportNodeCount;
  delete canvas.dataset.viewportWindowEpoch;
  canvas.dataset.viewportRendererError = code;
  canvas.style.removeProperty("--matter-canvas-width");
  canvas.style.removeProperty("--matter-canvas-height");
}

function retainBoundedCache<T>(
  cache: Map<string, T>,
  key: string,
  value: T,
): void {
  cache.delete(key);
  cache.set(key, value);
  while (cache.size > 3) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey === undefined) return;
    cache.delete(oldestKey);
  }
}

function LassoOverlay({
  active,
  addressVisible,
  addressLayerRef,
  drawing,
  closurePathRef,
  inkRef,
  inkPathRef,
  particleCanvasRef,
  previewMode,
  rects,
  selectedText,
  selectionCount,
  elasticRef,
  previewSource,
  locale,
  onBeginAdjustment,
  onFocusRestored,
  onPreciseGesture,
  onRequestFocusRestore,
  penActive,
  restoreFocusHandle,
  status,
  stretchVisible,
  stretch,
}: {
  active: boolean;
  addressVisible: boolean;
  addressLayerRef: React.RefObject<HTMLDivElement | null>;
  drawing: boolean;
  closurePathRef: React.RefObject<SVGPathElement | null>;
  inkRef: React.RefObject<SVGSVGElement | null>;
  inkPathRef: React.RefObject<SVGPathElement | null>;
  particleCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  previewMode: SelectionPreviewMode;
  rects: readonly { x: number; y: number; width: number; height: number }[];
  selectedText: string | null;
  selectionCount: number;
  elasticRef: React.RefObject<HTMLDivElement | null>;
  previewSource: ElasticPreviewSource | null;
  locale: CanvasLanguage;
  onBeginAdjustment: () => void;
  onFocusRestored: (handle: StretchHandle) => void;
  onPreciseGesture: () => void;
  onRequestFocusRestore: (handle: StretchHandle) => void;
  penActive: (timeStamp: number) => boolean;
  restoreFocusHandle: StretchHandle | null;
  status: "idle" | "requesting";
  stretchVisible: boolean;
  stretch: ReturnType<typeof useStretch>;
}) {
  const bounds = selectionBounds(rects);
  const coarsePointer = hasCoarsePointer();
  const accessibility = lassoAccessibilityCopy(locale);
  const selectionProjectionActive = bounds !== null && previewSource !== null && stretchVisible &&
    (stretch.dragging || stretch.amount > 0 || status !== "idle");
  const descriptionId = useId();
  const preview = previewSource === null
    ? null
    : projectElasticPreview(
        previewSource,
        stretch.amount,
        clientViewport(),
        stretch.activeHandle,
        stretch.lastHandle,
        coarsePointer,
      );
  const addressProjection = selectionCount === 1
    ? preview?.addressProjection ?? (previewSource === null
        ? null
        : projectMaterialAddress({
            amount: 0,
            handle: null,
            maximumDepth: 0,
            receipt: previewSource.layoutReceipt,
          }))
    : null;
  return (
    <div
      className="lasso-layer"
      data-active={active || undefined}
      data-drawing={drawing || undefined}
      data-selected={selectionCount > 0 || undefined}
      data-selection-projection={selectionProjectionActive || undefined}
    >
      {selectedText === null ? null : (
        <span className="visually-hidden" lang={locale} role="status">
          {`${accessibility.selectedLanguage}: ${summarizeSelectedLanguage(selectedText, locale)}`}
        </span>
      )}
      {addressVisible ? <MaterialAddressLayer
        confirmable={status === "idle" && stretch.mode === "adjusted" &&
          stretch.amount > 0}
        layerRef={addressLayerRef}
        onConfirm={() => {
          onBeginAdjustment();
          if (stretch.confirm()) onPreciseGesture();
        }}
        projection={addressProjection}
        variant="actionable"
      /> : null}
      {rects.length === 0 || previewMode === "expand" ? null : (
        <div
          aria-hidden="true"
          className="material-address-selection-set material-address-selection-set--fallback"
          data-single-address-fallback={selectionCount === 1 || undefined}
        >
        {rects.map((fragment, index) => (
          <span
            className="lasso-selection-fragment"
            key={`${fragment.x}:${fragment.y}:${index}`}
            data-first-fragment={index === 0 || undefined}
            data-last-fragment={index === rects.length - 1 || undefined}
            style={{
              left: fragment.x - 3,
              top: fragment.y - 3,
              width: fragment.width + 6,
              height: fragment.height + 6,
              borderRadius: 4,
            }}
          />
        ))}
      </div>
      )}
      {bounds === null || previewSource === null || preview === null || !stretchVisible ? null : (
        <>
          <div
            aria-label={accessibility.groupLabel}
            aria-roledescription={accessibility.groupRoleDescription}
            className="elastic-preview"
            data-preview-mode={previewMode}
            data-stretch-handle={stretch.activeHandle ?? stretch.lastHandle ?? "bottom"}
            ref={elasticRef}
            role="group"
            lang={locale}
            style={{
              "--elastic-anchor-top": `${preview.topHandle.y}px`,
              "--elastic-handle-top": `${preview.bottomHandle.y}px`,
              "--elastic-top-center": `${preview.topControlCenter}px`,
              "--elastic-bottom-center": `${preview.bottomControlCenter}px`,
              "--elastic-top-cue-offset": `${(preview.topHandle.x1 + preview.topHandle.x2) / 2 - preview.topControlCenter}px`,
              "--elastic-bottom-cue-offset": `${(preview.bottomHandle.x1 + preview.bottomHandle.x2) / 2 - preview.bottomControlCenter}px`,
            } as CSSProperties}
          >
            <span className="visually-hidden" id={descriptionId}>
              {accessibility.groupInstructions}
            </span>
            {status === "idle" ? null : (
              <span
                aria-live="polite"
                className="visually-hidden"
                role="status"
              >
                {stretchStatusText(locale)}
              </span>
            )}
            <StretchHandleButton
              descriptionId={descriptionId}
              handle="top"
              locale={locale}
              onBeginAdjustment={onBeginAdjustment}
              onFocusRestored={onFocusRestored}
              onPreciseGesture={onPreciseGesture}
              onRequestFocusRestore={onRequestFocusRestore}
              penActive={penActive}
              restoreFocusHandle={restoreFocusHandle}
              status={status}
              stretch={stretch}
            />
            <StretchHandleButton
              descriptionId={descriptionId}
              handle="bottom"
              locale={locale}
              onBeginAdjustment={onBeginAdjustment}
              onFocusRestored={onFocusRestored}
              onPreciseGesture={onPreciseGesture}
              onRequestFocusRestore={onRequestFocusRestore}
              penActive={penActive}
              restoreFocusHandle={restoreFocusHandle}
              status={status}
              stretch={stretch}
            />
          </div>
        </>
      )}
      <canvas aria-hidden="true" className="lasso-particles" ref={particleCanvasRef} />
      <svg aria-hidden="true" className="lasso-ink" ref={inkRef}>
        <path className="lasso-ink__trace" ref={inkPathRef} />
        <path className="lasso-ink__closure" ref={closurePathRef} />
      </svg>
    </div>
  );
}

function LanguageSplitProjection({
  layoutMode,
  movingHandle,
  previewMode,
  projection,
  projectionRef,
}: {
  layoutMode: SelectionPreviewMode;
  movingHandle: StretchHandle;
  previewMode: SelectionPreviewMode;
  projection: LanguageProjection;
  projectionRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      aria-hidden="true"
      className="language-split-projection"
      data-layout-mode={layoutMode}
      data-outer-seam-length={projection.outerSeam.length}
      data-preview-mode={previewMode}
      data-stretch-handle={movingHandle}
      inert
      ref={projectionRef}
    >
      <span className="language-split-flow">
        {/* The witness keeps the fixed partition exactly where the source puts
            it, including the canonical remainder it shares its last line with,
            so splitting the flow cannot move a line the grip does not own. */}
        <span className="language-split-witness">
          <span className="language-split-label">
            <span className="language-split-before-copy language-split-block--before">{projection.before}</span>
            {movingHandle === "top" ? null : (
              <>
                <span className="language-split-address-copy">
                  <span className="language-split-selected-copy language-split-block--selected">{projection.selected}</span>
                  <span className="language-split-seam">{projection.visibleOuterSeam}</span>
                </span>
                <span className="language-split-seam-tail">{projection.outerSeamTail}</span>
              </>
            )}
            <span aria-hidden="true" className="language-split-witness-tail">
              {movingHandle === "top"
                ? `${projection.selected}${projection.outerSeam}${projection.after}`
                : projection.after}
            </span>
          </span>
        </span>
        <span className="language-split-slot" />
        {/* The moving partition is its own full-width block, so it reflows for
            real instead of inheriting the witness's line breaking. */}
        <span className="language-split-moving">
          <span className="language-split-label">
            {movingHandle === "top" ? (
              <>
                <span className="language-split-address-copy">
                  <span className="language-split-selected-copy language-split-block--selected">{projection.selected}</span>
                  <span className="language-split-seam">{projection.visibleOuterSeam}</span>
                </span>
                <span className="language-split-seam-tail">{projection.outerSeamTail}</span>
              </>
            ) : null}
            {projection.hasAfter ? (
              <span className="language-split-block--after">{projection.after}</span>
            ) : null}
          </span>
        </span>
      </span>
    </div>
  );
}

function StretchHandleButton({
  descriptionId,
  handle,
  locale,
  onBeginAdjustment,
  onFocusRestored,
  onPreciseGesture,
  onRequestFocusRestore,
  penActive,
  restoreFocusHandle,
  status,
  stretch,
}: {
  descriptionId: string;
  handle: "top" | "bottom";
  locale: CanvasLanguage;
  onBeginAdjustment: () => void;
  onFocusRestored: (handle: StretchHandle) => void;
  onPreciseGesture: () => void;
  onRequestFocusRestore: (handle: StretchHandle) => void;
  penActive: (timeStamp: number) => boolean;
  restoreFocusHandle: StretchHandle | null;
  status: "idle" | "requesting";
  stretch: ReturnType<typeof useStretch>;
}) {
  const controlRef = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (restoreFocusHandle !== handle) return;
    const control = controlRef.current;
    if (control === null || !control.isConnected) return;
    const group = control.closest<HTMLElement>(".elastic-preview");
    if (group?.inert) return;
    control.focus({ preventScroll: true });
    // A projected layout can replace the button across several layout epochs.
    // Keep this bounded request alive until the person leaves the control or
    // commits; every successor for the same semantic address can then restore
    // keyboard ownership without guessing how many frames reflow will take.
  }, [handle, restoreFocusHandle]);
  return (
    <button
      aria-describedby={descriptionId}
      aria-label={handle === "top" ? lassoAccessibilityCopy(locale).upperGripLabel : lassoAccessibilityCopy(locale).lowerGripLabel}
      aria-orientation="vertical"
      aria-valuemax={1}
      aria-valuemin={0}
      aria-valuenow={Number(stretch.amount.toFixed(3))}
      aria-valuetext={stretchValueText(stretch.amount, locale, stretch.dragging)}
      className={`stretch-handle stretch-handle--${handle}`}
      data-canvas-interactive
      data-active={stretch.activeHandle === handle || undefined}
      data-stretch-amount={Number(stretch.amount.toFixed(3))}
      data-stretch-commit-ready={stretch.amount > 0 || undefined}
      onFocus={() => onRequestFocusRestore(handle)}
      onPointerCancel={(event) => {
        event.stopPropagation();
        stretch.pointerCancel(event.pointerId);
      }}
      onLostPointerCapture={(event) => {
        event.stopPropagation();
        stretch.pointerCancel(event.pointerId);
      }}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (status === "requesting") return;
        // The grips sit outside the canvas owner, so they apply the same palm
        // rule themselves: a touch while a pen writes is not a stretch.
        if (isPalmPress(event.pointerType, penActive(event.timeStamp))) return;
        onFocusRestored(handle);
        if (stretch.pointerDown(handle, event)) {
          onBeginAdjustment();
          onPreciseGesture();
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // A detached target cannot retain pointer authority. Restore the
            // prior settled degree immediately instead of stranding drag mode.
            stretch.pointerCancel(event.pointerId);
          }
        }
      }}
      onPointerMove={(event) => stretch.pointerMove(event)}
      onPointerUp={(event) => {
        event.stopPropagation();
        if (!stretch.pointerUp(event)) return;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          onFocusRestored(handle);
          return;
        }
        if (!isStretchInteractionKey(event.key) || isImeKeydown(event.nativeEvent)) return;
        const cancel = isCancelEscape(event.nativeEvent);
        // The focused grip owns this key; the document Escape stack honours it.
        event.preventDefault();
        if (status === "requesting" && !cancel) return;
        onBeginAdjustment();
        if (cancel) {
          onFocusRestored(handle);
        } else if (event.key !== "Enter" && event.key !== " ") {
          onRequestFocusRestore(handle);
        }
        if (status !== "idle" && !cancel) stretch.reopen();
        stretch.keyDown(event.key, handle);
        onPreciseGesture();
      }}
      role="slider"
      ref={controlRef}
      type="button"
    />
  );
}

function arbitratedPointer(
  event: Pick<PointerEvent, "buttons" | "pointerId" | "pointerType" | "timeStamp">,
): ArbitratedPointer {
  return {
    pointerId: event.pointerId,
    pointerType: event.pointerType,
    buttons: event.buttons,
    timeStamp: event.timeStamp,
  };
}

function isEditableEventTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest("input, textarea, select, [contenteditable=true], [role=textbox]") !== null;
}

function hasNativeTextSelection(): boolean {
  const selection = window.getSelection();
  return selection !== null && !selection.isCollapsed && selection.toString().length > 0;
}

function selectedPassageCount(count: number, locale: CanvasLanguage): string {
  if (locale === "zh-CN") return `已选 ${count} 段文字`;
  if (locale === "zh-TW") return `已選 ${count} 段文字`;
  if (locale === "ja-JP") return `${count} 件を選択`;
  if (locale === "de-DE") return `${count} Passagen ausgewählt`;
  return `${count} passages selected`;
}

function summarizeSelectedLanguage(text: string, locale: CanvasLanguage): string {
  const normalized = text.replace(/\s+/gu, " ").trim();
  const characters = Array.from(normalized);
  if (characters.length <= 80) return normalized;
  const suffix = locale === "zh-CN" ? "…（已截断）"
    : locale === "zh-TW" ? "…（已截短）"
    : locale === "ja-JP" ? "…（省略）"
    : locale === "de-DE" ? "… (gekürzt)"
    : "… (truncated)";
  return `${characters.slice(0, 80).join("")}${suffix}`;
}

function stretchValueText(
  amount: number,
  locale: CanvasLanguage,
  dragging: boolean,
): string {
  if (amount === 0) {
    if (locale === "zh-CN") return "尚未设置展开程度";
    if (locale === "zh-TW") return "尚未設定展開程度";
    if (locale === "ja-JP") return "展開量は未設定です";
    if (locale === "de-DE") return "Noch kein Erweiterungsgrad";
    return "No expansion set";
  }
  const degree = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(amount);
  if (dragging) {
    if (locale === "zh-CN") return `${degree}；松手确定展开程度`;
    if (locale === "zh-TW") return `${degree}；放開以確定展開程度`;
    if (locale === "ja-JP") return `${degree}、放して展開量を決めます`;
    if (locale === "de-DE") return `${degree}; loslassen, um den Grad festzulegen`;
    return `${degree}; release to set the degree`;
  }
  if (locale === "zh-CN") return `${degree}；轻点选中框内确认展开；键盘可按回车或空格`;
  if (locale === "zh-TW") return `${degree}；輕點選取框內確認展開；鍵盤可按 Enter 或空白鍵`;
  if (locale === "ja-JP") return `${degree}、選択枠内をタップして確定。キーボードはEnterまたはSpace`;
  if (locale === "de-DE") return `${degree}; in die Auswahl tippen; per Tastatur Enter oder Leertaste`;
  return `${degree}; tap inside the selection to confirm; keyboard Enter or Space`;
}

function stretchStatusText(locale: CanvasLanguage): string {
  if (locale === "zh-CN") return "已确认，正在展开";
  if (locale === "zh-TW") return "已確認，正在展開";
  if (locale === "ja-JP") return "確定しました。展開中";
  if (locale === "de-DE") return "Bestätigt. Wird erweitert";
  return "Confirmed. Expanding";
}

function materialTextSuccessAnnouncement(
  motionHint: MaterialTextCommittedChange["motionHint"],
  locale: CanvasLanguage,
): string {
  if (motionHint === "settle") {
    if (locale === "zh-CN") return "已换一种说法，可撤销。";
    if (locale === "zh-TW") return "已換一種說法，可復原。";
    if (locale === "ja-JP") return "選択した文章を言い換えました。元に戻せます。";
    if (locale === "de-DE") return "Ausgewählten Text umformuliert. Rückgängig ist verfügbar.";
    return "Reworded selected passage. Undo is available.";
  }
  if (locale === "zh-CN") return "已展开所选文字，可撤销。";
  if (locale === "zh-TW") return "已展開所選文字，可復原。";
  if (locale === "ja-JP") return "選択した文章を展開しました。元に戻せます。";
  if (locale === "de-DE") return "Ausgewählten Text erweitert. Rückgängig ist verfügbar.";
  return "Expanded selected passage. Undo is available.";
}

function eligibleStretchSelection(input: Readonly<{
  candidate: SegmentSelection | null;
  currentText: string | null;
  view: "full" | "focus";
  focusNodeId: string | null;
  activeNodeIds: ReadonlySet<string>;
  tree: ThoughtTree;
}>): SegmentSelection | null {
  const { candidate } = input;
  if (candidate === null) return null;
  const node = input.tree.nodes[candidate.nodeId];
  if (
    node === undefined ||
    !input.activeNodeIds.has(candidate.nodeId) ||
    (input.view === "focus" && input.focusNodeId !== candidate.nodeId) ||
    input.currentText !== node.text ||
    !validateSelection(node.text, candidate, node.id).ok
  ) return null;
  return deriveExpandInPlaceLength(
    candidate.selectedText,
    node.text.slice(0, candidate.start),
    node.text.slice(candidate.end),
    1,
  ) === null ? null : candidate;
}

function clientViewport() {
  if (typeof window === "undefined") return undefined;
  const visual = window.visualViewport;
  return visual === null
    ? { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }
    : {
        left: visual.offsetLeft,
        top: visual.offsetTop,
        right: visual.offsetLeft + visual.width,
        bottom: visual.offsetTop + visual.height,
      };
}

function clientRect(rect: Pick<DOMRectReadOnly, "left" | "top" | "width" | "height">) {
  return Object.freeze({
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  });
}

function hasCoarsePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}

function rangeBoundsAroundContents(
  element: HTMLElement,
): Readonly<{ top: number; bottom: number }> | null {
  const range = document.createRange();
  range.selectNodeContents(element);
  const rects = Array.from(range.getClientRects()).filter(
    (candidate) => candidate.width > 0 && candidate.height > 0,
  );
  range.detach();
  if (rects.length === 0) return null;
  return Object.freeze({
    top: Math.min(...rects.map((rect) => rect.top)),
    bottom: Math.max(...rects.map((rect) => rect.bottom)),
  });
}

function rangeClientRectsAroundContents(
  element: HTMLElement,
): readonly Readonly<{ x: number; y: number; width: number; height: number }>[] {
  const range = document.createRange();
  range.selectNodeContents(element);
  const rects = normalizeClientRects(range.getClientRects());
  range.detach();
  return rects;
}

function selectionBounds(
  rects: readonly { x: number; y: number; width: number; height: number }[],
): { left: number; top: number; right: number; bottom: number } | null {
  if (rects.length === 0) return null;
  return {
    left: Math.min(...rects.map((rect) => rect.x)),
    top: Math.min(...rects.map((rect) => rect.y)),
    right: Math.max(...rects.map((rect) => rect.x + rect.width)),
    bottom: Math.max(...rects.map((rect) => rect.y + rect.height)),
  };
}

function normalizePointerType(value: string): CanvasPointerType {
  return value === "touch" || value === "pen" ? value : "mouse";
}

function documentFocusIsOwned(): boolean {
  const active = document.activeElement;
  // A browser may keep reporting focus inside a subtree that just became
  // inert, such as a leaving transient surface; nobody can act on it there.
  return active instanceof HTMLElement && active !== document.body && active.isConnected &&
    active.closest("[inert]") === null;
}

function projectCanvasTouchContact(
  pointerId: number,
  clientX: number,
  clientY: number,
  materialPlane: HTMLElement | null,
): CanvasTouchContact | null {
  if (
    materialPlane === null ||
    !Number.isSafeInteger(pointerId) ||
    pointerId < 0 ||
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY)
  ) return null;
  const bounds = materialPlane.getBoundingClientRect();
  if (!Number.isFinite(bounds.left) || !Number.isFinite(bounds.top)) return null;
  return Object.freeze({
    pointerId,
    x: clientX - bounds.left,
    y: clientY - bounds.top,
  });
}

type AdmissionFeedbackView = Readonly<{
  state: Exclude<AdmissionController["state"], { readonly phase: "idle" }>;
  /** The material lane the surface sits under while it is live. */
  box: Readonly<{ nodeId: string; x: number; y: number; height: number }> | null;
}>;

function admissionPresenceClose(
  presented: boolean,
  settlement: AdmissionController["settlement"],
): PresenceClose {
  if (!presented) return "preempted";
  switch (settlement?.outcome) {
    case "committed": return "finished";
    case "withdrawn": return "person";
    default: return "preempted";
  }
}

/**
 * Recording feedback under one material lane. Focus, announcements, and
 * height measurement follow the live phase; once the frame leaves `present`
 * the surface renders its frozen last content without handlers, owns no live
 * region, and becomes inert only after any focus inside it has been returned.
 */
function AdmissionFeedback({
  controller,
  frame,
  locale,
  onDismiss,
  onReturnFocus,
  onHeightChange,
  placeAnchor,
  presented,
  rootId,
}: {
  controller: AdmissionController;
  frame: PresenceFrame<AdmissionFeedbackView>;
  locale: CanvasLanguage;
  onDismiss: () => void;
  onReturnFocus: (basis: AdmissionFocusRestorationBasis | null, focusWasInside: boolean) => void;
  onHeightChange: (height: number) => void;
  /** Where a new admission would go now; held words may be placed only here. */
  placeAnchor: InteractionAdmissionAnchor | null;
  presented: boolean;
  rootId: string | null;
}) {
  const feedbackRef = useRef<HTMLDivElement>(null);
  const retryFocusRef = useRef(false);
  const liveState = controller.state;
  const previousLiveStateRef = useRef(liveState);
  const present = frame?.stage === "present";
  const view = frame?.view.state ?? null;
  const shownPhase = useSettledStatus<AdmissionController["state"]["phase"]>({
    scope: frame?.identity ?? null,
    value: view?.phase ?? null,
    // Capture starting or ending and every error are shown at once; waiting
    // for permission, transcription, or placement settles first.
    urgent: view?.phase === "recording" || view?.phase === "stopping" || view?.phase === "error",
    lingers: view?.phase !== "error",
  }, !present);
  // Modal chrome cuts the box while its work stays in flight; the lane keeps
  // the last measured height so a tall box does not reflow twice.
  const laneOwned = frame !== null || liveState.phase !== "idle";

  useLayoutEffect(() => {
    // Only a present surface is measured. A leaving one keeps its last height
    // until the reservation it belongs to is released.
    if (!present) return;
    const element = feedbackRef.current;
    if (element === null) return;
    const publishHeight = () => onHeightChange(Math.ceil(element.getBoundingClientRect().height));
    publishHeight();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(publishHeight);
    observer.observe(element);
    return () => observer.disconnect();
  }, [frame?.identity, onHeightChange, present]);
  useLayoutEffect(() => {
    if (!laneOwned) return;
    return () => onHeightChange(0);
  }, [laneOwned, onHeightChange]);
  useLayoutEffect(() => {
    const previousLiveState = previousLiveStateRef.current;
    previousLiveStateRef.current = liveState;
    if (!presented || document.visibilityState !== "visible") return;
    const firstButton = () => feedbackRef.current?.querySelector<HTMLButtonElement>("button");
    if (liveState.phase === "error") {
      retryFocusRef.current = false;
      firstButton()?.focus({ preventScroll: true });
      return;
    }
    if (liveState.phase === "recording" && retryFocusRef.current) {
      firstButton()?.focus({ preventScroll: true });
      retryFocusRef.current = false;
    }
    if (liveState.phase === "idle") {
      retryFocusRef.current = false;
      if (previousLiveState.phase !== "idle") {
        const active = document.activeElement;
        onReturnFocus(
          controller.settlement,
          active !== null && feedbackRef.current?.contains(active) === true,
        );
      }
    }
  }, [controller.settlement, liveState, onReturnFocus, presented]);
  useLayoutEffect(() => {
    // Declared after the focus effect: focus leaves before the surface
    // becomes inert, so it is returned rather than dropped to the body.
    const element = feedbackRef.current;
    if (element !== null) element.inert = !present;
  }, [frame?.identity, present]);

  const retry = () => {
    retryFocusRef.current = true;
    controller.retry();
  };

  if (frame === null || view === null) return null;
  const box = frame.view.box;
  const style = {
    transform: `translate3d(${box?.x ?? 0}px, ${(box?.y ?? 0) + (box?.height ?? 0) + 18}px, 0)`,
  } as CSSProperties;
  const label = shownPhase === null
    ? ""
    : shownPhase === "error" || shownPhase === "idle"
      ? admissionFeedbackMessage(locale, view)
      : admissionPhaseMessage(locale, shownPhase);
  const actions = admissionFeedbackActions(locale);
  const preview = view.phase === "recording" || view.phase === "error" ? view.transcript : undefined;
  const liveRegion = present
    ? view.phase === "error"
      ? { role: "alert" as const }
      : { role: "status" as const, "aria-live": "polite" as const }
    : {};
  return (
    <div
      className="admission-feedback"
      data-admission-anchor-node-id={box?.nodeId}
      data-canvas-interactive={present || undefined}
      data-phase={view.phase}
      data-presence={frame.stage}
      data-presence-close={frame.close ?? undefined}
      key={frame.identity}
      ref={feedbackRef}
      style={style}
    >
      <span aria-hidden="true" className="admission-feedback__signal" />
      <span aria-atomic="true" className="admission-feedback__label" {...liveRegion}>{label}</span>
      {preview ? (
        <span className="admission-feedback__preview" dir="auto">{preview}</span>
      ) : null}
      {view.phase === "recording" ? (
        <button onClick={present ? controller.stop : undefined} type="button">{actions.stop}</button>
      ) : view.phase === "error" && admissionHoldsTranscript(view) ? (
        <>
          {placeAnchor === null ? null : (
            <button onClick={present ? () => controller.place(placeAnchor) : undefined} type="button">
              {admissionPlacementLabel(locale, placeAnchor, rootId)}
            </button>
          )}
          <button onClick={present ? onDismiss : undefined} type="button">{actions.discard}</button>
        </>
      ) : view.phase === "error" ? (
        <>
          {view.errorCode === "STALE_TARGET" ? null : (
            <button onClick={present ? retry : undefined} type="button">{actions.retry}</button>
          )}
          <button onClick={present ? onDismiss : undefined} type="button">{actions.dismiss}</button>
        </>
      ) : (
        <button onClick={present ? controller.cancel : undefined} type="button">
          {admissionWithdrawLabel(locale, view.phase)}
        </button>
      )}
    </div>
  );
}

function normalizeDeltaMode(value: number): 0 | 1 | 2 {
  return value === 1 || value === 2 ? value : 0;
}

function readCssPixels(style: CSSStyleDeclaration, property: string, fallback: number) {
  const value = Number.parseFloat(style.getPropertyValue(property));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function readRequiredCssPixels(
  style: CSSStyleDeclaration,
  property: string,
): number | null {
  const value = Number.parseFloat(style.getPropertyValue(property));
  return Number.isFinite(value) && value > 0 ? value : null;
}

function samePresentationDamage(
  left: PresentationDamage | null,
  right: PresentationDamage | null,
): boolean {
  return left?.nodeId === right?.nodeId &&
    left?.topExtent === right?.topExtent &&
    left?.bottomExtent === right?.bottomExtent;
}

function dispatchToolIntent(intent: ToolIntent, props: RootedMaterialProps) {
  const { navigation, tree } = props;
  const toolTargetNode = resolveToolTargetNode(navigation, tree);
  if (
    !isCurrentToolIntent(
      {
        previewBranch: previewBranchEnabled(),
        view: navigation.mode,
        selected:
          toolTargetNode === null
            ? null
            : {
                nodeId: toolTargetNode.id,
                hasChildren: toolTargetNode.children.length > 0,
                isFolded: navigation.foldedNodeIds.has(toolTargetNode.id),
              },
        canUndo: props.canUndo,
        interaction: "idle",
      },
      intent,
    )
  ) {
    return;
  }
  applyToolIntent(intent, props);
}

function applyToolIntent(intent: ToolIntent, props: RootedMaterialProps) {
  const { navigation, tree } = props;
  switch (intent.type) {
    case "insert-child":
      if (navigation.mode === "full" && tree.nodes[intent.parentNodeId] !== undefined) {
        props.onInsertChild(intent.parentNodeId);
      }
      return;
    case "focus-node":
      if (navigation.mode === "full" && tree.nodes[intent.nodeId] !== undefined) {
        props.onFocusNode(intent.nodeId);
      }
      return;
    case "set-fold": {
      const node = tree.nodes[intent.nodeId];
      if (
        navigation.mode === "full" &&
        node !== undefined &&
        node.children.length > 0 &&
        navigation.foldedNodeIds.has(node.id) !== intent.folded
      ) {
        props.onToggleFold(node.id);
      }
      return;
    }
    case "show-full":
      if (navigation.mode === "focus") props.onExitFocus();
      return;
    case "undo":
      if (props.canUndo) props.onUndo();
      return;
    default:
      return assertNever(intent);
  }
}

function resolveToolTargetNode(
  navigation: NavigationState,
  tree: ThoughtTree,
) {
  const selectedNode = navigation.selectedNodeId === null
    ? null
    : tree.nodes[navigation.selectedNodeId] ?? null;
  if (selectedNode !== null) return selectedNode;
  if (navigation.mode !== "full" || tree.rootId === null) return null;
  const root = tree.nodes[tree.rootId] ?? null;
  if (root === null || !isDocumentRoot(tree, root.id)) return root;
  const firstId = root.children[0];
  return firstId === undefined ? null : tree.nodes[firstId] ?? null;
}

export function voiceToolLabel(input: Readonly<{
  anchor: InteractionAdmissionAnchor | null;
  firstAdmission: boolean;
  isPreviewReady: boolean;
  isRecording: boolean;
  isVoiceChecking: boolean;
  locale: CanvasLanguage;
  navigationMode: NavigationState["mode"];
  rewriteRecording: boolean;
  rewriteTargeted: boolean;
  rootId: string | null;
}>): string {
  const copy = voiceToolCopy(input.locale);
  if (input.rewriteRecording) return copy.stopRewriteDirection;
  // A live admission recording outranks a selected passage: Under records
  // while a passage stays selected, and Voice then stops it.
  if (input.isRecording) return copy.stopRecording;
  if (input.rewriteTargeted) return copy.recordRewriteDirection;
  if (input.firstAdmission) return copy.recordRootThought;
  if (input.anchor?.kind === "root") return copy.recordRootThought;
  if (input.anchor?.kind === "child" && input.anchor.parentNodeId === input.rootId) {
    return copy.recordTopLevelThought;
  }
  if (input.anchor?.kind === "child") return copy.recordBelowSelectedMaterial;
  if (input.navigationMode === "focus") return copy.unavailableInFocusView;
  if (input.isVoiceChecking) return copy.preparingVoiceInput;
  if (!input.isPreviewReady) return copy.unavailableInPreview;
  return copy.unavailableOutsideFullView;
}

const NO_WIKI_VIEWS: readonly WikiOccurrenceView[] = Object.freeze([]);

function noWikiViews(): readonly WikiOccurrenceView[] {
  return NO_WIKI_VIEWS;
}

/** Disclosed changes a passage's lens offers for review, outside an open takeover. */
function projectWikiReviews(
  views: readonly WikiOccurrenceView[],
): ReadonlyMap<string, readonly NodeActionWikiReview[]> {
  const reviews = new Map<string, NodeActionWikiReview[]>();
  for (const view of views) {
    if (!view.disclosed || view.takeover) continue;
    const list = reviews.get(view.nodeId) ?? [];
    list.push(Object.freeze({ id: view.id, heard: view.sourceText, canonical: view.canonicalText }));
    reviews.set(view.nodeId, list);
  }
  return reviews;
}

function wikiDescriptionCountsKey(views: readonly WikiOccurrenceView[]): string {
  const counts = new Map<string, number>();
  for (const view of views) {
    if (view.disclosed) counts.set(view.nodeId, (counts.get(view.nodeId) ?? 0) + 1);
  }
  return JSON.stringify([...counts]);
}

function parseWikiDescriptionCounts(key: string): ReadonlyMap<string, number> {
  return new Map(JSON.parse(key) as [string, number][]);
}

function subscribeNothing(): () => void {
  return () => undefined;
}

function voiceAdmissionIsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_MATTER_VOICE_ADMISSION_ENABLED !== "false";
}

function assertNever(value: never): never {
  throw new Error(`Unhandled tool intent: ${String(value)}`);
}
