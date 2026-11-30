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
  ["whitespace-cleaner","Free Whitespace Cleaner: Trim Spaces, Blank Lines & Line Endings | FinPulse Hub","Clean pasted text by trimming each line, collapsing repeated spaces, removing blank lines, normalizing line endings or trimming all edges."],,
  ["line-sorter", "Free Line Sorter: Alphabetical, Numeric & Unique Lines | FinPulse Hub", "Sort pasted lines alphabetically or numerically with locale-aware ordering, optional de-duplication and preserved line content.", "Line Sorter"],
  ["text-to-slug-generator", "Free Text-to-Slug Generator: Create URL-Friendly Slugs | FinPulse Hub", "Turn titles into lowercase URL-friendly slugs using Unicode normalization, punctuation cleanup and hyphen-separated words.", "Text-to-Slug Generator"],
  ["html-entity-encoder-decoder", "Free HTML Entity Encoder / Decoder: Convert HTML Characters | FinPulse Hub", "Encode reserved HTML characters or decode supported HTML entities in text, with local processing and no server upload.", "HTML Entity Encoder / Decoder"],
  ["url-encoder-decoder", "Free URL Encoder / Decoder: Encode URL Components | FinPulse Hub", "Encode or decode URL components with percent-encoding validation, including Unicode text, without changing a full URL structure.", "URL Encoder / Decoder"],
  ["base64-encoder-decoder", "Free Base64 Encoder / Decoder: Convert UTF-8 Text | FinPulse Hub", "Encode UTF-8 text to Base64 or decode valid padded Base64 back to UTF-8, with strict validation and local processing.", "Base64 Encoder / Decoder"],
  ["json-formatter-validator", "Free JSON Formatter & Validator: Pretty Print or Compact JSON | FinPulse Hub", "Validate JSON syntax, format it with indentation or compact it into one line, with clear errors for malformed input.", "JSON Formatter & Validator"],
  ["html-formatter", "Free HTML Formatter: Format Markup with Readable Line Breaks | FinPulse Hub", "Reformat HTML-like markup by separating adjacent tags onto readable lines, without running or rendering the supplied source.", "HTML Formatter"],
  ["css-formatter", "Free CSS Formatter: Beautify CSS Rules and Declarations | FinPulse Hub", "Format compact CSS with readable rule and declaration spacing after basic delimiter checks, without changing styles intentionally.", "CSS Formatter"],
  ["javascript-formatter", "Free JavaScript Formatter: Beautify Source Without Execution | FinPulse Hub", "Add readable line breaks to JavaScript source using conservative formatting and delimiter checks; the supplied code is never executed.", "JavaScript Formatter"],
  ["html-css-js-minifier", "Free HTML/CSS/JS Minifier: Reduce Source Whitespace | FinPulse Hub", "Apply conservative whitespace and comment reduction to HTML, CSS or JavaScript source without compiler-level optimization.", "HTML/CSS/JS Minifier"],
  ["uuid-generator", "Free UUID Generator: Create Random Version 4 Identifiers | FinPulse Hub", "Generate one, five or ten UUID version 4 identifiers locally with the Web Crypto API and selectable lowercase or uppercase output.", "UUID Generator"],
  ["regex-tester", "Free Regex Tester (safe local matching): Test Patterns and Flags | FinPulse Hub", "Test a bounded regular-expression pattern against short local text, with supported flags and conservative rejection of risky constructs.", "Regex Tester (safe local matching)"],
  ["color-code-converter", "Free Color Code Converter (HEX/RGB/HSL): Convert Color Values | FinPulse Hub", "Convert opaque color values between HEX, RGB and HSL notation, with channel and percentage range validation.", "Color Code Converter (HEX/RGB/HSL)"],
  ["unix-timestamp-unit-helper", "Free Unix Timestamp Unit Helper: Seconds to Milliseconds | FinPulse Hub", "Scale safe-integer Unix timestamp quantities between seconds and milliseconds without converting dates or time zones.", "Unix Timestamp Unit Helper"],
  ["markdown-previewer", "Free Markdown Previewer: Preview Safe Markdown Locally | FinPulse Hub", "Preview a supported Markdown subset with headings, paragraphs, lists and horizontal rules; raw HTML is escaped, not executed.", "Markdown Previewer"],
  ["gpa-calculator", "Free GPA Calculator: Calculate Term GPA on 4.0 or 5.0 Scales | FinPulse Hub", "Calculate credit-weighted term GPA from grade rows using illustrative US 4.0 or Bangladesh 5.0 grade-point mappings.", "GPA Calculator"],
  ["cgpa-calculator", "Free CGPA Calculator: Combine Previous and Semester GPA by Credits | FinPulse Hub", "Update cumulative GPA using previous CGPA, completed credits, semester GPA and new credits on the same 4.0 or 5.0 scale.", "CGPA Calculator"],
  ["grade-calculator", "Free Grade Calculator: Convert Marks to a Letter Grade | FinPulse Hub", "Convert earned marks into a percentage and an illustrative US A–F or Bangladesh letter grade profile.", "Grade Calculator"],
  ["exam-percentage-calculator", "Free Exam Percentage Calculator: Marks Obtained as a Percentage | FinPulse Hub", "Calculate exam percentage from marks obtained and total marks, with selectable zero, one or two decimal places.", "Exam Percentage Calculator"],
  ["marks-required-calculator", "Free Marks Required Calculator: Find Marks Needed for a Target | FinPulse Hub", "Calculate additional marks needed on remaining assessments to reach a target overall percentage and check whether it is attainable.", "Marks Required Calculator"],
  ["weighted-grade-calculator", "Free Weighted Grade Calculator: Combine Scores and Course Weights | FinPulse Hub", "Calculate a course percentage from four component scores and weights, validating that all component weights total 100%.", "Weighted Grade Calculator"],
  ["final-exam-grade-calculator", "Free Final Exam Grade Calculator: Score Needed to Reach a Target | FinPulse Hub", "Estimate the final-exam percentage needed to reach a target overall grade from the current grade and final exam weight.", "Final Exam Grade Calculator"],
  ["semester-gpa-planner", "Free Semester GPA Planner: GPA Needed for a Target CGPA | FinPulse Hub", "Estimate the GPA required across upcoming credits to reach a target cumulative GPA on a selected 4.0 or 5.0 scale.", "Semester GPA Planner"],
  ["attendance-percentage-calculator", "Free Attendance Percentage Calculator: Current Rate and Classes Needed | FinPulse Hub", "Calculate current class attendance and estimate how many remaining classes must be attended to reach a target percentage.", "Attendance Percentage Calculator"],
  ["study-time-planner", "Free Study Time Planner: Divide Study Hours into Daily Sessions | FinPulse Hub", "Divide a total study-time goal across available days and sessions, with break time reported separately from focused study.", "Study Time Planner"],
  ["reading-schedule-planner", "Free Reading Schedule Planner: Daily Pages and Reading Time | FinPulse Hub", "Plan pages per day and estimated reading time from a total page count, available days, reading pace and daily sessions.", "Reading Schedule Planner"],
  ["assignment-grade-tracker", "Free Assignment Grade Tracker: Combine Earned and Possible Marks | FinPulse Hub", "Track assignment marks from named rows and calculate the pooled percentage from total earned and maximum points.", "Assignment Grade Tracker"],
  ["concrete-volume-calculator", "Free Concrete Volume Calculator: Slab, Footing and Beam Volume | FinPulse Hub", "Estimate rectangular concrete volume for a slab, footing or beam, with a user-entered waste allowance and metric or imperial dimensions.", "Concrete Volume Calculator"],
  ["brick-quantity-estimator", "Free Brick Quantity Estimator: Wall Area, Openings and Mortar Joints | FinPulse Hub", "Estimate brick count from net wall area, brick dimensions, mortar joint thickness and a user-entered waste allowance.", "Brick Quantity Estimator"],
  ["cement-sand-aggregate-estimator", "Free Cement / Sand / Aggregate Estimator: Mix Material Quantities | FinPulse Hub", "Estimate cement, sand and coarse aggregate quantities from wet volume, a user-entered mix ratio, dry-volume factor and bag mass.", "Cement / Sand / Aggregate Estimator"],
  ["paint-quantity-calculator", "Free Paint Quantity Calculator: Litres, Coats and Coverage | FinPulse Hub", "Estimate paint litres from net surface area, manufacturer coverage, number of coats and a user-entered waste allowance.", "Paint Quantity Calculator"],
  ["tile-quantity-calculator", "Free Tile Quantity Calculator: Estimate Tiles from Area and Size | FinPulse Hub", "Estimate tile count from the area to cover, tile length and width, plus a cutting and breakage allowance.", "Tile Quantity Calculator"],
  ["flooring-material-estimator", "Free Flooring Material Estimator: Packs from Floor Area and Coverage | FinPulse Hub", "Estimate flooring packs from net floor area, pack coverage and a waste allowance, with selectable flooring material type.", "Flooring Material Estimator"],
  ["roofing-area-calculator", "Free Roofing Area Calculator: Roof Pitch, Overhang and Surface Area | FinPulse Hub", "Estimate sloped rectangular roof area from building dimensions, rise and run, overhang and a material allowance.", "Roofing Area Calculator"],
  ["room-area-calculator", "Free Room Area Calculator: Floor Area and Perimeter | FinPulse Hub", "Calculate rectangular room floor area and perimeter using consistent metre or foot dimensions.", "Room Area Calculator"],
  ["wall-area-calculator", "Free Wall Area Calculator: Gross and Net Wall Surface | FinPulse Hub", "Estimate gross wall area and net paintable or finish area after subtracting measured door and window openings.", "Wall Area Calculator"],
  ["gravel-volume-calculator", "Free Gravel Volume Calculator: Estimate Layer Volume and Mass | FinPulse Hub", "Estimate gravel volume and approximate mass from length, width, depth, waste allowance and editable bulk density.", "Gravel Volume Calculator"],
  ["fence-material-estimator", "Free Fence Material Estimator: Posts, Rails and Pickets | FinPulse Hub", "Estimate fence posts, rail length and picket count from total run, gate openings, post spacing and picket dimensions.", "Fence Material Estimator"],
  ["fuel-cost-calculator", "Free Fuel Cost Calculator: Trip Fuel Use and Cost Estimate | FinPulse Hub", "Estimate trip fuel quantity and cost from distance, fuel economy and a manually entered price using metric or US mpg units.", "Fuel Cost Calculator"],
  ["electricity-bill-estimator", "Free Electricity Bill Estimator: kWh, Tariff, Fixed Charge and Tax | FinPulse Hub", "Estimate an electricity bill from entered kWh usage, a manual per-unit tariff, fixed charge and tax or surcharge percentage.", "Electricity Bill Estimator"]
];

test("rendered SEO metadata and FAQPage JSON-LD for 140 routes across Batches 1–9", { timeout: 180000 }, async t => {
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
        if (expectedHeading) {
          assert.equal(await page.locator(".heading h2").textContent(), expectedHeading, id + " visible H2");
          assert.ok(expectedTitle.includes(expectedHeading), id + " title includes visible H2");
        }
        assert.equal(
          await page.locator('meta[name="description"]').getAttribute("content"),
          expectedDescription,
          id + " rendered meta description"
        );

        const expectedCanonical = base + "/?tool=" + encodeURIComponent(id);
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
    await page.close();
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
