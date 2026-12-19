import { describe, expect, it } from 'vitest';
import type { Volunteer } from '@/domain/entities/volunteer';
import { InMemoryVolunteerRepository } from '@/infrastructure/repositories/in-memory-save-repository';
import { RegisterVolunteer } from './register-volunteer';

const volunteer: Volunteer = { name: 'Bia', phone: '', email: 'bia@exemplo.com', interest: '' };

describe('RegisterVolunteer', () => {
  it('registra voluntário com nome e e-mail válidos', async () => {
    const useCase = new RegisterVolunteer(new InMemoryVolunteerRepository());
    expect(await useCase.execute(volunteer)).toEqual({ success: true });
  });

  it('rejeita cadastro sem nome ou sem e-mail', async () => {
    const useCase = new RegisterVolunteer(new InMemoryVolunteerRepository());
    expect(await useCase.execute({ ...volunteer, name: ' ' })).toEqual({
      success: false,
      reason: 'invalid-data',
    });
    expect(await useCase.execute({ ...volunteer, email: '' })).toEqual({
      success: false,
      reason: 'invalid-data',
    });
  });
});
