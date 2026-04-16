import { AgeRange, Person } from "@/lib/people/person";

export function calculateAge(birthDate: string, today = new Date()) {
  const birth = new Date(`${birthDate}T00:00:00`);
  let age = today.getFullYear() - birth.getFullYear();

  const hasNotHadBirthdayYet =
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());

  if (hasNotHadBirthdayYet) {
    age -= 1;
  }

  return age;
}

export function calculateAgeRange(people: Person[]): AgeRange {
  if (people.length === 0) {
    return {
      minimumAge: null,
      maximumAge: null,
    };
  }

  const ages = people.map((person) => person.age);

  return {
    minimumAge: Math.min(...ages),
    maximumAge: Math.max(...ages),
  };
}
