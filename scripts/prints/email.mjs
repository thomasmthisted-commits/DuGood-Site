// E-mail do ingresso como o participante recebe, com os dados fictícios: o mesmo HTML do app (repositório dugood,
// addEventRegistration › sendConfirmationEmail e sendDonationConfirmation), com a capa do evento no lugar do
// cabeçalho verde (base44/shared/ticketEmailLook.ts), a saudação com o Du, as informações, o QR code, as
// instruções e a mensagem do organizador. Ao mudar o e-mail no app, mude aqui também.
import QRCode from 'qrcode';

// As mesmas imagens do Du que o app usa (MASCOT_HERO_URL e MASCOT_QR_URL em ticketEmailLook)
const DU_SAUDACAO = 'https://media.base44.com/images/public/6966a6eb978f08f2caed1cef/f9f402162_no_change.png';
const DU_QR = 'https://media.base44.com/images/public/6966a6eb978f08f2caed1cef/57aa18073_unnamedcopy.png';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dataLonga = (d) => new Date(`${d}T12:00:00-03:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

const linha = (icone, rotulo, valor) => `
  <tr>
    <td style="padding: 7px 0; vertical-align: middle;">
      <div style="display: inline-block; width: 30px; height: 30px; border-radius: 50%; background: #2D5A27; text-align: center; line-height: 30px; color: #ffffff; font-size: 14px; vertical-align: middle;">${icone}</div>
      <span style="margin-left: 10px; color: #4b5563; font-size: 14px; vertical-align: middle;">${rotulo}</span>
    </td>
    <td style="padding: 7px 0; text-align: right; color: #2D5A27; font-size: 14px; vertical-align: middle;">${valor}</td>
  </tr>`;

/** Página com o e-mail do ingresso de `nome` no evento `evento` (Cause dos dados fictícios) */
export async function emailIngresso(evento, { nome, codigo }) {
  const qr = await QRCode.toDataURL(codigo, { width: 360, margin: 1 });
  const corpo = `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px 16px; background-color: #ffffff;">
      <div style="margin-bottom: 14px;"><img src="${esc(evento.email_cover_url)}" alt="" width="100%" style="width: 100%; height: auto; display: block; border-radius: 16px;" /></div>

      <div style="background: #F9FAF8; border-radius: 16px; padding: 24px; margin-bottom: 14px;">
        <table style="width: 100%; border-collapse: collapse;"><tr>
          <td style="vertical-align: middle; padding-right: 12px;">
            <p style="color: #2D5A27; font-size: 15px; margin: 0 0 8px; font-weight: 600;">Olá, ${esc(nome)}!</p>
            <p style="color: #4b5563; font-size: 14px; line-height: 1.6; margin: 0;">Sua inscrição no evento foi confirmada. Prepare-se para viver essa experiência!</p>
          </td>
          <td style="width: 100px; vertical-align: middle; text-align: right;"><img src="${DU_SAUDACAO}" alt="" style="width: 96px; height: 96px; object-fit: contain;" /></td>
        </tr></table>
      </div>

      <div style="background: #F9FAF8; border-radius: 16px; padding: 22px 24px; margin-bottom: 14px;">
        <h2 style="color: #2D5A27; font-size: 16px; margin: 0 0 14px; font-weight: 700;">Informações do evento</h2>
        <table style="width: 100%; border-collapse: collapse;">
          ${linha('📅', 'Data', dataLonga(evento.event_date))}
          ${linha('🕒', 'Horário', esc(evento.event_time))}
          ${linha('📍', 'Local', esc(evento.event_address))}
        </table>
      </div>

      <div style="background: #F9FAF8; border-radius: 16px; padding: 22px 24px; margin-bottom: 14px; text-align: center;">
        <img src="${DU_QR}" alt="" style="width: 96px; height: 96px; object-fit: contain; margin: 0 auto 10px; display: block;" />
        <h3 style="color: #2D5A27; font-size: 15px; margin: 0 0 6px; font-weight: 700;">Seu ingresso</h3>
        <p style="color: #4b5563; font-size: 13px; line-height: 1.6; margin: 0 0 14px;">Apresente este QR code na entrada do evento para confirmar sua presença.</p>
        <img src="${qr}" alt="QR Code" style="width: 180px; height: 180px; border: 3px solid #2D5A27; border-radius: 12px; padding: 8px; background: #ffffff; margin: 0 auto; display: block;" />
        <p style="color: #9ca3af; font-size: 11px; margin: 10px 0 0; font-family: monospace;">${esc(codigo)}</p>
        ${evento.qr_code_instructions ? `<p style="color: #4b5563; font-size: 13px; line-height: 1.6; margin: 14px 0 0; background: #ffffff; padding: 12px; border-radius: 8px;">${esc(evento.qr_code_instructions)}</p>` : ''}
      </div>

      <div style="background: #F9FAF8; border-radius: 16px; padding: 22px 24px; margin-bottom: 14px;">
        <p style="color: #4b5563; font-size: 13px; margin: 0 0 4px;">Evento</p>
        <h3 style="color: #2D5A27; font-size: 18px; margin: 0 0 8px; font-weight: 700;">${esc(evento.title)}</h3>
        <p style="color: #4b5563; font-size: 14px; margin: 0;"><strong>Organização:</strong> ${esc(evento.partner_organizer_name)}</p>
      </div>

      ${evento.email_custom_message ? `<div style="background: #F9FAF8; border-radius: 16px; padding: 22px 24px; margin-bottom: 14px;"><p style="color: #2D5A27; font-size: 14px; line-height: 1.6; margin: 0;">${esc(evento.email_custom_message)}</p></div>` : ''}

      <div style="text-align: center; padding: 20px 0 4px;">
        <p style="font-size: 22px; margin: 0 0 10px; color: #2D5A27;">♡</p>
        <p style="color: #2D5A27; font-size: 14px; line-height: 1.6; margin: 0 0 14px;">Juntos, seguimos fazendo a diferença. Obrigado por fazer parte dessa comunidade do bem! ♡</p>
        <p style="color: #2D5A27; font-size: 13px; font-weight: 600; margin: 0 0 6px;">DuGood — Conectando quem doa a quem transforma.</p>
        <p style="color: #9ca3af; font-size: 11px; margin: 0;">Este é um email automático. Por favor, não responda.</p>
      </div>
    </div>`;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#ffffff">${corpo}</body></html>`;
}
