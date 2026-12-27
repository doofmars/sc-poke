import {
    createCallAction,
    usePush,
    usePermission,
    useStoreSelector,
    useToast,
} from "@sharkord/plugin-sdk/client";
import { memo, useCallback, type CSSProperties } from "react";
import type { TPlugin, TPoke } from "../types";

const callAction = createCallAction<TPlugin>();

const buttonStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "6px 14px",
    borderRadius: "var(--radius)",
    background: "var(--primary)",
    color: "var(--primary-foreground)",
    cursor: "pointer",
};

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
        <button
            type="button"
            style={buttonStyle}
            onClick={onPoke}
            disabled={!canPoke || userId === ownUserId}
            aria-label="Poke user"
        >
            Poke
        </button>
    );
});

const Poke = PokeButton;

export { Poke, PokeButton };
