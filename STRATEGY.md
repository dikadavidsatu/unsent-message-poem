# Strategy — A Poem for the Last Message You Never Sent

## The brief

One original poem, 1–1000 characters, written to `/output/entry.txt`.
Winner takes all, so the poem has to be the one a judge remembers after
reading a hundred others — not the most ornate, the most *felt*.

## The angle

Almost everyone has a message sitting in drafts: typed, read twice,
deleted word by word, never sent. The poem stays inside that one moment
instead of telling a whole love story:

- **Open in the drafts folder, at 2 a.m.** — a setting the reader has
  physically been in, thumb hovering over a dark screen.
- **The three sentences as the spine.** "I miss you. I'm sorry. I was
  wrong." — then each one is deleted for a reason that reveals more than
  the sentence did: sorry sounds like a door closing, missing sounds like
  a hand reaching through a wall that isn't there.
- **End on the vigil, not the reunion.** The message is never sent and
  nobody is rescued. The unsent sentence "keeps its vigil", folded small
  enough to fit in the space between two people — the poem trusts the
  ache instead of resolving it.

## Craft choices

- Plain diction over imagery fireworks: the subject is embarrassment and
  restraint, so the language stays quiet and lets the deletions do the
  dramatic work.
- Short lines and stanza breaks that mirror the typing-and-deleting
  rhythm — each stanza is roughly one pass over the message.
- 836 characters: long enough for a full arc (draft → deletions → vigil),
  short enough that every line earns its place under the 1000-character
  gate.

## Delivery

`main.ts` holds the poem as a single constant and writes it, unchanged,
to the output file. No input, no clock, no randomness — the same poem on
every run, verified byte-identical across repeated runs.
