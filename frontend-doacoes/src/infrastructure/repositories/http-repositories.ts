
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
    const [entries, donors, financial] = await Promise.all([
      doacoesApi.listarMural(true),
      doacoesApi.listarDoadores(),
      doacoesApi.listarDoacoesFinanceiras(),
    ]) as [
      Array<{ id: number; doadorId: number; doacaoFinanceiraId?: number; visivel: boolean }>,
      Array<{ id: number; nome: string }>,
      Array<{ id: number; valor: number | string; descricao?: string }>
    ];

    return entries.map((entry, index) => {
      const donor = donors.find((item) => item.id === entry.doadorId);
      const donation = financial.find((item) => item.id === entry.doacaoFinanceiraId);

      return {
        id: String(entry.id),
        name: donor?.nome ?? 'Anônimo',
        message: donation?.descricao ?? 'Obrigado por fazer parte dessa história!',
        amount: donation ? Number(donation.valor) : undefined,
        color: colors[index % colors.length],
      };
    });
  }

  async add(_brick: MuralBrick): Promise<void> {
    /* O registro do mural é criado junto à doação pela API. */
  }
}

export class HttpMoneyDonationRepository implements MoneyDonationRepository {
  async save(donation: MoneyDonation): Promise<void> {
    const existing = donation.donorEmail
      ? (await doacoesApi.listarDoadores()).find(
          (item) => item.email?.toLowerCase() === donation.donorEmail.toLowerCase()
        )
      : undefined;

    const donor = existing ?? await doacoesApi.criarDoador({
      nome: donation.donorName,
      ...(donation.donorEmail ? { email: donation.donorEmail } : {}),
    });

    const saved = await doacoesApi.criarDoacaoFinanceira({
      doadorId: donor.id,
      valor: donation.amount,
      formaPagamento: donation.paymentMethod,
      status: 'PENDENTE',
      descricao: donation.message,
    });

    if (donation.showOnMural) {
      await doacoesApi.publicarNoMural({
        doadorId: donor.id,
        doacaoFinanceiraId: saved.id,
        visivel: true,
      });
    }
  }
}

export class HttpItemDonationRepository implements ItemDonationRepository {
  async save(donation: ItemDonation): Promise<void> {
    const donor = await doacoesApi.criarDoador({
      nome: donation.donorName.trim() || 'Anônimo',
      telefone: donation.phone,
    });

    await doacoesApi.criarDoacaoItem({
      doadorId: donor.id,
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
      status: 'PENDENTE',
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
