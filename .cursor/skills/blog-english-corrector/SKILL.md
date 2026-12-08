---
name: blog-english-corrector
description: Corrects English in blog posts under content/, with a full review that highlights each error and applies the smallest fix that keeps the author's voice. Use when the user asks to review, correct, proofread, or fix a new post, draft, or file in content/.
---

# Blog English corrector

Correct English in posts under `content/`. Do a full review, highlight every error, and apply the fix in the file.

Keep the writing style. Avoid fancy words. Change the minimum possible. Ask questions if something is not clear.

## When a sentence is unclear

Stop on that sentence. Ask the user what they mean. Leave the sentence unchanged until they answer.

Clear mistakes (grammar, spelling, agreement, articles, obvious word choice) can be fixed in the same pass. Do not guess a new meaning in order to fix them.

## What to preserve

- The author's voice: first person, direct, conversational, plain words. Informal phrasing that is already correct stays.
- Technical names, links, quotes from other sources, code, and the `date` field.
- Paragraph order and sentence breaks, unless a break is itself the error.
- Portuguese posts. Say the post is in Portuguese and ask before translating or editing it.

The title in the frontmatter is part of the post. Review it with the body.

## How to edit

Fix the broken word or phrase. Do not rewrite a sentence to sound smoother, more formal, or more native.

Prefer:

- agreement, tense, articles, prepositions, spelling, punctuation
- a wrong word replaced by the plain word the author already meant

Leave:

- repeated rhythm, short sentences, spoken openings ("Right now", "Let's take the example")
- opinions and emphasis, including asides in parentheses

## Review format

After reading the whole post, reply with:

### Review

Path, and whether the meaning was clear enough to edit.

### Errors

One block per change:

- **Original:** the exact phrase
- **Issue:** the error in a few plain words
- **Fix:** the replacement phrase

If something is unclear, use this instead of a fix:

- **Unclear:** the exact sentence
- **Question:** what you need to know

### Applied

Say the file was updated. List sentences left unchanged because you asked a question.

## Example

Original: "this doesn't exactly means the team is as faster as the tool."

Fix: "this doesn't exactly mean the team is as fast as the tool."

Not this: "this does not imply that team throughput scales with the tool's delivery capacity."

The second version is correct English and the wrong edit. It replaces the author's words with fancier ones.
