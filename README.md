# observer-cadastro-pessoas

Projeto em Next.js que implementa o padr&atilde;o Observer para um cadastro de pessoas.

## Cen&aacute;rio implementado

- `PeopleSubject` mantém o estado com a lista de pessoas cadastradas.
- `ListSubscriber` recebe notifica&ccedil;&otilde;es e atualiza a listagem com nome, e-mail e idade.
- `AgeRangeSubscriber` recebe notifica&ccedil;&otilde;es e recalcula a menor e a maior idade.
- `PersonForm` realiza o cadastro e altera o estado do subject.

## Tecnologias

- Next.js com App Router
- React 19
- TypeScript
- Vitest + Testing Library

## Como executar

```bash
npm install
npm run dev
```

## Como testar

```bash
npm run lint
npm test
```

## Estrutura do Observer

```mermaid
classDiagram
    class Subject~TState~ {
      -subscribers: Set
      +subscribe(subscriber)
      +unsubscribe(subscriber)
      #notifySubscribers()
      +getState()
    }

    class Subscriber~TState~ {
      <<interface>>
      +update(state)
    }

    class PeopleSubject {
      -state: PeopleState
      +addPerson(data)
      +getState()
    }

    class ListSubscriber {
      +update(state)
    }

    class AgeRangeSubscriber {
      +update(state)
    }

    class PeopleState {
      +people: Person[]
    }

    Subject <|-- PeopleSubject
    Subscriber <|.. ListSubscriber
    Subscriber <|.. AgeRangeSubscriber
    PeopleSubject --> PeopleState
```

## Schema opcional para Supabase

O projeto funciona em mem&oacute;ria para destacar o padr&atilde;o Observer. Caso queira persistir os dados no Supabase, use [supabase/schema.sql](./supabase/schema.sql).
