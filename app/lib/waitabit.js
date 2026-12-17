export default function waitabit(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}
