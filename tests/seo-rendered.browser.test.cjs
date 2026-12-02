"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

const cases = [
  ["fraction", "Free Fraction Calculator: Simplify Fractions | FinPulse Hub", "Simplify a fraction, see its decimal value and understand how the greatest common divisor reduces the numerator and denominator."],
  ["decimal-fraction", "Free Decimal to Fraction Converter | FinPulse Hub", "Convert a decimal to a simplified fraction using a maximum-denominator limit. See the decimal approximation difference."],
  ["ratio", "Free Ratio Calculator: Simplify a Ratio | FinPulse Hub", "Reduce a two-term ratio to its simplest whole-number form. Enter non-negative integers and compare equivalent ratios."],
  ["average", "Free Average Calculator: Arithmetic Mean | FinPulse Hub", "Calculate the arithmetic mean of three values. See the total and how each entered value contributes to the average."],
  ["percentage-change", "Free Percentage Change Calculator | FinPulse Hub", "Calculate the percentage increase or decrease between an original value and a new value, with the signed change shown."],
  ["significant-figures", "Free Significant Figures Calculator | FinPulse Hub", "Round a number to a selected number of significant figures, with support for 1 to 15 significant digits."],
  ["square-root", "Free Square Root Calculator | FinPulse Hub", "Find the principal square root of a non-negative number and check the result by squaring it."],
  ["factorial", "Free Factorial Calculator: Calculate n! | FinPulse Hub", "Calculate the factorial of a non-negative whole number from 0 to 170, including the special case 0! = 1."],
  ["quadratic-equation", "Free Quadratic Equation Solver: Real & Complex Roots | FinPulse Hub", "Solve ax² + bx + c = 0 using the quadratic formula. Get real or complex roots and inspect the discriminant."],
  ["mean-median-mode", "Free Mean Median Mode Calculator: Five Values | FinPulse Hub", "Find the mean, median and mode of five values. Review the minimum, maximum and how repeated values determine the mode."]
,
  ["basic-arithmetic", "Free Basic Arithmetic Calculator | FinPulse Hub", "Add, subtract, multiply or divide two numbers and review the selected operation and entered values."],
  ["mixed-number", "Free Mixed Number Calculator: Convert to an Improper Fraction | FinPulse Hub", "Convert a mixed number into an improper fraction and decimal, with whole-number and denominator validation."],
  ["proportion", "Free Proportion Calculator: Solve for x | FinPulse Hub", "Solve the proportion a:b = c:x by cross multiplication and find the missing fourth value."],
  ["percent-error", "Free Percent Error Calculator: Absolute Percentage Error | FinPulse Hub", "Compare an observed value with an expected reference and calculate the absolute percent error."],
  ["rounding", "Free Rounding Calculator: Decimal Places and Rounding Direction | FinPulse Hub", "Round a number to a selected decimal precision using nearest, upward or downward rounding."],
  ["scientific-notation", "Free Scientific Notation Converter: Significant Figures | FinPulse Hub", "Convert a finite number to normalized scientific notation with a selected number of significant figures."],
  ["exponent", "Free Exponent Calculator: Calculate Powers | FinPulse Hub", "Raise a finite base to a selected exponent and check that the result is within the supported numeric range."],
  ["cube-root", "Free Cube Root Calculator: Positive and Negative Values | FinPulse Hub", "Find the real cube root of a positive, zero or negative number and review the result for real-number calculations."],
  ["nth-root", "Free Nth Root Calculator: Real Root Solver | FinPulse Hub", "Calculate a real nth root using an integer root index from 1 to 99, with negative-value validation."],
  ["gcd", "Free GCD Calculator: Greatest Common Divisor | FinPulse Hub", "Find the greatest common divisor of two safe integers using the Euclidean algorithm."],
  ["lcm", "Free LCM Calculator: Least Common Multiple of Two Integers | FinPulse Hub", "Find the least common multiple of two safe integers, including negative inputs and zero. See how the LCM relates to the greatest common divisor."],
  ["prime-checker", "Free Prime Number Checker: Test Integer Primality | FinPulse Hub", "Check whether an integer is prime using trial division. Review the definition, the treatment of values below two and the supported input limit."],
  ["prime-factorization", "Free Prime Factorization Calculator: Prime Factors & Powers | FinPulse Hub", "Break an integer into prime factors and their exponents. Check the supported range and see how the factors multiply back to the input."],
  ["modulo", "Free Modulo / Remainder Calculator: Positive Remainder for Any Sign | FinPulse Hub", "Calculate the modulo remainder for finite dividends and non-zero divisors. See how negative inputs are normalized to a non-negative remainder."],
  ["pythagorean", "Free Pythagorean Theorem Calculator: Find the Hypotenuse | FinPulse Hub", "Find the hypotenuse of a right triangle from its two perpendicular sides. Review the Pythagorean formula and non-negative side-length limits."],
  ["circle", "Free Circle Calculator: Area, Circumference & Diameter | FinPulse Hub", "Calculate a circle's area, circumference and diameter from its radius. Review the three formulas and the supported non-negative radius input."],
  ["triangle-area", "Free Triangle Area Calculator: Base & Perpendicular Height | FinPulse Hub", "Calculate triangle area from a base and its perpendicular height. Check the area formula and why the height must meet the base at a right angle."],
  ["linear-equation", "Free Linear Equation Solver: Solve ax + b = 0 | FinPulse Hub", "Solve a one-variable linear equation in the form ax + b = 0. Review the solution and how zero coefficients affect whether a unique answer exists."],
  ["simultaneous-equations", "Free Simultaneous Equations Solver: Two Linear Equations | FinPulse Hub", "Solve two linear equations with two unknowns using determinants. Review the coefficient matrix, unique-solution condition and worked example."],
  ["polynomial-calculator", "Free Polynomial Calculator: Evaluate a Cubic & Derivative | FinPulse Hub", "Evaluate a polynomial up to degree three and calculate its first derivative at x. See the coefficient form, worked example and scope limits."],

  ["logarithm", "Free Logarithm Calculator: Calculate Any Valid Base | FinPulse Hub", "Calculate a real logarithm for a positive value and positive base other than one. Review the change-of-base formula and domain limits."],
  ["matrix-operations", "Free Matrix Operations Calculator: Add, Subtract & Multiply 2×2 Matrices | FinPulse Hub", "Add, subtract or multiply two 2×2 matrices. Enter all eight elements and review the resulting matrix and multiplication order."],
  ["matrix-determinant", "Free Matrix Determinant Calculator: 2×2 Matrix Determinant | FinPulse Hub", "Calculate the determinant of a 2×2 matrix using ad − bc. Check whether the matrix is singular and whether an inverse can exist."],
  ["matrix-inverse", "Free Matrix Inverse Calculator: Find the Inverse of a 2×2 Matrix | FinPulse Hub", "Find the inverse of a non-singular 2×2 matrix. Review its determinant, inverse formula and why a zero determinant prevents inversion."],
  ["complex-number", "Free Complex Number Calculator: Add, Subtract, Multiply & Divide | FinPulse Hub", "Perform addition, subtraction, multiplication or division on two complex numbers. Review real and imaginary parts of the result."],
  ["sequence-calculator", "Free Arithmetic & Geometric Sequence Calculator: Find the nth Term | FinPulse Hub", "Find a selected term in an arithmetic or geometric sequence. Enter the first term, common difference or ratio, and term number."],
  ["series-sum", "Free Series Sum Calculator: Arithmetic & Geometric Series | FinPulse Hub", "Sum a finite arithmetic or geometric series. Enter the first term, common difference or ratio, and number of terms."],
  ["permutation", "Free Permutation Calculator: Ordered Arrangements of n and r | FinPulse Hub", "Calculate the number of ordered arrangements when selecting r objects from n. Enter whole numbers and review the permutation formula."],
  ["combination", "Free Combination Calculator: Unordered Selections of n and r | FinPulse Hub", "Calculate the number of unordered selections when choosing r objects from n. Enter whole numbers and review the combination formula."],
  ["probability", "Free Probability Calculator: AND, OR & Neither for Independent Events | FinPulse Hub", "Calculate AND, inclusive OR or neither probabilities for two independent events. Enter each probability from zero to one."]
,
  ["variance-standard-deviation","Free Variance & Standard Deviation Calculator: Sample and Population | FinPulse Hub","Calculate population or sample variance and standard deviation. Compare the n and n−1 formulas and review the mean and data spread."],
  ["z-score","Free Z-Score Calculator: Standardize a Value | FinPulse Hub","Calculate a z-score from an observed value, mean and positive standard deviation. See how far the value is from the mean."],
  ["correlation","Free Pearson Correlation Calculator: Measure Linear Association | FinPulse Hub","Calculate Pearson's r for paired X and Y observations. Review the direction and strength of a linear relationship without implying causation."],
  ["linear-regression","Free Linear Regression Calculator: Least-Squares Line & R² | FinPulse Hub","Fit a simple least-squares regression line to paired X and Y values. Calculate slope, intercept and R-squared for a linear model."],
  ["confidence-interval","Free Confidence Interval Calculator: Z-Based Mean Interval | FinPulse Hub","Estimate a two-sided z confidence interval for a sample mean using standard deviation, sample size and a 90%, 95% or 99% level."],
  ["age-calculator","Free Age Calculator: Years, Months & Days Between Dates | FinPulse Hub","Calculate calendar age in completed years, months and days between a birth date and a reference date, including leap-day anniversaries."],
  ["date-difference","Free Date Difference Calculator: Days, Weeks & Direction | FinPulse Hub","Find elapsed calendar days and weeks between two dates. See whether the end date is later or earlier without inclusive endpoint counting."],
  ["add-days","Free Add Days Calculator: Add or Subtract Calendar Days | FinPulse Hub","Add a positive or negative whole-day offset to a Gregorian date. Calculate the resulting date with UTC calendar arithmetic."],
  ["subtract-days","Free Subtract Days Calculator: Count Back from a Date | FinPulse Hub","Subtract a non-negative whole number of calendar days from a date and find the resulting Gregorian date, including month and year changes."],
  ["business-days","Free Business Days Calculator: Weekends & Custom Holidays | FinPulse Hub","Count business days between dates with selectable weekend patterns and a manual holiday list. Public holidays are not fetched automatically."],
  ["working-days","Free Working Days Calculator: Workweek & Holiday Exclusions | FinPulse Hub","Count working days using a selectable workweek and manually entered holidays. Choose Mon–Fri, Sun–Thu, Mon–Sat or Sun–Fri."],
  ["iso-week","Free ISO Week Number Calculator: Week & Week-Year | FinPulse Hub","Find the ISO-8601 week number and week-based year for a date. Check dates near New Year when the ISO year can differ."],
  ["day-of-year","Free Day of Year Calculator: Ordinal Date & Days Remaining | FinPulse Hub","Find the ordinal day number for a Gregorian date and see how many days remain in its year, including leap-year handling."],
  ["days-in-month","Free Days in Month Calculator: Gregorian Month Length | FinPulse Hub","Find the number of days in any Gregorian month and year. February length is calculated with the century-aware leap-year rule."],
  ["leap-year","Free Leap Year Checker: Gregorian Calendar Rule | FinPulse Hub","Check whether a year is a Gregorian leap year. Apply the divisible-by-4, century and divisible-by-400 rules."],
  ["calendar-month","Free Calendar Month View: Monday or Sunday Start | FinPulse Hub","Generate a Gregorian month calendar with Monday-first or Sunday-first columns. View the month dates and blank cells outside the month."],
  ["recurring-date","Free Recurring Date Calculator: Repeat Dates by Interval | FinPulse Hub","List dates recurring every set number of days, weeks, months or years. Review month-end clamping and the 1,000-occurrence limit."],
  ["term-duration","Free Term Duration Calculator: Inclusive or Elapsed Days | FinPulse Hub","Calculate calendar days and weeks between a term start and end date. Choose whether to count the end date as a full day."],
  ["time-duration","Free Time Duration Calculator: Elapsed Hours, Minutes & Seconds | FinPulse Hub","Calculate elapsed time between two date-time values. Review total minutes and seconds, local-time interpretation and daylight-saving validation."],
  ["time-difference","Free Time Difference Calculator: Clock Times & Overnight Mode | FinPulse Hub","Find the difference between two clock times, including overnight intervals. Enable next-day mode when the end time is earlier."],
  ["add-time","Free Add Time Calculator: Add Hours, Minutes & Seconds | FinPulse Hub","Add hours, minutes and seconds to a clock time. See the wrapped result and how many calendar days the duration crosses."],
  ["subtract-time","Free Subtract Time Calculator: Subtract Hours, Minutes & Seconds | FinPulse Hub","Subtract a duration from a 24-hour clock time. Review the wrapped clock result and previous-day offset when subtraction crosses midnight."],
  ["countdown-timer","Free Countdown Timer Calculator: Time Until a Date & Time | FinPulse Hub","Calculate days, hours, minutes and seconds remaining between a reference date-time and a target. Expired targets show zero remaining."],
  ["event-countdown","Free Event Date Countdown Calculator: Days Until a Date | FinPulse Hub","Count calendar days from a reference date to an event. See upcoming, today or past-event status and the signed date difference."],
  ["date-to-unix","Free Date to Unix Timestamp Converter: Seconds & Milliseconds | FinPulse Hub","Convert an ISO date-time into Unix seconds or milliseconds since 1970-01-01 UTC. Offset-free inputs use your device time zone."],
  ["unix-to-date","Free Unix Timestamp to Date Converter: UTC & Local Time | FinPulse Hub","Convert a Unix timestamp in seconds or milliseconds into ISO UTC, UTC text and browser-local date-time formats."],
  ["world-clock","Free World Clock: Current Time in an IANA Time Zone | FinPulse Hub","View the device's current instant in a selected IANA time zone, including its local date, clock time and current UTC offset."],
  ["timezone-converter","Free Time Zone Converter: Convert Date & Time Between Zones | FinPulse Hub","Convert a local date-time from a selected source IANA zone to a destination zone. Apply date-specific UTC offsets and DST rules."],
  ["utc-offset","Free UTC Offset Calculator: Time Zone Offset by Date | FinPulse Hub","Find the UTC offset for a selected IANA time zone at a specific instant. Review offset hours, minutes and local date-time."],
  ["meeting-time-planner","Free Meeting Time Planner: Compare Three Time Zones | FinPulse Hub","Convert one meeting time across three distinct IANA time zones. Compare local dates, clock times and UTC offsets before inviting attendees."],
  ["length-converter","Free Length Converter: Metric, Imperial & Nautical Units | FinPulse Hub","Convert millimeters, centimeters, meters, kilometers, inches, feet, yards, miles and nautical miles using standard length factors."],
  ["mass-converter","Free Weight / Mass Converter: Kilograms, Pounds, Ounces & More | FinPulse Hub","Convert milligrams, grams, kilograms, tonnes, ounces, pounds and stone through standard kilogram reference factors."],
  ["temperature-converter","Free Temperature Converter: Celsius, Fahrenheit & Kelvin | FinPulse Hub","Convert Celsius, Fahrenheit and Kelvin using scale offsets and multipliers. Inputs below absolute zero are rejected."],
  ["area-converter","Free Area Unit Converter: Square Meters, Acres, Hectares & More | FinPulse Hub","Convert square millimeters, centimeters, meters, kilometers, hectares, acres, square feet and square yards through m²."],
  ["volume-converter","Free Volume Unit Converter: Liters, Milliliters, US & Imperial Gallons | FinPulse Hub","Convert liters, milliliters, cubic meters, US kitchen measures, US gallons and Imperial gallons without mixing systems."],
  ["speed-converter","Free Speed Converter: km/h, mph, m/s, ft/s & Knots | FinPulse Hub","Convert speed between kilometers per hour, miles per hour, meters per second, feet per second and knots."],
  ["pressure-converter","Free Pressure Converter: Pa, kPa, bar, atm, psi & mmHg | FinPulse Hub","Convert pascals, kilopascals, megapascals, bar, atmospheres, psi and millimeters of mercury using pascals as the base unit."],
  ["energy-converter","Free Energy Converter: Joules, Calories, kWh, BTU & More | FinPulse Hub","Convert joules, kilojoules, megajoules, calories, kilocalories, watt-hours, kilowatt-hours, BTU and electronvolts."],
  ["power-converter","Free Power Converter: Watts, Kilowatts, Horsepower & BTU/h | FinPulse Hub","Convert watts, kilowatts, megawatts, mechanical horsepower, metric horsepower and BTU per hour through watts."],
  ["frequency-converter","Free Frequency Converter: Hz, kHz, MHz, GHz & RPM | FinPulse Hub","Convert hertz, kilohertz, megahertz, gigahertz and revolutions per minute using cycles per second as the reference."],
  ["angle-converter","Free Angle Converter: Degrees, Radians, Gradians & More | FinPulse Hub","Convert degrees, radians, gradians, turns, arcminutes and arcseconds with a selectable direction and standard angular-unit factors."],
  ["fuel-economy-converter","Free Fuel Economy Converter: km/L, MPG & L/100 km | FinPulse Hub","Convert fuel economy between kilometers per liter, liters per 100 km and US or Imperial miles per gallon using regional factors."],
  ["density-converter","Free Density Converter: kg/m³, g/cm³, g/mL & More | FinPulse Hub","Convert density between kg/m³, g/cm³, g/mL, kg/L and imperial units through a consistent mass-per-volume reference."],
  ["cooking-measurement-converter","Free Cooking Measurement Converter: Cups, Tbsp, Tsp & mL | FinPulse Hub","Convert common US and metric kitchen volume measures including cups, tablespoons, teaspoons, fluid ounces, liters and milliliters."],
  ["data-storage-converter","Free Data Storage Converter: Bytes, KB, MB, GB, GiB & More | FinPulse Hub","Convert storage values between decimal SI units and binary IEC units, keeping KB and KiB definitions separate and explicit."],
  ["data-transfer-speed-converter","Free Data Transfer Speed Converter: Mbps, MB/s, Gbps & More | FinPulse Hub","Convert network throughput between bits per second and bytes per second across kilo, mega and giga decimal prefixes."],
  ["download-time-estimator","Free Download Time Estimator: File Size & Internet Speed | FinPulse Hub","Estimate ideal download duration from file size and connection speed, with decimal file units, bit and byte rates, and practical limits."],
  ["number-base-converter","Free Number Base Converter: Binary, Octal, Decimal & Hex | FinPulse Hub","Convert whole integers between binary, octal, decimal and hexadecimal using exact BigInt arithmetic without floating-point rounding."],
  ["roman-numeral-converter","Free Roman Numeral Converter: Convert Numbers to Roman Numerals | FinPulse Hub","Encode integers as canonical Roman numerals or decode valid Roman numeral strings within the conventional range from 1 to 3,999."],
  ["paper-size-converter","Free Paper Size Converter: ISO A4, A3, Letter, Legal & More | FinPulse Hub","Compare ISO A-series and B-series paper dimensions with Letter, Legal, Tabloid and Executive sizes in portrait or landscape orientation."],
  ["word-counter","Free Word Counter: Count Words, Unique Words & Text | FinPulse Hub","Count words and unique words in pasted text using Unicode-aware letter and number tokens, with a quick overview of text length."],
  ["character-counter","Free Character Counter: Characters, Words, UTF-8 Bytes & More | FinPulse Hub","Count grapheme clusters, Unicode code points, UTF-16 units and UTF-8 bytes to understand text length across scripts and emoji."],
  ["sentence-counter","Free Sentence Counter: Count Sentences in Any Text | FinPulse Hub","Estimate sentence count from common English and Unicode sentence punctuation, alongside word and character totals for the same text."],
  ["paragraph-counter","Free Paragraph Counter: Count Text Paragraphs & Lines | FinPulse Hub","Count non-empty text blocks separated by blank lines and review total lines and words in the same input."],
  ["reading-time-calculator","Free Reading Time Calculator: Estimate Minutes from Word Count | FinPulse Hub","Estimate reading duration from a text's word count and a user-selected reading speed between 30 and 1,500 words per minute."],
  ["case-converter","Free Case Converter: Uppercase, Lowercase, Title & camelCase | FinPulse Hub","Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case or kebab-case with Unicode-aware handling."],
  ["text-reverser","Free Text Reverser: Reverse Characters or Word Order | FinPulse Hub","Reverse text by grapheme clusters or reverse the order of whitespace-separated words while preserving each word's spelling."],
  ["duplicate-line-remover","Free Duplicate Line Remover: Remove Repeated Text Lines | FinPulse Hub","Remove duplicate lines while keeping the first occurrence, with exact, case-insensitive or trimmed comparison modes."],
  ["text-compare-diff","Free Text Compare / Diff Tool: Find Added and Removed Lines | FinPulse Hub","Compare two text blocks and identify unchanged, added and removed lines using a bounded line-based longest common subsequence diff."],
  ["whitespace-cleaner","Free Whitespace Cleaner: Trim Spaces, Blank Lines & Line Endings | FinPulse Hub","Clean pasted text by trimming each line, collapsing repeated spaces, removing blank lines, normalizing line endings or trimming all edges."],
  ["line-sorter", "Free Line Sorter | FinPulse Hub", "Sort pasted lines alphabetically or numerically with locale-aware ordering, optional de-duplication and preserved line content.", "Line Sorter"],
  ["text-to-slug-generator", "Free Text-to-Slug Generator | FinPulse Hub", "Turn titles into lowercase URL-friendly slugs using Unicode normalization, punctuation cleanup and hyphen-separated words.", "Text-to-Slug Generator"],
  ["html-entity-encoder-decoder", "Free HTML Entity Encoder / Decoder | FinPulse Hub", "Encode reserved HTML characters or decode supported HTML entities in text, with local processing and no server upload.", "HTML Entity Encoder / Decoder"],
  ["url-encoder-decoder", "Free URL Encoder / Decoder | FinPulse Hub", "Encode or decode URL components with percent-encoding validation, including Unicode text, without changing a full URL structure.", "URL Encoder / Decoder"],
  ["base64-encoder-decoder", "Free Base64 Encoder / Decoder | FinPulse Hub", "Encode UTF-8 text to Base64 or decode valid padded Base64 back to UTF-8, with strict validation and local processing.", "Base64 Encoder / Decoder"],
  ["json-formatter-validator", "Free JSON Formatter & Validator | FinPulse Hub", "Validate JSON syntax, format it with indentation or compact it into one line, with clear errors for malformed input.", "JSON Formatter & Validator"],
  ["html-formatter", "Free HTML Formatter | FinPulse Hub", "Reformat HTML-like markup by separating adjacent tags onto readable lines, without running or rendering the supplied source.", "HTML Formatter"],
  ["css-formatter", "Free CSS Formatter | FinPulse Hub", "Format compact CSS with readable rule and declaration spacing after basic delimiter checks, without changing styles intentionally.", "CSS Formatter"],
  ["javascript-formatter", "Free JavaScript Formatter | FinPulse Hub", "Add readable line breaks to JavaScript source using conservative formatting and delimiter checks; the supplied code is never executed.", "JavaScript Formatter"],
  ["html-css-js-minifier", "Free HTML/CSS/JS Minifier | FinPulse Hub", "Apply conservative whitespace and comment reduction to HTML, CSS or JavaScript source without compiler-level optimization.", "HTML/CSS/JS Minifier"],
  ["uuid-generator", "Free UUID Generator | FinPulse Hub", "Generate one, five or ten UUID version 4 identifiers locally with the Web Crypto API and selectable lowercase or uppercase output.", "UUID Generator"],
  ["regex-tester", "Free Regex Tester (safe local matching) | FinPulse Hub", "Test a bounded regular-expression pattern against short local text, with supported flags and conservative rejection of risky constructs.", "Regex Tester (safe local matching)"],
  ["color-code-converter", "Free Color Code Converter (HEX/RGB/HSL) | FinPulse Hub", "Convert opaque color values between HEX, RGB and HSL notation, with channel and percentage range validation.", "Color Code Converter (HEX/RGB/HSL)"],
  ["unix-timestamp-unit-helper", "Free Unix Timestamp Unit Helper | FinPulse Hub", "Scale safe-integer Unix timestamp quantities between seconds and milliseconds without converting dates or time zones.", "Unix Timestamp Unit Helper"],
  ["markdown-previewer", "Free Markdown Previewer | FinPulse Hub", "Preview a supported Markdown subset with headings, paragraphs, lists and horizontal rules; raw HTML is escaped, not executed.", "Markdown Previewer"],
  ["gpa-calculator", "Free GPA Calculator | FinPulse Hub", "Calculate credit-weighted term GPA from grade rows using illustrative US 4.0 or Bangladesh 5.0 grade-point mappings.", "GPA Calculator"],
  ["cgpa-calculator", "Free CGPA Calculator | FinPulse Hub", "Update cumulative GPA using previous CGPA, completed credits, semester GPA and new credits on the same 4.0 or 5.0 scale.", "CGPA Calculator"],
  ["grade-calculator", "Free Grade Calculator | FinPulse Hub", "Convert earned marks into a percentage and an illustrative US A–F or Bangladesh letter grade profile.", "Grade Calculator"],
  ["exam-percentage-calculator", "Free Exam Percentage Calculator | FinPulse Hub", "Calculate exam percentage from marks obtained and total marks, with selectable zero, one or two decimal places.", "Exam Percentage Calculator"],
  ["marks-required-calculator", "Free Marks Required Calculator | FinPulse Hub", "Calculate additional marks needed on remaining assessments to reach a target overall percentage and check whether it is attainable.", "Marks Required Calculator"],
  ["weighted-grade-calculator", "Free Weighted Grade Calculator | FinPulse Hub", "Calculate a course percentage from four component scores and weights, validating that all component weights total 100%.", "Weighted Grade Calculator"],
  ["final-exam-grade-calculator", "Free Final Exam Grade Calculator | FinPulse Hub", "Estimate the final-exam percentage needed to reach a target overall grade from the current grade and final exam weight.", "Final Exam Grade Calculator"],
  ["semester-gpa-planner", "Free Semester GPA Planner | FinPulse Hub", "Estimate the GPA required across upcoming credits to reach a target cumulative GPA on a selected 4.0 or 5.0 scale.", "Semester GPA Planner"],
  ["attendance-percentage-calculator", "Free Attendance Percentage Calculator | FinPulse Hub", "Calculate current class attendance and estimate how many remaining classes must be attended to reach a target percentage.", "Attendance Percentage Calculator"],
  ["study-time-planner", "Free Study Time Planner | FinPulse Hub", "Divide a total study-time goal across available days and sessions, with break time reported separately from focused study.", "Study Time Planner"],
  ["reading-schedule-planner", "Free Reading Schedule Planner | FinPulse Hub", "Plan pages per day and estimated reading time from a total page count, available days, reading pace and daily sessions.", "Reading Schedule Planner"],
  ["assignment-grade-tracker", "Free Assignment Grade Tracker | FinPulse Hub", "Track assignment marks from named rows and calculate the pooled percentage from total earned and maximum points.", "Assignment Grade Tracker"],
  ["concrete-volume-calculator", "Free Concrete Volume Calculator | FinPulse Hub", "Estimate rectangular concrete volume for a slab, footing or beam, with a user-entered waste allowance and metric or imperial dimensions.", "Concrete Volume Calculator"],
  ["brick-quantity-estimator", "Free Brick Quantity Estimator | FinPulse Hub", "Estimate brick count from net wall area, brick dimensions, mortar joint thickness and a user-entered waste allowance.", "Brick Quantity Estimator"],
  ["cement-sand-aggregate-estimator", "Free Cement / Sand / Aggregate Estimator | FinPulse Hub", "Estimate cement, sand and coarse aggregate quantities from wet volume, a user-entered mix ratio, dry-volume factor and bag mass.", "Cement / Sand / Aggregate Estimator"],
  ["paint-quantity-calculator", "Free Paint Quantity Calculator | FinPulse Hub", "Estimate paint litres from net surface area, manufacturer coverage, number of coats and a user-entered waste allowance.", "Paint Quantity Calculator"],
  ["tile-quantity-calculator", "Free Tile Quantity Calculator | FinPulse Hub", "Estimate tile count from the area to cover, tile length and width, plus a cutting and breakage allowance.", "Tile Quantity Calculator"],
  ["flooring-material-estimator", "Free Flooring Material Estimator | FinPulse Hub", "Estimate flooring packs from net floor area, pack coverage and a waste allowance, with selectable flooring material type.", "Flooring Material Estimator"],
  ["roofing-area-calculator", "Free Roofing Area Calculator | FinPulse Hub", "Estimate sloped rectangular roof area from building dimensions, rise and run, overhang and a material allowance.", "Roofing Area Calculator"],
  ["room-area-calculator", "Free Room Area Calculator | FinPulse Hub", "Calculate rectangular room floor area and perimeter using consistent metre or foot dimensions.", "Room Area Calculator"],
  ["wall-area-calculator", "Free Wall Area Calculator | FinPulse Hub", "Estimate gross wall area and net paintable or finish area after subtracting measured door and window openings.", "Wall Area Calculator"],
  ["gravel-volume-calculator", "Free Gravel Volume Calculator | FinPulse Hub", "Estimate gravel volume and approximate mass from length, width, depth, waste allowance and editable bulk density.", "Gravel Volume Calculator"],
  ["fence-material-estimator", "Free Fence Material Estimator | FinPulse Hub", "Estimate fence posts, rail length and picket count from total run, gate openings, post spacing and picket dimensions.", "Fence Material Estimator"],
  ["fuel-cost-calculator", "Free Fuel Cost Calculator | FinPulse Hub", "Estimate trip fuel quantity and cost from distance, fuel economy and a manually entered price using metric or US mpg units.", "Fuel Cost Calculator"],
  ["electricity-bill-estimator", "Free Electricity Bill Estimator | FinPulse Hub", "Estimate an electricity bill from entered kWh usage, a manual per-unit tariff, fixed charge and tax or surcharge percentage.", "Electricity Bill Estimator"],
  ["bill-split-calculator", "Free Bill Split Calculator | FinPulse Hub", "Split a shared bill equally or by positive custom weights. Review each participant share and the total allocation.", "Bill Split Calculator"],
  ["unit-price-comparator", "Free Unit Price Comparator | FinPulse Hub", "Compare two products using normalized price per kilogram, litre or item. Both quantities must use the same basis.", "Unit Price Comparator"],
  ["sales-commission-calculator", "Free Sales Commission Calculator | FinPulse Hub", "Estimate commission from eligible sales and an entered rate, with an optional fixed bonus at a defined threshold.", "Sales Commission Calculator"],
  ["study-topic-organizer", "Free Study Topic Organizer | FinPulse Hub", "Organize distinct user-entered topics into sequential or round-robin revision sessions without ranking topic importance.", "Study Topic Organizer"],
  ["qr-code-generator", "Free QR Code Generator | FinPulse Hub", "Create a downloadable QR image from entered text or a URL in the browser, with selectable error correction and image size.", "QR Code Generator"],
  ["sleep-duration-calculator", "Free Sleep Duration Calculator | FinPulse Hub", "Calculate elapsed time between entered sleep and wake timestamps, including intervals that cross midnight.", "Sleep Duration Calculator"],
  ["bedtime-planner", "Free Bedtime Planner | FinPulse Hub", "Calculate a planned bedtime by subtracting a user-entered duration and optional wind-down allowance from wake-up time.", "Bedtime Planner"],
  ["wake-up-time-planner", "Free Wake-up Time Planner | FinPulse Hub", "Add user-selected elapsed-time intervals to a bedtime and display the resulting clock times and date offsets.", "Wake-up Time Planner"],
  ["sleep-schedule-consistency-tracker", "Free Sleep Schedule Consistency Tracker | FinPulse Hub", "Summarize variation in entered bedtime clock times against a chosen reference, including overnight clock wrap.", "Sleep Schedule Consistency Tracker"],
  ["sleep-log-summary", "Free Sleep Log Summary | FinPulse Hub", "Summarize entered sleep-duration records with count, mean, minimum, maximum and range; no quality score is inferred.", "Sleep Log Summary"],
  ["running-pace-calculator", "Free Running Pace Calculator | FinPulse Hub", "Calculate average running time per kilometre or mile from an entered distance and elapsed time.", "Running Pace Calculator"],
  ["running-speed-calculator", "Free Running Speed Calculator | FinPulse Hub", "Calculate average running speed in kilometres or miles per hour from distance and elapsed time.", "Running Speed Calculator"],
  ["distance-time-pace-calculator", "Free Distance-Time-Pace Calculator | FinPulse Hub", "Solve for distance, elapsed time or pace from the other two values using consistent distance units.", "Distance-Time-Pace Calculator"],
  ["race-finish-time-predictor", "Free Race Finish Time Predictor | FinPulse Hub", "Estimate a target-distance time from a reference performance using an adjustable Riegel-style exponent; results are approximate.", "Race Finish Time Predictor"],
  ["race-split-calculator", "Free Race Split Calculator | FinPulse Hub", "Divide a target distance and elapsed time into equal segments to inspect even-split distance and time.", "Race Split Calculator"],
  ["walking-pace-calculator", "Free Walking Pace Calculator | FinPulse Hub", "Calculate average walking pace and speed from entered distance and elapsed time, without setting an activity target.", "Walking Pace Calculator"],
  ["hiking-time-estimator", "Free Hiking Time Estimator | FinPulse Hub", "Estimate route time from entered distance, elevation gain and user-selected pace assumptions; terrain conditions are not modeled.", "Hiking Time Estimator"],
  ["cycling-speed-calculator", "Free Cycling Speed Calculator | FinPulse Hub", "Calculate average cycling speed from entered distance and elapsed time, with kilometre or mile output.", "Cycling Speed Calculator"],
  ["cycling-time-distance-calculator", "Free Cycling Time & Distance Calculator | FinPulse Hub", "Solve a missing cycling distance, elapsed time or average speed from the other two entered values.", "Cycling Time & Distance Calculator"],
  ["swimming-pace-calculator", "Free Swimming Pace Calculator | FinPulse Hub", "Calculate average swim pace per selected pool-distance unit from entered distance and elapsed time.", "Swimming Pace Calculator"],
  ["swimming-interval-planner", "Free Swimming Split Calculator | FinPulse Hub", "Divide an entered swim distance and elapsed time into equal segments for a mathematical split summary.", "Swimming Split Calculator"],
  ["rowing-pace-calculator", "Free Rowing Pace Calculator | FinPulse Hub", "Calculate average rowing pace per 500 metres or kilometre from entered distance and elapsed time.", "Rowing Pace Calculator"],
  ["exercise-session-duration-calculator", "Free Session Duration Calculator | FinPulse Hub", "Add user-entered time-block durations and gaps to calculate total elapsed session time.", "Session Duration Calculator"],
  ["interval-training-timer", "Free Interval Schedule Calculator | FinPulse Hub", "Calculate the total duration of a user-defined repeating interval pattern; this is a schedule estimate, not a live timer.", "Interval Schedule Calculator"],
  ["rest-interval-planner", "Free Gap Duration Calculator | FinPulse Hub", "Calculate total gaps between generic time segments using user-entered gap length and segment count.", "Gap Duration Calculator"],
  ["workout-session-planner-time-only", "Free Time Block Planner | FinPulse Hub", "Arrange user-entered time blocks and transition gaps into a simple schedule without selecting activities or intensity.", "Time Block Planner"],
  ["weekly-activity-minutes-tracker", "Free Weekly Time Log Summary | FinPulse Hub", "Summarize seven user-entered daily time records as a weekly total and daily average.", "Weekly Time Log Summary"],
  ["activity-goal-progress-tracker", "Free User-Defined Progress Calculator | FinPulse Hub", "Compare a user-entered completed value with their own target and calculate percentage progress and remaining amount.", "User-Defined Progress Calculator"],
  ["step-to-distance-converter", "Free Step-to-Distance Converter | FinPulse Hub", "Estimate distance from a step count and user-entered stride length, with kilometre or mile output.", "Step-to-Distance Converter"],
  ["distance-to-step-estimator", "Free Distance-to-Step Estimator | FinPulse Hub", "Estimate step count from entered distance and a user-supplied stride length; the result assumes a constant stride.", "Distance-to-Step Estimator"],
  ["elevation-gain-rate-calculator", "Free Elevation Gain Rate Calculator | FinPulse Hub", "Calculate average elevation gain per elapsed hour from entered ascent and duration.", "Elevation Gain Rate Calculator"],
  ["hiking-elevation-pace-calculator", "Free Hiking Elevation Pace Calculator | FinPulse Hub", "Summarize ascent per route distance and average elevation gain rate from entered route measurements.", "Hiking Elevation Pace Calculator"],
  ["breathing-exercise-timer", "Free Pattern Duration Calculator | FinPulse Hub", "Calculate total duration from two user-entered timing intervals and a cycle count; no breathing method is prescribed.", "Pattern Duration Calculator"],
  ["meditation-session-planner", "Free Meditation Session Planner | FinPulse Hub", "Add user-selected session and break durations to create a simple schedule with an optional start time.", "Meditation Session Planner"],
  ["hydration-log-tracker", "Free Hydration Log Tracker | FinPulse Hub", "Summarize user-entered beverage quantities and averages without setting a daily intake target or recommending fluid amounts.", "Hydration Log Tracker"],
  ["currency", "Free Currency Converter | FinPulse Hub", "Convert an entered amount with a published reference or manual exchange rate, then account for the entered provider fee to estimate the received amount.", "Currency Converter"],
  ["mortgage", "Free Mortgage Calculator: Payment & Interest | FinPulse Hub", "Estimate a mortgage payment from home price, down payment, rate and term. Compare total interest and optional extra monthly payments.", "Mortgage Calculator"],
  ["loan", "Free Loan Calculator: Monthly Payment & Total Cost | FinPulse Hub", "Calculate a fixed-rate loan payment, total interest and payoff schedule. Compare standard repayments with an optional extra monthly payment.", "Loan Calculator"],
  ["emi", "Free EMI Calculator: Equated Monthly Instalment | FinPulse Hub", "Work out the monthly EMI for a reducing-balance loan using principal, annual interest rate and tenure. See total repayment and interest.", "EMI Calculator"],
  ["compound", "Free Compound Interest Calculator: Growth & Deposits | FinPulse Hub", "Project compound growth from an opening balance, monthly deposits and an assumed annual rate. Compare scenarios without treating returns as guaranteed.", "Compound Interest Calculator"],
  ["percentage", "Free Percentage Calculator: Percent, Change & Reverse | FinPulse Hub", "Find a percentage of a value, calculate percentage increase or decrease, or reverse a percentage to find the original base amount.", "Percentage Calculator"],
  ["tip", "Free Tip Calculator | FinPulse Hub", "Calculate a bill tip, final total and equal per-person share from the bill amount, tip percentage and number of people.", "Tip Calculator"],
  ["car", "Free Auto / Car Loan Calculator | FinPulse Hub", "Estimate a vehicle loan payment after down payment, trade-in value and financed fees, with an optional extra monthly payment.", "Auto / Car Loan Calculator"],
  ["amortization", "Free Loan Amortization Calculator | FinPulse Hub", "Break down a fixed-rate loan payment into principal and interest by month, and compare the schedule with extra monthly payments.", "Loan Amortization Calculator"],
  ["savings", "Free Savings Goal Calculator: Monthly Deposit Needed | FinPulse Hub", "Estimate the monthly deposit needed to reach a savings target using current savings, time available and an assumed annual interest rate.", "Savings Goal Calculator"],
  ["freelance", "Free Freelance Hourly Rate Calculator | FinPulse Hub", "Estimate an hourly billing rate from a take-home income goal, annual business costs, tax reserve and billable working time.", "Freelance Hourly Rate Calculator"],
  ["margin", "Free Profit Margin Calculator | FinPulse Hub", "Calculate revenue less costs, then compare profit margin on revenue with markup on the entered cost amount.", "Profit Margin Calculator"],
  ["affordability", "Free Mortgage Affordability Calculator | FinPulse Hub", "Estimate a home-price ceiling from income, debts, down payment, mortgage rate, term and entered housing-cost limits.", "Mortgage Affordability Calculator"],
  ["payoff", "Free Mortgage Payoff & Extra Payment Calculator | FinPulse Hub", "Compare a standard mortgage schedule with extra monthly principal payments to estimate interest saved and months removed.", "Mortgage Payoff & Extra Payment Calculator"],
  ["refinance", "Free Mortgage Refinance Comparison | FinPulse Hub", "Compare current and proposed mortgage payments, closing costs, total interest and a simple payment-savings break-even estimate.", "Mortgage Refinance Comparison"],
  ["personal-loan", "Free Personal Loan Calculator | FinPulse Hub", "Estimate a fixed-rate personal loan payment, origination fee deducted from proceeds and a fee-adjusted annualized borrowing-cost estimate.", "Personal Loan Calculator"],
  ["student-loan", "Free Student Loan Repayment Calculator | FinPulse Hub", "Compare standard fixed-rate student-loan repayment with an extra monthly payment, including estimated interest and time saved.", "Student Loan Repayment Calculator"],
  ["simple-interest", "Free Simple Interest Calculator | FinPulse Hub", "Calculate interest on the original principal using an annual rate, elapsed days and a selectable 360-, 365- or 366-day basis.", "Simple Interest Calculator"],
  ["retirement", "Free Retirement Savings Calculator | FinPulse Hub", "Project retirement savings from a current balance, monthly contributions, assumed return and inflation, with an alternate return scenario.", "Retirement Savings Calculator"],
  ["401k", "Free 401k Contribution Calculator | FinPulse Hub", "Estimate employee 401(k) contributions, an employer match under entered plan rules and illustrative account growth over time.", "401k Contribution Calculator"],
  ["ira", "Free Roth vs Traditional IRA Comparison | FinPulse Hub", "Compare simplified Roth and Traditional IRA balances using an annual contribution budget, assumed return and current and future tax rates.", "Roth vs Traditional IRA Comparison"],
  ["inflation", "Free Inflation Calculator | FinPulse Hub", "Estimate a future cost and the purchasing power of a current amount under a constant annual inflation assumption.", "Inflation Calculator"],
  ["cd", "Free CD Calculator | FinPulse Hub", "Estimate a certificate-of-deposit maturity value and interest from an opening deposit, fixed APY and whole-month term.", "CD Calculator"],
  ["apy", "Free APY Calculator | FinPulse Hub", "Convert a nominal annual interest rate and compounding frequency into annual percentage yield and one-year interest.", "APY Calculator"],
  ["tax", "Free Tax Calculator | FinPulse Hub", "Estimate tax on an entered taxable amount using one flat rate and credits, with the effective rate and after-tax amount shown.", "Tax Calculator"],
  ["income-tax", "Free Income Tax Calculator | FinPulse Hub", "Estimate income tax using a selected supported 2026 jurisdiction profile, progressive brackets and entered eligible deductions.", "Income Tax Calculator"],
  ["sales-tax", "Free Sales Tax Calculator | FinPulse Hub", "Calculate a discounted checkout amount with sales tax, supporting both tax-added subtotal and tax-inclusive input modes.", "Sales Tax Calculator"],
  ["vat-gst", "Free VAT / GST Calculator | FinPulse Hub", "Add VAT or GST to a net amount or extract the included tax from a gross amount using the entered rate.", "VAT / GST Calculator"],
  ["tax-refund", "Free Tax Refund Estimator | FinPulse Hub", "Compare estimated total tax liability with withholding and additional credits to estimate a refund or remaining amount due.", "Tax Refund Estimator"],
  ["salary", "Free Salary Take-Home Calculator | FinPulse Hub", "Estimate annual, monthly and per-paycheck take-home pay from salary, selected tax profile, deductions and pay frequency.", "Salary Take-Home Calculator"],
  ["paycheck", "Free Paycheck Calculator | FinPulse Hub", "Estimate one pay period's gross and net pay from hourly hours, overtime multiplier, bonus and entered deductions.", "Paycheck Calculator"],
  ["payroll", "Free Payroll Calculator | FinPulse Hub", "Estimate monthly and annual employer payroll cost from employee count, average gross pay, employer tax rate and benefits.", "Payroll Calculator"],
  ["overtime", "Free Overtime Pay Calculator | FinPulse Hub", "Estimate regular earnings, overtime earnings and total gross pay using entered hours, hourly rate and overtime multiplier.", "Overtime Pay Calculator"],
  ["discount", "Free Discount Calculator | FinPulse Hub", "Apply a percentage discount and a second coupon, then estimate tax and shipping to calculate the checkout total.", "Discount Calculator"],
  ["exchange-fees", "Free Exchange Fee & Markup Calculator | FinPulse Hub", "Estimate the recipient amount and total exchange cost after a rate markup, percentage transfer fee and fixed provider fee.", "Exchange Fee & Markup Calculator"],
  ["transfer-compare", "Free International Money Transfer Cost Calculator | FinPulse Hub", "Compare two hypothetical transfer providers by estimated recipient amount after fixed fees, percentage fees and exchange-rate markups.", "International Money Transfer Cost Calculator"],
  ["freelance-project", "Free Freelance Project Pricing Calculator | FinPulse Hub", "Build a project quote from estimated labor hours, hourly rate, expenses, contingency allowance and target gross margin.", "Freelance Project Pricing Calculator"],
  ["freelancer-net-income", "Free Freelancer Net Income After Costs Calculator | FinPulse Hub", "Estimate freelance profit and remaining income after entered business expenses and a user-selected tax reserve percentage.", "Freelancer Net Income After Costs Calculator"],
  ["markup", "Free Markup Calculator | FinPulse Hub", "Calculate a markup amount and selling price from unit cost and markup percentage, and show the equivalent gross margin.", "Markup Calculator"],
  ["break-even", "Free Break-even Calculator | FinPulse Hub", "Estimate the unit sales and revenue required to cover fixed costs when selling price and variable cost per unit are entered.", "Break-even Calculator"],
  ["business-roi", "Free Business ROI Calculator: Simple Return on Investment | FinPulse Hub", "Calculate simple ROI, net gain and return multiple by comparing an entered ending value with the initial investment.", "Business ROI Calculator"],
  ["cash-flow", "Free Cash Flow Projection Calculator: Monthly Balance | FinPulse Hub", "Project monthly cash balances from opening cash, inflows, outflows and optional monthly growth assumptions.", "Cash Flow Projection Calculator"],
  ["rental-yield", "Free Rental Yield Calculator: Gross & Net Yield | FinPulse Hub", "Estimate gross and net rental yield from property price, monthly rent, vacancy allowance and annual operating costs.", "Rental Yield Calculator"],
  ["emergency-fund", "Free Emergency Fund Calculator: Savings Target & Gap | FinPulse Hub", "Estimate an emergency fund target from essential monthly expenses, chosen coverage months and current savings.", "Emergency Fund Calculator"],
  ["net-worth", "Free Net Worth Calculator: Assets Minus Liabilities | FinPulse Hub", "Estimate net worth by adding cash, investments and property, then subtracting loans and other liabilities.", "Net Worth Calculator"]
];

const cycle3And4Headings = {
  "business-roi": "Business ROI Calculator",
  "cash-flow": "Cash Flow Projection Calculator",
  "rental-yield": "Rental Yield Calculator",
  "emergency-fund": "Emergency Fund Calculator",
  "net-worth": "Net Worth Calculator",
  "basic-arithmetic": "Basic Arithmetic Calculator",
  "fraction": "Fraction Calculator",
  "mixed-number": "Mixed Number Calculator",
  "decimal-fraction": "Decimal to Fraction Converter",
  "ratio": "Ratio Calculator",
  "proportion": "Proportion Calculator",
  "average": "Average Calculator",
  "percentage-change": "Percentage Change Calculator",
  "percent-error": "Percent Error Calculator",
  "rounding": "Rounding Calculator",
  "significant-figures": "Significant Figures Calculator",
  "scientific-notation": "Scientific Notation Converter",
  "exponent": "Exponent Calculator",
  "square-root": "Square Root Calculator",
  "cube-root": "Cube Root Calculator",
  "nth-root": "Nth Root Calculator",
  "factorial": "Factorial Calculator",
  "gcd": "GCD Calculator",
  "lcm": "LCM Calculator",
  "prime-checker": "Prime Number Checker",
  "prime-factorization": "Prime Factorization Calculator",
  "modulo": "Modulo / Remainder Calculator",
  "pythagorean": "Pythagorean Theorem Calculator",
  "circle": "Circle Calculator",
  "triangle-area": "Triangle Area Calculator",
  "linear-equation": "Linear Equation Solver",
  "quadratic-equation": "Quadratic Equation Solver",
  "simultaneous-equations": "Simultaneous Equations Solver",
  "polynomial-calculator": "Polynomial Calculator",
  "logarithm": "Logarithm Calculator",
  "matrix-operations": "Matrix Operations Calculator",
  "matrix-determinant": "Matrix Determinant Calculator",
  "matrix-inverse": "Matrix Inverse Calculator",
  "complex-number": "Complex Number Calculator",
  "sequence-calculator": "Arithmetic & Geometric Sequence Calculator"
};

test("rendered SEO metadata and FAQPage JSON-LD for 220 routes across Batches 1–14", { timeout: 180000 }, async t => {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const path = pathname.replace(/^\/+/, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css"
        : path.endsWith(".js") ? "text/javascript"
        : path.endsWith(".svg") ? "image/svg+xml"
        : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const base = "http://127.0.0.1:" + server.address().port;
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

    for (const [id, expectedTitle, expectedDescription, expectedHeading] of cases) {
      await t.test(id, async () => {
        await page.goto(base + "/?tool=" + encodeURIComponent(id), { waitUntil: "load" });
        await page.locator(".seo-content details").first().waitFor();
        await page.waitForFunction(() => {
          const node = document.getElementById("tool-structured-data");
          if (!node?.textContent) return false;
          try {
            const data = JSON.parse(node.textContent);
            return Array.isArray(data["@graph"]) && data["@graph"].some(item => item["@type"] === "FAQPage");
          } catch { return false; }
        });

        assert.equal(await page.title(), expectedTitle, id + " rendered title");
        const visibleHeading = expectedHeading || cycle3And4Headings[id];
        if (visibleHeading) {
          assert.equal(await page.locator(".heading h2").textContent(), visibleHeading, id + " visible H2");
          assert.ok(expectedTitle.includes(visibleHeading), id + " title includes visible H2");
        }
        assert.equal(
          await page.locator('meta[name="description"]').getAttribute("content"),
          expectedDescription,
          id + " rendered meta description"
        );

        const expectedCanonical = base + "/?tool=" + encodeURIComponent(id);
        assert.equal(await page.locator('link[rel="canonical"]').count(), 1, id + " has exactly one canonical link");
        assert.equal(
          await page.locator('link[rel="canonical"]').getAttribute("href"),
          expectedCanonical,
          id + " canonical URL excludes the client-only hash"
        );

        const visibleFaqs = await page.locator(".seo-content details").evaluateAll(nodes =>
          nodes.map(node => ({
            question: node.querySelector("summary")?.textContent?.trim() || "",
            answer: node.querySelector("p")?.textContent?.trim() || ""
          }))
        );
        assert.equal(visibleFaqs.length, 4, id + " has four visible FAQs");
        assert.ok(visibleFaqs.every(faq => faq.question && faq.answer), id + " FAQ questions and answers are non-empty");

        const structured = await page.locator("#tool-structured-data").evaluate(node => JSON.parse(node.textContent));
        const faqPage = structured["@graph"].find(item => item["@type"] === "FAQPage");
        assert.ok(faqPage, id + " has FAQPage JSON-LD");
        const structuredFaqs = faqPage.mainEntity.map(item => ({
          question: item.name,
          answer: item.acceptedAnswer?.text || ""
        }));
        assert.deepEqual(structuredFaqs, visibleFaqs, id + " JSON-LD exactly matches visible FAQs");

        const software = structured["@graph"].find(item => item["@type"] === "SoftwareApplication");
        assert.ok(software, id + " has SoftwareApplication JSON-LD");
      });
    }
    await t.test("tool routes skip unused directory mapping while the homepage loads it", async () => {
      const toolPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
      let toolMappingRequests = 0;
      await toolPage.route("**/tool-category-mapping.json", async route => {
        toolMappingRequests++;
        await route.continue();
      });
      await toolPage.goto(base + "/?tool=hydration-log-tracker", { waitUntil: "load" });
      await toolPage.locator(".heading h2").waitFor({ state: "visible", timeout: 5000 });
      assert.ok((await toolPage.locator(".heading h2").textContent()).trim().length > 0);
      assert.ok(await toolPage.locator(".seo-content").isVisible());
      assert.equal(toolMappingRequests, 0, "tool routes do not fetch the hidden homepage directory");
      await toolPage.close();

      const homePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const mappingResponse = homePage.waitForResponse(response => response.url().includes("tool-category-mapping.json"));
      await homePage.goto(base + "/", { waitUntil: "load" });
      const response = await mappingResponse;
      assert.equal(response.status(), 200, "homepage still loads the canonical tool directory");
      assert.equal(await homePage.locator('link[rel="canonical"]').count(), 1, "homepage has exactly one runtime canonical");
      assert.equal(await homePage.locator('link[rel="canonical"]').getAttribute("href"), base + "/", "homepage canonical is self-referential");
      await homePage.close();
    });
    await page.close();
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test("all 220 sitemap tool URLs render crawlable metadata and canonical output", { timeout: 240000 }, async () => {
  const sitemap = await readFile(join(process.cwd(), "sitemap.xml"), "utf8");
  const ids = [...sitemap.matchAll(/<loc>[^<]*[?&]tool=([^&#<]+)[^<]*<\/loc>/g)]
    .map(match => decodeURIComponent(match[1]));
  assert.equal(ids.length, 220, "sitemap contains exactly 220 tool URLs");
  assert.equal(new Set(ids).size, 220, "sitemap tool IDs are unique");

  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const path = pathname.replace(/^\/+/, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css"
        : path.endsWith(".js") ? "text/javascript"
        : path.endsWith(".json") ? "application/json"
        : path.endsWith(".svg") ? "image/svg+xml"
        : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const base = "http://127.0.0.1:" + server.address().port;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

    for (const id of ids) {
      const response = await page.goto(base + "/?tool=" + encodeURIComponent(id), { waitUntil: "domcontentloaded" });
      assert.equal(response?.status(), 200, id + " route HTTP status");
      await page.locator(".seo-content details").first().waitFor({ state: "attached", timeout: 8000 });

      const rendered = await page.evaluate(() => {
        const canonical = document.querySelector('link[rel="canonical"]')?.href || "";
        const description = document.querySelector('meta[name="description"]')?.content || "";
        const robots = document.querySelector('meta[name="robots"]')?.content || "";
        const structuredNode = document.getElementById("tool-structured-data");
        let graph = [];
        try { graph = JSON.parse(structuredNode?.textContent || "{}")["@graph"] || []; } catch {}
        return {
          title: document.title,
          description,
          canonical,
          robots,
          heading: document.querySelector(".heading h2")?.textContent?.trim() || "",
          visibleFaqCount: document.querySelectorAll(".seo-content details").length,
          hasSoftwareApplication: graph.some(item => item["@type"] === "SoftwareApplication"),
          hasFaqPage: graph.some(item => item["@type"] === "FAQPage")
        };
      });

      assert.ok(rendered.title && !rendered.title.startsWith("FinPulse Hub — Free Online"), id + " has a tool-specific rendered title");
      assert.ok(rendered.description.length >= 50, id + " has a useful rendered meta description");
      assert.ok(rendered.heading, id + " has a visible tool heading");
      assert.ok(!/noindex/i.test(rendered.robots), id + " is not marked noindex");
      const canonical = new URL(rendered.canonical);
      assert.equal(canonical.searchParams.get("tool"), id, id + " canonical points to its own tool URL");
      assert.equal([...canonical.searchParams.keys()].some(key => key.startsWith("v_")), false, id + " canonical excludes all calculator input-state parameters");
      assert.ok(rendered.visibleFaqCount >= 1, id + " has visible SEO FAQ content");
      assert.ok(rendered.hasSoftwareApplication, id + " has SoftwareApplication structured data");
      assert.ok(rendered.hasFaqPage, id + " has FAQPage structured data");
    }
    await page.close();
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test("original HTML leaves canonical selection to the route-aware runtime", async () => {
  const html = await readFile(join(process.cwd(), "index.html"), "utf8");
  assert.doesNotMatch(html, /<link\b[^>]*\brel=["\']canonical["\']/i, "source HTML must not conflict with per-route JavaScript canonical URLs");
});


test("tool canonicals ignore non-route query parameters", async () => {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const path = pathname.replace(/^\\/+/, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css"
        : path.endsWith(".js") ? "text/javascript"
        : path.endsWith(".json") ? "application/json"
        : path.endsWith(".svg") ? "image/svg+xml"
        : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const base = "http://127.0.0.1:" + server.address().port;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

    await page.goto(base + "/?tool=currency&utm_source=search&utm_campaign=seo#tools", { waitUntil: "load" });
    await page.locator(".heading h2").waitFor({ state: "visible", timeout: 5000 });
    assert.equal(await page.locator('link[rel="canonical"]').count(), 1);
    assert.equal(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
      base + "/?tool=currency",
      "calculator canonical contains only its stable tool ID"
    );

    await page.goto(base + "/?utm_source=search#tool-directory", { waitUntil: "load" });
    await page.locator("#tool-links a").first().waitFor({ state: "visible", timeout: 5000 });
    assert.equal(await page.locator('link[rel="canonical"]').count(), 1);
    assert.equal(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
      base + "/",
      "homepage canonical excludes tracking parameters and fragments"
    );
    await page.close();
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
