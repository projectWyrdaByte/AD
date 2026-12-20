export const PHONE = "+373 76 739 600";
export const PHONE_HREF = "tel:+37376739600";
export const EMAIL = "suladanu@gmail.com";
export const ADDRESS = "Bulevardul Alexandru cel Bun 80, Ialoveni 6801, Moldova";
export const MAPS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  ADDRESS
)}`;

export const SCHEDULE = [
  ["Luni", "09:00 - 22:00"],
  ["Marți", "09:00 - 22:00"],
  ["Miercuri", "09:00 - 22:00"],
  ["Joi", "09:00 - 22:00"],
  ["Vineri", "09:00 - 22:00"],
  ["Sâmbătă", "09:00 - 20:00"],
  ["Duminică", "11:00 - 16:00"],
];

/** Same hours, with consecutive identical days merged: "Luni - Vineri". */
export const SCHEDULE_SHORT = SCHEDULE.reduce<{ from: string; to: string; hours: string }[]>(
  (groups, [day, hours]) => {
    const last = groups[groups.length - 1];
    if (last?.hours === hours) last.to = day;
    else groups.push({ from: day, to: day, hours });
    return groups;
  },
  []
).map(({ from, to, hours }) => [from === to ? from : `${from} - ${to}`, hours]);
