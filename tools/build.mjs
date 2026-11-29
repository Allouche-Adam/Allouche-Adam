// npm run build  ->  every scene in assets/ (each world: header, 2 dividers, footer)
import { save } from "./lib.mjs";
import * as ocean from "./worlds/ocean.mjs";
import * as spirit from "./worlds/spirit.mjs";
import * as meadow from "./worlds/meadow.mjs";
import * as midnight from "./worlds/midnight.mjs";
import * as ninth from "./worlds/ninth.mjs";

const scenes = {
  ocean: { header: ocean.header(), div1: ocean.wave(), div2: ocean.jellies(), footer: ocean.footer() },
  spirit: { header: spirit.header(), div1: spirit.header({ withName: false }), div2: spirit.constellation(), footer: spirit.footer() },
  meadow: { header: meadow.header(), div1: meadow.butterflies(), div2: meadow.sunflowers(), footer: meadow.footer() },
  midnight: { header: midnight.header(), div1: midnight.header({ withName: false }), div2: midnight.train(), footer: midnight.footer() },
  ninth: { header: ninth.header(), footer: ninth.footer(),
    "title-built": ninth.title("WHAT I'VE BUILT"), "title-stack": ninth.title("WHAT I USE"), "title-now": ninth.title("RIGHT NOW") },
};
for (const [world, parts] of Object.entries(scenes)) {
  console.log(world);
  for (const [part, svg] of Object.entries(parts)) save(`${world}-${part}.svg`, svg);
}
