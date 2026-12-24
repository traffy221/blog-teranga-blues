/** Champ piège : invisible pour les lecteurs, rempli par les robots. */
export default function Honeypot({ name }: { name: string }) {
  return (
    <div hidden>
      <label>
        Ne pas remplir
        <input type="text" name={name} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
