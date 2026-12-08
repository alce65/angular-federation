import { Service } from '@angular/core';

@Service()
export class TimeService {
  readonly #time = new Date().getTime();

  getTime(): number {
    return this.#time;
  }
}
