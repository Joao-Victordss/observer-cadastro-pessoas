import { Subscriber } from "@/lib/observer/subscriber";
import { PeopleState, Person } from "@/lib/people/person";

export class ListSubscriber implements Subscriber<PeopleState> {
  constructor(private readonly onUpdate: (people: Person[]) => void) {}

  update(state: PeopleState) {
    this.onUpdate(state.people);
  }
}
