import { expect, it } from "vitest";
import { version } from "next/package.json";

it("설치된 Next.js 안정 버전은 15.5.29 이상이다", () => {
  const minimumVersion = "15.5.29";
  expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  expect(
    version.localeCompare(minimumVersion, "en", { numeric: true }),
    `설치된 Next.js ${version}은 최소 버전 ${minimumVersion}보다 낮습니다.`,
  ).toBeGreaterThanOrEqual(0);
});
