"use client";

import { useRef } from "react";
import { AgeSummary } from "@/components/age-summary";
import { PersonForm } from "@/components/person-form";
import { PersonList } from "@/components/person-list";
import { PeopleSubject } from "@/lib/observer/people-subject";

export function PeopleObserverScreen() {
  const subjectRef = useRef<PeopleSubject | null>(null);

  if (!subjectRef.current) {
    subjectRef.current = new PeopleSubject();
  }

  return (
    <main className="page">
      <section className="hero">
        <h1>Cadastro de Pessoas com Observer</h1>
        <p>
          O formul&aacute;rio adiciona pessoas ao subject. A lista de pessoas e o
          resumo de menor e maior idade s&atilde;o subscribers que recebem a
          notifica&ccedil;&atilde;o e atualizam a interface automaticamente.
        </p>
      </section>

      <section className="grid">
        <article className="panel">
          <PersonForm subject={subjectRef.current} />
        </article>

        <div className="stack">
          <article className="panel">
            <AgeSummary subject={subjectRef.current} />
          </article>

          <article className="panel">
            <PersonList subject={subjectRef.current} />
          </article>
        </div>
      </section>
    </main>
  );
}
