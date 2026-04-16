import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PeopleObserverScreen } from "@/components/people-observer-screen";
import { calculateAge } from "@/lib/people/age";

describe("PeopleObserverScreen", () => {
  it("updates the list and the age summary when a person is registered", async () => {
    const user = userEvent.setup();

    render(<PeopleObserverScreen />);

    await user.type(screen.getByLabelText("Nome"), "Ana Silva");
    await user.type(screen.getByLabelText("E-mail"), "ana@example.com");
    await user.type(screen.getByLabelText("Data de nascimento"), "2000-01-01");
    await user.click(screen.getByRole("button", { name: "Cadastrar pessoa" }));

    const age = calculateAge("2000-01-01");

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByText("ana@example.com")).toBeInTheDocument();
    expect(screen.getAllByText(`${age} anos`)).toHaveLength(3);
  });

  it("keeps minimum and maximum ages in sync with the state", async () => {
    const user = userEvent.setup();

    render(<PeopleObserverScreen />);

    await user.type(screen.getByLabelText("Nome"), "Ana Silva");
    await user.type(screen.getByLabelText("E-mail"), "ana@example.com");
    await user.type(screen.getByLabelText("Data de nascimento"), "2000-01-01");
    await user.click(screen.getByRole("button", { name: "Cadastrar pessoa" }));

    await user.type(screen.getByLabelText("Nome"), "Paulo Costa");
    await user.type(screen.getByLabelText("E-mail"), "paulo@example.com");
    await user.type(screen.getByLabelText("Data de nascimento"), "1990-06-15");
    await user.click(screen.getByRole("button", { name: "Cadastrar pessoa" }));

    expect(screen.getByText("Menor idade")).toBeInTheDocument();
    expect(screen.getByText("Maior idade")).toBeInTheDocument();
    expect(screen.getAllByText(`${calculateAge("2000-01-01")} anos`)).toHaveLength(2);
    expect(screen.getAllByText(`${calculateAge("1990-06-15")} anos`)).toHaveLength(2);
  });
});
