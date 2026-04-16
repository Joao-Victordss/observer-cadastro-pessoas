"use client";

import { useEffect, useState } from "react";
import { ListSubscriber } from "@/lib/observer/list-subscriber";
import { PeopleSubject } from "@/lib/observer/people-subject";
import { Person } from "@/lib/people/person";

type PersonListProps = {
  subject: PeopleSubject;
};

export function PersonList({ subject }: PersonListProps) {
  const [people, setPeople] = useState<Person[]>(() => subject.getState().people);

  useEffect(() => {
    const subscriber = new ListSubscriber(setPeople);
    return subject.subscribe(subscriber);
  }, [subject]);

  return (
    <>
      <h3>Pessoas cadastradas</h3>

      {people.length === 0 ? (
        <p className="empty">Nenhuma pessoa cadastrada.</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Idade</th>
              </tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person.id}>
                  <td>{person.name}</td>
                  <td>{person.email}</td>
                  <td>{person.age} anos</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
