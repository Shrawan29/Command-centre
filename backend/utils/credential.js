// A sign-in credential is a 6-digit PIN or a password. Both are hashed and
// stored the same way (passwordHash). Exactly six digits counts as a PIN;
// anything else is a password and keeps the existing rule (required).
const PIN_RE = /^\d{6}$/;

function isWeakPin(pin) {
  const d = [...pin].map(Number);
  const same = d.every((x) => x === d[0]);
  const up = d.every((x, i) => i === 0 || x === d[i - 1] + 1);
  const down = d.every((x, i) => i === 0 || x === d[i - 1] - 1);
  return same || up || down;
}

// Checked when a PIN or password is set. Returns an error message, or "" when
// the value is acceptable.
export function credentialError(value) {
  const s = String(value ?? "");
  if (PIN_RE.test(s) && isWeakPin(s)) {
    return "That PIN is too easy to guess — avoid the same digit repeated or a run like 123456";
  }
  return "";
}
