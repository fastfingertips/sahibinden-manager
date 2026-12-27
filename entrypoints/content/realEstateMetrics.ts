import { formatMarketPrice } from '@/utils/marketStats';
import {
  calculateMortgagePayment,
  calculateRentPaybackYears,
  computeUnitPricePerSqm,
  parseSquareMeters,
} from '@/utils/realEstateCalc';
import { parseListingPrice } from './priceHeatmap';
import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isRealEstateCalcEnabled';
const BADGE_CLASS = 'sm-unit-price-badge';
const CALC_CLASS = 'sm-re-calc-card';

let isRealEstateCalcEnabled = true;

const clearRealEstateMetrics = (): void => {
  document.querySelectorAll(`.${BADGE_CLASS}`).forEach((el) => el.remove());
  document.querySelectorAll(`.${CALC_CLASS}`).forEach((el) => el.remove());
};

const findSqmColumnIndex = (): number => {
  const headers = Array.from(
    document.querySelectorAll<HTMLTableCellElement>('#searchResultsTable thead th'),
  );
  const match = headers.find((th) => {
    const txt = (th.textContent ?? '').toLowerCase();
    return txt.includes('m²') || txt.includes('m2');
  });
  return match ? match.cellIndex : -1;
};

const applySearchListUnitPrices = (): void => {
  if (!isClassicSearchView()) return;

  const sqmCellIndex = findSqmColumnIndex();
  if (sqmCellIndex < 0) {
    document.querySelectorAll(`.${BADGE_CLASS}`).forEach((el) => el.remove());
    return;
  }

  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd):not(.sm-hidden-row)',
  );

  rows.forEach((row) => {
    const priceCell = row.querySelector<HTMLTableCellElement>('td.searchResultsPriceValue');
    const sqmCell = Array.from(row.cells).find((c) => c.cellIndex === sqmCellIndex);
    if (!priceCell || !sqmCell) return;

    const existing = priceCell.querySelector<HTMLSpanElement>(`.${BADGE_CLASS}`);
    const clone = priceCell.cloneNode(true) as HTMLElement;
    clone
      .querySelectorAll('.sm-local-price-badge, .sm-market-diff-badge, .sm-unit-price-badge')
      .forEach((b) => b.remove());

    const parsedPrice = parseListingPrice(clone.textContent ?? '');
    const sqm = parseSquareMeters(sqmCell.textContent ?? '');
    if (!parsedPrice || !sqm) {
      existing?.remove();
      return;
    }

    const unitPrice = computeUnitPricePerSqm(parsedPrice.value, sqm);
    if (!unitPrice) {
      existing?.remove();
      return;
    }

    const badge = existing ?? document.createElement('span');
    badge.className = BADGE_CLASS;
    badge.textContent = `${formatMarketPrice(unitPrice, parsedPrice.currency)}/m²`;
    badge.title = `${sqm} m² üzerinden birim fiyat`;
    if (!existing) {
      priceCell.appendChild(badge);
    }
  });
};

const extractDetailSqm = (): number | null => {
  const items = document.querySelectorAll<HTMLLIElement>('.classifiedInfoList li');
  for (const li of items) {
    const label = (li.querySelector('strong')?.textContent ?? '').toLowerCase();
    if (label.includes('m²') || label.includes('m2')) {
      const val = parseSquareMeters(li.querySelector('span')?.textContent ?? '');
      if (val) return val;
    }
  }
  return null;
};

const applyDetailCalculator = (): void => {
  const infoBox = document.querySelector<HTMLElement>('.classifiedInfo');
  if (!infoBox) return;

  const isRealEstatePage =
    window.location.pathname.includes('/emlak') || extractDetailSqm() !== null;
  if (!isRealEstatePage) return;

  if (infoBox.querySelector(`.${CALC_CLASS}`)) return;

  const priceEl = infoBox.querySelector<HTMLElement>(
    '.classifiedInfoPrice, h3, #favoriteClassifiedPrice',
  );
  const priceText =
    infoBox.querySelector<HTMLInputElement>('#favoriteClassifiedPrice')?.value ||
    priceEl?.textContent ||
    '';
  const parsedPrice = parseListingPrice(priceText);
  if (!parsedPrice) return;

  const sqm = extractDetailSqm();
  const unitPrice = sqm ? computeUnitPricePerSqm(parsedPrice.value, sqm) : null;

  const card = document.createElement('div');
  card.className = CALC_CLASS;

  const header = document.createElement('div');
  header.className = 'sm-re-calc-header';
  const title = document.createElement('span');
  title.className = 'sm-re-calc-title';
  title.textContent = 'Emlak & Kredi Hesaplayıcı';
  header.appendChild(title);

  if (unitPrice) {
    const unitEl = document.createElement('span');
    unitEl.className = 'sm-re-calc-unit';
    unitEl.textContent = `${formatMarketPrice(unitPrice, parsedPrice.currency)}/m²`;
    header.appendChild(unitEl);
  }

  const grid = document.createElement('div');
  grid.className = 'sm-re-calc-grid';

  const makeField = (id: string, labelText: string, defaultVal: string, step = '1') => {
    const wrap = document.createElement('div');
    wrap.className = 'sm-re-calc-field';
    const lbl = document.createElement('label');
    lbl.htmlFor = id;
    lbl.textContent = labelText;
    const input = document.createElement('input');
    input.id = id;
    input.type = 'number';
    input.step = step;
    input.min = '0';
    input.value = defaultVal;
    wrap.append(lbl, input);
    return { wrap, input };
  };

  const downField = makeField('sm-re-down', 'Peşinat (%)', '20');
  const termField = makeField('sm-re-term', 'Vade (Ay)', '120');
  const rateField = makeField('sm-re-rate', 'Aylık Faiz (%)', '3.0', '0.1');
  const rentField = makeField(
    'sm-re-rent',
    `Aylık Kira (${parsedPrice.currency})`,
    String(Math.round(parsedPrice.value / 240)),
  );

  grid.append(downField.wrap, termField.wrap, rateField.wrap, rentField.wrap);

  const output = document.createElement('div');
  output.className = 'sm-re-calc-output';

  const updateCalc = () => {
    const downPct = Math.min(100, Math.max(0, Number.parseFloat(downField.input.value) || 0));
    const months = Math.max(1, Number.parseInt(termField.input.value, 10) || 120);
    const rate = Math.max(0, Number.parseFloat(rateField.input.value) || 0);
    const rent = Math.max(0, Number.parseFloat(rentField.input.value) || 0);

    const principal = parsedPrice.value * (1 - downPct / 100);
    const mortgage = calculateMortgagePayment(principal, rate, months);
    const paybackYears = calculateRentPaybackYears(parsedPrice.value, rent);

    output.replaceChildren();

    const mSpan = document.createElement('span');
    mSpan.append('Taksit: ');
    const mStrong = document.createElement('strong');
    mStrong.textContent = mortgage
      ? `${formatMarketPrice(mortgage.monthlyPayment, parsedPrice.currency)}/ay`
      : '—';
    mSpan.appendChild(mStrong);

    const pSpan = document.createElement('span');
    pSpan.append('Amortisman: ');
    const pStrong = document.createElement('strong');
    pStrong.textContent = paybackYears !== null ? `${paybackYears} yıl` : '—';
    pSpan.appendChild(pStrong);

    output.append(mSpan, pSpan);
  };

  [downField.input, termField.input, rateField.input, rentField.input].forEach((inp) => {
    inp.addEventListener('input', updateCalc);
  });
  updateCalc();

  card.append(header, grid, output);
  infoBox.appendChild(card);
};

export const applyRealEstateMetrics = (): void => {
  if (!isRealEstateCalcEnabled) {
    clearRealEstateMetrics();
    return;
  }
  applySearchListUnitPrices();
  applyDetailCalculator();
};

export const initRealEstateMetrics = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isRealEstateCalcEnabled = val !== false;
    applyRealEstateMetrics();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isRealEstateCalcEnabled = newVal !== false;
    applyRealEstateMetrics();
  });
};
