/** Shows the real number straight away (no count-up), so it never reads 0. */
export default function Counter({ value, suffix = '' }) {
  return <span>{value}{suffix}</span>
}
