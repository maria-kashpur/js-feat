export default function findElement(
  where: { querySelector: (arg0: string) => any },
  selector: string
) {
  const el = where.querySelector(selector);
  if (el) {
    return el;
  }
  throw new Error(`${selector} is not found`);
}
