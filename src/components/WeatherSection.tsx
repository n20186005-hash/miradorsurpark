import { getTranslations } from 'next-intl/server';

type ApiAlert = {
  event?: string;
  start?: string;
  end?: string;
  description?: string;
};

type ApiCurrent = {
  time: string;
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  weather_code: number;
  precipitation: number;
  wind_speed_10m: number;
};

type ApiDaily = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: (number | null)[];
  uv_index_max: number[];
  wind_speed_max: number[];
};

type ApiResponse = {
  current?: ApiCurrent;
  daily?: ApiDaily;
  alerts?: { alert?: ApiAlert[] };
};

// ——— thresholds (kept in one place for maintainability) ———
const HOT_MIN = 32; // °C current or daily max
const FEELS_HOT = 33; // °C apparent temperature
const COLD_MAX = 10; // °C daily max
const DAY_NIGHT_DIFF = 8; // °C
const UV_HIGH = 5;
const GALE_KMH = 50; // Beaufort ~7
const WINDY_KMH = 39; // Beaufort ~6

const HEAVY_RAIN_CODES = new Set([63, 65, 66, 67, 81, 82]);
const THUNDER_CODES = new Set([95, 96, 99]);
const LIGHT_RAIN_CODES = new Set([51, 53, 55, 56, 57, 61, 80]);
const FOG_CODES = new Set([45, 48]);

function codeKey(code: number): string {
  if (code <= 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 3) return 'overcast';
  if (FOG_CODES.has(code)) return 'fog';
  if (code >= 95) return 'thunder';
  if (code >= 85) return 'snow';
  if (code >= 80) return 'showers';
  if (code >= 65 || code === 66) return 'heavy';
  if (code >= 61) return 'rain';
  if (code >= 51) return 'drizzle';
  return 'clear';
}

function kindOf(code: number): string {
  if (code <= 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 3) return 'overcast';
  if (FOG_CODES.has(code)) return 'fog';
  if (THUNDER_CODES.has(code)) return 'thunder';
  if (code >= 85) return 'snow';
  if (code >= 80) return 'showers';
  if (HEAVY_RAIN_CODES.has(code)) return 'heavy';
  if (LIGHT_RAIN_CODES.has(code)) return 'light';
  if (code >= 63) return 'heavy';
  if (code >= 51) return 'light';
  return 'clear';
}

const LANG_MAP: Record<string, string> = {
  es: 'es',
  en: 'en-US',
  zh: 'zh-CN',
};

export default async function WeatherSection({ locale }: { locale: string }) {
  const t = await getTranslations('weather');

  let data: ApiResponse | null = null;
  try {
    const params = new URLSearchParams({
      latitude: '18.4419883',
      longitude: '-69.9603658',
      current:
        'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,precipitation,wind_speed_10m',
      daily:
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_max',
      timezone: 'America/Santo_Domingo',
      forecast_days: '7',
      wind_speed_unit: 'kmh',
      alerts: 'true',
    });
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
      cache: 'force-cache',
    });
    if (!res.ok) throw new Error(`weather http ${res.status}`);
    data = (await res.json()) as ApiResponse;
  } catch {
    data = null;
  }

  const dayFmt = new Intl.DateTimeFormat(LANG_MAP[locale] ?? 'es', { weekday: 'short' });

  // ——— derive advice (only rendered when a condition actually matches) ———
  const cur = data?.current;
  const daily = data?.daily;

  const todayCode = daily?.weather_code?.[0];
  const curCode = cur?.weather_code;
  const todayKind = todayCode != null ? kindOf(todayCode) : null;
  const thunder = THUNDER_CODES.has(todayCode ?? -1) || THUNDER_CODES.has(curCode ?? -1);
  const heavyToday =
    todayCode != null
      ? HEAVY_RAIN_CODES.has(todayCode) || (curCode != null && HEAVY_RAIN_CODES.has(curCode))
      : false;
  const lightToday =
    todayCode != null && LIGHT_RAIN_CODES.has(todayCode) && !HEAVY_RAIN_CODES.has(todayCode);
  const fog = FOG_CODES.has(todayCode ?? -1) || FOG_CODES.has(curCode ?? -1);

  const todayMax = daily?.temperature_2m_max?.[0];
  const todayMin = daily?.temperature_2m_min?.[0];
  const curTemp = cur?.temperature_2m;
  const feels = cur?.apparent_temperature;
  const hot =
    (todayMax != null && todayMax >= HOT_MIN) ||
    (curTemp != null && curTemp >= HOT_MIN) ||
    (feels != null && feels >= FEELS_HOT);
  const cold = todayMax != null && todayMax <= COLD_MAX;
  const bigDiff =
    todayMax != null && todayMin != null && todayMax - todayMin >= DAY_NIGHT_DIFF && !hot;

  const uv = daily?.uv_index_max?.[0];
  const uvHigh = uv != null && uv >= UV_HIGH;

  const wind = Math.max(cur?.wind_speed_10m ?? 0, daily?.wind_speed_max?.[0] ?? 0);
  const gale = wind >= GALE_KMH;
  const windy = wind >= WINDY_KMH && !gale;

  const rainChance = daily?.precipitation_probability_max?.[0];
  const chanceHigh = rainChance != null && rainChance >= 60;

  const alerts = data?.alerts?.alert?.filter((a) => a.event) ?? [];

  const riskMsgs: string[] = [];
  for (const a of alerts.slice(0, 2)) {
    riskMsgs.push(t('advice.risk.alert', { name: a.event ?? '' }));
  }
  if (thunder) riskMsgs.push(t('advice.risk.thunder'));
  if (heavyToday && !thunder) riskMsgs.push(t('advice.risk.heavy'));
  if (gale) riskMsgs.push(t('advice.risk.gale'));
  if (fog) riskMsgs.push(t('advice.risk.fog'));

  let outfitKey: string | null = null;
  if (heavyToday || gale) outfitKey = 'raincoat';
  else if (thunder) outfitKey = null;
  else if (hot) outfitKey = 'hot';
  else if (cold) outfitKey = 'cold';
  else if (bigDiff) outfitKey = 'layers';

  const planKeys: string[] = [];
  if (thunder) planKeys.push('thunder');
  if (heavyToday && !thunder) planKeys.push('heavy');
  if (chanceHigh && !thunder) planKeys.push('chance');
  if (lightToday && !heavyToday) planKeys.push('light');
  if ((gale || windy) && !thunder && !heavyToday) planKeys.push('gale');
  if (!thunder && !heavyToday && !chanceHigh && !lightToday) {
    if (todayKind === 'clear' || todayKind === 'partly') planKeys.push('clear');
    else if (todayKind === 'overcast') planKeys.push('overcast');
  }

  const gearKeys: string[] = [];
  if (uvHigh || hot) gearKeys.push('uv');
  if (hot) gearKeys.push('water');
  if (chanceHigh || lightToday) gearKeys.push('umbrella');
  if (heavyToday) gearKeys.push('raincoat');
  if (cold) gearKeys.push('cold');

  const allQuiet = riskMsgs.length === 0 && !outfitKey && planKeys.length === 0 && gearKeys.length === 0;

  const metric = (
    label: string,
    value: string | number | null | undefined,
    suffix = ''
  ) => (
    <div className="rounded-lg px-4 py-3" style={{ background: 'var(--bg-secondary)' }}>
      <div className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
      <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
        {value != null ? `${value}${suffix}` : '–'}
      </div>
    </div>
  );

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t('subtitle')}
          </p>
        </div>
        <div className="w-12 h-0.5 mb-10 mx-auto" style={{ background: 'var(--accent)' }} />

        {!data || !cur || !daily ? (
          <div
            className="rounded-xl p-6 text-center text-sm"
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            {t('error')}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Current conditions + advice */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Left: today summary */}
              <div
                className="lg:col-span-2 rounded-2xl p-6 flex flex-col justify-between gap-6"
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div className="flex items-center gap-6">
                  <div className="text-6xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {Math.round(cur.temperature_2m)}°
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>
                      {t('currentLabel')}
                    </div>
                    <div className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {t(`codes.${codeKey(cur.weather_code)}`)}
                    </div>
                    {todayMax != null && todayMin != null && (
                      <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                        {Math.round(todayMin)}° / {Math.round(todayMax)}°
                      </div>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {metric(t('feels'), Math.round(cur.apparent_temperature), '°')}
                  {metric(t('humidity'), Math.round(cur.relative_humidity_2m), '%')}
                  {metric(t('wind'), Math.round(cur.wind_speed_10m), ` ${t('kmh')}`)}
                  {metric(
                    t('precipChance'),
                    rainChance != null ? Math.round(rainChance) : null,
                    '%'
                  )}
                  {metric(t('uv'), uv != null ? Math.round(uv) : null)}
                  {metric(
                    t('precipNow'),
                    cur.precipitation > 0 ? Math.round(cur.precipitation * 10) / 10 : 0,
                    ' mm'
                  )}
                </div>
              </div>

              {/* Right: visitor advice */}
              <div
                className="lg:col-span-3 rounded-2xl p-6 flex flex-col justify-center gap-4"
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                }}
              >
                {riskMsgs.length > 0 && (
                  <div
                    className="rounded-xl p-4 space-y-2"
                    style={{
                      background: 'rgba(220,38,38,0.12)',
                      border: '1px solid rgba(220,38,38,0.5)',
                    }}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#dc2626' }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                      </svg>
                      {t('advice.labels.risk')}
                    </div>
                    {riskMsgs.slice(0, 3).map((msg, i) => (
                      <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {msg}
                      </p>
                    ))}
                  </div>
                )}

                {allQuiet ? (
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {t('advice.plain')}
                  </p>
                ) : (
                  <>
                    {outfitKey && (
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-0.5 flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
                          style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                        >
                          {t('advice.labels.outfit')}
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {t(`advice.outfit.${outfitKey}`)}
                        </p>
                      </div>
                    )}

                    {planKeys.length > 0 && (
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-0.5 flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
                          style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                        >
                          {t('advice.labels.plan')}
                        </span>
                        <div className="space-y-1.5">
                          {planKeys.slice(0, 2).map((key, i) => (
                            <p
                              key={i}
                              className="text-sm leading-relaxed"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {key === 'chance'
                                ? t(`advice.plan.${key}`, { p: Math.round(rainChance ?? 0) })
                                : t(`advice.plan.${key}`)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {gearKeys.length > 0 && (
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-0.5 flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
                          style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                        >
                          {t('advice.labels.gear')}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {gearKeys.map((key, i) => (
                            <span
                              key={i}
                              className="text-xs px-3 py-1.5 rounded-full"
                              style={{
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              {t(`advice.gear.${key}`)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Multi-day forecast */}
            <div>
              <h3
                className="font-display text-lg font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('weekTitle')}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {daily.time.map((date, i) => {
                  const d = new Date(`${date}T12:00:00`);
                  return (
                    <div
                      key={date}
                      className="rounded-xl p-4 text-center"
                      style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                    >
                      <div className="text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                        {i === 0 ? t('today') : dayFmt.format(d)}
                      </div>
                      <div
                        className="text-sm font-semibold mb-3 flex items-center justify-center gap-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {Math.round(daily.temperature_2m_max[i])}°
                        <span style={{ color: 'var(--text-muted)' }}>
                          {Math.round(daily.temperature_2m_min[i])}°
                        </span>
                      </div>
                      <div className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
                        {t(`codes.${codeKey(daily.weather_code[i])}`)}
                      </div>
                      <div
                        className="text-xs flex items-center justify-center gap-1"
                        style={{ color: 'var(--accent)' }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                        </svg>
                        {daily.precipitation_probability_max[i] != null
                          ? `${Math.round(daily.precipitation_probability_max[i] as number)}%`
                          : '–'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              {t('note')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
