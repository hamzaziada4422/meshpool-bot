import { APP_LOGO_MESH_PATH, APP_LOGO_SIZE, APP_LOGO_SOLID } from "@openbot/brand/app-logo-shape";
import type { ContentImageMark } from "./content-images";
import { RIVAL_MARK_SHAPES, type RivalMarkName } from "./src/components/compare/rival-mark-shapes";

export const LOGO_BACKGROUND = APP_LOGO_SOLID.blue;
const LOGO_MESH_PATH = new Path2D(APP_LOGO_MESH_PATH);
export const FONT_FAMILY = '"Inter Variable", Inter, system-ui, sans-serif';

export function drawMark(
  context: CanvasRenderingContext2D,
  mark: ContentImageMark,
  x: number,
  y: number,
  size: number,
): void {
  if (mark === "openbot") drawOpenBotMark(context, x, y, size);
  else drawRivalMark(context, mark, x, y, size);
}

export function drawLogoMesh(context: CanvasRenderingContext2D, size: number, solid?: string): void {
  if (solid) {
    context.fillStyle = solid;
  } else {
    const gradient = context.createLinearGradient(0, 0, size, 0);
    gradient.addColorStop(0, APP_LOGO_SOLID.blue);
    gradient.addColorStop(1, APP_LOGO_SOLID.light);
    context.fillStyle = gradient;
  }
  context.fill(LOGO_MESH_PATH);
}

function drawOpenBotMark(context: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  context.save();
  context.translate(x, y);
  context.scale(size / APP_LOGO_SIZE, size / APP_LOGO_SIZE);
  drawLogoMesh(context, APP_LOGO_SIZE);
  context.restore();
}

function drawRivalMark(
  context: CanvasRenderingContext2D,
  mark: RivalMarkName,
  x: number,
  y: number,
  size: number,
): void {
  const shape = RIVAL_MARK_SHAPES[mark];
  const [minX, minY, boxWidth, boxHeight] = shape.viewBox;
  context.save();
  context.translate(x, y);
  context.scale(size / boxWidth, size / boxHeight);
  context.translate(-minX, -minY);
  context.fillStyle = "#ffffff";
  context.fill(new Path2D(shape.path), shape.fillRule ?? "evenodd");
  context.restore();
}

export function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}
