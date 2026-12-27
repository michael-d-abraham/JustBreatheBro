import { feedbackMailUrl, PRIVACY_URL, TERMS_URL } from "@/lib/supportLinks";

describe("support links", () => {
  it("open our own secure pages", () => {
    for (const url of [PRIVACY_URL, TERMS_URL]) {
      expect(url).toMatch(/^https:\/\/breathbro\.app\//);
    }
  });

  it("builds a feedback email with the version, safely encoded", () => {
    const url = feedbackMailUrl({ version: "3.1.0", system: "iOS 27.3" });
    expect(url).toMatch(/^mailto:hello@breathbro\.app\?subject=/);
    expect(url).not.toMatch(/[\s\n]/);
    expect(decodeURIComponent(url)).toContain("App 3.1.0, iOS 27.3");
    expect(feedbackMailUrl({ version: null, system: "iOS 27" })).toContain("unknown");
  });
});
