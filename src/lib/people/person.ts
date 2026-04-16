export type PersonFormData = {
  name: string;
  email: string;
  birthDate: string;
};

export type Person = PersonFormData & {
  id: string;
  age: number;
};

export type PeopleState = {
  people: Person[];
};

export type AgeRange = {
  minimumAge: number | null;
  maximumAge: number | null;
};
