import { Subscriber } from "@/lib/observer/subscriber";

export abstract class Subject<TState> {
  private readonly subscribers = new Set<Subscriber<TState>>();

  subscribe(subscriber: Subscriber<TState>) {
    this.subscribers.add(subscriber);
    subscriber.update(this.getState());

    return () => {
      this.unsubscribe(subscriber);
    };
  }

  unsubscribe(subscriber: Subscriber<TState>) {
    this.subscribers.delete(subscriber);
  }

  protected notifySubscribers() {
    const state = this.getState();

    this.subscribers.forEach((subscriber) => {
      subscriber.update(state);
    });
  }

  abstract getState(): TState;
}
