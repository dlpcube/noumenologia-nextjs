export default function Subscribe() {
  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/noumenologia"
      method="post"
      target="popupwindow"
      className="not-prose my-12 flex gap-2"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        className="flex-1 rounded border px-3 py-2"
      />
      <button
        type="submit"
        className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black"
      >
        Subscribe
      </button>
    </form>
  );
}
