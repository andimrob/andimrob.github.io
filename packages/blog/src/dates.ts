const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatDate(isoDate: string) {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}
