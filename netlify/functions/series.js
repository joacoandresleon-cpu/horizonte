const ALLOWED = new Set(['AAPL', 'MSFT', 'NVDA', 'TSLA', 'BTC/USD', 'ETH/USD']);
const json = (code, body, headers = {}) => ({
  statusCode: code,
  headers: { 'content-type': 'application/json', ...headers },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  const symbol = (event.queryStringParameters || {}).symbol;
  if (!ALLOWED.has(symbol)) return json(400, { error: 'Símbolo no permitido' });
  const key = process.env.TWELVEDATA_KEY;
  if (!key) return json(500, { error: 'Falta la variable TWELVEDATA_KEY' });
  try {
    const url = `https://api.twelvedata.com/time_series?symbol=${encodeURIComponent(symbol)}&interval=1day&outputsize=1500&order=ASC&apikey=${key}`;
    const j = await (await fetch(url)).json();
    if (j.status === 'error' || !Array.isArray(j.values)) {
      return json(502, { error: j.message || 'Respuesta inválida de Twelve Data' });
    }
    const v = [], t = [];
    for (const x of j.values) {
      v.push(Number(x.close));
      t.push(Date.parse(x.datetime.slice(0, 10) + 'T00:00:00Z'));
    }
    // Guardar 6 h en la caché de Netlify: cada símbolo gasta ~4 créditos al día de los 800 gratuitos.
    return json(200, { v, t }, {
      'Cache-Control': 'public, max-age=600',
      'Netlify-CDN-Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400',
    });
  } catch (e) {
    return json(502, { error: 'No se pudo contactar con Twelve Data' });
  }
};
