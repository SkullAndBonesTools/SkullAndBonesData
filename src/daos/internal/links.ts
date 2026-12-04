import { LinkTargets, Links } from '../../generated/links';
import { Cosmetic, Cosmetics } from './cosmetics';
import { Set, Sets } from './sets';

// Populates `linked` on cosmetics and sets after both are fully loaded.
// Imported by the public `daos/cosmetics` and `daos/sets` modules, so links exist regardless of the import path.
const cosmetics: Record<string, Cosmetic> = Cosmetics;
const sets: Record<string, Set> = Sets;

// IDs were validated when the manifest was generated, so they are resolved without further checks.
function resolve(targets: LinkTargets): Array<Cosmetic | Set> {
    const linked: Array<Cosmetic | Set> = [];
    for (const id of targets.cosmetics ?? []) linked.push(cosmetics[id]);
    for (const id of targets.sets ?? []) linked.push(sets[id]);
    return linked;
}

for (const [id, targets] of Object.entries(Links.cosmetics)) cosmetics[id].linked = resolve(targets);
for (const [id, targets] of Object.entries(Links.sets)) sets[id].linked = resolve(targets);
