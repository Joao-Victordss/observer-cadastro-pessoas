import { Subject } from "@/lib/observer/subject";
import { calculateAge } from "@/lib/people/age";
import { Person, PersonFormData, PeopleState } from "@/lib/people/person";

export class PeopleSubject extends Subject<PeopleState> {
  private state: PeopleState = {
    people: [],
  };

  addPerson(data: PersonFormData) {
    const person: Person = {
      id: crypto.randomUUID(),
      name: data.name.trim(),
      email: data.email.trim(),
      birthDate: data.birthDate,
      age: calculateAge(data.birthDate),
    };

    this.state = {
      people: [...this.state.people, person],
    };

    this.notifySubscribers();
  }

  getState() {
    return this.state;
  }
}
