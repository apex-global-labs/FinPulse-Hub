# FinPulse Hub SEO — Batch 6 Source Audit

**Date:** 2026-11-30  
**Scope:** 20 consecutive stable IDs 106–125. IDs 106–115 cover Date & Time; IDs 116–125 cover the first ten Unit & Data Conversion tools.  
**Sources reviewed:** `date-time-tools.js`, `date-time-core.js`, `unit-converter-tools.js`, `unit-converter-core.js`, existing converter tests and the current `FINANCE_SEO_CONTENT` renderer.  
**Implementation constraint:** Use the existing SEO content map and renderer. Do not change calculation formulas, engines, input contracts, stable IDs, routes or unit tables.

## Source-verified behavior and constraints

| ID | Tool | Source-verified behavior and important limits | Worked example |
|---:|---|---|---|
| 106 | Add Time | Adds finite hour/minute/second components to a strict HH:MM or HH:MM:SS start time; wraps the displayed clock into one day and reports signed day offset; absolute accumulated seconds limited to 1,000,000,000. | 09:30 + 2h 45m → 12:15:00, day offset 0. |
| 107 | Subtract Time | Subtracts non-negative finite duration components from a strict clock time; wraps at midnight and reports negative day offset when crossing into the previous day. | 00:30 − 1h → 23:30:00, day offset −1. |
| 108 | Countdown Timer | Calculates a target-minus-reference ISO date-time duration; expired/equal targets clamp remaining time to zero; this is an input-based calculation, not a continuously running background timer. | 2026-11-30 14:20 to 2026-12-31 23:59 → 31d 9h 39m remaining. |
| 109 | Event Date Countdown | Uses signed Gregorian calendar-day difference; headline clamps past events to zero while signed difference/status remain visible; counts calendar days, not hours or inclusive event day. | 2026-11-30 to 2026-12-31 → 31 days. |
| 110 | Date to Unix Timestamp | Strict ISO date-time parser; offset-free input uses device local time zone; supports Unix seconds (floor of milliseconds/1,000) or milliseconds. | 1970-01-01T00:00:00Z → 0 seconds and 0 milliseconds. |
| 111 | Unix Timestamp to Date | Accepts finite seconds or milliseconds; validates JavaScript supported date range; returns UTC ISO, UTC string and browser-local display. | 0 seconds → 1970-01-01T00:00:00.000Z. |
| 112 | World Clock | Formats the current device-clock instant in a selected valid IANA time zone and reports date-specific UTC offset; refresh/recalculate for a new reading. | 2026-01-01T00:00:00Z displayed in Asia/Dhaka → 2026-01-01 06:00:00, UTC+06:00. |
| 113 | Time Zone Converter | Interprets a wall-clock input in the selected source IANA zone, resolves one UTC instant and formats it in the destination zone; nonexistent spring-forward local times are rejected. | 2026-01-01 12:00 Asia/Dhaka → 2026-01-01 06:00 Europe/London. |
| 114 | UTC Offset Calculator | Interprets input date-time in device local time, then reports the selected IANA zone's offset for that instant; offset is date-specific and DST/history dependent. | On 2026-01-01, Asia/Dhaka offset is UTC+06:00. |
| 115 | Meeting Time Planner | Converts one source-zone meeting wall time to a UTC instant and displays it in exactly three distinct destination IANA zones; duplicate destination zones are rejected. Does not infer participant availability or best meeting slots. | 2026-01-01 12:00 Asia/Dhaka → Dhaka 12:00, London 06:00, New York 01:00. |
| 116 | Length Converter | Converts supported metric, imperial and nautical length units through meters; includes mm, cm, m, km, in, ft, yd, mi and nmi; finite input required. | 10 m → 32.80839895 ft. |
| 117 | Mass Converter | Converts supported mass units through kilograms; includes mg, g, kg, tonne, oz, lb and stone. Tool wording may say weight, but the physical quantity converted is mass. | 1 kg → 2.20462262 lb. |
| 118 | Temperature Converter | Converts Celsius, Fahrenheit and Kelvin with scale offsets; rejects temperatures below absolute zero and Kelvin inputs below 0. | 0°C → 32°F; −1 K is rejected. |
| 119 | Area Converter | Converts area units through square meters; includes mm², cm², m², km², hectares, acres, ft² and yd². | 1 hectare → 10,000 m². |
| 120 | Volume Converter | Converts volume through cubic meters; US customary and Imperial liquid units remain distinct. | 1 US gallon → 3.785411784 L; 1 Imperial gallon → 4.54609 L. |
| 121 | Speed Converter | Converts speed units through meters per second; includes m/s, km/h, mph, ft/s and knots. | 100 km/h → 27.77777778 m/s. |
| 122 | Pressure Converter | Converts pressure units through pascals; includes Pa, kPa, MPa, bar, atm, psi and mmHg. | 1 atm → 101,325 Pa. |
| 123 | Energy Converter | Converts energy through joules; includes J, kJ, MJ, cal, kcal, Wh, kWh, BTU and eV. | 1 kWh → 3,600,000 J. |
| 124 | Power Converter | Converts power through watts; includes W, kW, MW, mechanical hp, metric hp and BTU/h. Mechanical and metric horsepower are distinct factors. | 1 mechanical hp → 745.699871582 W. |
| 125 | Frequency Converter | Converts frequency through hertz; includes Hz, kHz, MHz, GHz and rpm. One rpm is 1/60 Hz. | 60 rpm → 1 Hz. |

## Content decisions

- Date/time content must distinguish clock-only arithmetic, calendar-day arithmetic, and date-time instant calculations.
- Countdown Timer is a calculated snapshot from two inputs; do not claim it continuously updates every second.
- Unix timestamp copy must distinguish seconds from milliseconds and disclose local-time interpretation for offset-free inputs.
- Time-zone content must explain IANA zone selection and date-specific DST offsets. Meeting Time Planner converts one instant; it does not infer availability.
- Converter copy must distinguish mass from force/weight in physical terms, Celsius/Fahrenheit/Kelvin offsets, US vs Imperial volume, mechanical vs metric horsepower, and decimal/binary unit definitions where relevant.
- Converter values are rounded for display (up to 10 fraction digits / 12 significant digits); formulas use the existing unit factors. No conversion tables or core formulas are to be changed.
- The conversion runs locally in the browser; no server/API data source is required.

## Status

- Source review: complete for all 20 stable IDs.
- SEO content: 20 page-specific records added to the existing `FINANCE_SEO_CONTENT` map; 20 rendered route assertions added.
- Source/domain tests: added in `tests/seo-batch-6.test.cjs` and registered in `npm test`.
- Formula/engine/unit-table changes: none made.
- Finance Calculator CI: passed (381/381 unit tests; API verification passed).
- Desktop/Mobile Browser Regression: passed (96/96 browser tests).
- Batch 6 rendered SEO metadata: 20/20 routes passed title, description, canonical, visible FAQ and FAQPage JSON-LD parity assertions.
- 220-tool functional audit: 220/220 tools passed on both desktop and mobile (440/440 executions; zero runtime errors).
- Candidate Lighthouse/CLS: mobile and desktop audits passed; CLS budget enforced successfully.
- Merge/deployment: not performed; PR #80 remains Draft-only.
- Editorial content/intent review remains pending; technical rendered-QA success does not mean editorially Ready.


## Protected editorial evidence reconciliation — 2026-12-01

- Batch 6 IDs 106–125 were reviewed without modifying existing content or code. Current-head Finance CI #46616425728 passed 244/244 tests and rendered SEO 220/220 routes; functional audit artifact 15470811953 passed 220 desktop + 220 mobile executions with zero failures/runtime errors. Lighthouse/CLS #46616425809 passed.
- Editorial status: complete by evidence reconciliation. Existing source-grounded conversion factors, formulas, examples, assumptions and exclusions remain unchanged.
