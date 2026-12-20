# Base

Structure, spacing, components, states and accessibility for any project. It contains no brand colors, fonts or logos.

## 1. Two Layers

| Layer | Holds | Changes per project |
|-------|-------|---------------------|
| **Base** (this file) | Sizes, spacing, layout, components, icons, states, interface motion, accessibility | No |
| **Brand** (`BRAND.md`, `brand.css`) | Colors, fonts, logo, illustrations, chart colors, signature motion | Yes |

- A brand fills in the names below. It may also change the three named corner sizes
- If a brand and the base disagree, the brand wins on looks and the base wins on accessibility and behavior
- Never write a brand color, font or name in the base. If something suits only one client, it belongs in their brand
- Never mix two brands in one project

## 2. Color Names

Components use names, never color codes. In CSS, `action` is `--color-action`. Every name has a light and a dark value in the brand's `brand.css`.

| Name | Use |
|------|-----|
| `canvas` | Page background |
| `surface` | Cards, fields, charts |
| `raised` | Menus, modals, drawers |
| `heading` | Large headings on websites |
| `text` | Main text |
| `label` | Field labels and emphasis |
| `text-2` | Body and secondary text |
| `placeholder` | Placeholders and unavailable items |
| `link`, `link-visited` | Links, the active page, the selection bar |
| `divider` | Lines between things, card borders |
| `button-border` | Secondary button border |
| `control-border` | Field, checkbox and switch borders |
| `action`, `action-hover`, `action-pressed`, `on-action` | Primary buttons, selected controls, focus outline, and the text on them |
| `hover`, `pressed` | Fills behind secondary and ghost buttons, menu rows and selected items |
| `hero`, `on-hero` | Large brand areas and their text |
| `hero-action`, `hero-action-hover`, `hero-action-pressed`, `on-hero-action` | The one button on a hero |
| `error`, `error-tint`, `error-hover`, `error-pressed`, `on-error` | Error text, banners and destructive buttons |
| `success`, `warning` | Status dots and icons |
| `disabled`, `on-disabled`, `locked`, `on-locked` | Controls that cannot be used, and fields that cannot be edited |
| `skeleton` | Loading shapes |
| `backdrop` | Behind a modal |
| `logo` | The logo, when it is one color |

Contrast every brand must meet, in light and dark: text `4.5:1`; control borders, focus outlines, status dots and chart colors `3:1`. `build.py` measures this and stops if something is missing or too faint.

## 3. Typography

The brand sets `--font-heading`, `--font-body` and `--tracking-display`. Sizes stay the same. Load both fonts at the weights used here: headings `600` and `700`, body `400` and `600`.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| **Display / H1** | Heading | 48px | 700 | 52px | `--tracking-display` | Hero headlines |
| **Heading / H2** | Heading | 36px | 700 | 40px | -0.015em | Section titles |
| **Subheading / H3** | Heading | 26px | 600 | 32px | -0.01em | Content subsections |
| **Heading / H4** | Heading | 20px | 600 | 26px | 0 | Minor headings and card titles |
| **Heading / H6** | Body | 14px | 600 | 20px | 0 | Small headings |
| **Body / P** | Body | 18px | 400 | 28px | 0 | Standard paragraphs |
| **Body Small** | Body | 16px | 400 | 24px | 0 | Secondary content |
| **Button, Large** | Body | 16px | 600 | 24px | 0 | See Buttons for all sizes |
| **Navigation** | Body | 18px | 600 | 28px | 0 | Navigation menu items |
| **Link Inline** | Body | 18px | 400 | 28px | 0 | Matches the text around it |
| **Caption** | Body | 14px | 400 | 20px | 0 | Descriptive text and metadata |

### Principles
- **Two roles:** The heading font for headings of 18px and up, the body font for everything else. A brand may use one font for both
- **Tight headings, open body:** Headings use a line height near 1.1 to 1.3, body about 1.5
- **Three weights:** 400 for text, 600 for labels and small headings, 700 for H1 and H2 only
- **Numbers:** Use `tabular-nums` in tables, charts and changing values
- **Headings:** Sentence case, with `text-wrap: balance`

### Product UI Scale
The sizes above suit websites. Apps and dashboards use:

| Role | Size | Weight |
|------|------|--------|
| **Page title** (heading font) | 24px | 700 |
| **Card and section title** (heading font) | 18px | 600 |
| **Body, fields, menus** | 16px | 400 |
| **Button label** | 14px; 16px in Large | 600 |
| **Field labels** | 14px | 600 |
| **Tables, help text, captions, chart labels** | 14px | 400 |

Product UI uses four sizes only: 14, 16, 18 and 24px. Nothing is smaller than 14px.

## 4. Components

### Buttons

Flat, compact and consistent. Type sets importance, size sets context, and color shows state.

#### Sizes

| Size | Height | Text | Side Padding | Radius | Use |
|------|--------|------|--------------|--------|-----|
| **Small** | `32px` | `14px` / `20px`, `600` | `12px` | `6px` | Table rows and toolbars |
| **Medium** | `40px` | `14px` / `20px`, `600` | `16px` | `8px` | Default: forms, cards, dialogs |
| **Large** | `48px` | `16px` / `24px`, `600` | `20px` | `8px` | Hero areas and marketing pages |

- On touch screens every button is at least `44px` tall
- Use one size per group, with `8px` between buttons
- Width follows the label. Full width only in narrow mobile forms

#### Types

| Type | Background | Text | Border | Hover | Pressed |
|------|------------|------|--------|-------|---------|
| **Primary** | `action` | `on-action` | none | `action-hover` | `action-pressed` |
| **Secondary** | `surface` | `text` | `1px solid` `button-border` | `hover` | `pressed` |
| **Ghost** | none | `text` | none | `hover` | `pressed` |
| **Destructive** | `error` | `on-error` | none | `error-hover` | `error-pressed` |
| **On a hero** | `hero-action` | `on-hero-action` | none | `hero-action-hover` | `hero-action-pressed` |

#### States
- **Hover and Pressed:** Background color only. No movement, scale or shadow
- **Focus:** Outline `2px`, offset `2px`
- **Disabled, every type:** Background `disabled`, text `on-disabled`, no border

#### Choosing
- One primary button per view or dialog. Only primary buttons use `action`; on a hero, the primary button uses `hero-action`
- Destructive appears only in the final confirmation and names the item: "Delete project". Elsewhere, use a menu item
- Place the main button first, then secondary. Ghost is for low-priority actions that stand alone or sit in a toolbar

### Cards & Containers

Use few boxes. Content sits directly on the page, and a card appears only when something is an object or a task of its own.

#### Open Section (default)
- **Use:** Settings, descriptions, groups of controls, any normal page content
- **Box:** None. No background, border or shadow
- **Layout:** Title and one-line description in a `200px` left column, content on the right, `40px` between them
- **Narrow:** Under `720px` of available width, the title sits above the content with `16px` between them
- **Title:** Heading font `18px`, weight `600`; description `14px` secondary text

#### Card
- **Use:** One item, form, chart or dialog that could be opened, moved or dismissed as a unit
- **Background and Border:** `surface` with a `1px` border in `divider`, no shadow
- **Border Radius:** `12px`
- **Padding:** `24px`, or `16px` on mobile
- **Header:** Title and one line of detail on the left, one small action at most on the right
- **Header to Body:** `16px`
- **Body to Footer:** `24px`. Footer buttons start at the left edge, with no divider
- **Between Cards:** `16px`

#### List Card
- **Use:** Three or more similar items. One card with rows, not a card for each item
- **Rows:** At least `56px` tall, padding `12px 24px` (`12px 16px` on mobile), `1px` divider between rows
- **Content:** Name with detail below it on the left, status and number on the right
- **Edges:** Rows and dividers run the full width of the card

#### Card Rules
- Never put a card inside a card
- Use a wide main column with a narrower side column (about 2 to 1) before three equal cards
- Let cards end where their content ends. Do not stretch them to match a neighbor
- A whole card is clickable only if it has no other controls; its border then changes to `control-border` on hover

#### Hero Card / Banner
- **Background:** Solid `hero`. No gradient, texture or glow
- **Text Color:** `on-hero`, all one color
- **Heading:** Heading font `48px` / `52px`, weight `700`; `36px` / `40px` on mobile
- **Padding:** `64px 40px`; `40px 24px` on mobile
- **Border Radius:** `12px`, or `0px` when full width
- **Border and Shadow:** None
- **Layout:** Left-aligned: heading, one sentence, one button. An illustration may sit on the right when there is room; leave it out on mobile
- **Button:** Large, the "On a hero" type; focus outline `on-hero`

### Inputs & Forms

#### Text Input
- **Background:** `surface`
- **Text Color:** `text`, so an entered value never looks like a placeholder
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Padding:** `12px` left and right, text centered vertically
- **Height:** `40px` (`44px` on touch)
- **Width:** `250px` (base)
- **Border Radius:** `8px`
- **Border:** `1px solid` `control-border`
- **Shadow:** None, or `--shadow-field`
- **Line Height:** `24px`
- **Placeholder Color:** `placeholder`
- **Focus State:** Outline `2px solid` `action`, offset `2px`
- **Error State:** Border Color `error`, with a message below
- **Locked State:** Background `locked`, Text Color `on-locked`, Border Color `divider`, cursor not-allowed, with a reason below

#### Input Label
- **Font Size:** `14px`
- **Font Weight:** `600`
- **Color:** `label`
- **Margin Bottom:** `8px`

#### Help and Error Text
- **Font Size:** `14px`, `8px` below the field
- **Color:** Help `text-2`, error `error`
- **Error wording:** Say how to fix it, such as "Enter a full email address, such as sam@example.com."
- **Behavior:** Show errors on submit, move focus to the first one, and link each message to its field for screen readers

#### Select
- **Style:** Same size, border and states as Text Input
- **Arrow:** `20px` `chevron-down` icon, `12px` from the right edge, `text-2`. Replace the browser's own arrow
- **Right Padding:** `40px`, so long values never run under the arrow
- **Help Text:** If it describes the selected option, update it when the selection changes
- **Use:** Five or more options. With fewer, use radio buttons

#### Checkbox and Radio
- **Size:** `20px` control, `12px` gap to the label, `44px` row height
- **Selected Color:** `action`
- **Label:** `16px`, weight `400`; clicking it toggles the control
- **Group Label:** Same as Input Label

#### Switch
- **Track:** `44px × 24px`, radius `12px`
- **Off:** Background `surface`, border and thumb `control-border`
- **On:** Background and border `action`, thumb `on-action`
- **Thumb:** `16px` circle that moves `20px` in `--dur-fast`, without bounce
- **Use:** Settings that apply at once. For choices saved with a form, use a checkbox

#### Form Layout
- **Spacing:** `24px` between fields and above the buttons, `8px` between buttons
- **Structure:** One column, label above each field. A placeholder is an example, never the label
- **Buttons:** Primary first, then secondary. Name the result, such as "Send invite"

### Menus

#### Dropdown Menu
- **Width:** `240px`, `8px` below its trigger and aligned to its left edge
- **Background:** `raised`
- **Border:** `1px solid` `divider`
- **Border Radius:** `12px`
- **Padding:** `4px`
- **Box Shadow:** `--shadow-menu`
- **Motion:** Moves down `8px` from its button and fades in over `--dur-base`; fades out in `--dur-fast`

#### Menu Item
- **Height:** `44px`, padding `0 12px`, radius `8px`, so it nests inside the menu's `4px` padding
- **Text:** `16px`, weight `400`, `text`
- **Hover and Focus:** Background `hover`; in dark mode `pressed`, because the menu itself is already raised
- **Unavailable:** Text Color `placeholder`, no hover fill, with a short reason at `14px`
- **Destructive:** Text Color `error`, hover background `error-tint`, placed last after a `1px` divider

#### Menu Keyboard Support
- Opening moves focus to the first item; arrow keys, Home and End move between items
- Escape closes the menu and returns focus to the trigger
- A click outside or Tab closes the menu

### Modals

A modal interrupts. Use it for a decision that must be made now, such as a deletion, and never open one from another.

- **Size:** `480px` wide, at least `16px` from the screen edges, centered
- **Surface:** `raised`, `1px` border in `divider`, `12px` radius, `24px` padding (`16px` on mobile), `--shadow-modal`
- **Content:** A title that names the decision, one or two sentences about what happens, then the buttons
- **Buttons:** Medium, left-aligned, `8px` apart, the action first and Cancel second. In a destructive modal, focus starts on Cancel
- **Page behind:** `backdrop`
- **Close:** Cancel, Escape or a click outside. Focus returns to the button that opened it

### Drawers

A drawer shows one item beside the page it came from. Use it to check details or do a short task.

- **Size:** `400px` wide and full height, on the right. On mobile, leave `40px` of the page visible
- **Surface:** Same colors as a modal, square corners, a `1px` border on the open side, no shadow
- **Layout:** Title and a `close` icon button at the top, content that scrolls, buttons fixed at the bottom. `24px` padding (`16px` on mobile)
- **Close:** Same as a modal

### Navigation

#### Primary Navigation
- **Background:** None
- **Text Color:** `text-2`
- **Font Size:** `18px`
- **Font Weight:** `600`
- **Padding:** `12px 16px`
- **Border Radius:** `0px`
- **Border:** `none`
- **Line Height:** `28px`
- **Hover State:** Text Color `text`, underline `2px solid` `link`
- **Active State:** Text Color `link`, bottom border `3px solid` `link`

#### Navigation Link
- **Background:** None
- **Text Color:** `heading`
- **Font Size:** `18px`
- **Font Weight:** `400`
- **Padding:** `0px`
- **Border Radius:** `0px`
- **Border:** `none`
- **Line Height:** `28px`
- **Hover State:** Text Decoration `underline`, Text Color `link`

#### Sidebar Navigation
- **Item:** `40px` tall (`44px` on touch), padding `0 12px`, radius `8px`, `4px` between items
- **Text:** `14px` / `20px`, weight `400`, primary text color
- **Icon:** `20px`, Combined style, `8px` gap
- **Hover:** Background `hover`
- **Selected:** Background `pressed`, weight `600`, Solid icon, `aria-current="page"`

### Links

#### Primary Link
- **Text Color:** `link`, always underlined so it is never read as an error
- **Font Size:** `18px`
- **Font Weight:** `400`
- **Text Decoration:** `underline`
- **Hover State:** Text Decoration `underline`, Color `action`
- **Visited State:** Color `link-visited`

#### Secondary Link
- **Text Color:** `label`
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Padding:** `0px 16px`
- **Hover State:** Color `link`, Background `hover`

### Status Label
An `8px` dot and a word in normal text. No pill, fill or border.
- **Text:** `14px`, weight `400`, primary text color
- **Gap:** `8px` between dot and word
- **Dot:** Done or active `success`, needs attention `warning`, failed `error`, inactive a hollow circle in `text-2`
- **Wording:** Always include the word, so status never depends on color
- **Plain tags:** Labels such as "Beta" are `14px` secondary text with no dot

### Icons

The icons are one color and carry no brand, so every project can use them. The files are in `base/icons`. A client with their own icon set uses that set instead, never both.

Based on the 24-unit grid and familiar shapes of Lucide, redrawn with two habits of their own: flat line ends, and one solid part on objects. Every icon comes in three styles with the same name and shape.

#### Three Styles

| Style | Looks like | Use |
|-------|------------|-----|
| **Combined** | Lines, with one solid part on objects | Default everywhere |
| **Outline** | Lines only | Dense tables and toolbars, where solid parts would add up to clutter |
| **Solid** | Filled shapes; icons made only of lines get a thicker line | The selected item in navigation, an on state, and status icons in banners |

- Use one style per group. The only mix allowed is Solid for the selected item among Combined or Outline ones
- Solid never carries the selected state alone. Pair it with `600` text or a background, and `aria-current` in navigation
- Actions, navigation and status icons look the same in Combined and Outline
- Solid icons are filled paths, so `stroke-width` does not apply

#### Combined Style
- **Objects have one solid part:** The fold of a document, the head of a person, the tab of a folder. It carries the weight, so a thing is easy to spot
- **Actions and navigation are lines only:** Add, edit, search, download. `more` is the exception, made of three solid dots
- **Status icons:** An outlined shape with its mark inside
- **Line ends:** Flat (`stroke-linecap: butt`). **Corners:** Rounded (`stroke-linejoin: round`), `2` unit radius on boxes
- **Grid:** `24 × 24` units. Keep shapes between `2` and `22` on both axes, measured to the center of the line
- **Color:** One color, always `currentColor`, so an icon matches the text beside it

#### Sizes

In Combined and Outline, the line is `1.5px` at every size. Change `stroke-width` with the size, because scaling alone changes the line.

| Size | `stroke-width` | Use |
|------|----------------|-----|
| `16px` | `2.25` | Small and Medium buttons, beside `14px` text |
| `20px` | `1.8` | Icon-only buttons, Large buttons, fields, menus, banners |
| `24px` | `1.5` | Mobile navigation |

#### Use
- **Beside a label:** `8px` gap. The icon goes first, except `chevron-down`, `arrow-right` and `open`, which go last
- **In a button with a label:** Take `4px` off the padding on the icon side, so the label looks centered
- **Icon-only button:** Square, same heights and radius as other buttons, ghost type. `20px` icon, `16px` in Small. Needs an accessible name and a tooltip
- **Icons without a label:** Only `search`, `close`, `more`, `menu`, `edit`, `filter` and chevrons. Everything else needs words
- **Decorative icons beside text:** Add `aria-hidden="true"`
- **When to leave them out:** Section titles, empty screens, cards, and most buttons. Use an icon to help someone find or recognize something, never to fill space
- **Never:** Put an icon in a tinted box or circle, use two colors, mix in another icon set, or use emoji

#### Set

| Group | Icons |
|-------|-------|
| **Objects** | `document`, `invoice`, `contract`, `folder`, `workflow`, `person`, `team`, `calendar`, `clock`, `lock`, `bell`, `settings` |
| **Actions** | `add`, `edit`, `duplicate`, `move`, `delete`, `upload`, `download`, `search`, `filter`, `view`, `link`, `open`, `retry` |
| **Navigation** | `check`, `close`, `chevron-down`, `chevron-right`, `arrow-right`, `menu`, `more` |
| **Status** | `info`, `success`, `warning` |

Each symbol below goes in an `<svg>` with `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="butt" stroke-linejoin="round"` and the `stroke-width` for its size.

```html
<symbol id="document"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M13.5 3v5.5H19z" fill="currentColor" stroke="none"/></symbol>
<symbol id="invoice"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M13.5 3v5.5H19z" fill="currentColor" stroke="none"/><path d="M9 13h6M9 17h4"/></symbol>
<symbol id="contract"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M13.5 3v5.5H19z" fill="currentColor" stroke="none"/><path d="M8.5 17c1.2-3.2 2.6-3.6 3-1.4.3 1.8 1.6 1.6 4 .4"/></symbol>
<symbol id="folder"><path d="M3 7a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M5 5h4l2.9 3.5H3V7a2 2 0 0 1 2-2z" fill="currentColor" stroke="none"/></symbol>
<symbol id="workflow"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="13.25" y="13.25" width="8.5" height="8.5" rx="2.5" fill="currentColor" stroke="none"/><path d="M6.5 10v5.5a2 2 0 0 0 2 2H14"/></symbol>
<symbol id="person"><circle cx="12" cy="7.5" r="4.25" fill="currentColor" stroke="none"/><path d="M4.5 21v-.5a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v.5"/></symbol>
<symbol id="team"><circle cx="9" cy="7.5" r="4" fill="currentColor" stroke="none"/><path d="M2.5 21v-.5a6 6 0 0 1 6-6h1a6 6 0 0 1 6 6v.5M15.5 4a3.75 3.75 0 0 1 0 7M18 14.8a6 6 0 0 1 3.5 5.5v.7"/></symbol>
<symbol id="calendar"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 2.5V7M16 2.5V7"/><rect x="13" y="13" width="5" height="5" rx="1" fill="currentColor" stroke="none"/></symbol>
<symbol id="clock"><circle cx="12" cy="12" r="9"/><path d="M11.25 12.75V6.5a6.25 6.25 0 0 1 6.25 6.25z" fill="currentColor" stroke="none"/></symbol>
<symbol id="lock"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><circle cx="12" cy="16" r="2" fill="currentColor" stroke="none"/></symbol>
<symbol id="bell"><path d="M6 16.5V10a6 6 0 0 1 12 0v6.5M3.5 16.5h17"/><path d="M8.75 18.75h6.5a3.25 3.25 0 0 1-6.5 0z" fill="currentColor" stroke="none"/></symbol>
<symbol id="settings"><path d="M3 8h8M18 8h3M3 16h3M12 16h9"/><circle cx="14.5" cy="8" r="3.75" fill="currentColor" stroke="none"/><circle cx="9" cy="16" r="3"/></symbol>
<symbol id="add"><path d="M12 4v16M4 12h16"/></symbol>
<symbol id="edit"><path d="M4 20l1-5L16 4a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2L9 19zM13.5 6.5l4 4"/></symbol>
<symbol id="duplicate"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"/></symbol>
<symbol id="move"><path d="M3 7a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 13.5h7.5M12.5 10.5l3 3-3 3"/></symbol>
<symbol id="delete"><path d="M4 6.5h16M9 6.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M6 6.5l.9 12.6a2 2 0 0 0 2 1.9h6.2a2 2 0 0 0 2-1.9L18 6.5M10 11v6M14 11v6"/></symbol>
<symbol id="upload"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></symbol>
<symbol id="download"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></symbol>
<symbol id="search"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.1 15.1L21 21"/></symbol>
<symbol id="filter"><path d="M3 6h18M6.5 12h11M10 18h4"/></symbol>
<symbol id="view"><path d="M2.5 12C4.5 8 8 5.5 12 5.5s7.5 2.5 9.5 6.5c-2 4-5.5 6.5-9.5 6.5S4.5 16 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="link"><path d="M10 8H7a4 4 0 0 0 0 8h3M14 8h3a4 4 0 0 1 0 8h-3M8.5 12h7"/></symbol>
<symbol id="open"><path d="M13 4h7v7M20 4l-9 9M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/></symbol>
<symbol id="retry"><path d="M20 12a8 8 0 1 1-2.5-5.8L20 8.5M20 3.5v5h-5"/></symbol>
<symbol id="check"><path d="M4 12.5l5.5 5.5L20 7"/></symbol>
<symbol id="close"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></symbol>
<symbol id="chevron-down"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="chevron-right"><path d="M9 6l6 6-6 6"/></symbol>
<symbol id="arrow-right"><path d="M4 12h16M13.5 5.5L20 12l-6.5 6.5"/></symbol>
<symbol id="menu"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>
<symbol id="more"><circle cx="5" cy="12" r="1.75" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.75" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.75" fill="currentColor" stroke="none"/></symbol>
<symbol id="info"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.75" r="1.25" fill="currentColor" stroke="none"/></symbol>
<symbol id="success"><circle cx="12" cy="12" r="9"/><path d="M7.75 12.5l3 3 5.5-6"/></symbol>
<symbol id="warning"><path d="M10.3 4L2.6 17.5a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z"/><path d="M12 8.5v5.5"/><circle cx="12" cy="17" r="1.25" fill="currentColor" stroke="none"/></symbol>
```

Outline versions of the objects. For every other icon, use the symbol above.

```html
<symbol id="document-outline"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></symbol>
<symbol id="invoice-outline"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></symbol>
<symbol id="contract-outline"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 17c1.2-3.2 2.6-3.6 3-1.4.3 1.8 1.6 1.6 4 .4"/></symbol>
<symbol id="folder-outline"><path d="M3 7a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>
<symbol id="workflow-outline"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M6.5 10v5.5a2 2 0 0 0 2 2H14"/></symbol>
<symbol id="person-outline"><circle cx="12" cy="7.5" r="3.75"/><path d="M4.5 21v-.5a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v.5"/></symbol>
<symbol id="team-outline"><circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 21v-.5a6 6 0 0 1 6-6h1a6 6 0 0 1 6 6v.5M15.5 4a3.75 3.75 0 0 1 0 7M18 14.8a6 6 0 0 1 3.5 5.5v.7"/></symbol>
<symbol id="calendar-outline"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 2.5V7M16 2.5V7M13 15.5h4"/></symbol>
<symbol id="clock-outline"><circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.75 2.25"/></symbol>
<symbol id="lock-outline"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11M12 14.25v3.5"/></symbol>
<symbol id="bell-outline"><path d="M6 16.5V10a6 6 0 0 1 12 0v6.5M3.5 16.5h17M9.25 19.5a2.75 2.75 0 0 0 5.5 0"/></symbol>
<symbol id="settings-outline"><path d="M3 8h8.5M17.5 8H21M3 16h3M12 16h9"/><circle cx="14.5" cy="8" r="3"/><circle cx="9" cy="16" r="3"/></symbol>
```

Solid versions.

```html
<symbol id="document-solid"><path d="M13 2.25V8.25Q13 8.4 13.06 8.54Q13.11 8.67 13.22 8.78Q13.33 8.89 13.46 8.94Q13.6 9 13.75 9H19.75V19Q19.75 21.75 17 21.75H7Q4.25 21.75 4.25 19V5Q4.25 2.25 7 2.25H13ZM19.56 7.5H14.5V2.44Q14.52 2.45 14.53 2.47L19.53 7.47Q19.55 7.48 19.56 7.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="invoice-solid"><path d="M13 2.25V8.25Q13 8.4 13.06 8.54Q13.11 8.67 13.22 8.78Q13.33 8.89 13.46 8.94Q13.6 9 13.75 9H19.75V19Q19.75 21.75 17 21.75H7Q4.25 21.75 4.25 19V5Q4.25 2.25 7 2.25ZM19.56 7.5H14.5V2.44Q14.52 2.45 14.53 2.47L19.53 7.47Q19.55 7.48 19.56 7.5ZM8.5 12.12V13.88H15.5V12.12ZM8.5 16.12V17.88H13V16.12Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="contract-solid"><path d="M13 2.25V8.25Q13 8.4 13.06 8.54Q13.11 8.67 13.22 8.78Q13.33 8.89 13.46 8.94Q13.6 9 13.75 9H19.75V19Q19.75 21.75 17 21.75H7Q4.25 21.75 4.25 19V5Q4.25 2.25 7 2.25ZM7.68 16.69 9.32 17.31Q9.97 15.58 10.48 15.18Q10.57 15.37 10.64 15.76Q10.97 17.73 12.68 17.8Q13.78 17.84 15.89 16.78L15.11 15.22Q13.39 16.08 12.75 16.05Q12.46 16.04 12.36 15.44Q12.17 14.38 11.67 13.84Q10.95 13.06 9.97 13.47Q8.7 13.99 7.68 16.69ZM19.56 7.5H14.5V2.44Q14.52 2.45 14.53 2.47L19.53 7.47Q19.55 7.48 19.56 7.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="folder-solid"><path d="M21.75 11.75V17Q21.75 19.75 19 19.75H5Q2.25 19.75 2.25 17V11.75H21.75ZM2.25 7Q2.25 4.25 5 4.25H9Q9.35 4.25 9.58 4.52L11.85 7.25H19Q21.75 7.25 21.75 10V10.25H2.25Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="workflow-solid"><path d="M16 13.25H19Q21.75 13.25 21.75 16V19Q21.75 21.75 19 21.75H16Q13.25 21.75 13.25 19V18.5H8.5Q5.5 18.5 5.5 15.5V10.75H5Q2.25 10.75 2.25 8V5Q2.25 2.25 5 2.25H8Q10.75 2.25 10.75 5V8Q10.75 10.75 8 10.75H7.5V15.5Q7.5 16.5 8.5 16.5H13.25V16Q13.25 13.25 16 13.25Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="person-solid"><path d="M3.75 21V20.5Q3.75 17.7 5.73 15.73Q7.7 13.75 10.5 13.75H13.5Q16.3 13.75 18.27 15.73Q20.25 17.7 20.25 20.5V21Q20.25 21.15 20.19 21.29Q20.14 21.42 20.03 21.53Q19.92 21.64 19.79 21.69Q19.65 21.75 19.5 21.75H4.5Q4.35 21.75 4.21 21.69Q4.08 21.64 3.97 21.53Q3.86 21.42 3.81 21.29Q3.75 21.15 3.75 21ZM7.75 7.5C7.75 5.15 9.65 3.25 12 3.25C14.35 3.25 16.25 5.15 16.25 7.5C16.25 9.85 14.35 11.75 12 11.75C9.65 11.75 7.75 9.85 7.75 7.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="team-solid"><path d="M1.75 21V20.5Q1.75 17.7 3.73 15.73Q5.7 13.75 8.5 13.75H9.5Q12.3 13.75 14.27 15.73Q16.25 17.7 16.25 20.5V21Q16.25 21.15 16.19 21.29Q16.14 21.42 16.03 21.53Q15.92 21.64 15.79 21.69Q15.65 21.75 15.5 21.75H2.5Q2.35 21.75 2.21 21.69Q2.08 21.64 1.97 21.53Q1.86 21.42 1.81 21.29Q1.75 21.15 1.75 21ZM5 7.5C5 5.29 6.79 3.5 9 3.5C11.21 3.5 13 5.29 13 7.5C13 9.71 11.21 11.5 9 11.5C6.79 11.5 5 9.71 5 7.5ZM13.74 10.29C14.22 9.47 14.5 8.52 14.5 7.5C14.5 6.48 14.22 5.53 13.74 4.71C14.41 4.11 15.29 3.75 16.25 3.75C18.32 3.75 20 5.43 20 7.5C20 9.57 18.32 11.25 16.25 11.25C15.29 11.25 14.41 10.89 13.74 10.29ZM17.62 21.75Q17.75 21.39 17.75 21V20.5Q17.75 17.08 15.33 14.67Q15.26 14.59 15.18 14.52Q15.46 14.4 15.75 14.29Q15.87 14.25 16 14.25H16.5Q18.88 14.25 20.57 15.93Q22.25 17.62 22.25 20V21Q22.25 21.15 22.19 21.29Q22.14 21.42 22.03 21.53Q21.92 21.64 21.79 21.69Q21.65 21.75 21.5 21.75Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="calendar-solid"><path d="M21.75 10.75V19Q21.75 21.75 19 21.75H5Q2.25 21.75 2.25 19V10.75ZM5 4.25H7V2.5H9V4.25H15V2.5H17V4.25H19Q21.75 4.25 21.75 7V9.25H2.25V7Q2.25 4.25 5 4.25ZM14.25 13.5C13.84 13.5 13.5 13.84 13.5 14.25V16.75C13.5 17.16 13.84 17.5 14.25 17.5H16.75C17.16 17.5 17.5 17.16 17.5 16.75V14.25C17.5 13.84 17.16 13.5 16.75 13.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="clock-solid"><path d="M2.25 12Q2.25 7.96 5.11 5.11Q7.96 2.25 12 2.25Q16.04 2.25 18.89 5.11Q21.75 7.96 21.75 12Q21.75 16.04 18.89 18.89Q16.04 21.75 12 21.75Q7.96 21.75 5.11 18.89Q2.25 16.04 2.25 12ZM13 6.5H11V12Q11 12.55 11.47 12.85L15.47 15.35L16.53 13.65L13 11.45Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="lock-solid"><path d="M7 10.25V7.5Q7 5.43 8.46 3.96Q9.93 2.5 12 2.5Q14.07 2.5 15.54 3.96Q17 5.43 17 7.5V10.25Q19.75 10.25 19.75 13V19Q19.75 21.75 17 21.75H7Q4.25 21.75 4.25 19V13Q4.25 10.25 7 10.25ZM9 10.25H15V7.5Q15 4.5 12 4.5Q9 4.5 9 7.5ZM10.25 16C10.25 16.97 11.03 17.75 12 17.75C12.97 17.75 13.75 16.97 13.75 16C13.75 15.03 12.97 14.25 12 14.25C11.03 14.25 10.25 15.03 10.25 16Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="bell-solid"><path d="M3.5 15.5H5.25V10Q5.25 7.2 7.23 5.23Q9.2 3.25 12 3.25Q14.8 3.25 16.77 5.23Q18.75 7.2 18.75 10V15.5H20.5V17.5H3.5ZM8.75 19H15.25C15.25 20.79 13.79 22.25 12 22.25C10.21 22.25 8.75 20.79 8.75 19Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="settings-solid"><path d="M3 15H5.38C5.82 13.41 7.28 12.25 9 12.25C10.72 12.25 12.18 13.41 12.62 15H21V17H12.62C12.18 18.59 10.72 19.75 9 19.75C7.28 19.75 5.82 18.59 5.38 17H3ZM3 7H10.88C11.32 5.41 12.78 4.25 14.5 4.25C16.22 4.25 17.68 5.41 18.12 7H21V9H18.12C17.68 10.59 16.22 11.75 14.5 11.75C12.78 11.75 11.32 10.59 10.88 9H3Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="add-solid"><path d="M13.25 4V10.75H20V13.25H13.25V20H10.75V13.25H4V10.75H10.75V4Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="edit-solid"><path d="M3.26 19.85 4.26 14.85Q4.31 14.63 4.47 14.47L12.44 6.5L17.5 11.56L9.53 19.53Q9.37 19.69 9.15 19.74L4.15 20.74Q4 20.76 3.85 20.74Q3.71 20.71 3.58 20.62Q3.46 20.54 3.38 20.42Q3.29 20.29 3.26 20.15Q3.24 20 3.26 19.85ZM13.5 5.44 15.47 3.47Q16.1 2.83 17 2.83Q17.9 2.83 18.54 3.48L20.53 5.47Q21.17 6.1 21.17 7Q21.17 7.9 20.52 8.54L18.56 10.5L13.5 5.44Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="duplicate-solid"><path d="M11 8.25H19Q21.75 8.25 21.75 11V19Q21.75 21.75 19 21.75H11Q8.25 21.75 8.25 19V11Q8.25 8.25 11 8.25ZM5 2.25H13Q15.75 2.25 15.75 5V6.75H11Q9.24 6.75 7.99 7.99Q6.75 9.24 6.75 11V15.75H5Q2.25 15.75 2.25 13V5Q2.25 2.25 5 2.25Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="move-solid"><path d="M2.25 7Q2.25 4.25 5 4.25H9Q9.35 4.25 9.58 4.52L11.85 7.25H19Q21.75 7.25 21.75 10V17Q21.75 19.75 19 19.75H5Q2.25 19.75 2.25 17ZM7.5 12.5V14.5H13.09L11.29 16.29L12.71 17.71L16.21 14.21Q16.35 14.07 16.42 13.88Q16.5 13.7 16.5 13.5Q16.5 13.3 16.42 13.12Q16.35 12.93 16.21 12.79L12.71 9.29L11.29 10.71L13.09 12.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="delete-solid"><path d="M18.57 9 17.85 19.14Q17.72 21.75 15.1 21.75H8.9Q6.28 21.75 6.15 19.15L5.43 9ZM4 5.5H8V5Q8 2 11 2H13Q16 2 16 5V5.5H20V7.5H4ZM10.88 11.5H9.12V17.5H10.88ZM14.88 11.5H13.12V17.5H14.88ZM10 5.5H14V5Q14 4 13 4H11Q10 4 10 5V5.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="upload-solid"><path d="M5.25 15V19Q5.25 19.75 6 19.75H18Q18.75 19.75 18.75 19V15H21.25V19Q21.25 22.25 18 22.25H6Q2.75 22.25 2.75 19V15ZM10.75 16V7.02L7.88 9.88L6.12 8.12L11.12 3.12Q11.29 2.94 11.52 2.85Q11.75 2.75 12 2.75Q12.25 2.75 12.48 2.85Q12.71 2.94 12.88 3.12L17.88 8.12L16.12 9.88L13.25 7.02V16Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="download-solid"><path d="M5.25 15V19Q5.25 19.75 6 19.75H18Q18.75 19.75 18.75 19V15H21.25V19Q21.25 22.25 18 22.25H6Q2.75 22.25 2.75 19V15ZM13.25 3V11.98L16.12 9.12L17.88 10.88L12.88 15.88Q12.71 16.06 12.48 16.15Q12.25 16.25 12 16.25Q11.75 16.25 11.52 16.15Q11.29 16.06 11.12 15.88L6.12 10.88L7.88 9.12L10.75 11.98V3Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="search-solid"><path d="M2.75 10.5Q2.75 7.29 5.02 5.02Q7.29 2.75 10.5 2.75Q13.71 2.75 15.98 5.02Q18.25 7.29 18.25 10.5Q18.25 13.07 16.8 15.03L21.88 20.12L20.12 21.88L15.03 16.8Q13.07 18.25 10.5 18.25Q7.29 18.25 5.02 15.98Q2.75 13.71 2.75 10.5ZM5.25 10.5Q5.25 12.67 6.79 14.21Q8.33 15.75 10.5 15.75Q12.67 15.75 14.21 14.21Q15.75 12.67 15.75 10.5Q15.75 8.33 14.21 6.79Q12.67 5.25 10.5 5.25Q8.33 5.25 6.79 6.79Q5.25 8.33 5.25 10.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="filter-solid"><path d="M3 4.75H21V7.25H3ZM6.5 10.75H17.5V13.25H6.5ZM10 16.75H14V19.25H10Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="view-solid"><path d="M1.83 11.66Q5.29 4.75 12 4.75Q18.71 4.75 22.17 11.66Q22.34 12 22.17 12.34Q18.71 19.25 12 19.25Q5.29 19.25 1.83 12.34Q1.66 12 1.83 11.66ZM8.25 12C8.25 14.07 9.93 15.75 12 15.75C14.07 15.75 15.75 14.07 15.75 12C15.75 9.93 14.07 8.25 12 8.25C9.93 8.25 8.25 9.93 8.25 12ZM10 12C10 10.9 10.9 10 12 10C13.1 10 14 10.9 14 12C14 13.1 13.1 14 12 14C10.9 14 10 13.1 10 12Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="link-solid"><path d="M10 9.25H7Q4.25 9.25 4.25 12Q4.25 14.75 7 14.75H10V17.25H7Q4.83 17.25 3.29 15.71Q1.75 14.17 1.75 12Q1.75 9.83 3.29 8.29Q4.83 6.75 7 6.75H10ZM14 6.75H17Q19.17 6.75 20.71 8.29Q22.25 9.83 22.25 12Q22.25 14.17 20.71 15.71Q19.17 17.25 17 17.25H14V14.75H17Q19.75 14.75 19.75 12Q19.75 9.25 17 9.25H14ZM8.5 10.75H15.5V13.25H8.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="open-solid"><path d="M9 6.25H6Q5.25 6.25 5.25 7V18Q5.25 18.75 6 18.75H17Q17.75 18.75 17.75 18V15H20.25V18Q20.25 21.25 17 21.25H6Q2.75 21.25 2.75 18V7Q2.75 3.75 6 3.75H9ZM13 2.75H20Q20.25 2.75 20.48 2.85Q20.71 2.94 20.88 3.12Q21.06 3.29 21.15 3.52Q21.25 3.75 21.25 4V11H18.75V7.02L11.88 13.88L10.12 12.12L16.98 5.25H13Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="retry-solid"><path d="M21.25 12Q21.25 15.29 19.18 17.85Q17.1 20.4 13.87 21.07Q10.65 21.73 7.73 20.21Q4.81 18.69 3.51 15.67Q2.2 12.65 3.1 9.48Q4 6.31 6.7 4.43Q9.4 2.54 12.68 2.78Q15.97 3.03 18.36 5.29L18.75 5.65V3.5H21.25V8.5Q21.25 8.75 21.15 8.98Q21.06 9.21 20.88 9.38Q20.71 9.56 20.48 9.65Q20.25 9.75 20 9.75H15V7.25H16.8L16.64 7.11Q12.64 3.32 8.13 6.48Q3.62 9.63 5.8 14.68Q7.98 19.73 13.37 18.62Q18.76 17.5 18.75 12Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="check-solid"><path d="M4.88 11.62 9.48 16.21 19.1 6.14 20.9 7.86 10.4 18.86Q10.39 18.87 10.38 18.88Q10.21 19.06 9.98 19.15Q9.75 19.25 9.5 19.25Q9.25 19.25 9.02 19.15Q8.79 19.06 8.62 18.88L3.12 13.38Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="close-solid"><path d="M6.38 4.62 12 10.23 17.62 4.62 19.38 6.38 13.77 12 19.38 17.62 17.62 19.38 12 13.77 6.38 19.38 4.62 17.62 10.23 12 4.62 6.38Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="chevron-down-solid"><path d="M6.88 8.12 12 13.23 17.12 8.12 18.88 9.88 12.88 15.88Q12.71 16.06 12.48 16.15Q12.25 16.25 12 16.25Q11.75 16.25 11.52 16.15Q11.29 16.06 11.12 15.88L5.12 9.88Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="chevron-right-solid"><path d="M9.88 5.12 15.88 11.12Q16.06 11.29 16.15 11.52Q16.25 11.75 16.25 12Q16.25 12.25 16.15 12.48Q16.06 12.71 15.88 12.88L9.88 18.88L8.12 17.12L13.23 12L8.12 6.88Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="arrow-right-solid"><path d="M4 10.75H16.98L12.62 6.38L14.38 4.62L20.88 11.12Q21.06 11.29 21.15 11.52Q21.25 11.75 21.25 12Q21.25 12.25 21.15 12.48Q21.06 12.71 20.88 12.88L14.38 19.38L12.62 17.62L16.98 13.25H4Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="menu-solid"><path d="M3 4.75H21V7.25H3ZM3 10.75H21V13.25H3ZM3 16.75H21V19.25H3Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="more-solid"><path d="M16.75 12C16.75 10.76 17.76 9.75 19 9.75C20.24 9.75 21.25 10.76 21.25 12C21.25 13.24 20.24 14.25 19 14.25C17.76 14.25 16.75 13.24 16.75 12ZM2.75 12C2.75 10.76 3.76 9.75 5 9.75C6.24 9.75 7.25 10.76 7.25 12C7.25 13.24 6.24 14.25 5 14.25C3.76 14.25 2.75 13.24 2.75 12ZM9.75 12C9.75 10.76 10.76 9.75 12 9.75C13.24 9.75 14.25 10.76 14.25 12C14.25 13.24 13.24 14.25 12 14.25C10.76 14.25 9.75 13.24 9.75 12Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="info-solid"><path d="M2.25 12Q2.25 7.96 5.11 5.11Q7.96 2.25 12 2.25Q16.04 2.25 18.89 5.11Q21.75 7.96 21.75 12Q21.75 16.04 18.89 18.89Q16.04 21.75 12 21.75Q7.96 21.75 5.11 18.89Q2.25 16.04 2.25 12ZM13 11H11V17H13ZM10.6 7.75C10.6 8.52 11.23 9.15 12 9.15C12.77 9.15 13.4 8.52 13.4 7.75C13.4 6.98 12.77 6.35 12 6.35C11.23 6.35 10.6 6.98 10.6 7.75Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="success-solid"><path d="M2.25 12Q2.25 7.96 5.11 5.11Q7.96 2.25 12 2.25Q16.04 2.25 18.89 5.11Q21.75 7.96 21.75 12Q21.75 16.04 18.89 18.89Q16.04 21.75 12 21.75Q7.96 21.75 5.11 18.89Q2.25 16.04 2.25 12ZM8.21 11.79 6.79 13.21 10.04 16.46Q10.18 16.6 10.37 16.67Q10.55 16.75 10.75 16.75Q10.95 16.75 11.13 16.67Q11.32 16.6 11.46 16.46Q11.48 16.44 11.5 16.41L17.25 9.91L15.75 8.59L10.71 14.29Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="warning-solid"><path d="M9.65 3.63Q9.66 3.62 9.66 3.6Q10.47 2.3 12 2.3Q13.53 2.3 14.34 3.6Q14.34 3.62 14.35 3.63L22.05 17.12Q22.84 18.49 22.06 19.86Q21.29 21.22 19.7 21.25L4.29 21.25Q2.71 21.22 1.94 19.86Q1.16 18.49 1.95 17.13ZM13 8.5H11V14H13ZM10.65 17C10.65 17.75 11.25 18.35 12 18.35C12.75 18.35 13.35 17.75 13.35 17C13.35 16.25 12.75 15.65 12 15.65C11.25 15.65 10.65 16.25 10.65 17Z" fill="currentColor" stroke="none"/></symbol>
```

For an icon that is missing, start from the Lucide shape, switch to flat ends, and add one solid part if it is an object. Draw all three styles together.

## 5. Layout Principles

### Spacing System
Eight steps. They start close together for detail, then grow by about 1.6 times, so the difference between "related" and "separate" is always clear.

| Token | Value | Use |
|-------|-------|-----|
| `--space-4` | `4px` | Title to its description |
| `--space-8` | `8px` | Label to field, icon to text, between buttons |
| `--space-12` | `12px` | Field side padding, row padding |
| `--space-16` | `16px` | Card header to body, between cards |
| `--space-24` | `24px` | Card padding, between form fields, body to footer |
| `--space-40` | `40px` | Section title column to content, page side padding |
| `--space-64` | `64px` | Between sections |
| `--space-96` | `96px` | Between marketing sections, end of page |

- Use only these values between and around elements. Control heights and button padding have their own specs
- The space around a group is always larger than the space inside it, by at least one step
- Put space on the parent with `gap`, not margins on each child
- If two things feel unrelated, move up one step before adding a line or a box

### Grid & Container
- **Max Width:** `1200px` for product pages, `1440px` for full-width marketing sections
- **Text Width:** At most `68` characters; forms at most `560px`
- **Columns:** 12 columns with `24px` gutters
- **Page Padding:** `40px` on desktop, `24px` on tablet, `16px` on mobile
- **Alignment:** One left edge per column. Titles, text and buttons share it

### Border Radius Scale
- **`0px`:** Full-width sections
- **`2px`:** Chart marks
- **`4px`:** Skeleton bars and checkboxes
- **`--radius-small`, `6px`:** Small buttons
- **`--radius-control`, `8px`:** Buttons, fields and menu items
- **`--radius-card`, `12px`:** Cards, hero cards, menus, modals and banners
- **`50%`:** Radio buttons, switch thumbs and status dots

A brand may change the three named steps. Containers are always rounder than the controls inside them.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| **Flat / L0** | No shadow, solid background | Primary surfaces, hero sections, full-width blocks |
| **Raised / L1** | `--shadow-field` | Input fields |
| **Modal / L2** | `--shadow-modal` | Modals |
| **Floating / L3** | `--shadow-menu` | Dropdown menus, floating action buttons, tooltips |

**Depth Philosophy:**
Separate surfaces with space first, then a background change, then a `1px` border. Cards use a border and no shadow; fields may use L1. Only things that float above the page, such as menus and modals, use L2 or L3. Buttons and hero areas have no shadow.

## 7. Do and Don't

### Do
- **Align to the left, on plain surfaces.** Titles, text and buttons share one edge
- **Put white space between groups, not inside them**
- **Start with an open section, and use a card only for an object or task.** Fewer boxes make the important ones stand out
- **Use the three button sizes as they are.** Small `32px`, Medium `40px`, Large `48px`
- **Put `64px` between sections and `96px` between marketing sections**
- **Use one accent per component**
- **Test every control at `40px` tall, and `44px` on touch**
- **Show the `2px` focus outline, offset `2px`, on everything interactive**

### Don't
- **Use pill-shaped buttons, or add bottom edges, gradients, glows or shadows to buttons.** Decoration does not make an action clearer
- **Use Small buttons for main actions or on touch screens**
- **Use a spacing value outside the eight steps.** Pick the nearest step
- **Use any shadow outside the three levels in Depth & Elevation**
- **Add a third font, or set buttons, labels or data in a separate heading font**
- **Use pure black as a background**
- **Give navigation text a background before someone points at it or selects it**
- **Put every group in its own card.** Space and a title are usually enough

## 8. Responsive Behavior

### Breakpoints

| Breakpoint Name | Width | Key Changes |
|-----------------|-------|-------------|
| **Mobile** | `0px–599px` | Single column, `16px` padding, `40px` between sections, hidden desktop nav, stacked cards |
| **Tablet** | `600px–1023px` | Up to 2 columns, `24px` padding, `64px` between sections, simplified navigation |
| **Desktop** | `1024px–1439px` | 12-column grid, `40px` padding, `64px` section spacing, full navigation, `1200px` max-width |
| **Large Desktop** | `1440px+` | 12-column grid, `40px` padding, `64px` section spacing, full navigation, `1200px` max-width for product, `1440px` for marketing |

### Touch Targets
- **Minimum button height:** `40px` with a pointer, `44px` on touch
- **Minimum button width:** `44px` (for icon-only buttons)
- **Minimum link/tap area:** `44px × 44px`
- **Navigation link padding:** `12px 16px` (achieves `44px+` minimum height)
- **Spacing between touch targets:** `8px` minimum to avoid accidental taps

### Collapsing Strategy
- **Open Sections:** Title column moves above the content under `720px`
- **Hero Section:** Full width on mobile, text left-aligned
- **Navigation:** Full horizontal menu on desktop; collapses to the `menu` icon in a `44px × 44px` button on mobile with overlay drawer
- **Multi-Column Layouts:** Main and side columns stack on tablet and mobile, main first
- **Form Fields:** One column at every size, at most `560px` wide
- **Page Padding:** `40px` → `24px` → `16px` across desktop, tablet and mobile
- **Between Sections:** `64px` on desktop and tablet, `40px` on mobile
- **Typography Scaling:** Heading sizes remain consistent across breakpoints; body text may reduce from `18px` → `16px` on mobile for space efficiency

## 9. Motion

- Things travel in a straight line, on one axis at a time, never diagonally
- They end exactly in place. No bounce, overshoot or drift
- A brand may add a signature motion of its own, for the logo and illustrations only

### Tokens

| Token | Value | Use |
|-------|-------|-----|
| `--dur-press` | `120ms` | Press feedback, color change only |
| `--dur-fast` | `150ms` | Hover, tooltips, closing menus and modals |
| `--dur-base` | `250ms` | Opening menus and modals, moving the selection bar; closing drawers |
| `--dur-slow` | `400ms` | Opening drawers and large panels |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Things that appear or leave |
| `--ease-run` | `cubic-bezier(0.6, 0, 0.1, 1)` | Things already on screen that travel |
| `--shift` | `8px` | Distance for menus, modals and toasts |

### Patterns

| Pattern | Motion |
|---------|--------|
| **Selection bar** (tabs, filters) | One `3px` bar with flat ends. It stretches to the new item, then lets go of the old one. `--dur-base`, `--ease-run` |
| **Menu** | Moves down `--shift` from its button and fades in, `--dur-base`. Closes in `--dur-fast` with a fade only |
| **Modal** | Moves up `--shift` and fades in, `--dur-base`. Closes in `--dur-fast` with a fade only |
| **Drawer** | Runs in from its edge, `--dur-slow`; leaves in `--dur-base` |
| **Progress** | A flat bar grows from left to right with the real progress, then a check is drawn in `--dur-base` |
| **Switch** | The thumb runs across in `--dur-fast` |
| **Button, link, row** | Color only |
| **Chart** | Lines draw from left to right once, `--dur-slow`. No redraw on resize |

### Rules
- Motion must show what opened, changed or moved. If it shows nothing, leave it out
- Exits are faster than entrances
- Animate `transform` and `opacity`, plus the line length of drawn checks and charts. Never use `transition: all`
- Never scale an element up or down to make it appear. Only bars change length, and only pages in illustrations change size as they land
- A new action interrupts the old motion and continues from where it is. Never make someone wait for motion to finish
- At most one staged entrance per marketing page, and none in product UI
- The skeleton pulse is the only looping animation in product UI

### Reduced Motion
With reduced motion on, show the end state at once. Keep color changes and a `--dur-fast` fade. Remove travel, drawing and loops.

### Code

```css
:root {
  --dur-press: 120ms;
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --dur-slow: 400ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-run: cubic-bezier(0.6, 0, 0.1, 1);
  --shift: 8px;
}
```

Modal and drawer, using the native `dialog` element. The browser keeps the closing motion going after `close()`, so focus and the page return at once.

```css
dialog {
  opacity: 0;
  transition: opacity 150ms var(--ease-out), transform 0s,
    display 150ms allow-discrete, overlay 150ms allow-discrete;
}
dialog[open] { opacity: 1; transition-duration: 250ms; }
@starting-style { dialog[open] { opacity: 0; transform: translateY(8px); } }

dialog.drawer { opacity: 1; transform: translateX(100%); transition-duration: 250ms; }
dialog.drawer[open] { transform: none; transition-duration: 400ms; }
@starting-style { dialog.drawer[open] { opacity: 1; transform: translateX(100%); } }
```

Selection bar. The bar is `1px` wide with `transform-origin: left`; `from` and `to` are the items' left edge and width.

```js
const at = (x, w) => `translateX(${x}px) scaleX(${w})`;
const left = Math.min(from.x, to.x);
const right = Math.max(from.x + from.w, to.x + to.w);
bar.animate(
  { transform: [at(from.x, from.w), at(left, right - left), at(to.x, to.w)] },
  { duration: 250, easing: "cubic-bezier(0.6, 0, 0.1, 1)", fill: "forwards" }
);
```

## 10. Dark Mode

Set `data-theme="dark"` on the page or on one area, and the names in section 2 switch to their dark values. Use dark mode where people work for long stretches or in dim rooms. Marketing pages stay light unless the page calls for it.

- Dark surfaces are the brand's own very dark tone, not pure black and not inverted light values
- Show elevation with a lighter surface and a `1px` divider, not a stronger shadow
- If the brand's action color is light in dark mode, its label is dark
- Set `color-scheme: dark` so scrollbars and native controls match
- Follow the system setting by default and remember a manual choice
- Give logos and images a version that works on dark; do not invert them

## 11. Charts

### Series Colors
Assign in this order and never cycle. A series keeps its color when others are filtered out.

`--chart-1` to `--chart-5`, set by the brand for light and dark.

A brand's chart colors must reach 3:1 against `surface`, and neighbors must stay distinct under color blindness. Check again if a color, the order or the surface changes.

- **More than five series:** group the rest as "Other" or use small multiples
- **Amounts (heatmaps):** one ramp in the brand's main chart color, light to dark
- **Above and below a midpoint:** two chart colors with a neutral gray middle
- **Status:** success, alert and error colors mean status only, never a series, and always carry a label or icon

### Choosing a Form

| Question | Use |
|----------|-----|
| What is the number now? | Stat with its comparison, no chart |
| How did it change? | Line |
| Which is biggest? | Horizontal bars, sorted |
| What makes up the total? | Stacked bar; avoid pies beyond 3 parts |
| Are two measures related? | Scatter |

### Construction
- Charts fill the card width at a fixed height of about `240px`. Redraw for the new width; never scale the whole image, because that scales the labels
- Lines `2px`; bars start at zero with a `4px` radius on the data end and a `2px` gap between fills
- Horizontal gridlines only, in `divider`
- Labels are 14px at every screen size, in text colors, never the series color; numbers use `tabular-nums`
- Title states what the chart shows. Include the unit and the time range
- One vertical axis per chart. Two measures with different scales need two charts
- Two or more series need a legend; label lines directly when there are four or fewer
- Tooltips work on hover, focus and tap, and never hold the only copy of a value. Offer a table view
- No glow, 3D or gradient fills. Animate once on load, never in a loop

## 12. Loading, Empty and Error States

Every list, table, chart and dashboard card defines all of these.

| State | Show | Action |
|-------|------|--------|
| **Loading** | Skeleton in the shape of the final layout, after a 300ms delay | None |
| **First use** | What will appear here and why it helps | One primary button |
| **No results** | The search or filter that returned nothing | Clear filters |
| **All done** | A plain confirmation that nothing is waiting | None, or a link to history |
| **No access** | What is restricted and who can grant it | Request access |
| **Error** | What failed and whether data is safe | Try again |

### Layout
- **Container:** Keep the card title and search visible. Let the card shrink to fit the message
- **Title:** 18px, weight 600, primary text
- **Alignment:** Left, in line with the card title. Not centered
- **Message:** 16px, secondary text, one or two sentences, max 48 characters wide
- **Spacing:** 4px from title to message, 16px from message to button. No extra padding beyond the card's own `24px`
- **Icon:** `warning`, Solid, only in error banners. Empty and error screens use words alone

### Skeletons
- **Color:** `skeleton`, radius `4px`
- **Text Bars:** `14px` tall, with widths that vary from 65% to 80% of the column
- **Pulse:** Opacity `1` to `0.5` and back over `1.6s`; still when reduced motion is on
- **Tables:** Keep the real column headings, row height and number of columns
- **Charts:** Bars of equal height, so they do not look like data

### Data Table
- **Row Height:** `48px`, heading row `32px`, with `16px` between columns
- **Text:** `14px`; headings weight `600` in secondary text
- **Divider:** `1px` above each row
- **Numbers:** Right-aligned with `tabular-nums`

### Error Banner
- **Use:** Part of a task failed and the rest of the page still works
- **Style:** Text, icon and `1px` border in `error` on `error-tint`
- **Shape:** Radius `12px`, padding `16px`, `20px` Solid `warning` icon with a `12px` gap
- **Text:** `14px`; a weight `600` line saying what failed, then how to fix it

### Copy Examples

| State | Title | Message | Button |
|-------|-------|---------|--------|
| First use | No projects yet | Create a project to keep its files and feedback together. | Create project |
| No results | No matches for "poster" | Check the spelling or remove a filter. | Clear filters |
| Error | Reports did not load | Your data is safe. Check your connection and try again. | Try again |

- Say data is safe only when that is true
- An empty chart keeps its axes and says why it is empty. Never draw made-up data
- Do not show zero when the value is unknown; write "No data"
- Announce loading results and errors to screen readers

## 13. Website Sections

For the public site of a brand or client: what they do, their work, and how to reach them. Ready-made styles are in `website.css`, which needs `tokens.css` and `brand.css` before it. See them in the `-website.html` and `-case-study.html` previews.

### Page Frame
- **Content width:** `1200px`, with `40px` side padding on desktop, `24px` on tablet and `16px` on phones
- **Space between sections:** `96px`, or `64px` below `1024px`. A section has no background or border of its own
- **Sizes:** H1 `64px / 68px` (tablet `48px / 52px`, phone `36px / 40px`), H2 `36px / 40px` (phone `26px / 32px`), H3 `26px / 32px` (phone `20px / 26px`), body `18px / 28px`
- **Section headings:** Plain words such as "Services" or "Selected work". No small label above them

### Sections

| Section | Build it this way | Leave it out when |
|---------|-------------------|-------------------|
| **Header** | Logo, up to five links, one button. Below `1024px` the links move into a drawer | Never |
| **Hero** | What you do, who for, one button, one picture. Full width on `hero` | Never |
| **Selected work** | One large picture, then two smaller ones at 7 and 5 columns. The picture leads, the name and one line follow | There is no real work to show |
| **Services** | Rows with a divider: name on the left, what it does and what the client gets on the right | There is only one service |
| **Process** | Three or four numbered steps. The numbers are there because the order matters | The steps would fit any company |
| **Quote** | One real quote, large, with name, role and company | There is no quote with permission |
| **About** | A picture and two or three short paragraphs | Never |
| **Questions** | Three to six questions clients really ask, closed at first, short answers | The answers are already on the page |
| **Enquiry** | Name, email, what they need, about the project. Nothing else | A working contact form exists elsewhere: link to it |
| **Footer** | Logo, one line, the same links. No link walls | Never |

### Case Study
1. What changed, as the headline, then one or two sentences and the facts: client, services, year
2. The finished work, large
3. The problem, what was made, the result. Heading on the left, text on the right at most `600px` wide
4. Pictures with a caption that says what to notice
5. One button to start a project

### Rules
- **Only true things:** No invented clients, quotes, numbers or logos. A concept is called a concept
- **One main button per section,** and the same words for the same action on the whole page
- **Work before words:** Selected work comes before services
- **No rows of matching icon cards.** Services are rows, work is pictures
- **Pictures:** Give each one a width and height so the page does not jump, and describe what it shows

## 14. Checklist

1. Colors and fonts come from the brand's names, with no color codes in components
2. Buttons are flat, `40px` tall, with `14px` text and `16px` side padding by default
3. Spacing uses 4, 8, 12, 16, 24, 40, 64 and 96 only
4. Body text is `18px` / `28px` on websites and `16px` / `24px` in apps
5. Content stops at `1200px` on product pages and `1440px` on marketing pages
6. Everything is one column under `600px`, with `16px` page padding
7. Every list, table and chart has loading, empty and error states
8. Keyboard, touch, dark mode and reduced motion all work
