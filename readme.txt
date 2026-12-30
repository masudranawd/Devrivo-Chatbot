=== DevRivo Chatbot ===
Contributors: derivoplugins
Tags: chatbot, ai, lead generation, customer support, faq
Requires at least: 7.0
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A free website assistant with quick actions, guided flows, enquiry forms and answers from your own content. AI is optional, nothing is locked.

== Description ==

**DevRivo Chatbot helps your visitors find answers and get in touch, without sending them away from your site.**

A small launcher sits in the corner of every page. One tap shows the things visitors ask for most: book a consultation, request a callback, call or WhatsApp you, find an article, or ask a question. The assistant answers from your own pages, posts and FAQs, links to the right page, and collects enquiries in a simple inbox inside WordPress.

It works on any kind of site: service businesses, healthcare and clinics, agencies, consultants, portfolios, blogs and company websites.

= Why DevRivo Chatbot is different =

* **Useful without AI.** Guided mode gives visitors quick actions, step-by-step conversations, forms and site search with no external service at all. Many sites never need more.
* **AI on your terms.** AI mode is optional. It runs through the WordPress AI Client and the provider you connect under Settings → Connectors (Anthropic, Google or OpenAI). The plugin never stores or reads API keys, and a monthly token limit keeps costs predictable.
* **Never a broken chat.** If the AI provider is slow, unavailable or over its limit, the assistant switches to Guided mode automatically, so visitors still get an answer.
* **Answers from your own content.** Replies are grounded in your published pages, posts and FAQs (including Elementor pages), with links to the source page. The assistant is instructed not to invent prices, opening hours or policies, and to offer a form instead of collecting personal details in the chat.
* **Questions that change with the page.** Pin your most important actions on every page, and show different questions on each page or section: implant questions on the implants page, pricing questions on the pricing page. Matching happens in the browser, so it keeps working with page caching.
* **Completely free.** Every feature is included. No licence keys, no subscriptions, no paid add-ons, no locked settings and no upgrade notices.
* **Privacy first.** No cookies, no tracking, no chat transcripts stored. Leads stay in your own database and work with WordPress's personal data export and erase tools.

= How it works =

1. **Install and run the setup wizard.** It scans your site, suggests a preset and finds the contact details on your contact page. Nothing is saved until you confirm.
2. **Choose a preset and make it yours.** Start from Business, Healthcare, Portfolio/Blog or Agency. Every action, conversation, form and text is editable.
3. **Turn it on.** Visitors see your quick actions straight away. Enquiries arrive in the leads inbox and by email.
4. **Add AI later if you want.** Connect a provider, pick a model and a monthly limit, and the assistant starts answering in natural language.

= Features =

**For your visitors**

* Floating launcher with quick actions that can open automatically
* Quick actions for links, booking pages, phone, WhatsApp, email, forms, guided conversations, site search and questions
* Guided conversations with choices, call-to-action buttons and open/closed answers based on your opening hours
* Inline forms for enquiries, callbacks, quotes and appointment requests, with a consent checkbox
* Answers with links to the right page on your site
* Offers panel for current promotions
* Replies in the visitor's language in AI mode
* Keyboard navigation, screen-reader labels, visible focus and reduced-motion support
* Mobile-friendly, right-to-left ready and translation ready

**For site owners**

* Setup wizard with site scan, preset suggestion and business profile
* Four editable presets: Business, Healthcare, Portfolio/Blog and Agency
* Page-specific quick actions with pinned actions on every page
* Editors for quick actions, guided conversations, forms, offers and FAQs
* Leads inbox with status, filters and CSV export
* Email notifications with a test-email button
* Appearance settings with live desktop and mobile preview, light and dark mode, the bundled Figtree font and a text size option
* Display rules by page, post type and device
* Knowledge index of your pages, posts and FAQs, built in the background
* Monthly AI token limit and usage meter
* Settings import and export, presets with one-step undo

**For developers**

* Over 30 documented actions and filters for action types, presets, knowledge sources, the AI prompt and tools, leads and notifications
* REST API under devrivo-chatbot/v1 with capability checks on every admin route
* Custom capability (devrivo_chatbot_manage) so you can give a client or editor access without full admin rights
* Full readable source on GitHub

= Built the WordPress way =

* **Lightweight:** a small loader (about 7 KB) shows the launcher; the full widget loads only when a visitor interacts or the browser is idle. Nothing loads on pages where the widget is hidden, and the admin app loads only on the plugin's own screens.
* **Local assets only:** scripts, styles and the font are bundled with the plugin. Nothing is loaded from a CDN or Google Fonts.
* **Native admin:** built with WordPress's own React components, so it looks and feels like the rest of wp-admin.
* **Secure by default:** capability checks and nonces on admin actions, validated and sanitised settings, prepared database queries, and rate-limited, spam-protected public endpoints. Site content and visitor messages are treated as data, never as instructions to the AI.
* **No credit links by default:** an optional "Powered by DevRivo" link is off unless you turn it on.

= Credits =

The widget uses the Figtree font by Erik Kennedy and the Figtree Project Authors (https://github.com/erikdkennedy/figtree), licensed under the SIL Open Font License 1.1. It is bundled with the plugin (assets/fonts/figtree, with its licence) and loads from your own site.

= Source code =

The full, human-readable source, including the uncompiled JavaScript in `assets-src/`, is on GitHub: https://github.com/masudranawd/Devrivo-Chatbot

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
3. Click "Set up your assistant" in the notice on the Plugins screen, or "Start setup" on the DevRivo Chatbot dashboard. The wizard walks you through a preset, your business details, AI (optional), appearance, the knowledge index and a test question before you turn the assistant on.
4. Optional, for AI mode: install an AI provider plugin (AI Provider for Anthropic, AI Provider for Google or AI Provider for OpenAI), add your key under Settings → Connectors, then choose the provider, a model and a monthly token limit in DevRivo Chatbot → AI.

**Requirements:** WordPress 7.0 or later and PHP 8.1 or later. AI mode uses the AI Client included in WordPress 7.0.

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

== Upgrade Notice ==

= 1.0.0 =
First public release.
