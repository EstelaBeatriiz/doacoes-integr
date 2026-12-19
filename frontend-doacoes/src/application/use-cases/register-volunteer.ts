import type { Volunteer } from '@/domain/entities/volunteer';
import type { VolunteerRepository } from '@/domain/repositories/volunteer-repository';

export type RegisterVolunteerResult =
  | { success: true }
  | { success: false; reason: 'invalid-data' };

export class RegisterVolunteer {
  private readonly volunteers: VolunteerRepository;

  constructor(volunteers: VolunteerRepository) {
    this.volunteers = volunteers;
  }

  async execute(input: Volunteer): Promise<RegisterVolunteerResult> {
    const name = input.name.trim();
    const email = input.email.trim();
    if (!name || !email) return { success: false, reason: 'invalid-data' };

    await this.volunteers.save({ ...input, name, email });
    return { success: true };
  }
}
