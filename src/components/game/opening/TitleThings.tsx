import type { Scattered } from '@/content/game/opening';
import { sprites } from '@/content/game/sprites';
import { spreadWhole } from './spread';
import { Toy } from './Toy';

interface Size {
  width: number;
  height: number;
}

interface TitleThingsProps {
  things: Scattered[];
  /** The stage and the box it is in, both in scene units. */
  stage: Size;
  room: Size;
  /** They are there already, from the screen before, and do not pop in. */
  still?: boolean;
}

/** The things of the title page, spread out to the edges of the box the stage is in. */
export function TitleThings({ things, stage, room, still }: TitleThingsProps) {
  return things.map(({ sprite, x, y, turn }, index) => {
    const { width, height, originX, originY } = sprites[sprite];
    return (
      <Toy
        key={`${sprite} ${x} ${y}`}
        sprite={sprite}
        x={spreadWhole(x, width * originX, width * (1 - originX), stage.width, room.width)}
        y={spreadWhole(y, height * originY, height * (1 - originY), stage.height, room.height)}
        turn={turn}
        order={index}
        still={still}
      />
    );
  });
}
