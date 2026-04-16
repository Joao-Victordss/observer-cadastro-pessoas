"use client";

import { useEffect, useState } from "react";
import { AgeRangeSubscriber } from "@/lib/observer/age-range-subscriber";
import { PeopleSubject } from "@/lib/observer/people-subject";
import { AgeRange } from "@/lib/people/person";

type AgeSummaryProps = {
  subject: PeopleSubject;
};

const initialRange: AgeRange = {
  minimumAge: null,
  maximumAge: null,
};

export function AgeSummary({ subject }: AgeSummaryProps) {
  const [ageRange, setAgeRange] = useState<AgeRange>(initialRange);

  useEffect(() => {
    const subscriber = new AgeRangeSubscriber(setAgeRange);
    return subject.subscribe(subscriber);
  }, [subject]);

  return (
    <>
      <h3>Faixa de idade</h3>
      <div className="summary-grid">
        <div className="summary-card">
          Menor idade
          <strong>
            {ageRange.minimumAge === null ? "-" : `${ageRange.minimumAge} anos`}
          </strong>
        </div>

        <div className="summary-card">
          Maior idade
          <strong>
            {ageRange.maximumAge === null ? "-" : `${ageRange.maximumAge} anos`}
          </strong>
        </div>
      </div>
    </>
  );
}
