import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { C } from "./brand";
import { project, threeCamera } from "./camera";
import { MacCursor } from "./Cursor";
import type { CursorTrack } from "./Cursor";
import { useFonts } from "./Fonts";
import { Grain } from "./kit";
import { BUTTON, Overlay, cardRect } from "./Overlay";
import { PlanLayer } from "./PlanLayer";
import { Scene3D } from "./Scene3D";
import { F, camAt } from "./timeline";

const HAS_AUDIO = true;

/** The cursor: drags the plan in, later clicks the wall, the thickness field and Export. */
function track(): CursorTrack {
  const card0 = cardRect(F.grab);
  const card1 = cardRect(F.release - 4);
  const wall = project(threeCamera(camAt(F.hover)), [0.6, 1.45, 4.975]);
  return {
    stops: [
      { f: 0, x: 210, y: 1180 },
      { f: F.grab - 2, x: card0.x + 100, y: card0.y + 75, leave: F.grab + 4 },
      { f: F.release - 4, x: card1.x + 100, y: card1.y + 75, leave: F.release + 10, ease: (t) => t },
      { f: F.release + 70, x: 1560, y: 1220 },
      { f: F.hover - 52, x: 1960, y: 980 },
      { f: F.hover, x: wall.x, y: wall.y, leave: F.click + 14 },
      { f: F.field, x: 1702, y: 452, leave: F.type + 30 },
      { f: F.press - 6, x: BUTTON.x + 300, y: BUTTON.y + 66, leave: F.done + 24 },
      { f: F.done + 80, x: 1980, y: 1160 },
    ],
    shapes: [
      { f: F.grab, shape: "grab" },
      { f: F.release + 2, shape: "arrow" },
      { f: F.field - 6, shape: "text" },
      { f: F.type + 28, shape: "arrow" },
      { f: F.press - 16, shape: "hand" },
    ],
    clicks: [F.grab, F.click, F.field, F.press],
    visible: [
      { f: 4, on: true },
      { f: F.release + 40, on: false },
      { f: F.hover - 52, on: true },
      { f: F.done + 40, on: false },
    ],
  };
}

const TRACK = track();

export function Film() {
  useFonts();
  const f = useCurrentFrame();
  const cam = camAt(f);
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <PlanLayer frame={f} cam={cam} cardRect={cardRect(F.release)} />
      <Scene3D frame={f} cam={cam} />
      <Overlay frame={f} cam={cam} />
      <MacCursor track={TRACK} frame={f} />
      {HAS_AUDIO && <Audio src={staticFile("film.wav")} />}
      <Grain frame={f} opacity={0.03} />
    </AbsoluteFill>
  );
}
