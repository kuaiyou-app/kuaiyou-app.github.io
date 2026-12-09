import { extractExecutionMode } from "@/lib/skills";

describe("extractExecutionMode", () => {
  it("classifies V2 sequence and whenSeen skills cleanly", () => {
    expect(
      extractExecutionMode({ schema_version: 2, body: { kind: "sequence" } })
    ).toBe("V2_SEQUENCE");
    expect(
      extractExecutionMode({ schema_version: 2, body: { kind: "whenSeen" } })
    ).toBe("V2_WHEN_SEEN");
    expect(extractExecutionMode({ schema_version: 2 })).toBe("SKILL_V2");
  });

  it("preserves V1 goal executionMode resolution", () => {
    expect(extractExecutionMode({ executionMode: "reactive" })).toBe("REACTIVE");
    expect(
      extractExecutionMode({
        goals: [
          { constraints: { executionMode: "ONCE" } },
          { constraints: { executionMode: "REPEAT" } },
        ],
      })
    ).toBe("MIXED");
    expect(extractExecutionMode({})).toBe("DEFAULT");
  });
});
