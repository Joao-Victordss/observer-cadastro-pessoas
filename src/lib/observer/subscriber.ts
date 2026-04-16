export interface Subscriber<TState> {
  update(state: TState): void;
}
