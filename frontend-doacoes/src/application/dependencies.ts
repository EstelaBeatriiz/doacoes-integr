import type { GetMuralBricks } from '@/application/use-cases/get-mural-bricks';
import type { RegisterItemDonation } from '@/application/use-cases/register-item-donation';
import type { RegisterMoneyDonation } from '@/application/use-cases/register-money-donation';
import type { RegisterVolunteer } from '@/application/use-cases/register-volunteer';

/** Tudo o que a camada de apresentação pode pedir ao sistema (DIP). */
export interface Dependencies {
  getMuralBricks: GetMuralBricks;
  registerMoneyDonation: RegisterMoneyDonation;
  registerItemDonation: RegisterItemDonation;
  registerVolunteer: RegisterVolunteer;
}
