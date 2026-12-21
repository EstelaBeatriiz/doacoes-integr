// Gera o "Pix Copia e Cola" (BR Code estático, padrão EMV do Banco Central).
const campo = (id: string, valor: string) => `${id}${String(valor.length).padStart(2, '0')}${valor}`;

const semAcento = (texto: string, max: number) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, max);

export function crc16(texto: string): string {
  let crc = 0xffff;
  for (const byte of Buffer.from(texto, 'utf8')) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function gerarPix(dados: { chave: string; nome: string; cidade: string; valor: number; txid: string }): string {
  const semCrc =
    campo('00', '01') +
    campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', dados.chave.trim())) +
    campo('52', '0000') +
    campo('53', '986') +
    campo('54', dados.valor.toFixed(2)) +
    campo('58', 'BR') +
    campo('59', semAcento(dados.nome, 25)) +
    campo('60', semAcento(dados.cidade, 15)) +
    campo('62', campo('05', semAcento(dados.txid, 25).replace(/ /g, ''))) +
    '6304';
  return semCrc + crc16(semCrc);
}
