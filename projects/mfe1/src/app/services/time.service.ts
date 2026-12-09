import { inject, InjectionToken, Service } from '@angular/core';

export const TimeServiceToken = new InjectionToken<{
  getTime(): number;
}>('TimeService', {
  providedIn: 'root',
  factory: () => inject(TimeService),
});

@Service()
export class TimeService {
  readonly #time = new Date().getTime();

  getTime(): number {
    return this.#time;
  }
}
