import { AgeRangeSubscriber } from "@/lib/observer/age-range-subscriber";
import { ListSubscriber } from "@/lib/observer/list-subscriber";
import { PeopleSubject } from "@/lib/observer/people-subject";
import { calculateAge } from "@/lib/people/age";
import { AgeRange, Person } from "@/lib/people/person";

describe("PeopleSubject", () => {
  it("notifies subscribers when a new person is added", () => {
    const subject = new PeopleSubject();
    let listedPeople: Person[] = [];
    let ageRange: AgeRange = { minimumAge: null, maximumAge: null };

    subject.subscribe(new ListSubscriber((people) => (listedPeople = people)));
    subject.subscribe(new AgeRangeSubscriber((range) => (ageRange = range)));

    subject.addPerson({
      name: "Ana Silva",
      email: "ana@example.com",
      birthDate: "2000-01-01",
    });

    subject.addPerson({
      name: "Bruno Souza",
      email: "bruno@example.com",
      birthDate: "1990-06-15",
    });

    expect(listedPeople).toHaveLength(2);
    expect(listedPeople[0]).toMatchObject({
      name: "Ana Silva",
      email: "ana@example.com",
      age: calculateAge("2000-01-01"),
    });
    expect(ageRange).toEqual({
      minimumAge: calculateAge("2000-01-01"),
      maximumAge: calculateAge("1990-06-15"),
    });
  });

  it("stops notifying a subscriber after unsubscribe", () => {
    const subject = new PeopleSubject();
    const onUpdate = vi.fn();
    const unsubscribe = subject.subscribe(new ListSubscriber(onUpdate));

    unsubscribe();

    subject.addPerson({
      name: "Carla",
      email: "carla@example.com",
      birthDate: "1998-04-02",
    });

    expect(onUpdate).toHaveBeenCalledTimes(1);
  });
});
