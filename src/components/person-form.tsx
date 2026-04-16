"use client";

import { FormEvent, useState } from "react";
import { PeopleSubject } from "@/lib/observer/people-subject";

type PersonFormProps = {
  subject: PeopleSubject;
};

const initialFormState = {
  name: "",
  email: "",
  birthDate: "",
};

export function PersonForm({ subject }: PersonFormProps) {
  const [formData, setFormData] = useState(initialFormState);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    subject.addPerson(formData);
    setFormData(initialFormState);
  };

  return (
    <>
      <h2>Cadastro</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={(event) =>
              setFormData((current) => ({ ...current, name: event.target.value }))
            }
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(event) =>
              setFormData((current) => ({ ...current, email: event.target.value }))
            }
            required
          />
        </div>

        <div className="field">
          <label htmlFor="birthDate">Data de nascimento</label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            value={formData.birthDate}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                birthDate: event.target.value,
              }))
            }
            required
          />
        </div>

        <button className="button" type="submit">
          Cadastrar pessoa
        </button>
      </form>

      <p className="note">
        Cada cadastro altera o estado do subject e dispara a notifica&ccedil;&atilde;o
        para os subscribers.
      </p>
    </>
  );
}
