// Coordinates are fractions of the original 2560 × 1709 patio photograph.
export const patio = { width: 2560, height: 1709 };
export const redAnchor = { x: .388, base: .779, width: .085, aspect: 1 };
export const blueAnchor = { x: .665, base: .818, width: .1105, aspect: 1257 / 1293 };
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function photoFrame(width, height, anchor, positionY, initialX = .5, focusX = .5) {
  const scale = Math.max(width / patio.width, height / patio.height);
  const imageWidth = patio.width * scale;
  const imageHeight = patio.height * scale;
  const overflowX = Math.max(0, imageWidth - width);
  // On narrow screens, pan the photograph to keep the landing point visible.
  const positionX = width < 700 && overflowX > 0
    ? clamp((anchor.x * imageWidth - width * focusX) / overflowX, 0, 1)
    : initialX;
  const x = anchor.x * imageWidth - overflowX * positionX;
  const overflowY = Math.max(0, imageHeight - height);
  const initialY = anchor.base * imageHeight - overflowY * positionY;
  if (overflowY > 0 && (initialY < height * .60 || initialY > height * .92)) {
    positionY = clamp((anchor.base * imageHeight - height * .82) / overflowY, 0, 1);
  }
  const y = anchor.base * imageHeight - overflowY * positionY;
  const potWidth = imageWidth * anchor.width;
  const potHeight = potWidth / anchor.aspect;
  return { positionX, positionY, left: x - potWidth / 2, top: y - potHeight, width: potWidth, height: potHeight };
}
