"use strict";

const date = new Date("2026-11-18T00:00:00Z");
const result = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
}).format(date);

console.log(result);

