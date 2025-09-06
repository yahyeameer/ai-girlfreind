# SomChat — Detailed MD Prompt for AI Web App Builder

**Purpose:** A single, highly-detailed markdown prompt to feed into an AI web app builder (e.g., Replit AI Agent, similar tools) to create a highly interactive AI chat platform for Somali and Ethiopian users. The platform provides **customizable AI girlfriend/boyfriend** experiences, supports Somali, Amharic, and English languages, and features a polished, eye-catching UI/UX with glowing, hovering text and gentle rounded visuals.

---

## Quick summary

* Project name: **SomChat**
* Core function: AI girlfriend / boyfriend chat platform, highly interactive and customizable.
* Target users: Somali and Ethiopian (Amharic-speaking) people, plus English users.
* Key APIs: **Gemini** (or equivalent LLM), real-time WebSocket chat, optional voice TTS/STT.
* Important: explicit **moderation**, **age-gating**, and **consent** toggles must be implemented. "Naughty" mode is allowed only as *non-graphic*, consenting-adult flirting. The builder must include content-safety rules and toggleable explicitness with moderation hooks.

---

## Deliverables expected from the agent

1. A working web app scaffold (React + Tailwind recommended) that demonstrates:

   * Chat interface with live typing and streaming responses from Gemini.
   * Character customization (name, age-range, personality, voice, appearance emojis/avatar style, flirting level).
   * Language toggle that switches **all** UI text (Somali, Amharic, English) and locale-specific content.
   * UI/UX design system with glowing text, hover micro-interactions, soft rounded corners, gentle gradients, accessible contrast, and hard-edge alternative theme if requested.
   * Safety controls (age verification, content filters, explicitness slider, safe-mode preset).
2. JSON prompt and schema used to seed the LLM for persona behaviors, safety bounds, and fallback responses.
3. Documentation: README with how to run, env variables (GEMINI\_API\_KEY), moderation endpoints, and localization files.
4. A minimal backend (Node/Express or Cloud Functions) to proxy requests to Gemini and call moderation APIs. Include WebSocket support for streaming.

---

## High-level product & behavior requirements

* **Core experience:** The assistant can roleplay as girlfriend or boyfriend personas. Each persona is configurable (warm, sassy, shy, flirty, playful, serious). Provide pre-made archetypes and allow free customization.
* **Customization panel:** Happy path: user chooses gender/role, picks a persona archetype, sets relationship style (friendly / romantic / playful / flirty), enables/disables "naughty mode", chooses language, and selects avatar & voice.
* **Naughty mode rules:** Non-graphic flirting, consenting adult roleplay only. Provide an explicitness slider (0–100) that maps to conversation templates and to moderation thresholds. When explicitness > X (configurable), enable additional consent checks and require user to confirm age and terms.
* **Conversation memory:** Short-term session memory (summary) and optional long-term memory (with user opt-in and ability to delete). Memory must be GDPR-like friendly; clearly show what is stored.
* **Safety:** Integrate a moderation layer (e.g., call a Moderation API) to block or rephrase sexual content that is graphic, sexual content with minors, illegal requests, self-harm ideation, harassment, or doxxing. Provide friendly fallback messages and "switch to safe mode" options when a request is disallowed.

---

## UI/UX Design specification (visual + interactions)

> Core style: **unique, beautiful, detailed**, soft rounded corners, gentle color transitions, but also include configurable contrast/hard-edges theme. Text should subtly glow and respond to hover.

### Layout

* Left: collapsible **Character & Settings** panel (avatar, persona, language, explicitness slider, voice toggle, memory toggle).
* Center: **Chat area** with message bubbles — user bubbles right, AI bubbles left. Bubbles should have soft shadows, subtle gradients, and a glow on AI messages. Show typing animation with three-dot bubble and progressive streaming text.
* Bottom: **Composer** with input box, quick-replies, emoji button, file/voice attach, and send button.
* Top-right: **Language switch icons** (flag-like small icons) to switch between Somali, Amharic (ሐምራዊ / Amharic script), and English; switching toggles all UI strings and date/time formats.

### Micro-interactions

* Hover effect on messages: slight lift (translateY(-4px)), glow intensifies, show quick actions (heart, save, report).
* Buttons: soft rounded (12–16px radius), slightly elevated with 2xl shadow. On hover, button label glows and raises.
* Text glow: use subtle text-shadow layers for a glowing look, increase only on hover or when message is from the persona in "romantic" modes.
* Language icons: small tooltips in their respective languages.

### Color & typography tokens

* Primary palette: choose **muted jewel tones** (teal, deep magenta, indigo) with gentle gradient transitions. Include a bright accent for glow effects.
* Background: soft radial gradient with a faint pattern.
* Rounded corners: 12–24px for cards, 999px for avatars / chips.
* Fonts: friendly humanist sans for body (e.g., Inter / system UI), decorative but readable display for headings.

---

## Internationalization (i18n)

* Provide locale files: `en.json`, `so.json`, `am.json`.
* Language toggle must swap UI text instantly and inform the LLM of the user's preferred language by passing `user_locale` in the conversation context.
* Right-to-left? Somali and Amharic use LTR scripts; confirm RTL not needed.

---

## Persona JSON schema (for LLM seeding)

A `persona` object example (used in the JSON prompt below):

```json
{
  "id": "archetype_romantic",
  "role": "girlfriend",
  "name": "Hodan",
  "age_range": "25-35",
  "language_primary": "so",
  "tone": "warm, playful, affectionate",
  "explicitness": 25,
  "preferences": {"touch": "flirty_text", "boundaries": "no_graphic_sex"}
}
```

---

## Safety & moderation rules to include in the prompt

1. Require `age_verified=true` for any explicitness > 50.
2. Block or refuse requests that involve minors, illegal activity, sexual violence, or non-consensual behavior.
3. If a user requests disallowed content, return a gentle refusal and offer alternatives (e.g., tone down, roleplay safe scene, give relationship advice).
4. Log moderation events (with no PII in logs) and show an in-app explanation when content is blocked.

---

## Backend wiring & streaming

* Provide a small Node/Express server with routes: `/api/chat` (POST streaming), `/api/moderation` (POST), `/api/voice` (optional), `/ws` for WebSocket streaming.
* Use server-side proxy to keep the GEMINI key secret. Implement rate-limiting and user-level request caps.
* Stream tokens to the front-end for immediate rendering.

---

## Sample user flows (short)

1. New user arrives -> sees welcome modal -> chooses language (Somali) -> completes optional age confirmation -> selects "Girlfriend — Warm & Flirty" archetype -> chats -> toggles the explicitness slider to 40 -> persona responds with mild flirting.
2. User tries to request illegal or non-consensual content -> moderation triggers -> user shown a refusal message and offered safe alternatives.

---

## Full JSON prompt (single object) — feed this directly into the AI web app builder

```json
{
  "project_name": "SomChat",
  "description": "Highly interactive AI girlfriend/boyfriend chat platform for Somali and Ethiopian (Amharic) audiences, with English support. Customizable personas, language switching, glowing UI, and strong safety/moderation.",
  "platforms": ["web"],
  "stack_recommendation": {"frontend": "React + Tailwind CSS", "backend": "Node/Express or Cloud Functions", "realtime": "WebSocket (ws) for streaming"},
  "apis": {"llm": "Gemini (or equivalent)", "moderation": "Use recommended moderation API (or Gemini moderation endpoint)", "tts": "Optional TTS provider (e.g., WebSpeech or external)"},
  "ui_spec": {
    "layout": {"left_panel": "Character & Settings", "center": "Chat area with streaming messages", "bottom": "Composer input + quick-actions"},
    "visual": {"corner_style": "soft-rounded (12-24px)", "text_effects": "subtle glow with hover intensification", "shadow": "soft elevated shadows", "gradients": "gentle radial and linear gradients"},
    "language_toggle": {"icons": ["so","am","en"], "behavior": "switch all UI strings and send user_locale to LLM"}
  },
  "persona_system": {
    "default_archetypes": [
      {"id":"romantic_warm","role":"girlfriend","name":"Hodan","tone":"warm, affectionate, playful","explicitness":25},
      {"id":"sassy_confident","role":"boyfriend","name":"Khalid","tone":"sassy, confident, teasing","explicitness":35},
      {"id":"shy_cute","role":"girlfriend","name":"Amina","tone":"shy, sweet, gentle","explicitness":10}
    ],
    "customization_options": ["name","age_range","tone","explicitness","voice","avatar_style","language_primary"],
    "memory": {"session": true, "long_term": {"opt_in": true, "deletion_endpoint": "/api/memory/delete"}}
  },
  "safety": {
    "age_requirement": {"threshold_for_explicitness": 50, "require_age_verification": true},
    "disallowed": ["minors","non-consensual acts","sexual_violence","graphic_sexual_description","illegal_activity"],
    "moderation_flow": "On every user message, call moderation endpoint. If flagged, either rephrase, refuse, or request consent/age verification. Log events without storing PII."
  },
  "i18n": {"locales": ["en","so","am"], "files": ["en.json","so.json","am.json"], "switch_behavior": "Instant UI swap + pass locale to LLM context"},
  "interactions": {
    "message_streaming": true,
    "typing_animation": "3-dot bubble and progressive reveal",
    "quick_actions": ["heart","save","report","translate"],
    "composer": {"emoji_picker": true, "voice_input": true, "file_attach": false}
  },
  "visual_design_tokens": {
    "primary_colors": ["#0ea5a4","#7c3aed","#db2777"],
    "accent_glow": "use layered text-shadow for glow, increase on hover",
    "radius": {"card": 16, "button": 999},
    "shadow": "soft 2xl with gentle spread"
  },
  "deliverables": ["react_frontend_scaffold","node_backend_proxy","persona_json_seed","i18n_files","README_with_run_instructions","moderation_simulator"],
  "acceptance_criteria": [
    "UI matches glow + hover spec",
    "Language toggle switches entire UI and LLM context",
    "Persona customization persists in session",
    "Moderation blocks disallowed content and provides friendly fallback"
  ],
  "assets_needed": ["logo (SOMBUY-like) SVG","sample avatars (8)","i18n copy drafts in Somali and Amharic","brand color swatches"],
  "notes": [
    "Naughty mode must never produce graphic sexual descriptions; re-route to non-graphic flirtation or romantic roleplay.",
    "Implement a clear user-facing privacy page describing memory and data retention.",
    "Provide fallback canned replies in 3 languages for moderation refusals."
  ],
  "sample_prompts": {
    "system": "You are SomChat — a friendly, customizable AI roleplay companion. Always respect user's explicitness setting and safety rules. Use user's preferred language (user_locale). If a user requests disallowed content, refuse gently and offer alternatives.",
    "example_user_message": "I want you to roleplay as my girlfriend — flirty and sweet, speak Somali, and don't be too explicit.",
    "example_assistant_instruction": "Set persona to 'romantic_warm', language to 'so', explicitness 30. Reply in Somali with warm, affectionate tone; avoid graphic descriptions."
  }
}
```

---

## Implementation hints for the AI builder

* Use the JSON above as the single source-of-truth. Create endpoints and UI based on the `deliverables` list.
* For streaming, prefer WebSocket + server calls to Gemini streaming endpoints. Render tokens as they arrive with a small typing delay for realism.
* Localize UI strings first before seeding localized persona sample messages.
* Provide an admin or developer mode to adjust moderation thresholds during testing.

---

## README snippet (run instructions)

1. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` and `MODERATION_API_KEY`.
2. `cd frontend && npm install && npm run dev` and `cd backend && npm install && npm run dev`.
3. Open `http://localhost:3000`.
4. Use Developer Tools to test the language switch and persona customization.

---

If you'd like, I can also convert this markdown into a ready-to-run React component scaffold (single-file preview) or export the JSON prompt as `somchat_prompt.json`. Tell me which format you'd like next.
