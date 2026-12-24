import assert from "node:assert/strict";
import { test } from "node:test";
import { formatUdemySaleRemaining, getActiveUdemySale, type ActiveUdemySale } from "./udemy-sale";

const time = (iso: string) => Date.parse(iso);
const verified: ActiveUdemySale = {
  state: "confirmed",
  checkedAt: "2026-12-25T10:00:00+09:00",
  displayUntil: "2026-12-25T15:00:00+09:00",
  endsAt: "2026-12-25T14:00:00+09:00",
  regularPrice: "3,600円",
  salePrice: "1,500円",
  discount: 58,
};

test("an explicitly published end time controls the countdown and expiry", () => {
  const now = time("2026-12-25T12:30:00+09:00");
  assert.equal(getActiveUdemySale(verified, now), verified);
  assert.equal(formatUdemySaleRemaining(verified.endsAt, now), "残り1時間30分");
  assert.equal(getActiveUdemySale(verified, time(verified.endsAt!) - 1), verified);
  assert.equal(getActiveUdemySale(verified, time(verified.endsAt!)), undefined);
  assert.equal(formatUdemySaleRemaining(verified.endsAt, time(verified.endsAt!)), undefined);
});

test("an unknown end time never uses the editorial cutoff as a countdown", () => {
  const withoutEnd: ActiveUdemySale = { ...verified, endsAt: undefined };
  const now = time("2026-12-25T12:30:00+09:00");
  assert.equal(getActiveUdemySale(withoutEnd, now), withoutEnd);
  assert.equal(formatUdemySaleRemaining(withoutEnd.endsAt, now), undefined);
  assert.equal(getActiveUdemySale(withoutEnd, time(verified.displayUntil)), undefined);
});

test("unverified, unavailable, stale, and invalid offers stay hidden", () => {
  const now = time("2026-12-25T12:30:00+09:00");
  assert.equal(getActiveUdemySale(undefined, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, state: "unavailable" }, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, state: "not-on-sale" }, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, displayUntil: "2026-12-25T11:00:00+09:00" }, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, checkedAt: "2026-12-24T12:30:00+09:00" }, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, checkedAt: "2026-12-25T12:31:00+09:00" }, now), undefined);
  assert.equal(getActiveUdemySale({ ...verified, endsAt: "2026-12-25T14:00:00" }, now), undefined);
});
