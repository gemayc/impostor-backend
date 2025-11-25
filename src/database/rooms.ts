import express from "express";


//Tipo jugador
export interface Player  {
    id: string;
    name: string;
    role?: "normal" | "impostor";
}
// tipo de sala
export interface Room {
    code: string;
    players: Player[];
    hostId?: string;

}

// "rooms" es nuestra base de datos temporal
export const rooms: Room[] = [];