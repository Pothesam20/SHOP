function normalizeSymbols(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input.flatMap(String);
  return String(input)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function resolveSymbols(req) {
  const symbols = normalizeSymbols(req.query.symbols);
  return symbols.length ? symbols : ['AAPL', 'TSLA', 'MSFT'];
}

async function fetchStocksFromOnlineSource(symbols) {
  const baseUrl = process.env.STOCKS_API_URL;
  if (!baseUrl) {
    throw new Error('Missing STOCKS_API_URL in environment');
  }

  // Convention: the remote source should accept a query param `symbols`.
  // Example baseUrl: https://example.com/quotes?symbols=
  // In that case we will append symbol list.
  const url = new URL(baseUrl);
  url.searchParams.set('symbols', symbols.join(','));

  const headers = {};
  if (process.env.STOCKS_API_KEY) {
    // Convention: remote source reads `Authorization: Bearer <key>`.
    headers.Authorization = `Bearer ${process.env.STOCKS_API_KEY}`;
  }

  const response = await fetch(url.toString(), { headers });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Stocks source error: ${response.status} ${text}`);
  }

  return response.json();
}

export async function listStocks(req, res) {
  const symbols = resolveSymbols(req);

  try {
    const data = await fetchStocksFromOnlineSource(symbols);

    // Accept a few common shapes:
    // - { items: [...] }
    // - { stocks: [...] }
    // - [...] (array)
    const items = Array.isArray(data) ? data : data.items || data.stocks || [];

    return res.json({
      items,
      requested: symbols,
    });
  } catch (err) {
    // Fallback to placeholder so UI can still work.
    return res.status(502).json({
      message: 'Failed to fetch online stock data',
      requested: symbols,
      error: err?.message || String(err),
      items: [],
    });
  }
}


