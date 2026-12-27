type TPoke = {
    fromUserId: number;
    toUserId: number;
};

/**
 * Declares the contract between your plugin and Sharkord. Use this to have some type safety when calling actions, commands and receiving pushes.
 */
type TPlugin = {
    actions: { poke: { payload: { userId: number }; response: TPoke } };
    push: TPoke;
};

export type { TPoke, TPlugin };
