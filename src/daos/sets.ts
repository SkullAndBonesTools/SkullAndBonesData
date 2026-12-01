import setsData from '../../data/sets.json';
import { SetType } from '../types/SetProperties';
import { Cosmetic, Cosmetics } from './cosmetics';

type RawSet = {
    id: string;
    type: SetType;
    inofficial?: boolean;
    linked?: string[];
};

const typedSetsData = setsData as Record<string, RawSet>;

export class Set {
    constructor(
        public readonly id: string,
        public readonly dataType: "set",
        public readonly type: SetType,
        public readonly inofficial: boolean,
        /**
        * Linked cosmetics or sets that are associated with this set.
        */
        public readonly linked?: Array<Cosmetic | Set>
    ) {}

    public static loadSets(): Record<string, Set> {
        const sets: Record<string, Set> = {};
        for (const [key, value] of Object.entries(typedSetsData)) {
            const linked = value.linked?.flatMap((linkedItem: string) => {
                if (linkedItem as keyof typeof Sets) {
                    return Sets[linkedItem as keyof typeof Sets];
                }
                if (linkedItem as keyof typeof Cosmetics) {
                    return Cosmetics[linkedItem as keyof typeof Cosmetics];
                }
                return [];
            });
            sets[key] = new Set(
                value.id,
                "set",
                value.type as SetType,
                value.inofficial ?? false,
                linked ?? undefined
            );
        }
        return sets;
    }
}

type Sets = {
    [K in keyof typeof setsData]: Set;
};

export const Sets = Set.loadSets() as Sets;