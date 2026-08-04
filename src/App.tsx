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
  const [attempts, setAttempts] = useState(0);
  const [letter, setLetter] = useState("");
  const [letterUsed, setLetterUsed] = useState<LetterUsedProps[]>([]);
  const [challange, setChallenge] = useState<Challenge | null>(null);

  function handleRestartGame() {
    alert("Reiniciar Jogo!");
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];

    setChallenge(randomWord);

    setAttempts(0);
    setLetter("");
  }

  useEffect(() => {
    startGame();
  }, []);

  if (!challange) {
    return;
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={handleRestartGame} />

        <Tip tip="Linguagem de programaçao dinâmica!" />

        <div className={styles.word}>
          {challange.word.split("").map(() => (
            <Letter value="" />
          ))}
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input autoFocus max={1} placeholder="?" />
          <Button title="Confirmar" />
        </div>

        <LettersUsed data={letterUsed} />
      </main>
    </div>
  );
}
