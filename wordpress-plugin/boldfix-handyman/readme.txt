=== Boldfix Handyman Services ===
Contributors: boldfix
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 8.0
Stable tag: 1.0.0
License: GPL-2.0-or-later

Full Boldfix Handyman Services website, Ethiopian ETB custom-quote booking flow, Amharic/English experience, Before & After showcases, and WP Admin console.

== Installation ==

1. Run `npm run build:wp` in the project root to compile the production frontend assets and copy all images into `wordpress-plugin/boldfix-handyman/dist/`.
2. Compress `wordpress-plugin/boldfix-handyman/` as a `.zip` file (or upload the folder directly to `/wp-content/plugins/boldfix-handyman/`).
3. Activate **Boldfix Handyman Services** in WordPress Admin -> Plugins.
4. Create a Page (for example, "Home"), select **Boldfix Full-Width App Page** under Page Attributes -> Template (or paste `[boldfix_handyman]` into the page), and optionally set it as your Static Homepage under **Settings -> Reading**.

== Shortcodes ==

* `[boldfix_handyman]` — Full Boldfix website starting on `/`
* `[boldfix_handyman route="/services"]` — Opens directly on Services
* `[boldfix_handyman route="/pricing"]` — Opens directly on Home Care Plans
* `[boldfix_handyman route="/book"]` — Opens directly on the 4-step Ethiopian Booking & Free Assessment flow
* `[boldfix_handyman route="/contact"]` — Opens directly on Contact & Addis Ababa WhatsApp channels
