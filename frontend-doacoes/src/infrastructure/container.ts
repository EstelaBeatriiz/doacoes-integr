import type { Dependencies } from '@/application/dependencies';
import { GetMuralBricks } from '@/application/use-cases/get-mural-bricks';
import { RegisterItemDonation } from '@/application/use-cases/register-item-donation';
import { RegisterMoneyDonation } from '@/application/use-cases/register-money-donation';
import { RegisterVolunteer } from '@/application/use-cases/register-volunteer';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import { HttpItemDonationRepository, HttpMoneyDonationRepository, HttpMuralRepository, HttpVolunteerRepository } from '@/infrastructure/repositories/http-repositories';

export function createDependencies(_initialBricks: readonly MuralBrick[] = []): Dependencies {
  const muralRepository = new HttpMuralRepository();
  return {
    getMuralBricks: new GetMuralBricks(muralRepository),
    registerMoneyDonation: new RegisterMoneyDonation(new HttpMoneyDonationRepository()),
    registerItemDonation: new RegisterItemDonation(new HttpItemDonationRepository()),
    registerVolunteer: new RegisterVolunteer(new HttpVolunteerRepository()),
  };
}
