export function sum(values: number[]): number {
  return values.reduce((acc, value) => acc + value, 0);
}

export function mean(values: number[]): number {
  return values.length ? sum(values) / values.length : 0;
}

export function median(values: number[]): number {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
}

export function variance(values: number[]): number {
  if (!values.length) return 0;
  const avg = mean(values);
  return mean(values.map((value) => (value - avg) ** 2));
}

export function standardDeviation(values: number[]): number {
  return Math.sqrt(variance(values));
}

export function covariance(x: number[], y: number[]): number {
  if (!x.length || x.length !== y.length) return 0;
  const xMean = mean(x);
  const yMean = mean(y);
  return mean(x.map((value, index) => (value - xMean) * (y[index] - yMean)));
}

export function correlation(x: number[], y: number[]): number {
  const sx = standardDeviation(x);
  const sy = standardDeviation(y);
  if (!sx || !sy) return 0;
  return covariance(x, y) / (sx * sy);
}

export function linearRegression(x: number[], y: number[]) {
  const varX = variance(x);
  const covXY = covariance(x, y);
  const b1 = varX === 0 ? 0 : covXY / varX;
  const b0 = mean(y) - b1 * mean(x);
  const predicted = x.map((value) => b0 + b1 * value);
  const residuals = y.map((value, index) => value - predicted[index]);
  const yMean = mean(y);
  const sct = sum(y.map((value) => (value - yMean) ** 2));
  const scr = sum(residuals.map((value) => value ** 2));
  const sce = sct - scr;
  const r = correlation(x, y);
  const r2 = sct === 0 ? 0 : Math.max(0, Math.min(1, sce / sct));

  return { b0, b1, predicted, residuals, sct, scr, sce, r, r2, covariance: covXY };
}

export function standardize(values: number[]): number[] {
  const avg = mean(values);
  const sd = standardDeviation(values) || 1;
  return values.map((value) => (value - avg) / sd);
}

function transpose(matrix: number[][]): number[][] {
  return matrix[0].map((_, columnIndex) => matrix.map((row) => row[columnIndex]));
}

function multiply(a: number[][], b: number[][]): number[][] {
  return a.map((row) =>
    b[0].map((_, columnIndex) => row.reduce((acc, value, index) => acc + value * b[index][columnIndex], 0))
  );
}

function invert(matrix: number[][]): number[][] | null {
  const n = matrix.length;
  const augmented = matrix.map((row, i) => [
    ...row.map((value, j) => value + (i === j ? 1e-8 : 0)),
    ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  ]);

  for (let i = 0; i < n; i += 1) {
    let pivot = augmented[i][i];
    let pivotRow = i;
    for (let row = i + 1; row < n; row += 1) {
      if (Math.abs(augmented[row][i]) > Math.abs(pivot)) {
        pivot = augmented[row][i];
        pivotRow = row;
      }
    }

    if (Math.abs(pivot) < 1e-12) return null;
    if (pivotRow !== i) [augmented[i], augmented[pivotRow]] = [augmented[pivotRow], augmented[i]];

    const divisor = augmented[i][i];
    for (let column = 0; column < 2 * n; column += 1) augmented[i][column] /= divisor;

    for (let row = 0; row < n; row += 1) {
      if (row === i) continue;
      const factor = augmented[row][i];
      for (let column = 0; column < 2 * n; column += 1) {
        augmented[row][column] -= factor * augmented[i][column];
      }
    }
  }

  return augmented.map((row) => row.slice(n));
}

export function multipleLinearRegression(features: number[][], target: number[]) {
  if (!features.length || features.length !== target.length) return null;
  const x = features.map((row) => [1, ...row]);
  const y = target.map((value) => [value]);
  const xT = transpose(x);
  const xTx = multiply(xT, x);
  const inverse = invert(xTx);
  if (!inverse) return null;
  const coefficientsMatrix = multiply(multiply(inverse, xT), y);
  const coefficients = coefficientsMatrix.map((row) => row[0]);
  const predicted = x.map((row) => row.reduce((acc, value, index) => acc + value * coefficients[index], 0));
  const yMean = mean(target);
  const sct = sum(target.map((value) => (value - yMean) ** 2));
  const scr = sum(target.map((value, index) => (value - predicted[index]) ** 2));
  const r2 = sct === 0 ? 0 : Math.max(0, Math.min(1, 1 - scr / sct));
  return { coefficients, predicted, r2, scr, sct };
}

export function formatNumber(value: number, digits = 0): string {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number, digits = 1): string {
  return `${formatNumber(value, digits)} %`;
}
