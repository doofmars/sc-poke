import {
    type PluginContext,
    type TUpgradeInfo,
    type UnloadPluginContext,
    type UpgradePluginContext,
} from "@sharkord/plugin-sdk";
import type { TPoke, TPlugin } from "../types";

const onLoad = async (ctx: PluginContext<TPlugin>) => {
    ctx.logger.log("Poke plugin loaded");

    ctx.ui.enable();

    ctx.permissions.register([
        { key: "poke", name: "Poke users", defaultAccess: "everyone" },
    ]);

    ctx.actions.register({
        requiresPermission: "poke",
        name: "poke",
        validate: (payload: unknown) => {
            if (
                typeof payload !== "object" ||
                payload === null ||
                typeof (payload as { userId?: unknown }).userId !== "number"
            ) {
                throw new Error("A valid user id is required.");
            }

            const userId = (payload as { userId: number }).userId;
            if (!Number.isInteger(userId) || userId < 1) {
                throw new Error("A valid user id is required.");
            }

            return { userId };
        },
        executes: async (invoker, payload): Promise<TPoke> => {
            if (payload.userId === invoker.userId) {
                throw new Error("You cannot poke yourself.");
            }

            const recipient = await ctx.users.get(payload.userId);
            if (!recipient) {
                throw new Error("The user you tried to poke could not be found.");
            }

            const poke: TPoke = {
                fromUserId: invoker.userId,
                toUserId: payload.userId,
            };

            ctx.push.toUser(payload.userId, poke);

            await ctx.notifications.send(payload.userId, {
                title: "Poke",
                body: "You were poked!",
            });

            return poke;
        },
    });
};

const onUnload = (ctx: UnloadPluginContext) => {
    ctx.logger.log("Poke plugin unloaded");
};

const onUpgrade = (ctx: UpgradePluginContext, info: TUpgradeInfo) => {
    ctx.logger.log(`Upgraded from ${info.previousVersion} to ${info.version}`);
};

export { onLoad, onUnload, onUpgrade };
