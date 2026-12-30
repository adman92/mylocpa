// Small helpers shared by the calculator pages.
export const num = (v: string) => Number(v.replace(/[^0-9.]/g, '')) || 0;
export const field = (id: string) => document.getElementById(id) as HTMLInputElement;
export const val = (id: string) => num(field(id).value);
export const on = (id: string) => field(id).checked;
export const year = () => Number(field('year').value) as 2026 | 2027;
export const show = (id: string, text: string) => { document.getElementById(id)!.textContent = text; };
// Recalculates on every change and tidies money fields when you leave them.
export function start(run: () => void) {
  const form = document.getElementById('calc') as HTMLFormElement;
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', run);
  form.querySelectorAll<HTMLInputElement>('input[inputmode=numeric]').forEach((i) => i.addEventListener('blur', () => { i.value = num(i.value).toLocaleString('en-CA'); }));
  run();
}
