import { Header } from "./components/Header";
import styles from "./app.module.css";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";

export default function App() {
  function handleRestartGame() {
    alert("Reiniciar Jogo!");
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={5} max={10} onRestart={handleRestartGame} />
        <Tip tip="Linguagem de programaçao dinâmica!" />
        <Letter value="R" />
        <Letter value="" />
        <Letter value="A" />
        <Letter value="C" />
        <Letter value="T" />
      </main>
    </div>
  );
}
