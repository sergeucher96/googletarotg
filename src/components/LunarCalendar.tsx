import * as SunCalc from 'suncalc';

function phaseName(phase: number): string {
  if (phase < 0.03 || phase > 0.97) return 'Новолуние';
  if (phase < 0.22) return 'Растущий серп';
  if (phase < 0.28) return 'Первая четверть';
  if (phase < 0.47) return 'Растущая луна';
  if (phase < 0.53) return 'Полнолуние';
  if (phase < 0.72) return 'Убывающая луна';
  if (phase < 0.78) return 'Последняя четверть';
  return 'Стареющий серп';
}

function formatTime(d: Date | null | undefined): string {
  if (!d || Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(d: Date): string {
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}

function nextFullMoon(from: Date): Date {
  const d = new Date(from);
  d.setHours(12, 0, 0, 0);
  for (let i = 0; i < 35; i++) {
    const illum = SunCalc.getMoonIllumination(d);
    if (Math.abs(illum.phase - 0.5) < 0.02) return d;
    d.setDate(d.getDate() + 1);
  }
  return d;
}

export default function LunarCalendar() {
  const now = new Date();
  const lat = 55.7558;
  const lng = 37.6173;
  const illum = SunCalc.getMoonIllumination(now);
  const times = SunCalc.getMoonTimes(now, lat, lng);
  const fullMoon = nextFullMoon(now);
  const percent = Math.round(illum.fraction * 100);

  return (
    <section className="rounded-3xl border border-[#18405a] bg-gradient-to-br from-[#0e2942] via-[#0b2136] to-[#061321] p-4 shadow-[0_10px_40px_rgba(0,0,0,0.35)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#d9bd91]">ЛУННЫЙ КАЛЕНДАРЬ</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#f0e5d2]">
            {phaseName(illum.phase)}
          </h3>
          <p className="mt-0.5 text-xs text-[#9cb1c0]">{formatDate(now)} · освещение {percent}%</p>
        </div>
        <div className="text-4xl leading-none" aria-hidden="true">
          {illum.phase < 0.25 ? '🌙' : illum.phase < 0.75 ? '🌔' : '🌖'}
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#071726]">
        <div
          className="h-full rounded-full bg-[#e6ca86] transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl border border-[#18405a] bg-[#071726] p-3">
          <p className="text-[11px] text-[#8ea5b6]">Луна взойдёт</p>
          <p className="mt-1 text-sm font-semibold text-[#f0e5d2]">{formatTime(times.rise)}</p>
        </div>
        <div className="rounded-2xl border border-[#18405a] bg-[#071726] p-3">
          <p className="text-[11px] text-[#8ea5b6]">Луна зайдёт</p>
          <p className="mt-1 text-sm font-semibold text-[#f0e5d2]">{formatTime(times.set)}</p>
        </div>
        <div className="rounded-2xl border border-[#18405a] bg-[#071726] p-3">
          <p className="text-[11px] text-[#8ea5b6]">Полнолуние</p>
          <p className="mt-1 text-sm font-semibold text-[#f0e5d2]">{formatDate(fullMoon)}</p>
        </div>
      </div>
    </section>
  );
}
