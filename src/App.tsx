import { Header } from "./components/Header";
import styles from "./app.module.css";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed, type LetterUsedProps } from "./components/LettersUsed";
import { useEffect, useState } from "react";
import { WORDS, type Challenge } from "./utils/words";

export default function App() {
  const [score, setScore] = useState(0);
  const [letter, setLetter] = useState("");
  const [letterUsed, setLetterUsed] = useState<LetterUsedProps[]>([]);
  const [challange, setChallenge] = useState<Challenge | null>(null);

  const ATTEMPTS_MARGIN = 5;

  function handleRestartGame() {
    const isConfirmed = window.confirm(
      "Você tem certeza que deseja continuar?",
    );

    if (isConfirmed) {
      startGame();
    }
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];

    setChallenge(randomWord);

    setScore(0);
    setLetter("");
    setLetterUsed([]);
  }

  function endGame(message: string) {
    alert(message);
    startGame();
  }

  function handleConfirm() {
    if (!challange) {
      return;
    }

    if (!letter.trim()) {
      return alert("Digite uma letra!");
    }

    const value = letter.toUpperCase();
    const exists = letterUsed.find(
      (used) => used.value.toUpperCase() === value,
    );

    if (exists) {
      setLetter("");
      return alert("Você já ultilizou a letra! " + value);
    }

    const hits = challange.word
      .toUpperCase()
      .split("")
      .filter((char) => char === value).length;

    const correct = hits > 0;
    const currentScore = score + hits;

    setLetterUsed((prevState) => [...prevState, { value, correct }]);
    setScore(currentScore);
    setLetter("");
  }

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (!challange) {
      return;
    }

    setTimeout(() => {
      if (score === challange.word.length) {
        return endGame("Parabens você descobriu a palavra!");
      }

      const attemptLimite = challange.word.length + ATTEMPTS_MARGIN;
      if (letterUsed.length === attemptLimite) {
        return endGame("Que pena, você usou todas as tentativas!");
      }
    }, 200);
  }, [score, letterUsed.length]);

  if (!challange) {
    return;
  }

  return (
    <div className={styles.container}>
      <main>
        <Header
          current={letterUsed.length}
          max={challange.word.length + ATTEMPTS_MARGIN}
          onRestart={handleRestartGame}
        />

        <Tip tip={challange.tip} />

        <div className={styles.word}>
          {challange.word.split("").map((letter, index) => {
            const lettersUsed = letterUsed.find(
              (used) => used.value.toUpperCase() === letter.toUpperCase(),
            );
            return (
              <Letter
                key={index}
                value={lettersUsed?.value}
                color={lettersUsed?.correct ? "correct" : "default"}
              />
            );
          })}
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input
            autoFocus
            max={1}
            placeholder="?"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
          />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>

        <LettersUsed data={letterUsed} />
      </main>
    </div>
  );
}
