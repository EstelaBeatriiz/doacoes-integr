import type { Volunteer } from '@/domain/entities/volunteer';

export interface VolunteerRepository {
  save(volunteer: Volunteer): Promise<void>;
}
