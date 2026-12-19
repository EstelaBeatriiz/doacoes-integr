import type { IdGenerator } from '@/application/ports/id-generator';

export class TimestampIdGenerator implements IdGenerator {
  private counter = 0;

  next(): string {
    this.counter += 1;
    return `${Date.now()}-${this.counter}`;
  }
}
