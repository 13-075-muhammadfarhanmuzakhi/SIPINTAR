import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function GameView() {
  const {
    gameActive,
    setGameActive,
    gameTargetData,
    setGameTargetData,
    gameGuessedLetters,
    setGameGuessedLetters,
    gameMistakes,
    setGameMistakes,
    gameIsWon,
    setGameIsWon,
    REPOSITORY_KATA,
    setUserProfile,
  } = useContext(AppContext);
  const alphabetArray = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const isGameOver = gameMistakes >= 6;

  const initGameSession = () => {
    const randomIndex = Math.floor(Math.random() * REPOSITORY_KATA.length);
    setGameTargetData(REPOSITORY_KATA[randomIndex]);
    setGameGuessedLetters([]);
    setGameMistakes(0);
    setGameIsWon(false);
    setGameActive(true);
  };

  const handleCharSelection = (char) => {
    if (gameGuessedLetters.includes(char) || gameMistakes >= 6 || gameIsWon)
      return;

    const nextGuesses = [...gameGuessedLetters, char];
    setGameGuessedLetters(nextGuesses);

    if (!gameTargetData.word.includes(char)) {
      setGameMistakes((prev) => prev + 1);
    } else {
      const checkWinState = gameTargetData.word
        .split("")
        .every((letter) => nextGuesses.includes(letter));
      if (checkWinState) {
        setGameIsWon(true);
        setUserProfile((prev) => {
          const nextExp = prev.exp + 35;
          return {
            ...prev,
            totalScore: prev.totalScore + 40,
            gameCompleted: prev.gameCompleted + 1,
            level: prev.level + Math.floor(nextExp / 100),
            exp: nextExp % 100,
          };
        });
      }
    }
  };

  if (!gameActive) {
    return (
      <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-xs text-center max-w-lg mx-auto animate-fade-in my-12">
        <div className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 animate-spin">
          🧩
        </div>
        <h3 className="text-sm font-black text-orange-600 uppercase tracking-wider">
          LABORATORIUM DETEKTIF KOSAKATA IT
        </h3>
        <p className="text-xs text-slate-400 font-medium mt-2 mb-6 leading-relaxed">
          Pertajam ingatan Anda tentang terminologi arsitektur sistem informasi,
          rekayasa perangkat lunak, dan framework modern. Dekripsi teka-teki
          susunan huruf misteri berdasarkan induksi petunjuk logika deskriptif!
        </p>
        <button
          onClick={() => {
            // Kita bypass trigger dari DOM element agar sinkronisasi context terpancing
            const btn = document.getElementById("hidden-game-starter");
            if (btn) btn.click();
          }}
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-black text-xs rounded-xl shadow-md tracking-wider transition-all active:scale-95"
        >
          MULAI INVESTIGASI KATA 🕹️
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-lg mx-auto text-center animate-fade-in my-6">
      <div className="flex justify-between items-center border-b pb-3 mb-4">
        <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">
          MINI GAME INTERAKTIF
        </span>
        <button
          onClick={() => setGameActive(false)}
          className="text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase"
        >
          ✕ Keluar Modul
        </button>
      </div>

      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">
        Sinopsis Induksi Clue Petunjuk:
      </span>
      <p className="text-xs font-bold text-orange-900 bg-orange-50/60 p-4 rounded-xl border border-orange-100 leading-relaxed text-left">
        {gameTargetData.clue}
      </p>

      {/* HEALTH / LIFE INDICATION BAR */}
      <div className="my-5 p-2 bg-slate-50 border rounded-xl flex items-center justify-center gap-2">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
          Stamina Detektif:
        </span>
        <span className="text-base tracking-widest animate-pulse">
          {"❤️".repeat(6 - gameMistakes)}
          {"🖤".repeat(gameMistakes)}
        </span>
      </div>

      {/* CRYPTO LETTERS COMPONENT VIEW */}
      <div className="flex justify-center gap-2 my-8 flex-wrap">
        {gameTargetData.word.split("").map((letter, index) => {
          const isRevealed = gameGuessedLetters.includes(letter) || isGameOver;
          return (
            <div
              key={index}
              className={`w-10 h-14 text-xl font-mono font-black border-b-4 flex items-center justify-center rounded-t-xl shadow-inner transition-all duration-300 ${
                isGameOver && !gameGuessedLetters.includes(letter)
                  ? "border-red-500 text-red-500 bg-red-50 animate-bounce"
                  : "border-indigo-600 text-slate-800 bg-slate-50/50"
              }`}
            >
              {isRevealed ? letter : "_"}
            </div>
          );
        })}
      </div>

      {/* COMPONENT BOX: WIN MODAL DISPATCHER */}
      {gameIsWon && (
        <div className="p-4 bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-xl mb-6 animate-scale-up">
          <h4 className="text-emerald-700 font-black text-xs uppercase tracking-wide">
            🎉 INTEGRASI VALID! DEKRIPSI AMAN KATA AKURAT
          </h4>
          <p className="text-[10px] text-emerald-600 font-medium mt-1">
            Sistem berhasil mendistribusikan reward +40 Pts Poin dan +35 EXP ke
            database dompet digital Anda.
          </p>
          <button
            onClick={initGameSession}
            className="mt-3 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] rounded-lg shadow-md transition-all active:scale-95"
          >
            PECAHKAN KATA BARU BERIKUTNYA
          </button>
        </div>
      )}

      {/* COMPONENT BOX: LOSE MODAL DISPATCHER */}
      {isGameOver && (
        <div className="p-4 bg-red-50 border-2 border-dashed border-red-300 rounded-xl mb-6 animate-scale-up">
          <h4 className="text-red-700 font-black text-xs uppercase tracking-wide">
            😢 INVESTIGASI GAGAL! ALUR LOGIKA TERPUTUS
          </h4>
          <p className="text-[10px] text-red-600 font-medium mt-0.5">
            Misteri Kata Kunci:{" "}
            <b className="font-mono text-xs text-red-700 underline">
              {gameTargetData.word}
            </b>
          </p>
          <button
            onClick={initGameSession}
            className="mt-3 px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-black text-[10px] rounded-lg shadow-md transition-all active:scale-95"
          >
            ULANGI PENYELIDIKAN ULANG
          </button>
        </div>
      )}

      {/* INTERACTIVE DIGITAL VIRTUAL KEYPAD */}
      {!gameIsWon && !isGameOver && (
        <div className="grid grid-cols-7 gap-1.5 p-4 bg-slate-50 rounded-2xl border border-slate-200 shadow-inner">
          {alphabetArray.map((letter) => {
            const hasBeenUsed = gameGuessedLetters.includes(letter);
            return (
              <button
                key={letter}
                disabled={hasBeenUsed}
                onClick={() => handleCharSelection(letter)}
                className={`h-10 text-xs font-black font-mono rounded-xl border flex items-center justify-center transition-all ${
                  hasBeenUsed
                    ? "bg-slate-200 text-slate-400 border-transparent cursor-not-allowed shadow-none"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-105 active:scale-95 shadow-xs"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
