# Outdoor Dining Helper Design Language

> An unofficial helper for New York City restaurant owners applying for a sidewalk or roadway cafe license. Mobile web first, used at the curb and at a desk.

## Source and coverage

| Item | Detail |
|---|---|
| Reference 1 | Gojek iOS, "Upgrade to GoPay Plus", 7 screens. https://mobbin.com/flows/04fa737a-c7a4-4a34-b375-1e41e56a20cf |
| Reference 2 | Gojek iOS, "Other top-up methods", 6 screens. https://mobbin.com/flows/4bcb6e6f-0f29-4ad0-89b3-3fd5207e3f8b |
| Screens seen | 3 of 7 and 3 of 6, as low-resolution previews, plus 8 screens from two related Gojek flows returned by the same search |
| Method | Visual read only. No Figma file, no DOM, no measured values |
| Extracted on | December 12, 2026 |

**How to read the values.** Anything under "Observed in the reference" is a visual estimate. The token tables are what the prototype implements, and they are the source of truth.

**Brand boundary.** This language adopts the reference's patterns: structure, density, control shapes, and hierarchy. It does not copy the brand: no logo, wordmark, product name, proprietary typeface, illustration, or exact brand color. The typeface, palette values, and illustration here are original or open-licensed.

---

## 1. Visual Theme

**Theme statement:** bold, rounded, direct utility

**Character:** White cards sit on a light gray page. Type is heavy and friendly, controls are pills, and one green means "act here." Nothing is decorative except a single illustration on the first screen. Status is never left to prose: it is always a pill with an icon.

**References:**
- Gojek iOS payment flows (step header, pill buttons, grouped rows, bottom sheets, numbered steps)
- iOS grouped lists and bottom sheets
- Plus Jakarta Sans (type character)

**Observed in the reference**
- A header with a back arrow, a bold left-aligned title, a small step label, and a segmented progress bar
- Full-width pill buttons in deep green, some with an arrow in a white circle at the trailing edge
- Outlined pill chips for quick choices, and outlined pills for secondary actions
- White rounded cards on a light gray page, with no visible shadow
- List rows with a round leading badge, a bold label, and inset hairline dividers
- Small filled pills for status ("Active", "Free")
- A two-tab bar with a green underline on the active tab
- Bottom sheets with a grabber and a gray band between sections
- Numbered steps as green circles joined by a vertical line
- One flat illustration on a rounded color panel at the top of a step
- A centered legal footnote under the main button

---

## 2. Color Palette

### Neutral Scale
| Token | Value | Usage |
|-------|-------|-------|
| `surface` | #FFFFFF | Cards, header, footer, sheets |
| `bg` | #F2F3F5 | App page background, inset tiles, section bands |
| `page` | #E4E7EB | Area outside the device frame |
| `line` | #E6E8EB | Hairline dividers |
| `ctl` | #8A9099 | Borders of inputs and unselected pills (about 3:1 on white) |
| `ink-3` | #636973 | Captions, read times, step label (about 5:1 on white) |
| `ink-2` | #4A4F57 | Secondary text |
| `ink` | #17191C | Primary text, toast background |

### Brand Scale
| Token | Value | Usage |
|-------|-------|-------|
| `green-50` | #E7F6EC | Selected pill fill, badge fill, count pill |
| `green-500` | #12A150 | Progress, tab underline, icon dots, step nodes. Not for text |
| `green-700` | #0A7A3D | Primary button, links, selected pill border and text (about 5:1 on white) |
| `green-800` | #075F2F | Primary button hover |

### Semantic Colors
| Role | Text or icon | Tint | Used for |
|------|-------------|------|----------|
| Success | `green-700` on white text | fill `green-700` | "In effect", "Meets the stated tests" |
| Info | #1B5FAE | #E8F1FB | "Approved, start date not set" |
| Warning | #9A4A00 (icon dot #E07A0C) | #FFF1E0 | "Pages disagree", "Cannot tell from here", warning cards |
| Error | #B3261B | #FDECEA | "Does not meet the stated tests", inline errors, source-down banner |
| Neutral | #3F444B | #ECEEF1 | "Rules not published", "Outside what I cover" |

### Illustration only
| Token | Value |
|-------|-------|
| `yellow` | #FFD45C |
| ground | #F2B632 |
| accent | #E0731A |

Dark mode is not defined. The page declares `color-scheme: light`.

---

## 3. Typography

**Font families:**
- Display and body: Plus Jakarta Sans (variable, weights 200 to 800, OFL 1.1), embedded in the page. Fallback: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif
- Mono: not used

**Type scale:**
| Token | Size | Weight | Line height | Usage |
|-------|------|--------|-------------|-------|
| `text-xs` | 12px | 500 (700 in pills) | 1.4 | Read times, captions, status pills, step label, legal note |
| `text-sm` | 14px | 500 body, 600 rows, 700 labels and links | 1.4 | Body, list rows, field labels, links, choice pills |
| `text-base` | 16px | 700 | 1.2 | Card titles, app name, button labels |
| `text-lg` | 18px | 700 | 1.2 | Card headings, sheet titles |
| `text-xl` | 22px | 700 | 1.2 | Screen heading |
| `text-2xl` | 28px | 800 | 1.2 | Totals and wait figures |

Numbers that line up use tabular figures. Headings use `text-wrap: balance`. Labels are sentence case.

---

## 4. Components

| Component | Purpose | Key variants |
|-----------|---------|-------------|
| App header | Product name, step label, back arrow | With back, without back |
| Step progress | Four segments showing the current step | 1 to 4 on |
| Primary button | The one main action per screen | With trailing arrow circle, plain (inside sheets) |
| Secondary button | Supporting action | Outlined pill, green text |
| Choice pill | One answer in a question | Default, selected (green border, tint, check) |
| Assumption pill | An editable answer shown on the answer screen | Label plus edit icon |
| Tab bar | Switch between Eligibility, Cost, Rules, Checklist | Selected has a 3px green underline |
| Card | Group one topic | Default, rule card (fixed 176px height) |
| Status pill | State of a rule or answer | In effect (filled green), Approved start date not set (blue tint), Pages disagree (orange tint), Rules not published (gray), Outside what I cover (gray). Always with an icon |
| Check dot | Result of one test | Pass, fail, not sure, warning |
| List row | Example or suggested question | Leading badge, two-line text, chevron |
| Document row | One required document | Number, label, hint, round check |
| Total box | The headline cost | Year 1 figure, later-years line |
| Stat tiles | Two figures side by side | Neutral, warning tint |
| Help link | Open the reason behind a label | Green circle with question mark plus text |
| Source link | Open the page a claim came from | Text plus external icon |
| Bottom sheet | Edit an answer or show sources | Grabber, title, close, optional gray band |
| Toast | Confirm a change and offer Undo | Dark, 12px radius, 5 seconds |
| Banner | A source could not be reached | Red tint with retry |
| Warning card | A blocker the owner should fix first | Orange tint with icon dot |
| Reading steps | Show work in progress | Done node, active spinner node, skeleton |
| Follow-up field | Ask another question | Pill input, round send button |
| Illustration panel | Set the scene on the first screen | One original flat scene, 16px radius |
| Demo controls | Reviewer chrome, not product | Side panel at 1024px and wider, sheet below |

---

## 5. Layout

**Grid:** single column inside a 390px frame, 16px side gutters

**Spacing base unit:** 4px. Scale: 4, 8, 12, 16, 24, 32

**Radius scale:** 12 (inputs, inset tiles), 16 (cards, banners, illustration), 20 (sheet top corners), 24 (device frame), 999 (pills and buttons), 50% (badges, dots, nodes)

**Touch targets:** 44px minimum. Rows are 52, 56, or 64px tall.

**Breakpoints:**
| Name | Width | Notes |
|------|-------|-------|
| Phone | up to 480px | The app fills the screen. No frame |
| Mid | 481px to 1023px | Centered frame. Demo controls open from a "Demo" button |
| Wide | 1024px and up | Frame on the left, Demo controls panel on the right |

**Density mode:** Default. Cards are 12px apart with 16px padding.

**Screen structure:** header and progress, a white intro block where a screen has one, cards on gray, then a sticky footer with the primary button and the legal note.

---

## 6. Depth

Surfaces are flat. Shadows mark only things that float.

**Elevation scale:**
| Token | Value | Usage |
|-------|-------|-------|
| `shadow-none` | none | Cards, header, footer |
| `shadow-float` | 0 6px 16px rgba(23,25,28,.14) | Toast, Demo button |
| `shadow-sheet` | 0 -8px 24px rgba(23,25,28,.16) | Bottom sheet |
| `shadow-frame` | 0 12px 32px rgba(23,25,28,.14) | Device frame on wide screens |

**Layering order (z-index):**
- Base content: 0
- Toast: 15
- Sheet and scrim: 20
- Demo button: 40

The scrim is rgba(23,25,28,.5).

---

## 7. Do's and Don'ts

### Do
- Put a status pill with an icon on every rule and every answer.
- Show the read time and the source next to every figure.
- Keep one primary button per screen, in the sticky footer.
- Use `green-700` for text and buttons, and `green-500` only for fills, icons, and progress.
- Keep rule cards the same height, with the help link pinned to the bottom.
- Number steps and documents. Use filled circles or plain numerals.
- Write ranges as "$500 to $900".

### Don't
- Don't use city seals, agency logos, or government site styling. The product is unofficial.
- Don't copy the reference brand's logo, wordmarks, typeface, illustrations, or exact colors.
- Don't add shadows or borders to cards. Separation comes from the gray page.
- Don't use square or lightly rounded buttons. Controls are pills.
- Don't rely on color alone for status.
- Don't use all-caps labels.
- Don't use em dashes, en dashes, or double hyphens in interface copy.
- Don't say "approved" about an owner's case.

**Deliberate departures from the reference**
- Control borders are darker than the reference so inputs and pills reach about 3:1 on white.
- Small labels are sentence case, where the reference sometimes uses capitals.
- Status pills always carry an icon.

---

## 8. Responsive

**Strategy:** Mobile first. The app is always one 390px column. Wider screens add reviewer chrome around it and do not change the app.

**Key adaptations:**
| Element | Phone | Wide |
|---------|-------|------|
| App frame | Full screen, square corners | 390px frame, 24px corners, shadow |
| Demo controls | "Demo" button opens a bottom sheet | Persistent panel on the right |
| Dialogs | Bottom sheet | Bottom sheet inside the frame |
| Primary action | Sticky footer | Sticky footer inside the frame |

A two-pane desktop layout is specified in module B3 of the prototype prompt and is not built.

---

## 9. Agent Prompt Guide

**When generating UI for this project, agents must:**
- Use the tokens in sections 2, 3, 5, and 6. Do not add colors, sizes, or radii.
- Reuse a component from section 4 before proposing a new one.
- Treat the Do's and Don'ts in section 7 as hard rules.
- Keep the copy rules in section 11.

**Invariants:**
- Every claim shows a status, a source, and a read time.
- One primary button per screen, pill shaped, `green-700`, in the sticky footer.
- Cards are white, 16px radius, no border, no shadow, on `bg`.
- Tap targets are at least 44px.
- The legal note appears on every screen.
- Fee arithmetic runs in code and is never written by a model.

**Open questions and known gaps:**
- Dark mode is not defined.
- The reference was sampled, not measured. Six of thirteen target screens were seen.
- There is one illustration. A set would need its own rules.
- Motion on route change is not defined.
- The desktop two-pane layout is not built.

---

## 10. Motion

**Durations:** tab panel fade 150ms. Sheet rise 200ms. Spinner 800ms per turn. Skeleton shimmer 1200ms.

**Easing:** sheet uses cubic-bezier(0.2, 0, 0, 1). Fades use ease-out.

**Signature transitions:** the sheet rises 32px into place. The reading steps appear one at a time, about 700ms apart. A changed answer raises a toast for 5 seconds.

**Reduced motion:** all animation and transitions are removed under `prefers-reduced-motion: reduce`.

---

## 11. Voice & Tone

**Voice:** plain, brief, competent. A knowledgeable neighbor who has done this before.

**Terminology:**
| Use | Avoid |
|-----|-------|
| license (the city's outdoor dining document) | permit, for the same thing |
| permit (the Health Department's food permit) | license, for the same thing |
| Meets the stated tests | Approved, Eligible |
| Cannot tell from here | Unknown, Error |
| Rules not published | Coming soon, TBD |
| Pages disagree | Conflict detected |
| Read from city pages on [time] | Last updated, Live |

**Microcopy:** sentence case everywhere. Buttons name the outcome ("See my answer", "Build my summary"). Errors say what is wrong and what to do ("Tell me what you want to do first."). The helper speaks as "I" and never claims to submit anything.
