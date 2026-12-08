/**
 * Photos supplied by the SES team (2026-12-08), converted to WebP at 800 and 1600px wide
 * in /public/images/photos/<name>-<width>.webp. width/height are the 1600px file's size.
 *
 * Deliberately not used (kept out of /public): the branded glass HQ building, the large
 * open-plan office, and the holographic dashboard with on-screen figures. They would imply
 * facts (HQ, team size, specific results) that the site can't back up.
 */
export const photos = {
  "rooftop-units": { width: 1600, height: 900, alt: "Rooftop HVAC units on a commercial building at sunset." },
  "rooftop-technician": { width: 1600, height: 900, alt: "An SES technician checking a rooftop HVAC unit at dusk." },
  "rtu-service": { width: 1448, height: 1086, alt: "An SES technician servicing the inside of a rooftop unit." },
  thermostats: { width: 1600, height: 900, alt: "An SES technician adjusting a smart thermostat on a wall of three." },
  "mechanical-room": { width: 1600, height: 900, alt: "Boilers and pipework in a commercial mechanical room." },
  "retail-sensor": { width: 1600, height: 900, alt: "A busy café with a small wall-mounted sensor in the foreground." },
  "panel-phone": { width: 1470, height: 1070, alt: "An SES technician photographing an electrical panel with a phone." },
  "panel-install": { width: 1448, height: 1086, alt: "An SES technician working at an open electrical panel." },
  "electrical-closet": { width: 1086, height: 1448, alt: "An SES technician working on an electrical panel in a utility closet." },
  "portal-desk": { width: 1600, height: 900, alt: "A desk with monitors and a laptop showing the SES Portal." },
} as const;

export type PhotoName = keyof typeof photos;
