import type { ComponentProps } from "react";

type DateTimeFieldProps = Omit<ComponentProps<"input">, "type" | "className"> & {
  type: "date" | "time";
};

export default function DateTimeField(props: DateTimeFieldProps) {
  return (
    <div className="date-time-frame">
      <input {...props} className="text-field" />
    </div>
  );
}
