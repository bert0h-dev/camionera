import type { Prisma } from '../generated/prisma/client.js';
import { TripStatus } from '../generated/prisma/enums.js';

/** Con más de este atraso un recorrido deja de avisarse uno por uno y pasa al aviso agrupado */
const OVERDUE_MS = 24 * 3_600_000;

export const overdueCutoff = () => new Date(Date.now() - OVERDUE_MS);

/** Recorridos que nadie cerró: debieron salir, o llegar si ya salieron, antes de `cutoff`. */
export const overdueWhere = (cutoff: Date): Prisma.TripWhereInput => ({
  OR: [
    {
      status: { in: [TripStatus.scheduled, TripStatus.boarding] },
      departureAt: { lt: cutoff },
    },
    {
      status: TripStatus.delayed,
      actualDepartureAt: null,
      departureAt: { lt: cutoff },
    },
    {
      status: { in: [TripStatus.in_transit, TripStatus.delayed] },
      actualDepartureAt: { not: null },
      arrivalAt: { lt: cutoff },
    },
  ],
});
