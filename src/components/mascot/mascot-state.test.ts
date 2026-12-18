import { describe, expect, it } from "vitest";
import { getMascotPose } from "@/components/mascot/mascot-state";

describe("mascot section mapping", () => {
  it.each([
    ["hero", "wave"], ["about", "curious"], ["skills", "focused"], ["projects", "proud"],
    ["journey", "thinking"], ["contact", "happy"], ["footer", "idle"],
  ] as const)("maps %s to %s", (section, pose) => expect(getMascotPose(section)).toBe(pose));

  it("falls back to idle for an unknown or missing section", () => {
    expect(getMascotPose("unknown")).toBe("idle");
    expect(getMascotPose(undefined)).toBe("idle");
  });
});
