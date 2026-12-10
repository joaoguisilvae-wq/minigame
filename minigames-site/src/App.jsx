import NavBar from "./components/NavBar";
import Body from "./components/Body";
import Footer from "./components/Footer";
import { useState } from "react";
import SecretDialog from "./components/SecretDialog";
import LightsPuzzle from "./components/LightsPuzzle";
import Memories from "./components/Memories";
import useSavedState from "./hooks/useSavedState";

function lightNeighbors(previous, index, size) {
  const next = [...previous];
  const row = Math.floor(index / size);
  const column = index % size;
  for (const [rowOffset, columnOffset] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]) {
    const neighborRow = row + rowOffset;
    const neighborColumn = column + columnOffset;
    if (
      neighborRow >= 0 &&
      neighborRow < size &&
      neighborColumn >= 0 &&
      neighborColumn < size
    ) {
      const neighborIndex = neighborRow * size + neighborColumn;
      next[neighborIndex] = !next[neighborIndex];
    }
  }
  return next;
}

function App() {
  const [loggedIn, setLoggedIn] = useSavedState(
    "logged-in",
    false,
    (value) => typeof value === "boolean",
  );
  const [puzzleOpen, setPuzzleOpen] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [memoriesUnlocked, setMemoriesUnlocked] = useSavedState(
    "memories-unlocked",
    false,
    (value) => typeof value === "boolean",
  );
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  if (loggedIn && puzzleOpen)
    return (
      <LightsPuzzle
        onBack={() => setPuzzleOpen(false)}
        updateBoard={lightNeighbors}
      />
    );
  if (loggedIn && memoriesUnlocked && memoriesOpen)
    return <Memories onBack={() => setMemoriesOpen(false)} />;
  return (
    <>
      <NavBar
        loggedIn={loggedIn}
        memoriesUnlocked={loggedIn && memoriesUnlocked}
        onOpenMemories={() => setMemoriesOpen(true)}
        onLogin={() => setLoggedIn(true)}
        onLogout={() => {
          setLoggedIn(false);
          setPuzzleOpen(false);
          setSecretOpen(false);
          setMemoriesOpen(false);
        }}
      />
      <Body />
      <Footer />
      {loggedIn && (
        <>
          <button
            type="button"
            onClick={() => setPuzzleOpen(true)}
            aria-label="Abrir desafio secreto"
            className="fixed left-0 top-1/2 z-40 flex h-14 w-11 -translate-y-1/2 items-center justify-center text-xl text-paper/25 transition-opacity hover:text-paper focus-visible:text-paper"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setSecretOpen(true)}
            aria-label="Abrir segredo"
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 bg-night/80 text-paper/60 shadow-lg hover:text-paper"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-current"
            />
          </button>
          {secretOpen && (
            <SecretDialog
              onClose={() => setSecretOpen(false)}
              onSubmit={(password) => {
                if (password.replace(/\s/g, "").toLowerCase() !== "youremember?")
                  return "Senha incorreta. Tente novamente.";
                setMemoriesUnlocked(true);
                setSecretOpen(false);
                return "";
              }}
            />
          )}
        </>
      )}
    </>
  );
}

export default App;
