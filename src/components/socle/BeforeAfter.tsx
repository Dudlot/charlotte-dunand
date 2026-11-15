interface BeforeAfterProps {
  rows: [string, string][];
}

// Vrai tableau sur ordinateur ; sur mobile, chaque ligne devient une carte (étiquettes Avant / Après)
export default function BeforeAfter({ rows }: BeforeAfterProps) {
  return (
    <table className="socle-compare">
      <thead>
        <tr>
          <th scope="col">Avant</th>
          <th scope="col">Après</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([before, after]) => (
          <tr key={before}>
            <td data-label="Avant">{before}</td>
            <td data-label="Après">{after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
