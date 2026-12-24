import { describe, expect, it } from "@jest/globals";
import { Card } from "../src/common/Card.js";
import {
  encodeHTML,
  isValidGradient,
  renderError,
} from "../src/common/utils.js";

const PAYLOAD = '1"/><script>alert(1)</script>';

describe("SVG injection", () => {
  it("ignores markup in border_radius", () => {
    const svg = new Card({ border_radius: PAYLOAD }).render("");
    expect(svg).not.toContain("<script");
    expect(svg).toContain('rx="1"');
    expect(new Card({ border_radius: "abc" }).border_radius).toBe(4.5);
    expect(new Card({ border_radius: "0" }).border_radius).toBe(0);
  });

  it("rejects gradients with a non-numeric angle or a bad stop", () => {
    expect(isValidGradient(["90", "fff", "000"])).toBe(true);
    expect(isValidGradient([PAYLOAD, "fff", "000"])).toBe(false);
    expect(isValidGradient(["90", "fff", "000", PAYLOAD])).toBe(false);
  });

  it("escapes both error message lines", () => {
    expect(renderError(PAYLOAD, PAYLOAD)).not.toContain("<script");
  });

  it("keeps existing numeric entities and escapes everything else", () => {
    expect(encodeHTML("a & b <c> &#39; é")).toBe(
      "a &#38; b &#60;c&#62; &#39; &#233;",
    );
  });
});
