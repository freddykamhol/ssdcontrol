const subject = 'SSDcontrol · Neue Angebotsanfrage'
const replySubject = 'Re: Ihre Angebotsanfrage zu SSDcontrol'

export function inquiryEmail({ institution, name, email, message }) {
  const replyUrl = `mailto:${encodeURIComponent(email).replaceAll('%40', '@')}?subject=${encodeURIComponent(replySubject)}`
  const fields = [
    ['Einrichtung', institution],
    ['Kontaktperson', name],
    ['Dienstliche E-Mail', email],
  ]
  const note = message || 'Keine zusätzliche Nachricht.'
  const rows = fields.map(([label, value]) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #e8dad1">
        <p style="margin:0 0 4px;color:#62564f;font-size:13px;font-weight:bold">${escapeHtml(label)}</p>
        <p style="margin:0;color:#28211f;font-size:16px;word-break:break-word">${escapeHtml(value)}</p>
      </td>
    </tr>`).join('')

  const html = `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#f7ede7;color:#28211f;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f7ede7">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;border:1px solid #e8dad1;border-radius:16px;background:#fffaf6;text-align:left">
        <tr><td bgcolor="#882d24" style="padding:24px;background:#882d24;border-radius:15px 15px 0 0;color:#ffffff">
          <p style="margin:0 0 14px;font-size:15px;font-weight:bold;letter-spacing:1px">SSDcontrol</p>
          <h1 style="margin:0;font-size:27px;line-height:1.2;color:#ffffff">Neue Angebotsanfrage</h1>
        </td></tr>
        <tr><td style="padding:16px 24px 26px">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
          <h2 style="margin:22px 0 8px;font-size:17px">Nachricht</h2>
          <p style="margin:0;padding:14px;background:#f7ede7;border:1px solid #e8dad1;border-radius:8px;font-size:15px;line-height:1.55;word-break:break-word">${escapeHtml(note).replace(/\r\n|\r|\n/g, '<br>')}</p>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:22px">
            <tr><td bgcolor="#a9352c" style="border-radius:8px;background:#a9352c">
              <a href="${escapeHtml(replyUrl)}" style="display:inline-block;padding:13px 20px;border:1px solid #a9352c;border-radius:8px;color:#ffffff;font-size:16px;font-weight:bold;text-decoration:none">Antworten</a>
            </td></tr>
          </table>
          <p style="margin:10px 0 0;color:#62564f;font-size:13px;line-height:1.45">Der Button öffnet eine Antwort an die dienstliche E-Mail-Adresse der Kontaktperson.</p>
        </td></tr>
        <tr><td style="padding:14px 24px;border-top:1px solid #e8dad1;color:#62564f;font-size:13px">Gesendet über das Anfrageformular von SSDcontrol.</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  return {
    subject,
    replyTo: { name, address: email },
    text: [subject, '', ...fields.map(([label, value]) => `${label}: ${value}`), '', 'Nachricht', note, '', `Antworten: ${replyUrl}`].join('\n'),
    html,
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}
