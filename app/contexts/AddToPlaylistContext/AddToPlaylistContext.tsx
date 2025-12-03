import { createContext } from "react";

export const AddToPlaylistContext = createContext<(idVideo: number) => void>(() => {});