const suggestions = ["WiFi connected but no internet", "slow computer", "Windows 10 support", "password manager", "AI writing", "router security", "CCTV storage"];

/** A plain GET form, so it works even before JavaScript loads. The browser shows the suggestions. */
export function SearchBox({ id, defaultValue }: { id: string; defaultValue?: string }) {
  return (
    <form action="/search/" role="search" className="flex w-full max-w-xl gap-2">
      <label htmlFor={id} className="sr-only">Search Gavixoo</label>
      <input id={id} name="q" type="search" required list={`${id}-list`} defaultValue={defaultValue} className="field" placeholder="Search Gavixoo…" />
      <datalist id={`${id}-list`}>{suggestions.map((s) => <option key={s} value={s} />)}</datalist>
      <button className="btn btn-primary">Search</button>
    </form>
  );
}
