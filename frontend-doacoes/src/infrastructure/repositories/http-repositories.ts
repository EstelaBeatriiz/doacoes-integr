
import type { ItemDonation } from '@/domain/entities/item-donation';
import type { MoneyDonation } from '@/domain/entities/money-donation';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { Volunteer } from '@/domain/entities/volunteer';
import type { ItemDonationRepository } from '@/domain/repositories/item-donation-repository';
import type { MoneyDonationRepository } from '@/domain/repositories/money-donation-repository';
import type { MuralRepository } from '@/domain/repositories/mural-repository';
import type { VolunteerRepository } from '@/domain/repositories/volunteer-repository';
import { doacoesApi } from '@/infrastructure/api';

const colors = ['navy', 'green', 'teal'] as const;

export class HttpMuralRepository implements MuralRepository {
  async findAll(): Promise<MuralBrick[]> {
    const entries = await doacoesApi.listarMural();
    return entries.map((entry, index) => ({
      id: String(entry.id),
      name: entry.nome,
      message: entry.mensagem,
      amount: entry.valor,
      color: colors[index % colors.length],
    }));
  }

  async add(_brick: MuralBrick): Promise<void> {
    /* O registro do mural é criado pela API junto com a doação. */
  }
}

export class HttpMoneyDonationRepository implements MoneyDonationRepository {
  async save(donation: MoneyDonation) {
    const { pix } = await doacoesApi.criarDoacaoFinanceira({
      nome: donation.donorName,
      email: donation.donorEmail || undefined,
      valor: donation.amount,
      descricao: donation.message,
      recorrente: donation.recurring,
      mostrarNoMural: donation.showOnMural,
    });
    return pix;
  }
}

export class HttpItemDonationRepository implements ItemDonationRepository {
  async save(donation: ItemDonation): Promise<void> {
    await doacoesApi.criarDoacaoItem({
      nome: donation.donorName,
      telefone: donation.phone,
      descricao: [
        `Categoria: ${donation.category}`,
        `Itens: ${donation.details}`,
        `Volume: ${donation.volume}`,
        `Modalidade: ${donation.deliveryMethod}`,
      ].join(' | '),
      quantidade: donation.quantity,
      precisaTransporte: donation.needsTransport,
      endereco: donation.address,
      responsavelEntrega: donation.deliveryPerson,
      dataDisponibilidade: donation.availableDate,
      horarioDisponibilidade: donation.availableTime,
    });
  }
}

export class HttpVolunteerRepository implements VolunteerRepository {
  async save(volunteer: Volunteer): Promise<void> {
    await doacoesApi.criarVoluntario({
      nome: volunteer.name,
      email: volunteer.email,
      telefone: volunteer.phone,
      interesse: volunteer.interest,
    });
  }
}
