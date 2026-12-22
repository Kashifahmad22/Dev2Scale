/**
 * The five polygons of the Dev2Scale mark, in the logo's own SVG coordinates
 * (components/ui/Logo). Shared by the hero's Three.js sculpture and its SVG
 * poster so both are always the real logo.
 */
export type Side = "ember" | "blue";
export type Point = readonly [number, number];

export const MARK_CENTER: Point = [166, 96];

export const markPolygons: { side: Side; points: Point[] }[] = [
  { side: "ember", points: [[78, 36], [103, 36], [106, 42], [52, 106], [93, 152], [93, 170], [77, 170], [13, 106]] },
  { side: "ember", points: [[112, 91], [143, 77], [143, 164], [112, 177]] },
  { side: "ember", points: [[158, 31], [190, 16], [190, 131], [158, 147]] },
  { side: "blue", points: [[204, 79], [233, 67], [233, 114], [204, 128]] },
  { side: "blue", points: [[220, 35], [253, 35], [319, 106], [253, 176], [217, 176], [282, 106]] },
];
