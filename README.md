# Boost X Daily, 20 December 2026 edition

Entry repository for `boost-x-daily-20261220-2000` on make.fun.

`POSTS.json` names four quote posts by @mulan2009. Newest first, they
answer the @makefunai posts about SpaceJump, CodeSpring, Tiny Harvest
and Git City. The same account liked each of those posts before quoting
it, and every quote mentions @makefunai and carries one play code issued
for this bounty.

Run it with Node 22, standard library only:

    mkdir -p out
    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

The program checks the shape of the list, then copies `POSTS.json` into
the output folder unchanged. It opens no network connection.
