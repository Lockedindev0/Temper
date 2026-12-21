# Contributing

Temper is a small, strict skill. Contributions are welcome under four non-negotiable rules:

1. **Do not soften the bans or the dials.** Hard bans stay hard. Dial levels keep concrete meanings. A change that makes the skill more permissive needs a stronger reason than convenience.
2. **Keep the 4-layer structure.** Rapid Interrogation → Core Taste & Anti-Slop Engine → Motion Craft & Tool Engineering → Mandatory Self-Audit Gate. New rules go inside a layer; no new layers, no reordering.
3. **Keep it zero-dependency Markdown.** No CLIs, no scripts, no API keys, no network calls. If an agent cannot use it by reading a file, it does not belong here.
4. **Keep `SKILL.md` and `modules/` in sync.** The single-file master and the modules state the same rules. Change one, change the other, in the same pull request.

## Writing rules

- Precise, imperative English. Concrete values and constraints over adjectives. "Make it modern" is not a rule; "section padding ≥64px, one accent, 60-30-10" is.
- Always say **agent**, never "model". This skill is given to an agent so the agent levels up.
- No invented proof: no fake stats, testimonials, adoption numbers, or benchmarks — in the skill, the docs, or your pull request.
- New bans need a "do instead". New craft moves need a test an agent can run on its own output.

## Pull requests

- One change per pull request, with the before/after stated plainly.
- Say which files changed and confirm `SKILL.md` ↔ `modules/` sync.
- Add a CHANGELOG entry under the next version.
- Examples must be concrete: named fonts, real hex values, named easing, real copy. No filler text.

## Issues

Report where an agent followed the skill and still shipped slop: the prompt, the dials, the output, and which rule failed to catch it. That is the most useful contribution there is.
