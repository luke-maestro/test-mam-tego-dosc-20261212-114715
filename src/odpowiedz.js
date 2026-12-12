// Odpowiedź HTML strony dziennika. Nagłówek czasu procesora zużytego na odpowiedź (w mikrosekundach) dodaje się
// tylko tam, gdzie środowisko to umie: Worker bez `process.cpuUsage` odpowiada bez niego, zamiast kończyć się błędem 500.
function czasProcesora() {
  try {
    const czas = process.cpuUsage();
    return String(czas.user + czas.system);
  } catch {
    return null;
  }
}

export function html(tresc) {
  const naglowki = { "content-type": "text/html; charset=utf-8" };
  const czas = czasProcesora();
  if (czas !== null) naglowki["x-czas-procesora"] = czas;
  return new Response(tresc, { headers: naglowki });
}
