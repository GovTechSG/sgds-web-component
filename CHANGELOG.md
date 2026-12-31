## v3.35.0 (2026-12-31)

### Feat

- **Footer**: new mandatory slot for the footer bottom-bar links, deprecates *Href props [skip-cd][run-chromatic] (#1003)

### Fix

- **OtpInput**: focus digit input when clicking box padding or edges (#1014) [skip-cd]
- **AccordionItem**: give the header button the id its region refers to (#1009) [skip-cd]
- **Select**: keep focus on the control clicked when the menu closes (#1008) [skip-cd]
- **SgdsElement**: global registration fallback for when DSD is present [skip-cd] (#1012)
- **ci**: patch shell injection vulnerabilities in PR workflows
- **Tooltip**: ignore a stale bubble ref after computePosition resolves[skip-cd] (#1005)

## v3.34.0 (2026-12-16)

### Feat

- **SystemBanner**: add --sgds-system-banner-max-width css custom property [skip-cd] [run-chromatic] (#996)
- **tokens**: deprecate --sgds-mainnav-* in favour of --sgds-header-* [skip-cd] (#999)
- **SgdsElement**: scoped dependencies to the element via scoped element registry  [skip-cd] (#995)
- **OtpInput**: add one-time verification code input [skip-cd][run-chromatic] (#912)
- **Avatar, AvatarGroup**: add sgds-avatar and sgds-avatar-group components (#958)[run-chromatic][skip-cd]
- **StatusDot**: add new sgds-status-dot component[skip-cd][run-chromatic] (#961)

### Fix

- **Masthead**: add inert to collapsed content for accessibility (#997)[skip-cd]
- **MainnavItem**: add hover colour and make the full clickable area work [run-chromatic][skip-cd] (#994)
- **Link**: external link icon alignment [skip-cd][run-chromatic] (#992)
- **SystemBanner**: replace hardcoded right offset with padding token for small screens [skip-cd][run-chromatic] (#963)
- **SystemBanner**: layout shift issue fix for the multiple system banner items [skip-cd][run-chromatic] (#960)
- **ci**: use pull_request_target for PR labeler to support fork PRs [skip-cd] (#962)

## v3.33.0 (2026-11-30)

### Feat

- **Form**: add new form sizes to components and tokens (#924) [run-chromatic] (#939)

### Fix

- **Skills**: rsolve systembanner position contradicting guidance

## v3.32.1 (2026-11-25)

### Fix

- **Table**: table cells not adhereing to height in firefox cell [run-chromatic][skip-chromatic] (#953)
- **skills**: resolve contradictions and stale guidance flagged by Prelude[skip-cd] (#952)
- **Skills**: update based on prelude commands on contradicting guidelines

## v3.32.0 (2026-11-20)

### Feat

- **ssr**: use NormalModuleReplacementPlugin for webpack subpath aliasing
- **ssr**: add opt-in withSgdsNextSSR() Next.js plugin
- **grid**: update container width for lg breakpoint
- **react/ssr**: add registerSSRNonce and document CSP nonce limitations
- **react**: add native SSR with Declarative Shadow DOM support
- **react/ssr**: add registerSSRNonce and document CSP nonce limitations
- **react**: add native SSR with Declarative Shadow DOM support

### Fix
- **Checkbox, HasSlotController**: fix slot detection on SSR-hydrated clients
- **ssr**: resolve DSD hydration duplication in Turbopack production builds
- **Table**: misalignment when large contents pass in [skip-cd] (#923)
- **Table**: misalignment when large contents pass in
- **nav**: fix extra gap when optional slots are unused (#922)
- **appnav**: remove extra gap when profile slot is unused
- **grid**: update container width for lg breakpoint[run-chromatic][skip-cd] (#919)
- **Button**: remove href when disabled button as a link  [skip-cd] (#914)
- **button**: remove hover state on disabled button
- **button**: hide href and download when the button is disabled
- **accordion**: exclude border radius from default accordion [skip-cd] (#918)
- **accordion**: exclude border radius from default accordion
- *****: add ssr guard on component lifecycle for ssr-first development [skip-cd]  (#908)
- **mainnav,appnav**: prevent CLS on first paint for SSR hydration
- **quantity-toggle**: ssr hydration validation and form novalidate
- **forms**: enable constraint validation after SSR hydration
- **mainnav-dropdown**: call super.firstUpdated and guard slotchange for SSR
- **icon**: call super.firstUpdated for SSR slotchange workaround
- **DataTable**: defer light DOM observer to prevent SSR hydration mismatch
- **table**: restore border-bottom on table-cell and table-head inner shadow DOM
- **Breadcrumb**: render order for proper tab sequence
- **breadcrumb**: correct tab order for overflow state
- **appnav**: ensure mobile menu items stretch to full width for focus outline
- **keyboard**: arrowDown/arrowUp opens dropdown in profile components
- **tests**: remove responsive transition tests that cause hang
- **Icon**: skip icon load during SSR hydration
- **css**: missing colon
- **Sidebar, SidebarGroup**: remove unused icon button in second lvl drawer and fix test hang
- **tests**: fix keyboard nav tests and test runner timeout
- **Sidebar**: fix SSR hydration mismatch
- **Appnav, AppnavProfile**: ssr-safe single-template with CSS media queries
- **MainnavProfile**: ssr-safe single-template with CSS media queries
- **nextjs**: add sgds utility.css import for tailwind classes
- **MainnavDropdown**: ssr-safe single-template with CSS media queries
- **NavElement**: fix SSR hydration for breakpoint and event listeners
- **Breadcrumb, Link, SidenavLink**: guard slotchange handlers for SSR hydration
- **TabGroup**: guard SSR for ResizeObserver and MutationObserver
- **Appnav, Mainnav**: guard SSR for breakpointReached and browser APIs
- **react/ssr**: prevent Rolldown from tree-shaking nonce patch import
- **react/ssr**: use raw JS file for synchronous nonce patching
- **react/ssr**: use new Function to hide require from bundlers
- **react/ssr**: suppress node:module TS error
- **react/ssr**: use createRequire for synchronous nonce patching
- **DataTable**: guard ssr for getCells that call children slots
- **Mainnav**: guard ssr for breakpointReached
- **ssr**: guard HasSlotController and validatorMixin for SSR
- **validatorMixin**: guard this.closest for SSR compatibility
- **Datepicker**: initalise displayDate at prop definition
- **button**: style disabled and active from host attributes for SSR [skip-cd] (#913)
- **button**: style disabled and active from host attributes for SSR
- **NextJS**: declarative shadow DOM rendered via SGDS react components for CLS 0 [skip-cd] (#901)
- **react/ssr**: prevent Rolldown from tree-shaking nonce patch import
- **react/ssr**: use raw JS file for synchronous nonce patching
- **react/ssr**: use new Function to hide require from bundlers
- **react/ssr**: suppress node:module TS error
- **react/ssr**: use createRequire for synchronous nonce patching

### Refactor

- **ssr**: simplify to barrel-only aliasing, remove individual-import app
- **tab**: add variant/orientation/density/fullWidth props to sgds-tab
- **mainnav-dropdown**: use cached _mainnavEl instead of document.querySelector
- remove unnecessary SSR guards from connectedCallback
- **link**: css-only icon handling and remove redundant tabindex for SSR hydration
- **description-list**: css-only cascade to prevent CLS during SSR hydration
- **accordion**: css-only open/close to prevent CLS during SSR hydration
- **breadcrumb**: css-only overflow to prevent React hydration mismatch
- **nav-element**: remove unnecessary _previousBreakpointReached guard
- **nav**: remove dead breakpoint abstract methods and fix stale Floating UI styles
- **NavMenuElement**: extract shared floating menu base class with keyboard nav
- **Mainnav, Appnav**: remove unused context providers and context files
- **NavElement**: move listener setup from connectedCallback to firstUpdated
- **react/ssr**: clean up ssr-nonce.ts after registerSSRNonce removal
- **react/ssr**: remove obsolete registerSSRNonce
- **skills**: move framework integration to sgds-getting-started references
- **react/ssr**: clean up ssr-nonce.ts after registerSSRNonce removal
- **react/ssr**: remove obsolete registerSSRNonce

## v3.31.0 (2026-10-30)

### Feat

- **Input,Textarea,Datepicker,RadioGroup,QuantityToggle**: sync FormData on programmatic value set (#903) [skip-cd]
- **Theming**: density applied to components (#902) [skip-cd]
- **Skills**: density theming ref
- **Typography**: add new subtitle lg
- **tokens**: add UI density semantic tokens from Figma

### Fix

- **Appnav, Dropdown, Divider, Mainnav, Sidenav, Subnav**: move host stylings to shadow dom to protect from css clash [run-chromatic][skip-cd] (#904)
- **Sidenav**: expand L2 sidenav-item to show L3 links in Storybook
- **Sidenav**: close unclosed sidenav-link tag in Storybook story
- **MainnavItem**: move cursor styles to slotted anchor for a11y
- **Subnav**: move header slot styles to shadow DOM wrapper
- **DropdownItem**: move mainnav-dropdown-link padding to shadow DOM wrapper
- **Mainnav**: move padding from ::slotted to shadow DOM wrapper
- **Divider**: move border and margin to inner shadow DOM
- **Appnav**: wrap brand slot and move styles to shadow DOM
- **DropdownItem**: move max-width and box-sizing to shadow DOM wrapper
- **Mainnav**: move slotted styles to inner shadow DOM
- **SidenavLink**: move visual styles to inner shadow DOM wrapper
- **subnav-item**: move visual styles to inner shadow DOM wrapper
- **SidenavItem**: link type visual style to shadowm dom wrapper
- **mainnav-item**: move visual styles to inner shadow DOM wrapper
- **table**: move border-bottom and vertical-align to inner shadow DOM
- **Checkbox**: remove private modifier from _mixinSetFormValue override
- **Checkbox**: sync FormData with checked state like native checkbox
- **Form**: sync FormData when value is set programmatically
- **mainnav**: hide empty profile and non-collapsible slots to prevent unwanted flex gap [run-chromatic] (#897)
- **mainnav**: hide empty profile and non-collapsible slots to prevent unwanted flex gap

### Refactor

- **DescriptionList**: remove top padding for borderless header
- **Modal**: add padding 20px on mobile modal
- **Table**: remove unnecessary slotted inherit font size
- **Accordion**: apply density tokens
- **Card,AccordionItem,Footer**: update semantic font size to subtitle lg
- **DataTable**: apply density tokens
- **Dropdown**: add back font-size label-sm to dropdown-item
- **Footer**: apply density tokesn
- **Card,IconCard,ThumbnailCard,ImageCard**: apply density padding gap tokens
- **Modal**: apply density padding and gaps
- **Drawer**: apply density padding
- **ComboBoxOption**: apply density padding on menu option
- **Dropdown**: menu font size set by host 16px label md, apply density padding
- **DescriptionList**: replace padding with density padding
- **SystemBanner**: container padding-y replaced with density padding
- **TableOfContents**: change gap to density gap
- **Table**: lower font size to label-sm and apply density padding-md to cells

## v3.30.0 (2026-10-14)

### Feat

- **ComboBox**: create-option event to allow user actions for new options [skip-cd] (#837)
- **ComboBox**: add `create` slot to customise creatable option content
- **ComboBox**: add creatable mode for creating new options
- **Typography**: apply new semantic typography to reboot.css, add utility tokens, docs and skills update [skip-cd] (#890)
- **Theming**: border radius theming utilities, stories, and docs (#891) [skip-cd]
- **Table**: apply structure border-radius with overflow clipping and context-driven border removal
- **Accordion**: apply surface border-radius to accordion items and use motion tokens
- **Theming**: add structure border-radius token to components and theming story
- **Theming**: add border radius semantic utilities, theming docs, and showcase stories
- **Theming**: use --sgds-font-family-subtitle for component title text
- **Theming**: add font-family theming stories and typography token architecture
- **Theming**: border radius customisation and change typography of components to label font-family [run-chromatic][skip-cd] (#840)
- **Theming**: new semantic tokens wip

### Fix

- **ComboBox**: reset create-option state on menu close and fix a11y role
- **ComboBox**: improve creatable mode value handling and suppress redundant empty state
- **Theming**: fix broken table row and add missing reference links in theming skill
- *****: force form controls in shadow DOM to inherit text styles (#894)
- *****: a11y fixes on components after axe-core deps updates [skip-cd]  (#893)
- **mainnav**: auto-derive aria-label for dropdown toggler from slotted text
- **appnav**: accessibility improvements
- **card**: refactor stretchedLink to host-level link semantics (#884)
- **card**: use getAttribute for href to avoid browser URL normalization
- **card**: replace JS click delegation with real <a> stretched-link in shadow DOM
- **card**: refactor stretchedLink to use host-level link semantics with aria-label
- **pagination**: replace abbreviated prev with previous  (#886)
- **pagination**: accessibility improvements
- **Datepicker**: include abbreviated month name in aria-label for WCAG 2.5.3 (#882)
- **datepicker**: include abbreviated month name in aria-label for WCAG 2.5.3
- **Alert**: restore correct close button tone for fill variants
- **Badge**: update outlined dark mode colours [run-chromatic][skip-cd] (#843)
- **badge**: address theme token review feedback
- **badge**: use muted semantic surfaces in dark mode

### Refactor

- **ComboBox**: preserve displayValue during keyboard navigation in multiselect
- **DataTable**: sort globally across all pages in client mode [skip-cd][run-chromatic] (#881)
- **DataTable**: sort globally across all pages in client mode
- **Switch**: use primitive border radius token
- **Theming**: rename form-border-radius-dense to form-border-radius-subtle
- **Storybook**: promote Theming to top-level section after Foundation
- **Tokens**: move deprecated CSS tokens to deprecated.css (#892) [skip-cd]
- **Tokens**: move deprecated CSS tokens to deprecated.css and migrate component usages
- *****: standardise @deprecated JSDoc tags with version and migration path
- **MainnavDropdown**: replace anchor with semantic button element
- **Appnav, Mainnav**: deprecate brandHref in favour for slotted anchors into brand slot  (#885)
- **mainnav, appnav**: deprecate brandHref in favour of slotted anchor
- **Storybook**: promote Theming to top-level section after Foundation
- **Theming**: extract typography docs from stories to separate markdown and MDX
- **Modal**: convert modal body to section(role=region) due to aria-label [skip-cd](#874)
- **Modal**: convert modal body to section(role=region) due to aria-label
- **badge**: address review feedback
- **Typography**: use semantic font-family tokens (#872)
- **Modal**: body token not used to label
- **Accordion**: only spacious use heading token
- *****: use semantic font-family tokens (part 3 — subtitle)
- *****: use semantic font-family tokens (part 2 — heading)
- *****: use semantic font-family tokens (part 1 — label)
- **FileUpload**: use --sgds-form-border-radius semantic token (#868)
- **FileUpload**: use --sgds-form-border-radius semantic token
- **Skeleton**: use --sgds-indicator-border-radius semantic token (#861)
- **Skeleton**: use --sgds-indicator-border-radius semantic token
- **Dropdown**: use --sgds-overlay-border-radius semantic token (#862)
- **Dropdown**: use --sgds-overlay-border-radius semantic token
- **Modal**: use --sgds-overlay-border-radius semantic token (#863)
- **Modal**: use --sgds-overlay-border-radius semantic token
- **Toast**: use --sgds-overlay-border-radius semantic token (#864)
- **Toast**: use --sgds-overlay-border-radius semantic token
- **FormTextControl**: use --sgds-form-border-radius semantic token (#866)
- **FormTextControl**: use --sgds-form-border-radius semantic token
- **Input**: use --sgds-form-border-radius semantic token (#867)
- **Input**: use --sgds-form-border-radius semantic token
- **Datepicker**: use --sgds-form-border-radius semantic token (#869)
- **Datepicker**: use --sgds-form-border-radius semantic token
- **QuantityToggle**: use --sgds-form-border-radius semantic token (#870)
- **QuantityToggle**: use --sgds-form-border-radius semantic token
- **Checkbox**: use --sgds-form-border-radius-dense semantic token (#871)
- **Checkbox**: use --sgds-form-border-radius-dense semantic token
- **Tooltip**: use --sgds-overlay-border-radius semantic token (#865)
- **Tooltip**: use --sgds-overlay-border-radius semantic token
- **Badge**: use --sgds-indicator-border-radius semantic token (#860)
- **Badge**: use --sgds-indicator-border-radius semantic token
- **Tab**: use --sgds-interactive-border-radius semantic token (#855)
- **Tab**: use --sgds-interactive-border-radius semantic token
- **Sidebar**: use --sgds-interactive-border-radius semantic token (#856)
- **Sidebar**: use --sgds-interactive-border-radius semantic token
- **Datepicker**: use semantic border-radius tokens (#859)
- **Datepicker**: use --sgds-form-border-radius semantic token
- **Datepicker**: use --sgds-interactive-border-radius semantic token
- **Pagination**: use --sgds-interactive-border-radius semantic token (#854)
- **Pagination**: use --sgds-interactive-border-radius semantic token
- **CloseButton**: use --sgds-interactive-border-radius + rename CSS var (#852)
- **CloseButton**: rename --sgds-close-btn-border-radius to --close-btn-border-radius
- **CloseButton**: use --sgds-interactive-border-radius semantic token
- **DescriptionList**: use --sgds-surface-border-radius semantic token (#850)
- **DescriptionList**: use --sgds-surface-border-radius semantic token
- **Sidenav**: use --sgds-interactive-border-radius semantic token (#857)
- **Sidenav**: use --sgds-interactive-border-radius semantic token
- **Button**: use --sgds-interactive-border-radius semantic token (#851)
- **Button**: use --sgds-interactive-border-radius semantic token
- **Alert**: use --sgds-surface-border-radius semantic token (#849)
- **Alert**: use --sgds-surface-border-radius semantic token
- **DataTable**: use --sgds-interactive-border-radius semantic token (#858)
- **DataTable**: use --sgds-interactive-border-radius semantic token
- **Card**: use --sgds-surface-border-radius semantic token (#847)
- **Card**: use --sgds-surface-border-radius semantic token
- **OverflowMenu**: use --sgds-interactive-border-radius + fix icon size (#853)
- **OverflowMenu**: use --sgds-interactive-border-radius semantic token
- **Accordion**: use --sgds-surface-border-radius semantic token (#848)
- **Accordion**: use --sgds-surface-border-radius semantic token

## v3.29.0 (2026-09-25)

### Feat

- **Checkbox**: ariaLabel prop for standalone checkbox accessibility [skip-cd][run-chromatic] (#832)
- **Checkbox**: new ariaLabel prop for case when visible label not passed
- **Button**: pseudo active style to indicate click action

### Fix

- **Button**: resolve oobee a11y violation for inner span element   [skip-cd] (#841)
- **button**: add missing role="presentation" to shadow DOM test
- **alert**: update outlined dark mode colours [run-chromatic] (#842)[skip-cd]
- **alert**: use default close button tone
- **alert**: consume semantic dark mode tokens
- **alert**: improve outlined colours in dark mode
- **ci**: add --dangerously-run-mcp-servers flag and restrict scan to repo members
- **ci**: run build before test-storybook and fix eslint config
- **Button**: add role=presentation to span for oobee a11y compliance
- **Button**: remove span wrapping slot
- **Select/Dropdown**: remove scrolling when on focus [run-chromatic] (#839) [skip-cd]
- **Select/Dropdown**: remove scrolling when on focus
- **Button**: pseudo active style to indicate click action [run-chromatic] (#826)
- **security**: upgrade deps and fix override compatibility
- **Button, AlertLink, Appnav, Mainnav, Footer, IconButton**: sanitise forwarded href [skip-cd] (#834)
- **link-element**: deps on link-element to santize hrefs
- **DataTable**: resolve accessibility violations flagged by oobee
- **Button**: exclude disabled state from pseudo active style

### Refactor

- **a11y**: add aria-label to nav components and update test snapshots
- **build**: migrate bundler from Rollup to Rolldown

## v3.28.0 (2026-09-17)

### Feat

- **Mainnav, Appnav, DropdownItem**: new sgds-appnav, sgds-mainnav-profile, sgds-appnav-profile subcomponents, new readonly prop for DropdownItem [run-chromatic][skip-cd] (#800)
- **Sidebar**: hide collapsed L1 items/groups when no icon slot is present (#829)
- **Appnav**: ensure brand slot is fixed at 40px
- **templates**: add Operational App Shell template with overlay sidebar
- **MainnavProfile, AppnavProfile**: render read-only when no dropdown items are slotted
- **stories**: add @storyOrder JSDoc tag to control component display order
- **Appnav**: add sgds-appnav component with shared NavElement base class
- **MainnavProfile**: close mobile panel on outside click
- **Mainnav**: hide empty start slot and add profile story docs
- **Mainnav**: add sgds-mainnav-profile component and dropdown-item readonly prop
- **Mainnav**: add profile slot, start slot, navbar-end wrapper, and update stories
- **Mainnav**: handle text colors and menu toggler icon name cahange
- **Mainnav**: tone-aware mobile menu colors, stories, and logo swap
- **Mainnav**: new tone prop for brand and gradients

### Fix

- **Sidebar**: support collapsed state with no icon slotted into sidebar group or items [run-chromatic][skip-cd] (#830)
- **Appnav**: shift-tab from mobile menu item now focuses toggler
- **Mainnav**: add missing ariaLabel to buttons in stories and oobee test
- **Mainnav**: add aria-labels for accessibility compliance
- **Mainnav**: fix empty start slot not hidden due to CSS specificity
- **DropdownList**: escape key closes dropdown
- **Dropdown**: keyboard nav skips non-item elements and readonly items
- **Mainnav**: use semantic button for mobile profile toggler and fix oval focus ring
- **security**: upgrade deps and add pnpm overrides to reduce vulnerabilities
- **security**: address ASGARD vulnerability findings
- **DataTable**: remove unintended display:flex from .expandable-content [skip-cd][run-chromatic] (#827)
- **DataTable**: remove unintended display:flex from .expandable-content

### Refactor

- **Mainnav**: ensure brand slot is fixed at 40px
- **Mainnav**: self-contained sgds-mainnav-profile with label/secondaryText props
- **themes**: remove --sgds-gt-* tokens and use raw hex values

## v3.27.0 (2026-09-14)

### Feat

- **DataTable**: border radius 0 [skip-cd][run-chromatic] (#822)
- **DataTable**: border radius 0
- **DataTable**: new component [run-chromatic] (#732) [skip-cd]
- **DataTable**: render loading skeletons as table rows for column alignment
- **DataTable**: rename footerText to paginationSummary, polish stories
- **DataTable**: added dynamic sorting, clean up and updated props name
- **Datatable**: added sorting for header cell
- **Skills**: migration guide (#814)
- **Skills**: migration references
- **Skills**: migratin skill
- **sgds-migration**: add Phase 4 - Migrate Foundation and Styling CSS

### Fix

- **Footer**:  term of use copyright [run-chromatic] (#825) [skip-cd]
- **Footer**: copyright for terms of use
- **a11y**: install Playwright chromium at project root [skip-cd]
- **Select**: guard against empty menuList when value is set before options slot [skip-cd] (#815)
- **Select**: guard against empty menuList when value is set before options slot
- *****: cdn  exports to bundle in production build (#817)
- *****: cdn  exports to bundle in production build
- **storybook**: replace GTM with gtag.js (G-44RXQV5CXC) (#813)
- **storybook**: replace GTM with gtag.js (G-44RXQV5CXC)

### Refactor

- **DataTable**: rename isLoading prop to loading
- **Input**: add border for prefix and suffix for better distinct… [run-chromatic][skip-cd] (#761)
- **Input**: add border for prefix and suffix for better distinction of content
- **sgds-migration**: trim duplicate content from other skills
- **sgds-migration**: Phase 2 - minimal setup for component rendering
- **sgds-migration**: remove unimplemented framework sections from Phase 3
- **sgds-migration**: specify Vitest + Playwright as recommended approach
- **sgds-migration**: simplify Phase 3 - focus on core principle
- **skills**: expand sgds-test-migration into comprehensive sgds-migration skill

## v3.26.1 (2026-08-21)

### Fix

- **TextArea**: set height to auto, so its not locked [run-chromatic][skip-cd] (#812)
- **TextArea**: set height to auto, so its not locked
- **storybook**: limit React/HTML tabs to Canvas source blocks only
- **QuantityToggle**: input event emission lagging in value [skip-cd] (#807)
- **QuantityToggle**: input event emission lagging in value
- **storybook**: copy button now copies only the active tab's code in … (#803)
- **storybook**: copy button now copies only the active tab's code in docs mode

### Refactor

- **QuantityToggle**: combine _handleChange and _handleInputChange into single method

## v3.26.0 (2026-08-04)

### Feat

- **QuantityToggle**: custom validation support with noValidate [skip-cd] (#794)
- **QuantityToggle**: custom validation with noValidate
- *****: cover prefer reduced motion at a single place [skip-cd] (#797)
- *****: cover prefer reduced motion at a single place
- **tab**: apply motion for active underlined tab [run-chromatic][skip-cd] (#785)
- **tab**: apply motion for active underlined tab
- **dropdown-element**: apply motion for the dropdown element [run-chromatic][skip-cd] (#784)
- **dropdown-element**: apply motion for the dropdown element
- **masthead**: add motion to the masthead panel [run-chromatic][skip-cd] (#786)
- **Masthead**: observers prefer reduced motion
- **masthead**: add motion to the masthead panel
- **Tab**: implement full width attribute [run-chromatic][skip-cd] (#740)
- **tab**: implement full width attribute

### Fix

- **Sidebar**: sidebar select event not emitting for react component [skip-cd] (#796)
- **Sidebar**: jsdocs directly above class to be detected by cem
- **Sidebar**: update jsdocs of sidebar select event
- **Sidebar**:  icon button size [run-chromatic][skip-cd] (#780)
- **Sidebar**: keyboard interaction [run-chromatic][skip-cd] (#783)
- **sidebar**: remove vertical arrow key listeners in favor of tab navigation
- **sidebar**: prevent keyboard focus on non-visible sub-items
- **Grid**: fix grid gap variable reference [run-chromatic] (#792)
- **Grid**: fix grid gap variable reference
- **sidebar**: adjust sidebar item icon size to match sgds icon button

### Refactor

- **Datepicker**: replace date-fns and imask with in house utils …[skip-cd][run-chromatic] (#750)
- **Datepicker**: replace date-fns and imask with in house utils to reduce bundle size and deps

## v3.25.0 (2026-07-21)

### Feat

- **Icons**: update latest icon set and updated story [run-chromatic] [skip-cd] (#762)
- **card**: implement no padding prop [run-chromatic][skip-cd] (#760)
- **card**: implement no padding prop

### Fix

- **sidebar**: remove interaction for non-collapsible section label
- **sidebar**: update UI discrepancy

### Refactor

- *****: components use label size over body size tokens [run-chromatic][skip-cd] (#763)
- *****: replace primitives with semantics for line height
- *****: update all component to use label size token

## v3.24.0 (2026-07-10)

### Feat

- **List**: new css variables to cover different types of lists [run-chromatic] (#745)

### Fix

- **Checkbox**: prevent check input from squshing in space constraints [skip-cd][run-chromatic] (#759)
- **Checkbox**: prevent check input from squshing in space constraints
- **Layout**: container sidebar layout to always have gutter 16 to 24px [run-chromatic][skip-cd] (#747)
- **Grid**: sidebar container grid to 16px at mobile sizes
- **Grid**: sidebar layout gutter always 24px

### Refactor

- **Icon**: lazy-load icons via dynamic import to reduce upfront … (#749)
- **Combobox**:  programatic value change should not trigger sgds-change (#741)

## v3.23.0 (2026-07-06)

### Feat

- **Layout**: container sidebar layout new 3-xl [run-chromatic][skip-cd] (#716)
- **Select**: new noValidate prop for custom validation  (#728) [skip-cd]
- **RadioGroup**: add noValidate and setInvalid support for custom validation [skip-cd] (#727)
- **Checkbox**: add noValidate and setInvalid support for custom valdation (#726) [skip-cd]
- **Checkbox**: add noValidate and setInvalid support for custom validation
- **MainnavDropdown**: ariaLabel prop for accessibility (#723) [skip-cd]
- **MainnavDropdown**: add ariaLabel prop for accessible toggle button
- **DropdownItem**: add ariaLabel prop for accessibility [skip-cd] (#722) [skip-cd]
- **DropdownItem**: add ariaLabel prop for accessibility
- **RadioGroup**: add noValidate and setInvalid support for custom validation
- **Select**: add noValidate and setInvalid support for custom validation
- **Combobox**: added new scroll-end event when menu reaches the end [run-chromatic] (#721)
- **Combobox**: added new scroll-end event when menu reaches the end of list
- **SidenavItem**: new ariaLabel prop to forward to shadow button (#720) [skip-cd]
- **SidenavItem**: new ariaLabel prop to forward to shadow button
- **Breakpoint**: update 3-xl max width to be 1296px
- **Grid**: update the breakpoint 3-xl to 1680px
- **Layout**: container sidebar layout new 3-xl

### Fix

- **MainnavItem**: prevent reboot.css anchor styles from overriding slotted link colours [skip-cd][run-chromatic] (#744)
- **MainnavItem**: prevent reboot.css anchor styles from overriding slotted link colors
- **SelectOption, ComboBoxOption**: assign role=presentation flagged from oobee failures (#730)
- **ComboBoxOption**: add role presentation to fix oobee error
- **SelectOption**: add role presentation to fix oobee error
- **CheckboxGroup**: emit sgds-change only from user interaction
- **Card**: prevent slot and tabindex attributes from being forwarded to shadow anchor [skip-cd] (#725)
- **Card**: prevent slot and tabindex attributes from being forwarded to card root anchor
- **Drawer**: remove reflect attribute from ariaLabel  (#724) [skip-cd]
- **Drawer**: remove reflect attribute from ariaLabel
- **RadioGroup**: suppress sgds-change event during form reset
- **validatorMixin**: reset clears invalid state when noValidate is active

### Refactor

- **Form**: update typography of label from regular to semibold font weight [run-chromatic][skip-cd] (#729)
- **Form**: update typography of label from regular to semibold font weight
- **RadioGroup**: move sgds-change emission to direct user click and keyboard action

## v3.22.1 (2026-06-24)

### Fix

- **Card**: only stretchedLink cards get hover effects [skip-cd][run-chromatic] (#718)
- **React**: recommendations for react ssr users and types definition to support camelCase events  (#717)
- **React**: recommendations for react ssr users and types definition to support camelCase evetns
- **Card**: only stretchedLink cards get hover effects

## v3.22.0 (2026-06-23)

### Feat

- **Combobox, Input**: added autocomplete prop [run-chromatic] (#710)
- **Combobox, Input**: added stories and new prop autocomplete
- **Input**: added new autocomplete prop for input and combobox
- **Button**: value and name prop for form use case [run-chromatic][skip-cd] (#704)
- **Button**: add name and value prop for form case

### Fix

- **Link**: add pointer-events: none to a tag when sgds-link is disabled (#715)
- **Link**: add pointer-events: none to a tag when sgds-link is disabled
- **react**: types definition to include detailedhtmlprops[skip-cd] (#703)
- **react**: types definition to include detailedhtmlprops
- **Table**: resolve aria-required-children violation on role="table" [skip-cd][run-chromatic] (#709)
- **Table**: resolve aria-required-children violation on role="table" [run-chromatic][skip-cd]
- **Datepicker**: accessibility violations on calendar and calendar header [run-chromatic][skip-cd] (#706)
- **Datepicker**: accessibility violations flagged by oobee after calendar opens
- **Sidebar**: accessibility violations from oobee testing [run-chromatic][skip-cd] (#707)
- **SidebarGroup**: aria fixes form oobee violatiosn
- **Select, ComboBox**: accessibility violations after menuIsOpen from oobee [skip-cd][run-chromatic] (#705)
- **Select, ComboBox**: accessibility violations when menuIsOpen
- **TabPanel**: add inert attr to prevent interactive elements from being reachable when panel hidden [skip-cd] (#701)
- **TabPanel**: add inert attr to prevent interactive elements from being reachable when panel hidden

## v3.21.1 (2026-06-09)

### Fix

- **Masthead**: use tokenise color scheme to switch between day and night [run-chromatic][skip-cd] (#699)
- **Masthead**: use tokenise color scheme to switch between day and night
- **Badge**: truncation is controlled by CSS not JS [run-chromatic] (#677) [skip-cd]
- **Input**: explicitly set form control fonts
- **Badge**: truncation is controlled by CSS not JS, tooltip appearance logic only
- **Input, ComboBox, QuantityToggle**: aria fixes to pass oobee [run-chromatic] (#696) [skip-cd]
- **ComboBox**: input prematurely expand in height for multiselect [skip-cd] (#695)
- **ComboBox**: input going to second line prematurely for multiselect
- **QuantityToggle**: replace role region with aria live assertive
- **ComboBox**: input for constraint validation should be ariahidden

### Refactor

- **Input**: replace arialabelledby with aria described
- **Input**: make aria-labelledBy conditional based on presences of feedback or label

## v3.21.0 (2026-06-04)

### Feat

- **FileUpload**: new ariaLabel prop for accessibility support (#691)
- **Icon, Dropdown, Button**: oobee testing support, new ariaLabel for Icon [run-chromatic] (#687)
- **Tab**: ariaLabel prop for accessibility support (#685)
- **Tab**: ariaLabel prop for accessibility
- **Accordion**: ariaLabel added to pass oobee tests [run-chromatic] (#683)
- **FileUpload**: new ariaLabel prop
- **Icon**: new ariaLabel prop
- **Accordion**: passes oobee a11y tester

### Refactor

- **Alert**: favour anchor tag over SgdsAlertLink [skip-cd][run-chromatic] (#684)
- **alert**: deprecate SgdsAlertLink in favour of a tag for consistency and better a11y and seo

## v3.20.0 (2026-06-02)

### Feat

- **Stepper**: added sgds-step component and accept slots for description [run-chromatic] (#672)
- **Stepper**: updating stepper with new state, slots and structure
- **ComboBox**: support custom validation with noValidate [run-chromatic][skip-cd] (#646)
- **Datepicker**: support custom validation with noValidate [run-chromatic] (#671)
- **Datepicker**: custom validation still particpates in FormData
- **Datepicker**: support custom validation with noValidate and fix alignment
- **ComboBox**: support custom validation with noValidate

### Fix

- **Datepicker**: validation for invalid date [run-chromatic] (#679)
- **Datepicker**: validation for invalid date
- **Input**: long prefix should not wrap to second line [run-chromatic] [skip-cd] (#681)
- **Input**: long prefix should not wrap to second line
- **Input**: explicitly set form control fonts [run-chromatic] (#678) [skip-cd]
- **Input**: explicitly set form control fonts

### Refactor

- **Datepicker**: rename internal events to convention
- **Datepicker**: ensure sgds-invalid is emitted over sgds-invalid-input

## v3.19.1 (2026-05-19)

### Fix

- **SystemBanner**: vertical center align icon on desktop [skip-cd][run-chromatic] (#675)
- **SystemBanner**: vertical center align icon on desktop
- **Modal**: add margin to fullscreen mobile view for alignment (#673)
- **Modal**: add margin to fullscreen mobile view for alignment
- **Table**: sgds-table prop not reflected, causing layout not to work (#670)
- **Table**: sgds-table prop not reflected, causing layout not to work properly
- **Alert**: text color token  (#668)
- **Alert**: text color token

## v3.19.0 (2026-05-13)

### Feat

- **Dropdown**: close prop to control menu closing for interactive dropdown behaviour [skip-cd][run-chromatic] (#625)
- **Dropdown**: tweaks to sgds-select event story to better highlight versatility of use cases
- **Dropdown**: add SgdsDropdownItem customisation story
- **Dropdown**: expose close attribute for sgds-dropdown
- **Footer**: neutral tone and layout prop [run-chromatic] [skip-cd] (#657)
- **Sidebar**: smoothen out motion  from overlay to collapsed 72px for defualt sidebar state
- **Sidebar**: deefault variant sswaps to overlay when viewports becomes smaller
- **Skills**: sgds layout skill
- **Footer**: new tone and and layout prop for footer
- **Footer**: layout prop to toggle between default and sidebar
- **Footer**: is aware of its size relative to sidebar presence collapsed or exapnded
- *****: types definition for react wrapped components [skip-cd] (#652)
- *****: types definition for react wrapped components
- **FileUpload**: unify drag-and-drop with button validation path
- **FileUpload**: custom validation and touched validation behaviours
- **FileUpload**: emit only new files in sgds-add-files, handle single-file replacement
- **FileUpload**: new events to track addition of files and deletion of files
- **CloseButton**: new disabled prop
- **FileUpload**: drag and drop variant
- *****: types definition for react wrapped components
- **Playground**: add layout shell templates

### Fix

- **Dropdown**: added check for anchor elements for dropdown item keydown listener
- **Dropdown**: fix to ensure sgds-select returns the SGDS Dropdown Item
- **Utility**: breakpoints can only point to raw value [run-chromatic][skip-cd] (#662)
- **Utility**: breakpoints and add story for breakpoint
- **Table**: created new prop for table-layout [run-chromatic] [skip-cd]  (#659)
- **Table**: created new prop for table-layout
- **Breadcrumb**: prevent last breadcrumb item from keyboard navigation [run-chromatic][skip-cd] (#648)
- **Breadcrumb**: prevent last breadcrumb item from keyboard navigation
- **Cards**: 100% height to host of card[run-chromatic][skip-cd] (#653)
- **Cards**: revert the default display to inline
- **FileUpload**: drag and drop [run-chromatic][skip-cd] (#621)
- **FileUpload**: when cancel file selection does not trigger event and file list state is maintained
- **FileUpload**: selecting more files will not remove existing selection

### Refactor

- **Footer**: updates token css var and use the right semantic header for title
- **CloseButton**: update close button disabled opacity to 40%
- **Datepicker**: update typography css variables [run-chromatic][skip-cd] (#650)
- **OptionElement**: update option element styling discrepancy [run-chromatic][skip-cd] (#649)
- *****: update the opacity of the disabled element [run-chromatic][skip-cd] (#647)
- **CloseButton**: remove unused style and set close icon size to be sm [run-chromatic][skip-cd] (#645)
- **Checkbox**: ui discrepancy [run-chromatic][skip-cd] (#643)

## v3.18.1 (2026-05-04)

### Feat

- **Badge**: update badge font size and line height [run-chromatic] (#635)
- **Badge**: update badge font size and line height

### Fix

- **Masthead**: provide fallback value for icons size and all variable… [skip-cd][run-chromatic] (#640)
- **Masthead**: provide fallback value for icons size and all variables used
- **Accordion**: update caret icon size for spacious density
- **Accordion**: update typography styles for compact and spacious density

## v3.18.0 (2026-04-29)

### Feat

- **Skills**: rename skill to sgds-blocks, sgds-templates, sgds-patterns
- **Skill**: add sgds-blocks and sgds-patterns
- **Blocks, Patterns, Templates**: by andy teng [skip-cd] (#627)
- **block**: add call to action blocks [skip-cd] (#620)
- **block**: add call to action blocks
- **Blocks**: form patterns skills
- **Form**: blocks
- **Pattern, Blocks, Template**: new typograhy patterns
- **Blocks**: new blocks for landing and general pages
- **skills**: add sgds-writing content style guide (#616) [skip-cd]
- **skills**: add sgds-writing content style guide
- **Alert**: visual refinement on border and new action slot [skip-cd][run-chromatic] (#604)
- **Alert**: visual refinement on border and new action slot

### Fix

- **dropdown menu**: allow slotted element to fill parent width via flex grow [skip-cd] [run-chromatic] (#626)
- **dropdown menu**: allow slotted element to set its width and fix menu not closing when clicking in toggler container
- **cards**: fix stretchedLink card not reading the hyperlink attributes
- **mainnav**: prevent non-collapsible slot from taking space when it is empty
- **dropdown menu**: set max width on dropdown menu [run-chromatic] (#629)
- **dropdown menu**: set max width on dropdown menu
- **Skills**: keep using text-muted instead of text-subtle [skip-cd] (#622)
- **Skills**: keep using text-muted instead of text-subtle
- **docs**: resolve broken internal skill references in documentation
- **Subnav**: activate z-index and lockBodyScroll when menu is open [skip-cd] [run-chromatic] (#613)
- **subnav**: apply position relative to activate z-index
- **subnav**: prevent body hidden overflow from breaking subnav stickiness
- **select**: hide input caret and update cursor [skip-cd] (#614)
- **select**: hide input caret and update cursor
- **Sidebar, Subnav**: sidebar and sidenav to be on new z index sticky layer (#612)
- **Sidebar, Subnav**: sidebar and sidenav to be on new z index sticky layer

## v3.17.0 (2026-04-17)

### Feat

- **Accordion, AccordionItem**:  new spacious density, responsive typography, badge and icon slots [run-chromatic] (#591)
- **Accordion**: new spacious density and slot
- **Tab**: added new props to control divider
- **Form**: apply min width 160 to combobox, input, select
- **Sidebar**: new sidebar component [skip-cd] (#570)
- **Sidebar**: added handling for 3 level of side bar option
- *****: react types definition for better intellisense and custom element manifest [skip-cd] (#586)

### Fix

- **Tabs, Toast, Radio**: new autofocus prop on Radio, styling fixes for Tabs and Toast [skip-cd] (#602)
- *****: z-index in components [run-chromatic][skip-cd] (#585)
- **Alert**: close button colour fixed dark in warning filled [run-chromatic] (#594)
- **Alert**: visual refinements
- **Alert**: close button colour fixed dark in warning filled
- **Toast**: ui enhancements on spacings,icon, link sizes, typography [skip-cd][run-chromatic] (#595)
- **Toast**: ui enhancements on spacings,icon, link sizes, typography
- **Alert**: ui enhancements on spacings, icon , link sizes, typography
- **Tooltip**: z index management
- **Subnav**: z-index management
- **Dropdown**: menu z-index management
- **ToastContainer**: z-index management
- **Modal**: z-index management
- **Mainnav**: z-index management
- **Drawer**: z-index management
- **Sidenav**: remove outer most padding

### Refactor

- **Accordion**: header button always semibold
- **Accordino**: compact content paddings
- **Accordion**: compact button padding increase tomd
- **Accordion**: use responsive tokens for the typography of accordion items
- *****: define display block at sgds element by default and allo… [run-chromatic] (#593)
- **Skills**: refine sidebar restricting width (#597)
- **Skills**: refine sidebar restricting width
- **Skills**: improve skill (#598)
- **Skills**: improve skill
- **Subnav**: move z-index to light dom
- *****: define display block at sgds element by default and allow ovveride on component level
- **Skills**: typography content

## v3.16.0 (2026-04-02)

### Feat

- *****: add custom elements manifest into the repository
- *****: typescript support and intellisense for react users
- **Theming**: govtech brand colours (#584)
- **themes**: add gt colour schemes
- **Utility**: added new elevation tokens [run-chromatic][skip-cd] (#580)
- **Utility**: added new elevation tokens
- **Modal**: make close button optional [run-chromatic][skip-cd] (#583)
- **Playground**: updated playground, to be dynamic and added all com… (#582)
- **Playground**: updated playground, to be dynamic and added all components
- **Skills**: update modal noCloseButton in skills
- **Modal**: noCloseButton prop to make close button optional
- **Skills**: more explicit token naming for border and text colors
- **Skills**: always use utilties to style rule

### Fix

- **Skills**: add rule not to use raw tailiwind max widht on containers
- **Accordion**: caret size sgds icon based on density using reactive props

### Refactor

- **Skills**: nextjs instructions enhancements [run-chromatic] (#581)
- **Skills**: add a note to use divider compoentn over border wfor divider
- **Skills**: explicitly no href prop

## v3.15.0 (2026-03-20)

### Feat

- **Skills**: block level [skip-cd] (#574)
- **Skills**: apex patterns from petrine
- **Skills**: add about us templates
- **Skill**: refine skills for templating
- **Skills**: skill refinement for layouts tempaltes
- **Utilties**: change to spacing to apply responsive spacers to padding and margin
- **Skills**: new pattern level skills
- **Utility**: container max width tokens added [run-chromatic][skip-cd] (#573)
- **Skills**: add dimension skills
- **Utility**: container max width tokens added
- **Utilities, Skills, Foundation**: new skills and storybook documentations [run-chromatic] (#571)
- **Skills**: reduce bloat
- **Skills**: data-visualation, app setup, theme
- **Skills**: add remaining component skilsl
- **Skill**: masthead skill
- **Skills**: button and setup:
- **Skills**: use anthropic skill evaluation to adjust
- **Utility**: added new primitive line heights
- **Skills**: foundation wip
- **skills**: background colors

### Fix

- **Dropdown**: menu position to target properly when open on initial …[run-chromatic] (#569)
- **Accordion, Mainnav**: slot modifications should happen at slotchange [skip-cd] (#572)
- **Accordion, Mainnav**: slot modifications happens at slotchange
- **Dropdown**: menu position to target properly when open on initial load

### Refactor

- **Skills**: rearrange the file structures
- **Skill**: grid, spacing and table skills
- *****: use play over menuIsOpen to test the menu UI
- **Skill**: grid, spacing and table skills
- **Skills**: refine setup skills

## v3.14.0 (2026-03-11)

### Feat

- **Utility**: responsive tokens [run-chromatic][skip-cd] (#564)
- **Utility**: responsive tokens

### Fix

- *****: update the alignment of the header components [run-chromatic][skip-cd] (#566)
- *****: update the alignment of the header components
- **Pagination**: active color and button color[run-chromatic]  (#567)
- replace container query with media query to resolve responsive issue [run-chromatic] (#563)
- replace container query with media query to resolve responsive issue
- **Pagination**: active color and button color

## v3.13.1 (2026-03-06)

### Fix

- **Mainnav**: display issue in safari [run-chromatic] [skip-cd] (#562)
- **Mainnav**: display issue in safari

## v3.13.0 (2026-03-05)

### Feat

- **Utility**: new responsive line height [skip-cd][run-chromatic] (#560)
- **Utility**: responsive line height tokens added

### Fix

- **Drawer**: make close button sticky in all positions
- **Drawer**: make footer sticky and apply paddings
- **Masthead**: remove role banner and aria label for accessibility fix [run-chromatic] [skip-cd] (#561)
- **Masthead**: remove role banner and aria label for accessibilityfix
- **Utility**: missing rounded-3-xl tokens [skip-cd][run-chromatic] (#558)
- **Utility**: missing rounded-3-xl mappings

### Refactor

- **Drawer**: container paddings and examples [skip-cd][run-chromatic] (#556)
- **Drawer**: move padding from outer container to inner header and body container respectively

## v3.12.0 (2026-03-02)

### Feat

- **Dropdown**: sgds-select emits selected item
- **SystemBanner**: new badge slot [run-chromatic] [skip-cd] (#550)
- **SystemBanner**: new badge slot
- **Textarea**: noValidate prop support [skip-cd] (#549)
- **Utility**: responsive semantic font sizes added with agent skills [run-chromatic] (#548)
- **Textarea**: noValidate

### Fix

- **Masthead**: background color [run-chromatic] [skip-cd] (#554)
- **Utility**: update downstream deps when border color danger tokesn is renamed
- *****: update wrong css variable name
- **DropdownItem**: click area not expanding full area [run-chromatic] [skip-cd] (#555)
- **Dropdown**: click area for anchors and checkboxes
- **SystemBanner**: raise media query screen min width to laptop 1024px
- **SystemBanner**: left and right padding swapped
- **Card**: card should have hover effects (#551)
- **Card**: card should have hover effects
- **Form**: noValidate should not inhibit FormData

### Refactor

- **Drawer**: move padding from outer container to inner header and body container respectively

## v3.11.0 (2026-02-20)

### Feat

- **icon**: update new icons

## v3.10.0 (2026-02-16)

### Feat

- **utility**: new utility API (#541)
- **utility**: border-rad, border-width, fonts, gap etc
- **utility**: complete conversion of semantic day night css to tailwind v4
- **utility**: border color, text color and background color
- **Layouts**: templates for sidebar layout
- **utility**: basic utility setup:
- **Table**: static table styles [run-chromatic]  (#537)
- **SystemBanner**: noClampAction prop to make show more clamped action optional (#539)

## v3.9.0 (2026-02-03)

### Feat

- **Masthead, Mainnav, SystemBanner**: fluid prop to disable max-width [run-chromatic] (#540)
- **Mainnav**: new fluid prop
- **Masthead**: new fluid prop
- **SystemBanner**: noClampAction prop to make show more action optional

### Fix

- **form validation**: fix untouched default value is not submitted in form data

### Refactor

- **SystemBanner**: remove stylings from host and shift to shadow dom

## v3.8.1 (2026-01-28)

### Feat

- **Masthead**: remove scam alert message [run-chromatic] (#534)
- **Masthead**: remove scam alert message

### Fix

- **Masthead**: revert icons size

## v3.8.0 (2026-01-27)

### Feat

- **Modal**: new size extra large [run-chromatic] (#527)
- **Modal**: new size extra large

### Fix

- **docs**: add missing newline before code block in React.md (#526)
- **docs**: add missing newline before code block in React.md

## v3.7.0 (2026-01-23)

### Feat

- **icons**: add script to convert svg icon
- **ComboBox**: when async displayValue will not clear when menu items changes
- **Combobox**: async
- **SearchInput**: extends from combobox

### Fix

- **ComboBox**: added check for disabled option (#524)
- **breadcrumb**: ensure breadcrumb text truncates with ellipsis instead of wrapping [run-chromatic] (#507)
- **breadcrumb**: ensure breadcrumb text truncates with ellipsis instead of wrapping
- **ComboBox**: badge not dismissible when combobox is readonly or disabled
- **Combobox**: constraint validation when clicking on menu behaviour

## v3.6.4 (2025-12-22)

### Feat

- **Footer**: make sitemap and faq optional (#498)
- **Footer**: make sitemap and faq optional

## v3.6.3 (2025-12-22)

### Fix

- **SystemBannerItem**: style font size, color and line height of all … (#497)
- **anchor**: anchor external link icon size to be equal to font size and align top
- **SystemBannerItem**: style font size, color and line height of all text and inline links

## v3.6.2 (2025-12-19)

### Fix

- **Link**: set color to have highest importance (#496)
- **Link**: set color to have highest importance

## v3.6.1 (2025-12-18)

### Feat

- **ComboBox**: added clear all button for combobox and added handlin… (#476)
- **ComboBox**: added clear all button for combobox and added handling for on click on option

## v3.6.0 (2025-12-17)

### Feat

- **CloseButton**: new close button component (#493)
- **CloseButton**: expose to public
- **Link**: underline motion, icon size to link mappings, external link icon size handling, new disabled and active prop (#492)
- **SystemBanner**: new system banner component (#475)
- **SystemBanner**: css refinements on the action link positioning
- **SystemBannerItem**: hasActionSlot prop for ssr support
- **SystemBanner**: handle when slot action is not filled
- **Link**: new tone prop to replace deprecated variant prop
- **combobox**: sgds-input event emits detail with displayValue to allow users to obtain real-time value of input text (#489)
- **combobox**: sgds-input event emits detail with display value of input
- **Input**: new datetime-local type (#488)
- **Input**: new datetime-local type

### Fix

- **subnav**: hide the container of actions slot when the slot is empty (#491)
- **subnav**: hide the container of actions slot when the slot is empty

### Refactor

- **Footer,Breadcrumb**: patch link dependecies

## v3.5.6 (2025-11-12)

### Feat

- **Link**: add motion tokens and applied to underline transition
- **Link**: animation wip
- **Link**: add underline motion wip
- **SystemBannerItem**: give action div a height to ensure bottom half in mobile layout stays
- **SystemBanner**: pause animation on keyboard focus for better accessibility
- **SystemBanner**: show more to dynamically appear and disappear when screen width changes
- **SystemBanner**: show more when line has clamped
- **SystemBanner**: handle mobile layout
- **drawer**: use dvh over vh
- **button**: return inverse spinner tone when button tone is netural and variant is primary
- **button**: assign appropriate spinner color to button
- **SystemBanner**: refactor animation
- **system-banner**: implement animation , pagination looping, variant colors
- **SystemBanner**: initial html structure and styles
- new tone and size for button, spinner and icon button

### Fix

- **skeleton**: fix skeleton flickering in ssr
- **Link**: icon size to link size and alignment
- **combobox**: slot label not ready by first render due to race condition and few more bugs (#469)
- **combobox**: shift padding to inner container holding badge and tex… (#467)
- **combobox**: handle no options when 0 options passed in, reset empt… (#466)
- **combobox**: handle no options when 0 options passed in, reset empty menu when menu is close
- **combobox**: shift padding to inner container holding badge and text content|
- **Combobox**: clicking active menu item in single select bug
- **combobox**: form optionList from this.options directly in input change handler
- **drawer**:  revert to percentages for width and height (#462)
- **Drawer**: revert to percentages
- **drawer**: use vh over percentage for drawer panel height
- **modal**: close button misalignment in full screen mode
- **Select**: setup validation at the end of slotchange event

### Refactor

- **dropdown**: use modulo method to loop dropdown menu

## v3.5.5 (2025-10-24)

### Fix

- **Drawer**: set width and height to viewport width and height (#459)
- **Drawer**: set width and height to viewport width and height

## v3.5.4 (2025-10-17)

### Feat

- **fouc**: new styles to mitigate fouc (#455)
- **fouc**: remove child selection
- **fouc**: refine the css
- **fouc**: new styles to mitigate fouc
- **footer**: update footer (#441)
- **footer**: add default slot and its SSR prop and replace items slot when presence
- **footer**: update footer
- *****: new ssr slot change patch decorator

### Fix

- **checkbox**: ensure checkbox box remains square and not compressed by label text (#457)
- **checkbox**: ensure checkbox box remains square and not compressed by label text
- **Select, ThumbnailCard**: slotted items not accessible at firstUpdated (#430)
- *****: add missing sub components export

### Refactor

- **ComboBox**: complete iwth test
- **Combobox**: separate menuList from slotted options
- **Select**: show menu list from slotted element instead of map from menuList
- **select**: use innerText
- **Select**: await options to updateComplete before populating menuList
- **Select**: for slots access menulist by slot change event
- *****: typed changedProperties in firstUpdated
- *****: forwards base element firstUpdated in all downstream components

## v3.5.3 (2025-10-13)

## v3.5.2 (2025-10-13)

### Feat

- **quantity-toggle**: add missign readonly

### Fix

- *****: add SSR props and defer HasSlotController checks until after hydration

### Refactor

- *****: focus box-shadow to outline (#411)
- **radio**: share styles for radio and checkbox
- **form**: form text input components shares a common css
- *****: change box-shadow to outline
- *****: box-shadow to outline wip

## v3.5.1 (2025-10-08)

## v3.5.0 (2025-10-06)

### Feat

- **badge**: update clearer variable naming
- **badge**: add new variants
- **options**: new options component and slot for select and combobox  (#406)
- **Select**: allow menuList to be updated when slot change to trigger component update
- **combobox**: support default slots
- **Select**: new sgds-select-option
- **tooltip**: migrate to floating ui
- **dropdown**: migrate from popperjs to floating-ui
- **cards**: add footer slot and deprecate link slot
- **input**: enable form novalidate attribute to disable any native and sgds validation inside input
- **input**: disable sgds built in constraint validation with noSgdsValidate prop

### Fix

- **close button**: fix sm size and remove unnecessary classes
- **Select**: console error when menu item has no options
- **mainnav**: recalculate mobile menu max-height on scroll to account for page offset
- **mainnav**: await transition before hiding dropdown items in mobile to prevent flickering
- **cards**: remove hasController usage to eliminate ssr error
- **link**: align icons correctly with multi-line text

### Refactor

- **select**: remove unnecessary selectedItems
- **Select**: display none to default slot

## v3.4.0 (2025-09-22)

### Feat

- **drawer**: add footer slot
- **drawer**: add size prop
- **Card**: console error logic if both image and icon are present
- **Card**: handle upper slot styles
- **Card**: new upper slot

### Fix

- **drawer**: eliminate flickering in SSR
- **ComboBox**: resolving re-rendering of menulist and badge truncation
- **Modal**: change positioning of close button to relative
- **Modal**: replace position relative with higher z-index to show the modal-panel
- **mainnav**: close menu on mobile when link is clicked (#374)
- **mainanv**: close menu on mobile when link is clicked
- **cards**: remove the paragraph when empty slot (#373)
- **cards**: remove the paragraph when empty slot

### Refactor

- **Mainnav**: use context to tell mainnavdropdown if the mainnav has complete expanded

## v3.3.2 (2025-09-04)

### Fix

- **Badge**: stop tooltip event from propagation
- **Pagination**: next button to disable  where pages length is less than 2 (#370)
- **Pagination**: next button to disable  where pages length is less than 2
- **validation**: make ElementInternals instantiation idempotent (#367)

### Refactor

- **Pagination**: more precise check on pages.length to disable button

## v3.3.2-rc.0 (2025-09-02)

### Fix

- **validation**: implement check if controller is instantiated and defined then do not run again
- **Masthead**: provide fallback values for when --sgds-mainnav-* toke… (#351)
- **Masthead**: provide fallback values for when --sgds-mainnav-* tokens not defined

## v3.3.1 (2025-09-01)

### Feat

- **thumbnail card**: add thumbnail card component
- **image card**: add image card component
- **card**: add icon card component
- **card**: update new card component
- **overflow menu**: update overflow menu to be public component

### Fix

- **Datepicker**: configure popper for datepicker
- **Dropdown**: select, combobox, dropdown dependencies checked
- *****: restores types definition in the library (#350)
- *****: restores types definition in the library
- **modal**: css override for sizes (#347)
- **modal**: css override for sizes
- **card**: remove pointer events for disabled card

## v3.3.0 (2025-08-29)

### Feat

- **masthead**: update styling and add scam alert notice
- **link**: add xs size and neutral variant for link component (#339)
- **link**: add xs size and neutral variant for link component
- **Badge**: added tooltip for long text in badge
- **input**: new trailing icon slot, action slot and unmask mask pass… (#299)
- **input**: new trailing icon slot, action slot and unmask mask password type input
- **MenuItem**: dropdown-item, select-item, combo-box-item remove nowrap
- **Datepicker**: value becomes a prop over initialValue, form reset context handled
- **Datepicker**: add deprecation notice to initialValue prop

### Fix

- **mainnav**: fix correct collapse breakpoint for xl and xxl
- **Datepicker**: only assess empty input when required is true
- **Input**: readonly UI (#298)
- **Input**: readonly UI

### Refactor

- **themes**: update tokens from Figma
- **Datepicker**: wip

## v3.2.0 (2025-08-13)

### Fix

- **card**: stretched link prop not working when slotting in sgds-link (#273)
- **Toast**: missing gap between title and body (#277)
- **Toast**: missing gap between title and body

## v3.1.2-rc.0 (2025-08-08)

### Fix

- **mainnav**: add reflect prop to properly reflect it in the DOM
- **subnav**: add reflect prop to properly reflect it in the DOM
- **card**: stretched link prop not working when slotting in sgds-link
- **subnav**: remove the usage of window object in default state (#270)
- **subnav**: separate logic from ui rendering
- **subnav**: remove the usage of window object in default state

## v3.1.2 (2025-08-06)

### Fix

- paddings/margins/dimensions and add new primitives
- **Badge**: remove duplicate sgds-hide sgds-after-hide
- **ComboBox**: preventDefault in badge hide event to remove duplication of badge removal
- **Badge**: event emissions sgds-hide and show to be cancellable by preventDefault

### Refactor

- use exported constants; add xs breakpoint
- mobile-first styles, spacing and button group fix

## v3.1.1 (2025-07-29)

### Fix

- **subnav**: update active selector
- **subnav**: apply gap for subnav item for external link icon
- **subnav**: update active selector

### Refactor

- **icon**: update icon component for SSR support (#265)
- **icon**: update icon component for SSR support

## v3.1.0 (2025-07-28)

### Feat

- **Dropdown**: increase max height to 480 for menu
- **Table**: added new implementation for table with dynamic columns
- **Select**: disabled typing of input
- **Select**: add Select component and refactor Combobox
- **CheckboxGroup**: handle invalid on first render
- **CheckboxGroup**: ensure that value is resetted to defaultValue when reset happens
- **CheckboxGroup**: reset checkboxgroup in form context and validity during keyboard changes

### Fix

- **Dropdown**: use height inherit and apply 100% height for dropdown in mainnav dropdown
- **Dropdown**: having a 100% height of its parent container
- **DropdownItem**: click area bug (#266)
- **DropdownItem**: click area bug

### Refactor

- **Select**: add select-item and clean up css

## v3.1.0-rc.6 (2025-07-10)

## v3.1.0-rc.5 (2025-07-07)

### Fix

- **Mainnav**: dependency changed to sgds-icon-button

## v3.1.0-rc.4 (2025-07-07)

## v3.1.0-rc.3 (2025-07-07)

## v3.1.0-rc.2 (2025-07-05)

## v3.1.0-rc.1 (2025-07-03)

### Feat

- **CheckboxGroup**: emit change event

## v3.1.0-rc.0 (2025-07-03)

### Feat

- **checkboxgroup, checkbox**: initial implementation of validation in checkboxgroup
- **subnav**: add subnav component

### Fix

- **checkbox**: value changes when checkbox is clicked, should not be the case
- **accordion**: fix flickering issue of accordion body on page load with SSR (#258)
- **accordion**: fix flickering issue of accordion body on page load with SSR
- **mainnav**: update dependency to icon-button (#252)

## v3.0.7-rc.0 (2025-07-10)

### Fix

- **mainnav**: change dependency from icon to icon-button
- **switch**: hide label to avoid flex gap issue (#251)
- **switch**: hide label to avoid flex gap issue

## v3.0.6 (2025-06-27)

### Feat

- **grid**: add new breakpoint and utilities to center grid items (#250)
- **grid**: add new breakpoint and utilities to center grid items
- **css**: update new css variable name
- **css**: add new padding variable to design tokens

### Fix

- **input**: to check validation at the blurring event , only works when required is true

## v3.0.5 (2025-06-02)

### Fix

- **card**: update image adjustment prop description
- **card**: guard against undefined childNodes in stretchedLink
- **masthead**: enable keyboard interaction for toggle visibility

## v3.0.4 (2025-05-26)

### Fix

- **grid**: correct responsive column visibility override issue (#240)
- **grid**: correct responsive column visibility override issue

## v3.0.3 (2025-05-19)

## v3.0.2 (2025-05-02)

## v3.0.1 (2025-04-14)

## v3.0.0 (2025-04-04)

### BREAKING CHANGE

- removal of css props, csspart and slot name upate

### Feat

- **table**: update v3 simple table
- **toc**: add new component
- **grid**: implement grid system
- **drawer**: remove css props, csspart and update slot name

## v3.0.0-rc.6 (2025-02-13)

## v3.0.0-rc.5 (2025-02-11)

## v3.0.0-rc.4 (2024-12-20)

## v3.0.0-rc.3 (2024-12-13)

## v3.0.0-rc.2 (2024-11-27)

### BREAKING CHANGE

- Removal of icon prop and render the icon with slot, users who previously use this
prop will find that the icon no longer appears

### Feat

- **combobox**: show empty menu when no filtering matches
- **pagination**: allow button and description variant to have button navigation
- **combobox**: show whole menu list with active items when not actively fitlering
- **combobox**: form validation
- **mainnav**: update v3 mainnav
- **combobox**: add styling
- **combobox**: add more functionality
- **sidenav**: sidenav oopen behaviour
- **datepicker**: associate datepicker with form
- **datepicker**: reset calendar when input is cleared:
- **datepicker**: stylings wip
- **datepicker**: stylings wip
- **card**: update v3 component styling
- **mainnav**: update mainnav
- **Breadcrumb**: implement logic for more than 4 breadcrumb items
- **breadcrumb**: stylings
- **accordion**: update naming convention for accordion slots
- **fileupload**: add files getter
- **validation**: reset validation during disabled
- **quantity-toggle**: validation on click of buttons
- **quantity-toggle**: implement reset form
- **checkbox**: implement reset validity and form
- **input, radio-group**: implement reset form and validity
- **validation**: encapsulate controller with mixin to hook on lifecycle
- **radio**: implement validation with element internals
- **checkbox**: implement validation by new elementintenrals
- **validation**: implement validation controller on input
- **form**: elementInternals wip
- clean up playground ide for all components
- clean up playground ide
- finish playground script and add injection point
- write playground generating script, with bug
- **card, checkbox, combobox**: finish playground set up
- **action card, accordion, alert, badge, breadcrumb**: playground ide
- **button**: create button playground with docs
- add playground ide for card and button without bugs, breadcrumb and badge with bugs

### Fix

- **datepicker**: bug due to isTouched in input handleBlur
- **tabs**: fix padding between tab group and tab panel
- **datepicker**: failing test
- fixed bugs in playground set up

### Refactor

- **ComboBox**: reset combobox when displayValue is empty in single select
- **combobox**: review combo box part 1
- **pagination**: remove following prop as they are made fixed now
- **datepicker**: update invalid state immediately upon invalid detected
- **datepicker**: using validtor mixin on datepicker
- **close-button**: use sgds-icon
- **icon**: retrieve icons through dynamic import
- **dropdown-item**: change parent clsas to SgdsElement
- **modal**: handle modal when content gets too large
- **dropdown-item**: change to sgds-icon
- **description-list**: reviewed and update changes
- **overflow-menu**: bring out as internal component and refactor breadcrumb
- **icon-button**: review
- *****: remove scoped elements mixin and implement dependency registration
- **dropdown-item**: let users pass in anchor as slots
- **text input**: removal of icon prop
- **tab, tabgroup**: review commit
- **link**: bring anchor to slot
- **dropdown**: bring out toggler as slot
- **validtormixin**: use mixin methods and encapsulate controller
- **quantity-toggle, input**: hasFeedback attribute
- **qty-toggle**: how invalid sgds-input will be styled in qty-toggle
- **radio, checkbox**: remove controller and implement mixin

## v3.0.0-rc.1 (2024-11-01)

### Feat

- **sgds**: migrate to 3.0 besides tests and focus
- **tabs**: change tabs to new version
- **modal**: update component
- **icon button**: update icon button
- **quantity toggle**: update styling
- **file upload**: update styling
- **icon**: add new icon component for dynamic svg rendering
- **footer**: change social media as a slot
- **footer**: update footer styling
- **css**: only expose tag styles

### Fix

- **footer**: remove unnecessary component to use slot

## v3.0.0-rc.0 (2024-10-28)

### Feat

- **progress**: sb docs added
- **progress**: assign default variant to primary value
- **spinner, masthead**: add sb
- **masthead**: remove --sgds prefix from componetn specific tokens

## v2.1.2 (2024-09-30)

### Fix

- **checkbox, radio**: layout of label against input

## v2.1.1 (2024-09-18)

### Fix

- **build**: restrict use client to react components only

## v2.1.0 (2024-09-16)

### Feat

- **react**: add use client directives to react components [skip-cd] (#216)

## v2.0.1 (2024-09-12)

### Feat

- **react**: add use client directives to react components

### Fix

- **masthead**: remove css nestings (#215)
- **masthead**: remove css nestings

### Refactor

- **sgds-element**: remove css nestings from sgds-element

## v2.0.0 (2024-09-03)

## v2.0.0-rc.3 (2024-09-03)

### Refactor

- **button**: outlined variant border color be primary

## v2.0.0-rc.2 (2024-09-02)

### Refactor

- *****: revert @open-wc/scoped-elements to v2

## v2.0.0-rc.1 (2024-08-29)

## v2.0.0-rc.0 (2024-08-29)

### Fix

- **toast**: variants styles not reflecting

## v2.0.0-beta.0 (2024-08-29)

### BREAKING CHANGE

- Users who previously use the css variables will find that it no longer applies and
will have styling breaks
- Removeal of variants in progress bar
- Users who previously use the props will find that it no longer applies and will
have styling breaks.
- removed <sgds-alert-heading>
- Users who previously use any of the colors will find that it no longer applies

### Feat

- **masthead**: update masthead styling
- **reboot, caption**: add more light dom css
- **accordion**: update accordion styling
- **css**: add light dom fundamental css
- **IconList**: add size prop
- **IconList**: new component sgds-icon-list
- **quantity toggle**: update quantity toggle styling in progress
- **dropdown**: fix dropdown keyboard accessibility
- **dropdown menu**: add dropdown menu styles
- **divider**: initial implementation
- **skeleton**: add sheen effect and ut
- **skeleton**: first implementation of skeleton
- **input**: update input styles
- **icon-button**: completed styles and refactored button
- **stepper**: update detail color
- **textarea**: update textarea styling
- **switch**: icon and sizes
- **radio**: add hint text and states for radio button
- **switch**: add switch wip
- **stepper**: removal of css variables
- **link**: remove href when disabled is true
- **progress bar**: removal of variant options
- **link**: new link component
- **checkbox**: updates validation of checkbox group in a form submission context
- **toast**: change close button and title padding
- **checkbox**: add checkbox group, logic and container
- **toast and checkbox**: edit toast test and revert checkbox changes
- **progress bar**: update progress bar
- **stepper**: update stepper css
- **spinner**: removal of spinner type prop and rename color prop to variant
- **toast**: update toast css, ts file, test file and docs
- **toast**: add action to toast and style layout
- **badge**: remove right icon and have no icon if dismissible
- **badge**: added light/dark modes for close button and changed dark to light, vice versa
- **alert**: update alert to figma v3
- **spinner**: remove color options
- further edits on badge
- continue updating badge
- **close button**: add size prop and update customisable variable
- update badge to 3.0
- **button**: update customisable css variables and button variants

### Fix

- **dropdown list**: handle tab event only when menu is open
- **pagination**: duplicate first page button (#207)
- **pagination**: duplicate first page button

### Refactor

- *****: remove --sgds prefix for component specific tokens
- *****: remove excess css tokens complete
- **spinner**: use label prop over slot to simplify rendering process
- **stepper**: label color during default state and remove max width from vertical stepper
- **switch**: remove form features in switch
- **switch, checkbox**: no longer sharing code
- **toast**: handle ease in and out animation of toast
- **radio**: styling changes
- **toast**: styles
- **alert**: add display none when icon slot is empty

## v1.4.0 (2024-08-01)

### Feat

- **modal**: add noCloseButton prop (#205)
- **modal**: add noCloseButton prop

### Fix

- **accordion-item**: fallback value for active color of accordion

## v1.3.1 (2024-07-04)

### Fix

- **accordion**: keyboard behaviour for allowMultiple

### Refactor

- **accordion-item**: convert background image caret to svg
- **accordion-item**: transfer accordion hidden to dynamic class
- **accordion**: remove style height and add hidden class in sequence with animation
- **accordion-item**: apply hidden class via open prop
- **accordion**: replace hidden attribute with display none class

## v1.3.0 (2024-06-26)

### BREAKING CHANGE

- Users who previously use the css variables will find that the css they passed in no
longer applies and will have styling breaks
- Users who previously use the css variables will find that the css they passed in no
longer applies and will have styling breaks
- size prop
- Users who previously use this css variable will find that the css they passed in no
longer applies and will have styling breaks
- Users who previously use this variable will find that the css they passed in no
longer applies and will have styling breaks
- Users who previously use this css variable will find that the css they passed in no
longer applies and will have styling breaks
- added --sgds prefix to existing tokens and rename to follow convention strictly
- --sgds prefix added to existing css props and certain namings are replaced to
follow convention strictly
- Users who previously use this props will find that the css tokens they passed in no
longer applies and will have styling breaks
- Users who previously use this prop will find that the css tokens they passed in no
longer applies and will have styling breaks
- Users who previously use this props will find that the values they passed in no
longer applies and will have styling breaks
- added --sgds prefix to existing cssprops , renamed --stepper-default-theme-color to
--sgds-stepper-inactive-theme-color
- Users who previously use this variant will have styling breaks
- Users who previously use the variables will find that the css they passed in no
longer applies and will have styling breaks
- Users who previously use this prop will find that the css tokens they passed in no
longer applies and will have styling breaks
- prefixed with --sgds and rename fileupload to file-upload to follow convention
- Users who previously use this variable will find that the css they passed in no
longer applies and will have styling breaks
- Users who previously use this prop will find that the css tokens they passed in no
longer applies and will have styling breaks
- Users who previously use this css variables will find that it no longer applies and
will have styling breaks
- Users who previously use the css variables will find that the css they passed in no
longer applies and will have styling breaks
- Users using inputClasses prop and type="date" or type="datetime-local" will find
that the stylings will not be applied or supported
- existing css variables in v1 has to have --sgds prefix
- css properties will require a prefix of --sgds
- Users who previously use this css variable will find that it no longer applies and
will have styling breaks
- --mainnav-borderBottom-width is replaced with --mainnav-border-bottom width for
example.
- Users who used buttonClasses prop will find that css tokens they passed in no
longer applies , breaking the styles. Users who passed in outlined variants to the variant prop will
be affected
- Users who previously use this css variable will have styling breaks as the variable
is no longer be used
- Users who previously use this props will find that the css tokens they passed in no
longer applies and will have styling breaks
- Users who previously use this prop will find that the css tokens they passed in no
longer applies and will have styling breaks

### Feat

- **accordion**: allow accordion active color customisation through n… (#201)
- **accordion**: allow accordion active color customisation through new cssprop
- **root**: update new css variables
- **tooltip**: add css variables and update click event
- **combobox**: add form validation props and pass to input
- **theme**: configure day and night theme
- **tab**: new css prop introduced
- **quantity-toggle**: new cssprop introduced, refactor the internals to reuse components,
- **Switch**: new component Switch
- **spinner**: add grow spinner type styling
- **tab**: new css props introduced
- **close-button**: componentise close button
- **modal**: new css props introduced and renamed existing
- **drawer**: new css props introduced and old ones renamed
- **tab group**: new css props introduced
- **tab group**: remove classes props
- **spinner**: new css props introduced
- **spinner**: remove classes prop
- **toast**: update and add new css props
- **toast**: remove variant and bg props
- **stepper**: added new css props, renamed existing ones
- **radio, radio-group**: new css props
- **toast**: new css added
- **progress**: remove light variant
- **textarea**: new css variables
- **toast**: remove classes prop
- **file-upload**: rename existing css variables and introduced new ones
- **progress**: new css properties added
- **progress**: remove classes prop
- **input**: new css properties added
- **button**: new css props added
- **alert**: new css props introduced and renamed isLight prop to outlined
- **breadcrumb, breadcrumb-item**: add new css prop
- **accordion, accordionitem**: remove classes prop
- **alert**: remove classes prop
- **badge**: new css props added
- **card, action-card**: new css props introduced

### Fix

- *****: accessibiliyt based on storybook accesibility addon
- **mainnav**: fix dropdown menu border and box shadow rgba value
- **pagination**: duplicate first page button
- **toast**: background of toast is visible when dismissing
- **datepicker header**: align chevron icons in the middle vertically
- **toast**: fix dismissible toast not dismissing
- **alert**: remove alert instead of hiding it when dismissed
- *****: fix git command instead of npm push (#198)
- *****: fix git command instead of npm push

### Refactor

- **tooltip**: handle click out of element to hide tooltip
- **button**: disabled styles
- *****: remove css @import rule and transfer to js import
- *****: create form semantic tokens used in form components
- **toast container**: code refactor for toast container
- **input**: extract label and hint to separate css file
- **input**: remove inputClasses and reduced scope of attribute type
- *****: add variables to root
- **button**: bring out box-shadow-color to a css variable
- *****: rename background-color to bg and button to btn
- **mainnav, mainnav-item, mainnav-dropdown**: add --sgds prefix to css variables
- **accordion, accordion-item**: add --sgds prefix to all css variables
- **mainnav, mainnavitem, mainnavdropdown**: replacement of camelCase to kebab case in cssprop
- **button**: removed buttonClasses prop and removed outlined variants from variant prop
- **close button**: refactor close button css to share across components
- **alert**: remove alert link anchor color css variable

## v1.2.3 (2024-05-31)

## v1.2.2 (2024-05-28)

### Fix

- *****: icon to appear programmatically with anchor tag target="blank"  (#196)
- **sgds-element**: modify padding right to cater to safari
- *****: set target blank icon programmatically for all components

### Refactor

- **card**: use ::before selector to avoid clash with target blank using after selector
- **file-upload**: downstream change from previous commit
- **button**: remove slot styles as it affects target blank
- **footer, masthead**: remove hard coded svg for target blank from footer

## v1.2.1 (2024-05-23)

### Feat

- **accordion, accordion-item**: style customisation
- **mainnav**: open up customisation (#192)

### Fix

- **card**: stretchedLink not applying [skip-cd]

### Refactor

- **accordion**: styles wip
- **accordion**: update styles wip

## v1.2.0 (2024-04-30)

### Feat

- **input**: add aria-labelledby for input to point to hint, invalid text and label [skip-cd]
- **sidenav**: add sticky [skip-cd] (#181)
- **pagination**: showFirstPage showLastPage (#182) [skip-cd]

### Fix

- **pagination**: add fallback values for colours css var
- **combobox**: custom filter example not showing [skip-cd] (#187)
- **combobox**: custom filter example not showing
- **stepper**: stepper example not showing [skip-cd] (#188)
- **stepper**: stepper example not showing

### Refactor

- **mainnav**: wip
- **datepicker**: replace scss
- **sidenav**: replace scss files
- *****: remove scss
- *****: wip remove scss files
- **tooltip**: replace sgdsElement.style
- **toast**: replace sgdsElement.styles
- **textarea**: replace textarea
- **table**: replace sgdsElement.style
- **tab**: replace sgdsElement.styles
- **spinner, stepper**: replace sgdsElement.style
- **sidenav**: remove sgdsElement.style
- **quantity-toggle**: replace with cs
- **progress**: replace sgdsElement.styles
- **pagination**: replace sgdsElement.style
- **modal**: replace sgdsElement.styles
- **mainnav**: replace sgdsElement.styles
- **mainnav**: replace sgdsElement.styles
- **datepicker**: remove sgdsElement.styles
- **datepicker**: wip replacing css
- **input**: reaplce css
- **footer**: replace css
- **fileupload**: replace css
- **drawer**: replace css
- **combobox, dropdown**: replace css
- **checkbox**: replace with css
- **card**: transfer to css
- **badge**: replace styles
- **badge**: replace badge styles
- **alert**: transfer to css
- **alert**: link and header, alert wip
- **action-card**: styles
- **accordion, button, radio**: add css styles
- **button, radio, radiogroup, accordion**: styling refactor

## v1.1.0 (2024-03-22)

### Feat

- **datepicker**: incomplete range date show feedback on blur
- **datepicker**: implement elementinternals for form submission
- **datepicker**: in form context wip
- **datepicker**: displayDate prop
- **datepicker**: on invalid, reset calendar to today date
- **datepicker**: query of shadowRoot input needs to be asynchronouse
- **datepicker**: wip position of buttons with hinttext and label
- **datepicker**: add invalidFeedback prop
- **datepicker**: add validation message
- **datepicker**: update mask value when calendar dates are clicked
- **datepicker**: input validations, range wip
- **datepicker**: range input mask wip
- **datepicker**: validation on input mask during typing and after completion
- **datepicker**: add input mask
- **datepicker**: add open calendar button and shift toggle fn from input to button
- **datepicker**: sync end dates navigation between months
- **mainnav-dropdown**: add missing classes for active state and drop… (#161) [skip-cd]
- **mainnav-dropdown**: add missing classes for active state and dropdown
- **datepicker**: start and end colors for dates
- **mainnav-dropdown**: add missing classes for active state and dropdown
- **datepicker**: month range highlights
- **datepicker**: change year when keyboard arrow pressed at edges
- **datepicker**: implement shift tab focus trap
- **datepicker**: complete focus trap loop with tab keypress
- **datepicker**: month and years keyboard nav
- **datepicker**: syncing focus with click handlers
- **datepicker**: focus persist wip
- **datepicker**: enter key for date view complete
- **datepicker**: see description
- **datepicker**: navigate within calendar day view in the month
- **datepicker**: wip arrowdown navigate menu poc
- **datepicker**: focusing active day when calendar shows

### Fix

- **tooltip**: console warnings
- **tooltip**: console warnings
- **test**: flaky test cases for tdEl having 2 tabindex=3
- **progress**: fix progress module exports
- **config files**: fix config files to exclude "cypress" and "cypress.config.ts"

### Refactor

- **datepicker**: rearrange hinttext and label in datepicker-input
- **input**: create functons to render template result
- **datepicker**: separate input mask component|
- **datepicker**: rendering of views

## v1.0.2 (2023-10-23)

### Fix

- **masthead**: remove trusted website title tag

## v1.0.1 (2023-10-23)

## v1.0.0-rc.8 (2023-10-23)

### Fix

- **imports**: path to Masthead:

## v1.0.0 (2023-10-23)

## v1.0.0-rc.7 (2023-10-23)

### Fix

- **ci**: update build step command

## v1.0.0-rc.6 (2023-10-04)

## v1.0.0-rc.5 (2023-10-03)

### Feat

- **combobox**: add aria-controls
- **datepicker**: add combobox role, aria-haspopup, aria-controls
- **combobox**: add listbox role, aria-expanded, aria-autocomplete
- **dropdown**: add aria-haspopup attribute

### Fix

- **combobox**: update listbox role to combobox
- **dropdown**: fix aria-expanded not read by screen-reader

## v1.0.0-rc.4 (2023-10-03)

### BREAKING CHANGE

- Refactoring of dropdown element

### Feat

- **stepper**: update tabindex, add aria-current and aria-disabled
- **accordion-item**: remove id to prevent duplication, replace summary props with accordion-header slot, replace content with accordion-content slot
- **radio**: set inner <input> to be unfocusable
- **quantitytoggle**: add aria-label to quantity input
- **mainnav**: add aria-label to brand link
- **modal**: add focus to modal heading after opening
- **quantitytoggle**: add announcer to announce count after every increment or decrement
- **quantitytoggle**: update aria-label of buttons to include number of steps
- **pagination**: added tabbable functionality
- **pagination**: added watch decorator for duplicated event
- **pagination**: fix ellipsisJump beyond first page and last page and render the active class
- **pagination**: added prop ellipsisOn functionality for prev and next ellipsis
- **pagination**: disable click for first page on prev button and last page on next button
- **pagination**: allows toggling of ellipsisOn prop for next ellipsis
- **pagination**: added disabled ellipsis for default pagination
- **pagination**: added basic pagination comp
- **combobox**: allow user to define custom filter function via filterFunction prop
- **combobox**: hide dropdown menu when filtered menuList has no items
- **combobox**: add slot to allow user to configure own form control icon
- **combobox**: emit sgds-change event when selected value changes
- **combobox**: filter menuList according to input value
- **combobox**: show selected item value in input box
- **combobox**: first commit

### Fix

- **combobox**: menu item should not be an anchor link based on a11y comments
- *****: lint fixes
- **frankBuild**: update main path to new umd entry point
- **alert**: remove default svg vertical align stylings for alert
- **breadcrumb**: add default value for aria-label
- **accordionitem**: correct accordion item padding-x
- *****: update lib endpoint in storybook
- *****: update path to combobox in components entry point
- **combobox**: update and fix failing test cases
- *****: import paths after updating branch
- *****: declare bootstrap typings for non typed boostrap src files
- **pagination**: add nav wrapper for acc, fix tabindex rendering
- **combobox**: fix bug to close menu when an item is selected
- **dropdown-element**: update _getMenuItems() to query slot#default
- **dropdown-element**: fix _getMenuItems() to correctly obtain dropdown items
- **combobox**: replace dropdown-item href="#" to href that does nothing
- **combobox**: always show dropdown when user inputs value
- **combobox**: fix position of label and hintText to be vertically on top of input box
- **dropdown**: keyboard bug
- **sidenav**: remove padding left

### Refactor

- **package.json, rollup.config.mjs**: refactor npm scripts, update rollup config
- **pagination**: refactor direction button rendering
- **pagination**: refactor mock pagination comp for sb
- **stepper**: update IStepMetaData export
- **dropdown element**: create dropdown-list-element from dropdown element
- **combobox**: remove unused styles
- **combobox**: conditional render dropdown menu

## v1.0.0-rc.3 (2023-08-17)

### Feat

- **progress**: add progress component

### Fix

- **progress-bar**: remove part
- **progress**: remove sgds prefix
- **progress**: fixed pascal case
- **footer**: see description
- **mainnav**: slot end stylings to exclude mainnav-dropdown

### Refactor

- *****: add custom elements typings to HTMLEledmentTagNameMap for typescript users
- **stepper, drawer, input, tab**: update css property naming to convention
- **datepicker**: housekeeping

## v1.0.0-rc.2 (2023-07-18)

### Fix

- *****: merge conflic

## v1.0.0-rc.1 (2023-07-04)

### Feat

- **drawer**: fix noHeader attribute
- **drawer**: add drawer component
- **datepicker**: add reset state for closebutton
- **badge**: add badgeClasses prop
- **stepper**: add method to retrieve slot elements
- **toast-container**: component to position toasts
- **toast**: add fade animation for show and hide of toast
- **link, dropdown**: add target attribute for link in dropdown item
- **alert**: add alert-link and header component
- **tooltip**: add show method, add data-sgds-tooltip attribute for a11y purpose
- **badge**: add badgeClasses prop
- **stepper**: add method to retrieve slot elements
- **toast-container**: component to position toasts
- **toast**: add fade animation for show and hide of toast
- **alert**: add alert-link and header component
- **tooltip**: add show method, add data-sgds-tooltip attribute for a11y purpose
- **link, dropdown**: add target attribute for link in dropdown item
- **stepper**: add keyboard enter for is-clickable markers
- **stepper**: add events and reset method
- **footer**: restore centeredAlignVariant
- **datepicker**: added initialValueRange prop for range mode initial load
- **datepicker**: added datepickerClasses prop
- **datepicker**: add buttonClasses and inputClasses prop respectively
- **datepicker**: added initialValue prop functionality and button reset
- **datepicker**: added new datepicker comp

### Fix

- **drawer**: add padding and center align close btn
- **drawer**: add export default
- **react**: patch react lib
- **datepicker**: initialValue calendar view render
- **tooltip**: detect attribute changes and initialize tooltip instance
- **toast-container**: position css token evaluation
- **alert**: update unit tests
- **test**: remove variant in mock dropdown
- **dropdown**: move resetMenu to child dropdowns and fix menuIsOpen on first load feature
- **tooltip**: detect attribute changes and initialize tooltip instance
- **toast-container**: position css token evaluation
- **alert**: update unit tests
- **datepicker**: refactor initialValue logic
- **datepicker**: convert initialvaluerange to initialvalue for both modes
- **test**: remove variant in mock dropdown
- **dropdown**: move resetMenu to child dropdowns and fix menuIsOpen on first load feature
- **modal**: make animation similar to react's modal
- **docs**: import slots readme in slots stories
- **mainnav**: align dropdown menu right below li
- **datepicker**: allows calendar menu to be hidden when clicked outside el
- **datepicker**: initialValue and selected date highlighting with cursor pointer
- **datepicker**: added initialValue and isCurrentDate styling
- **datepicker**: fix initialValue views rendering

### Refactor

- **drawer**: replace close button compnent with html button
- **close button**: remove component and replace dependencies with html button.btn-close.btn-sm
- **drawer, tab**: patch new components
- *****: custom element registration brought out to component.ts
- **datepicker**: allow passing of initialValue to sync with dateFormat value
- **datepicker**: added watch decorator for value prop and emit change date event
- **datepicker**: added sgds-change-date event emitter for onload and closebutton
- **datepicker**: exposed sgds-change-date event with value prop
- **datepicker**: cleanup wip
- **tab**: cleanup
- **tab**: remove activation prop and scrolling behaviour
- **tab**: file names to follow convention
- **tab-group,tab**: stylings done
- **stepper**: remove slot and expose return component method
- **tab**: establish stylings for the 3 kinds of tabs
- **tab**: refactor style wip
- **tab-group**: remove placement
- **toast**: remove arialabel prop, write static value of aria label for close button
- **toast**: replace sl-icon with slots icon
- **breadcrumb**: jsdocs, remove separator css content in favour of slot
- **dropdown**: bring dropdownButton variant prop to child class
- **dropdown**: remove style file
- **dropdown**: make noFlip a state in parent class
- **datepicker**: change text-muted to disabled class
- **stepper**: remove slot and expose return component method
- **toast**: remove arialabel prop, write static value of aria label for close button
- **toast**: replace sl-icon with slots icon
- **breadcrumb**: jsdocs, remove separator css content in favour of slot
- **dropdown**: bring dropdownButton variant prop to child class
- **dropdown**: remove style file
- **dropdown**: make noFlip a state in parent class
- **stepper**: convert step prop to array of strings
- **modal**: remove autofocus target implementation, jsdocs wip
- **modal**: cleanup

## v1.0.0-rc.0 (2023-05-31)

### Feat

- **card**: write card component, unit tests and storybook
- **action-card**: watch disabled attri to update active state
- **action-card**: add form functionalities and handle radio behaviours when action-card is a radio
- **footer**: only render if description exist
- **footer**: add copyrightLiner props, update default value
- **textarea**: handle validation when value is empty and required is false
- **input**: add csspart for hitn and label
- **input**: make feedback optional
- **spinner**: add colors
- **spinner**: add spinner component
- **radio**: make validation styling optional

### Fix

- **fileupload**: rename fileList to files, update types
- **fileuploader**: add multiple and accept args
- **fileuploader**: change event name, remove unused imports
- **fileuploader**: change accept type to string, add correct type to props
- *****: linting
- **button**: storybook syntax mistake
- **sgds-card-action**: remove extra slot
- **button**: fix button docs in canvas mode not rendering
- **scripts**: fix makeArgTypes script on storybook
- **code-convention**: fix Lit anchor
- **table**: add always to responsive types, remove optional operator for props
- **accordion**: jsdocs spacing fixes aand remove optional operator for classes prop
- **accordion**: remove top padding for accordion content
- **input**: icon positions stylings
- **dropdown-element**: add type to togglerID

### Refactor

- **file-upload**: rename sgds-fileupload to sgds-file-upload
- **fileuploader**: update jsdocs
- **fileuploader**: add custom variable, update icon
- **sgds-element**: set default custom variable to sass variable value
- *****: update branch from parent
- *****: make custom is props into internals
- **quantity-toggle**: add form features, fix stylings and jsdocs
- **button**: change the way button has a gap between icon
- **footer**: revert to filled string
- **footer**: remove vulnarability, fix code snippets not showing the correct attribute
- **footer**: update summary and description, add types and remove quotation marks
- **button**: remove obselete css
- **button**: add missing annotations in storybook, src file and add styling for icons
- **button**: remove hasFocus
- **button**: added jsdocs
- **accordion**: remove disabled accordion feature
- **accordion**: modify css prop to convention and update jsdocs
- **input**: give placeholder a default value according to dss
- **input**: let visual props have default empty string
- *****: shift SgdsFormControl interface to utils folder"
- **input**: remove default values from certain props
- **input**: defaultFeedback to empty string, add jsdocs
- **input**: add jsdocs for props
- **input**: replace sl-icon with svg element
- **input**: implements SgdsFormControl and remove hasFocus
- **checkbox**: add public methods focus and blur, remove cssparts, add jsdocs
- **radio**: remove unrequired css, add jsdocs

## v0.0.12 (2023-05-11)

### Feat

- **alert**: refactor styles
- **fileupload**: added fileupload comp
- **table**: added sorting and removable sort functionality
- **accordion-item**: add classes props, styling for stacked items
- **accordion**: refactor to accordion-item
- **accordion**: add accordion wrapper
- **accordion**: add accordion
- **accordion**: add accordion
- **tooltip**: tooltip functionality done
- **tooltip**: added closable tooltip
- **tooltip**: props done, wip for adding close btn
- **tooltip**: skeletal function figured out

### Fix

- **mainnav-dropdown**: alignment issue in desktop and mobile view
- **toast**: eslint erros
- **alert**: toggleShow func added, removed from button comp,updated sb
- **stepper**: remove stepper func in button
- **fileupload**: fix emit event to sgds-files-selected & css for file items icons
- **fileupload**: replace sl-icon to SVG icon
- **table**: fix removableSort algorithm and refactoring

### Refactor

- **sgds-mainnav**: remove offcanvas ref
- **sgds-mainnav**: remove offcanvas mode, update flex order
- **modal**: extend styls from parent class
- *****: spike reusing parent class styles to reduce css duplication
- *****: component folder
- **eslint**: add eslint rules on typescript files
- **accordion**: refactor conditional statement

## v0.0.11 (2023-03-28)

### Feat

- **stepper**: added stepper comp with button functionality
- **stepper**: added stepper component
- **button**: added methodType and stepperId prop
- **breadcrumb**: minor refactor
- **breadcrumb**: add target attribute
- **breadcrumb**: add breadcrumb component
- **table**: added comp with sorting functionality
- **toast**: add variant prop
- **toast**: added toast comp
- **badge**: add rounded pill variant and left/right icon slots
- **badge**: badge component
- **button**: added refId and methodType prop for alert functionality
- **alert**: added toggleShow method for sgds-button functionality
- **alert**: added alert component
- **alert**: added alert component

### Fix

- **button**: standardized prop stepperId to refId
- **stepper**: refactor scss

## 0.0.10 (2023-02-08)

### Feat

- **modal**: remove centered align variant
- **modal**: add modal component
- **button**: added icon variant
- **card**: added base card component
- **tab**: add tab component
- **radiogroup**: added more props and handleSlotChange method
- **radiogroup**: added native validation to radiogroup
- **quantitytoggle**: added size property
- **quantitytoggle**: set default step to 1
- **input**: validate only after value has changed
- **textarea**: parse int check to maxlength for wordcount
- **textarea**: validate only after value has changed, remove form-group wrapper
- **textarea**: add resize attribute
- **textarea**: add autocorrect and spellcheck props
- **textarea**: update form text
- **textarea**: add word count, validation
- **textarea**: replace id with textareaId
- **textarea**: add genId
- **textarea**: add textarea component
- **quantitytoggle**: add quant toggle example
- **quantityToggle**: add quantityToggle
- **checkbox**: added to component valid prop and clean state validation functionality
- **checkbox**: added dirty/clean functionality for form submission
- **checkbox**: replace inputId with checkboxId
- **checkbox**: keydown enter mimick mouseclick behaviour
- *****: added checkbox comp, unit test, sb documentation
- **dropdown**: remove all value related functionalitiy
- **sidenav**: add disabled props to sidenavlink and sidenavitem
- **mainnav**: add sgds-mainnav-dropdown
- **dropdown**: add toggle part
- **dropdown**: add close functionality with tests
- **dropdown**: rename file names and component names
- **dropdown**: add emit event on selection of items
- **dropdown**: arrowdown, arrowup, esc and enter keyboard handlers
- **dropdown**: keyboard wip
- **dropdown**: keyboard navigation wip
- **dropdown**: get bootstrap dropdown working
- **quantitytog**: add quantity toggle
- **button**: add click event

### Fix

- **checkbox**: clean/diry state
- **docs**: updated sb checkbox doc
- **test**: update checkbox unit tests
- **checkbox**: added form controller to checkbox comp, refix some props
- **input**: replace id with inputId
- **button**: add handleBlur function

### Refactor

- **radio**: replace inputId with radioId
- **link**: extract common functionalities to separate class
- **dropdown**: extract generic dropdown functionality to make it reusable
- **input**: label should show if attribute is defined
- **input**: add line height to label and text

## v0.0.8 (2022-10-17)

### Fix

- **mainnav**: reduce specificity of css selector

## v0.0.7 (2022-10-17)

### Feat

- **mainnav**: allow nav items to be added from far right and included in collapsed menu
- **input**: add focus and defaultvalue
- **util**: add defaultvalue decorator
- **button**: added form sumbit controller
- **input**: added form submission controller and custom watch decorator
- **input**: add validations, resolves conversations
- **input**: cleanups
- **input**: add validation, types

### Fix

- **mainnav**: .slot-end to match height of default slot and handle non sgds-mainnav-item elmeents

### Refactor

- **input**: change feedback prop to invalidFeedback

## v0.0.6 (2022-10-07)

### Fix

- **mainnav**: change to svg element instead of svg link for hamburger menu

## v0.0.5 (2022-10-05)

### Feat

- **mainnav**: use event listener resize for positioning of non collapisbles responsively

### Fix

- **sidenav**: query children using non specific selector instead

### Refactor

- **mainnav**: update naming conventions

## v0.0.4 (2022-09-29)

### BREAKING CHANGE

- change of component class names and element name

### Feat

- **mainnav**: use resize observer to detect and update component size change for responsivieness
- **mainnav**: add slot for non-collapsible items
- **mainnav**: add main nav and mainnav-item component
- **input**: add input
- **input**: add input
- **button**: add icon prefix slot
- **button**: add sizes, active state

### Refactor

- **button**: remove prefix
- **button**: change naming convention
- **button**: change naming convention
- *****: update scss file name convention
- *****: change naming convention and create extend a sgds base class

## v0.0.3 (2022-09-28)

### Feat

- **button**: add button component
- **button**: add button

## v0.0.2 (2022-09-22)

### Feat

- **sidenav**: add sidenav close open interactivity
- **sidenav**: wip
- **sidenav**: wip toggling close when click on another
- **sidenav**: allow toggled/untoggled on first load
- **sidenav**: wip opening and closing of sidenav
- **masthead**: standardise hidden/show classname
- **masthead**: export MastheadElement, update storybook

### Fix

- **storybook**: storybook error

### Refactor

- **sidenav**: cleanup component

## v0.0.1 (2022-09-12)

### Feat

- **footer**: export FooterElement Class
- **masthead**: add masthead
- **footer**: include part attribute for footer-top and -bottom for background color/styling changes

## v0.0.0 (2022-09-05)
