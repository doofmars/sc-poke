import type { TPluginComponentsMapBySlotId } from "@sharkord/plugin-sdk/client";
import { PokeButton } from "./poke.tsx";
import { PluginSlot } from "@sharkord/plugin-sdk";

/**
 * Where your components render. A slot takes a list, so one plugin can put
 * several components in the same place. You cannot control the order, other plugins may render before or after you.
 */
const components: TPluginComponentsMapBySlotId = {
    [PluginSlot.USER_POPOVER]: [PokeButton],
};

export { components };
