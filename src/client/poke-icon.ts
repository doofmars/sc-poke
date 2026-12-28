import pokeSvg from "../../poke.svg" with { type: "text" };
// Bridge to serve the app icon as image object
const pokeIcon = `data:image/svg+xml,${encodeURIComponent(pokeSvg)}`;

export { pokeIcon };
