import * as fs from 'fs';

const pitch = `Name: Lanternwake
Hook: A paper boat delivers seeds to dark canal windows; each lit lantern bends the current and rewrites the next route.
Core loop: In 30 seconds, steer to a dark window, drop a seed to light a lantern, watch the current bend, then steer to the next lantern-lit window for the next seed delivery.
Why replay: Window positions, current strength and seed orders reshuffle each run; a three-delivery chain creates a fresh routing puzzle every time, as each lit lantern permanently alters the current for that run.
`;

fs.writeFileSync('/output/entry.txt', pitch, 'utf-8');