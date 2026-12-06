function getExperience() {
  const startDate = new Date("2022-11-01");
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

function pluralize(count, unit) {
  return `${count} ${unit}${count === 1 ? "" : "s"}`;
}

function formatExperienceDuration({ years, months } = getExperience()) {
  const parts = [];
  if (years > 0) parts.push(pluralize(years, "year"));
  if (months > 0) parts.push(pluralize(months, "month"));
  return parts.join(" and ") || "0 months";
}

export { getExperience, formatExperienceDuration };
