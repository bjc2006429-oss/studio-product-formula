import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "STUDIO PRODUCT FORMULA: [PRODUCT] on [SURFACE: matte white acrylic], [BACKGROUND: seamless soft-grey sweep], hero shot at 45° three-quarter angle, eye-level, 85mm lens, f/8, ISO 100, large softbox upper-left at 45°, white fill card right, subtle rim light, soft natural shadow, faint reflection beneath, true color, crisp label, ultra-sharp detail, commercial e-commerce photography, 4:5. Negative: no hands, no text, no watermark, no distortion, no extra objects.",
  "Example: matte black wireless earbuds case on white acrylic, soft-grey sweep, 45° angle, 85mm, f/8, softbox upper-left, soft shadow, crisp logo, 4:5, no hands/text/watermark.",
].join("\n");

// Every photographic decision is a locked slot with a default; only [PRODUCT] must change.
const words = entry.split(/\s+/).length;
if (entry.length < 1 || entry.length > 780 || words >= 120) {
  throw new Error(`entry must be 1-780 characters and under 120 words, got ${entry.length} characters and ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
