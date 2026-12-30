const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix an internal path with the deploy base. */
export const u = (path: string) => `${base}${path}`;
export const concept = import.meta.env.PUBLIC_CONCEPT === 'true';
export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const range = ([a, b]: number[], f: (n: number) => string = String) => (a === b ? f(a) : `${f(a)} to ${f(b)}`);
