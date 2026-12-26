/// <reference types="vite/client" />
import pageTurn from "./sounds/page-turn.mp3?inline";
import highlight from "./sounds/highlight.mp3?inline";
import underline from "./sounds/underline.mp3?inline";

const sources = { pageTurn, highlight, underline };
type Cue = keyof typeof sources;
const players = new Map<Cue, HTMLAudioElement>();
let current: HTMLAudioElement | undefined;

export function stopSound() {
  current?.pause();
  current = undefined;
}

export function playSound(cue: Cue) {
  stopSound();
  let player = players.get(cue);
  if (!player) {
    player = new Audio(sources[cue]);
    players.set(cue, player);
  }
  current = player;
  player.currentTime = 0;
  // Reading still works when the browser restricts media playback.
  void player.play()?.catch(() => {});
}
