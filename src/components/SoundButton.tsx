import { useEffect, useRef, useState } from "react";

export function SoundButton() {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = player.current;
    const pause = () => audio?.pause();
    window.addEventListener("pagehide", pause);
    return () => {
      window.removeEventListener("pagehide", pause);
      pause();
    };
  }, []);

  async function toggle() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }
    setFailed(false);
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  return (
    <>
      <button className="sound" type="button" aria-label="Música de fundo" aria-pressed={playing}
        title={playing ? "Pausar a bossa nova" : "Ouvir bossa nova instrumental"} onClick={toggle}>
        {playing ? "Música ligada" : "Música"}
      </button>
      <audio ref={player} src="/audio/luz-na-varanda.mp3" loop preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }} />
      <span className="visually-hidden" role="status">{failed ? "Não foi possível tocar a música. Toque para tentar novamente." : ""}</span>
    </>
  );
}
