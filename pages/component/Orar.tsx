import React, { useRef } from "react";
import { LuCalendarDays, LuX } from "react-icons/lu";

const schedule = [
  ["Luni", "09:00 - 22:00"],
  ["Marți", "09:00 - 22:00"],
  ["Miercuri", "09:00 - 22:00"],
  ["Joi", "09:00 - 22:00"],
  ["Vineri", "09:00 - 22:00"],
  ["Sâmbătă", "09:00 - 20:00"],
  ["Duminică", "11:00 - 16:00"],
];

const PopupButton = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="btn-ghost"
      >
        <LuCalendarDays aria-hidden />
        Orar
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="orar-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-surface p-0 text-left text-white"
      >
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="orar-title" className="font-display text-2xl font-bold uppercase">
              Orar
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Închide"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line hover:border-accent"
            >
              <LuX size={20} />
            </button>
          </div>
          <dl className="divide-y divide-line">
            {schedule.map(([day, hours]) => (
              <div key={day} className="flex justify-between py-3">
                <dt className="text-muted">{day}</dt>
                <dd className="font-semibold tabular-nums">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </dialog>
    </>
  );
};

export default PopupButton;
