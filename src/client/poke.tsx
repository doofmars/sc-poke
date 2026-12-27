import {
    createCallAction,
    usePush,
    usePermission,
    useStoreSelector,
    useToast,
} from "@sharkord/plugin-sdk/client";
import { memo, useCallback } from "react";
import type { TPlugin, TPoke } from "../types";
import { pokeIcon } from "./poke-icon";

const callAction = createCallAction<TPlugin>();

const PokeButton = memo(({ userId }: { userId: number }) => {
    const canPoke = usePermission("poke");
    const toast = useToast();
    const users = useStoreSelector((state) => state.users);
    const ownUserId = useStoreSelector((state) => state.ownUserId);

    usePush<TPlugin>((poke: TPoke) => {
        const sender = users.find((user) => user.id === poke.fromUserId);
        toast.info(`${sender?.name ?? "Someone"} poked you!`, {
            description: "Poke",
        });
    });

    const onPoke = useCallback(async () => {
        try {
            await callAction("poke", { userId });
            const target = users.find((user) => user.id === userId);
            toast.success(`Poked ${target?.name ?? "user"}`, {
                description: "Your poke was sent.",
            });
        } catch {
            toast.error("Could not send poke");
        }
    }, [toast, userId, users]);

    return (
        userId !== ownUserId && (
            <button
                type="button"
                className="relative inline-flex items-center justify-center transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none shrink-0 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-[''] text-muted-foreground hover:text-foreground"
                onClick={onPoke}
                disabled={!canPoke}
                aria-label="Poke user"
                title="Poke user"
                data-testid="user-popover-poke"
            >
                <img
                    src={pokeIcon}
                    alt=""
                    aria-hidden="true"
                    className="size-4"
                />
            </button>
        )
    );
});

const Poke = PokeButton;

export { Poke, PokeButton };
