import { Subscriber } from "@/lib/observer/subscriber";
import { calculateAgeRange } from "@/lib/people/age";
import { AgeRange, PeopleState } from "@/lib/people/person";

export class AgeRangeSubscriber implements Subscriber<PeopleState> {
  constructor(private readonly onUpdate: (ageRange: AgeRange) => void) {}

  update(state: PeopleState) {
    this.onUpdate(calculateAgeRange(state.people));
  }
}
