=== DevRivo Chatbot ===
Contributors: derivoplugins
Tags: chatbot, ai, lead generation, customer support, faq
Requires at least: 7.0
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A free, customisable AI assistant for any WordPress site. Answers questions from your content, captures leads and guides visitors.

== Description ==

DevRivo Chatbot adds a friendly assistant to your website that helps visitors find information, ask questions, and get in touch. It works on any type of site: business and corporate sites, healthcare practices, portfolios, blogs, agencies and more.

It is completely free. There are no licence keys, no subscriptions and no locked features.

**Two ways to run it**

* **Guided mode (no AI needed):** quick-action buttons, guided conversations, forms and keyword search across your site content. Works out of the box with no external services.
* **AI mode:** natural-language answers based on your own pages, posts and FAQs, with links to the right page. Uses the AI provider you connect in WordPress (Settings → Connectors). You stay in control of your provider account and costs.

If AI is unavailable for any reason, the assistant automatically switches to Guided mode, so visitors never see a broken chat.

**Features**

* Floating launcher with quick actions that can open automatically
* Customisable quick actions: links, forms, guided flows, phone, WhatsApp, email, site search and questions for the assistant
* Page-specific quick actions: pinned actions on every page, plus actions and questions that change with the page (works with page caching)
* Presets for business, healthcare, portfolio/blog and agency sites to get started fast, all fully editable
* Setup wizard that scans your site and suggests a preset and your contact details
* Answers grounded in your own site content, with links to source pages
* Inline forms for enquiries, quotes, callbacks and booking requests
* Link to any booking page you already use
* Offers panel for current promotions
* Leads inbox with email notifications and CSV export
* Opening-hours awareness
* Appearance settings with live preview, light and dark mode, a bundled font (Figtree) and a text size option
* Display rules: choose pages, post types and devices
* Privacy tools: consent checkbox, data retention, and support for WordPress personal data export and erase
* Settings import and export
* Lightweight: the widget loads only when needed
* Translation ready

**Credits**

The widget uses the Figtree font by Erik Kennedy and the Figtree Project Authors (https://github.com/erikdkennedy/figtree), licensed under the SIL Open Font License 1.1. It is bundled with the plugin (assets/fonts/figtree, with its licence) and loads from your own site. No font is loaded from Google Fonts or any other service.

**Source code**

The full, human-readable source (including the uncompiled JavaScript in `assets-src/`) is on GitHub: https://github.com/masudranawd/Devrivo-Chatbot

== External services ==

This plugin can use an external AI service to answer visitor questions. This only happens when the site administrator has **turned on AI mode, chosen a model and set a monthly token limit**, and an AI provider plugin is installed and connected under Settings → Connectors. In Guided mode, no data is sent to any external AI service.

**How:** the plugin never contacts an AI service itself and never stores or reads API keys. Requests are made through the WordPress AI Client by the AI provider plugin the site administrator installed (AI Provider for Anthropic, AI Provider for Google or AI Provider for OpenAI).

**What is sent and when:** each time a visitor sends a chat message in AI mode:

* the visitor's message;
* up to 8 recent messages from the same conversation (kept only in the visitor's browser memory);
* short excerpts of the site's own published pages, posts and FAQs that match the question;
* the current page title and URL (without query string);
* the site's assistant instructions (rules, the business name and any contact details the administrator entered in the business profile, and the administrator's custom instructions).

**What is not sent or stored:** contact details entered in forms are stored on your own site and are never sent to the AI provider. The assistant is told never to ask for personal details in the chat. This plugin does not store chat messages or AI replies; it only counts the tokens used each month.

Depending on the provider the site administrator connected, the request goes to:

* Anthropic (Claude): [Commercial terms](https://www.anthropic.com/legal/commercial-terms), [Privacy policy](https://www.anthropic.com/legal/privacy)
* OpenAI: [Services agreement](https://openai.com/policies/services-agreement/), [Privacy policy](https://openai.com/policies/privacy-policy/)
* Google (Gemini): [Gemini API Additional Terms of Service](https://aistudio.google.com/docs/terms), [Privacy policy](https://policies.google.com/privacy)

Site owners are responsible for reviewing their chosen provider's terms and for describing this processing in their own privacy policy. The plugin adds suggested text to Settings → Privacy to help with this.

== Privacy ==

* **Leads:** when a visitor submits a form, the plugin stores the form answers (such as name, email and message), the page URL, the consent text they agreed to and the date in a table in your own WordPress database. IP addresses are not stored with leads. If you set notification emails, a copy is sent by email from your site.
* **Retention:** leads are deleted automatically after the number of days you choose (180 by default) by a daily background task.
* **Export and erase:** leads are included in WordPress's personal data export and erase tools (Tools → Export/Erase Personal Data).
* **Chat:** chat messages, AI replies and search questions are not stored by the plugin.
* **Cookies:** the widget sets no cookies. It keeps a short-lived, signed session token in browser memory for spam protection, and one session-storage flag so the quick actions don't open again after a visitor closes them.
* **Spam protection:** rate limits use short-lived counters keyed by a one-way hash of the session or IP address; the IP address itself is not stored.
* **Privacy policy:** suggested text for your privacy policy is added to Settings → Privacy.
* **Uninstall:** by default your settings and leads are kept when you delete the plugin. Turn on "Delete all plugin data when the plugin is deleted" under DevRivo Chatbot → Privacy to remove all of the plugin's settings, leads and the knowledge index when the plugin is deleted.

== Installation ==

1. In your WordPress admin, go to Plugins → Add New Plugin and search for "DevRivo Chatbot".
2. Click Install Now, then Activate.
3. Click "Set up your assistant" in the notice on the Plugins screen, or "Start setup" on the DevRivo Chatbot dashboard. The setup wizard scans your site, suggests a preset and the contact details it found (nothing is saved until you confirm), then walks you through your business details, AI, appearance, the knowledge index and a test question before you turn the assistant on.
4. Optional: to use AI mode, install an AI provider plugin (AI Provider for Anthropic, AI Provider for Google or AI Provider for OpenAI), add your key under Settings → Connectors, then in the plugin's AI settings (or the wizard's AI step) choose the provider, a model and a monthly token limit, and turn AI on.

== Frequently Asked Questions ==

= Is it really free? =

Yes. Every feature is free. There are no licence keys, subscriptions or paid add-ons.

= Do I need an AI account? =

No. Guided mode works without any AI service. AI mode is optional and uses your own AI provider account, connected in Settings → Connectors.

= Who pays for AI usage? =

The site owner, directly to their chosen AI provider. The plugin includes a monthly token limit to help keep costs predictable.

= Will it slow down my site? =

The widget is designed to be lightweight. It loads only on pages where it is shown, and the full chat loads only when a visitor interacts or the browser is idle.

= Can I use it on an online store? =

Yes. The assistant works on any site and answers from the pages, posts and FAQs you include in its knowledge. It has no shop-specific features: it does not show product cards or look up orders.

= Where are leads and conversations stored? =

Leads are stored in your own WordPress database, in their own table. IP addresses are not stored with leads. You can set how long they are kept, and they are included in WordPress's personal data export and erase tools. Chat conversations are not stored.

Questions visitors ask in Guided mode are searched against your own pages and FAQs on your site. They are not stored or logged by the plugin, and they are sent in the request body, so they don't appear in URLs or server access logs.

= My site is behind Cloudflare or a proxy. Does spam protection still work? =

Yes. Form submissions are limited per visitor session first, so visitors who share an IP address don't block each other, with a looser limit per IP address on top. By default the plugin uses the connecting IP address and ignores headers such as X-Forwarded-For, because anyone can fake them. If all traffic reaches your server through a proxy you trust (for example Cloudflare, with your server only accepting Cloudflare's IP ranges), a developer can pass the real visitor IP with the `devrivo_chatbot_client_ip` filter.

= What happens to my data when I delete the plugin? =

By default your settings and leads are kept, so you can reinstall without losing anything. To remove everything, turn on "Delete all plugin data when the plugin is deleted" under DevRivo Chatbot → Privacy before deleting the plugin.

= Can developers extend it? =

Yes. The plugin provides documented actions and filters for action types, presets, knowledge sources, the AI prompt and tools, leads and more. See docs/hooks.md in the GitHub repository.

== Screenshots ==

1. Launcher with quick actions open on page load.
2. Assistant home panel with greeting and quick actions.
3. Chat with an answer and a link to the source page.
4. Inline enquiry form with consent.
5. Setup wizard suggesting a preset.
6. Quick actions editor.
7. Appearance settings with live preview.
8. Leads inbox.

== Changelog ==

= 1.0.0 =
* First public release.
* Uninstall now also removes the plugin's temporary cached data (transients).
* Adds a translation template (languages/devrivo-chatbot.pot).
* Readme: accurate feature list, Privacy section and updated provider links.

= 0.13.1 =
* Allow up to 100 quick actions for page-specific questions.

= 0.13.0 =
* Page-specific quick actions: pinned actions on every page plus questions that change with the page.

= 0.12.1 =
* Fix: admin menu missing after deleting and reinstalling the plugin.

= 0.12.0 =
* Typography: bundled Figtree font, consistent type scale independent of the theme, text size option.

= 0.11.0 =
* Setup wizard: site scan, preset suggestion, business profile, AI setup, appearance, knowledge, test and go live.

= 0.10.0 =
* Admin app: flows editor, form builder, offers, knowledge and FAQs, integrations, privacy, tools (presets, import/export, reset).

= 0.9.0 =
* Admin app: dashboard, appearance with live preview, display rules, behaviour and opening hours, quick actions, AI settings, leads inbox with CSV export.

= 0.8.0 =
* AI answers from your own site content through the WordPress AI Client, with tools, guardrails, monthly token limit and automatic fallback to Guided mode.

= 0.7.0 =
* Knowledge index and site search: answers from your pages, posts and FAQs (works with Elementor).

= 0.6.0 =
* Enquiry forms with consent, leads storage, email notifications, privacy export/erase and retention.

= 0.5.0 =
* Working quick actions (link, call, WhatsApp, email) and guided conversation flows; opening hours.

= 0.4.0 =
* Front-end widget: launcher, quick-action popover, Home and Offers panel, display rules.

= 0.3.0 =
* Industry presets (Business, Healthcare, Portfolio/Blog, Agency) with apply, merge and undo.

= 0.2.0 =
* Settings storage, validation and REST API.
* New capability devrivo_chatbot_manage, granted to administrators.

= 0.1.0 =
* Initial development version.

== Upgrade Notice ==

= 1.0.0 =
First public release.
