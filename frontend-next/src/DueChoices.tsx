export default function DueChoices({ value, today, tomorrow, onChange, customLabel }: {
  value: string;
  today: string;
  tomorrow: string;
  onChange: (value: string) => void;
  customLabel: string;
}) {
  const choices = [[today, "Сегодня"], [tomorrow, "Завтра"], ["", "Без срока"]];
  return (
    <fieldset className="due-fieldset">
      <legend className="field-label">Срок</legend>
      <div className="filter-row">
        {choices.map(([date, label]) => (
          <button key={label} type="button" className={value === date ? "selected" : ""} aria-pressed={value === date} onClick={() => onChange(date)}>{label}</button>
        ))}
      </div>
      {value && !choices.some(([date]) => date === value) && <span className="custom-due">{customLabel}</span>}
    </fieldset>
  );
}
