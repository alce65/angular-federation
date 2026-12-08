import { Service, signal } from '@angular/core';
import { State } from '../types/state';

@Service()
export class SharedStore {

  readonly #state = signal<State>({
    message: 'Hello from SharedStore!',
  })

  setMessage(message: string): void {
    this.#state.update(state => ({ ...state, message }));
  }

  getMessage(): string {
    return this.#state().message;
  }
}
