import Segmented from "./Segmented";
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
      <legend className="field-label">Срок сдачи</legend>
      <Segmented className="filter-row" label="Быстрый выбор срока" value={value} options={choices.map(([id,label])=>({id,label}))} onChange={onChange}/>
      {value && !choices.some(([date]) => date === value) && <span className="custom-due">{customLabel}</span>}
    </fieldset>
  );
}
