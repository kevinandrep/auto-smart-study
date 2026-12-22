"use client";

import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./exercise-card.module.css";

type ExerciseCardProps = {
  number: number;
  question: ReactNode;
  hint: ReactNode;
  solution: ReactNode;
  options: readonly { value: string; label: string }[];
};

export function ExerciseCard({ number, question, hint, solution, options }: ExerciseCardProps) {
  const id = useId();
  const [answer, setAnswer] = useState("");
  const [choice, setChoice] = useState("");
  const [attempt, setAttempt] = useState(0);
  const answerRef = useRef<HTMLTextAreaElement>(null);
  const firstOptionRef = useRef<HTMLInputElement>(null);

  function retry() {
    setAnswer("");
    setChoice("");
    setAttempt((current) => current + 1);
    (options.length ? firstOptionRef.current : answerRef.current)?.focus();
  }

  return (
    <article className={styles.card} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className={styles.title}>Ejercicio {number}</h3>
      <div id={`${id}-question`}>{question}</div>

      {options.length > 0 ? (
        <fieldset className={styles.choices} aria-describedby={`${id}-question`}>
          <legend>Elige una respuesta</legend>
          {options.map((option, index) => (
            <label key={option.value} className={styles.option}>
              <input
                ref={index === 0 ? firstOptionRef : undefined}
                type="radio"
                name={`${id}-choice`}
                value={option.value}
                checked={choice === option.value}
                onChange={() => setChoice(option.value)}
              />
              <span>{option.value}. {option.label}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      <label htmlFor={`${id}-answer`} className={styles.answerLabel}>
        {options.length ? "Explica tu elección" : "Tu respuesta"}
      </label>
      <textarea
        ref={answerRef}
        id={`${id}-answer`}
        aria-describedby={`${id}-question`}
        className={styles.answer}
        rows={3}
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />

      <div className={styles.help}>
        <details>
          <summary>Ver pista</summary>
          <div className={styles.reveal}>{hint}</div>
        </details>
        <details>
          <summary>Ver solución</summary>
          <div className={styles.reveal}>
            {solution}
            <p className={styles.compare}>Compara los pasos con tu respuesta y vuelve a intentarlo cuando quieras.</p>
          </div>
        </details>
      </div>
      <button type="button" onClick={retry} className={styles.retry}>Volver a intentar</button>
      <p role="status" className={styles.status}>
        <span key={attempt}>{attempt > 0 ? "Tu respuesta se ha limpiado. Puedes intentarlo de nuevo." : ""}</span>
      </p>
    </article>
  );
}
