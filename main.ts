// SPDX-License-Identifier: MIT
// A Poem for the Last Message You Never Sent
// make.fun competition: u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// Writes ONE original poem (authored in this session) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// No network, no extra files. Deterministic: the same poem every run.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-1000 characters.
// This poem is 836 characters (see the check below), safely inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `It lives in my drafts, that message —
typed at 2 a.m., when the house was dark
and my thumb knew the words by heart.

I miss you. I'm sorry. I was wrong.
Three sentences, small as seeds,
and I couldn't plant a single one.

The cursor blinked. I read it twice,
deleted I'm sorry first, because sorry
sounded like a door closing. Then I miss you,
because missing you sounded like a hand
reaching through a wall that wasn't there.

All night the blue bubble waited,
a held breath in a glass throat,
while the screen went dim, and dimmer,
and the words went back to being
mine alone.

Somewhere you slept, unknowing,
while my unsent sentence kept its vigil —
a letter with no stamp, no address,
folded small enough to fit
inside the space between us,
where it still sits, patient as dust,
waiting for a courage I keep
promising it tomorrow.`;

// Gate guard: the poem must be 1-1000 characters of non-whitespace text.
if (POEM.length < 1 || POEM.length > 1000 || POEM.trim().length === 0) {
  throw new Error(`Poem is ${POEM.length} characters; gate requires 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
