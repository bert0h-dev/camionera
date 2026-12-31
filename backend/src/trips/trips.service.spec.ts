import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuditService } from '../audit/audit.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import type { SettingsService } from '../settings/settings.service.js';
import { TripsService } from './trips.service.js';

describe('TripsService.generateIfDue', () => {
  let days: number;
  let service: TripsService;
  let generate: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.useFakeTimers();
    // Mediodía en la central: lejos de la madrugada
    vi.setSystemTime(new Date('2026-12-31T18:15:00Z'));
    days = 14;
    service = new TripsService(
      {} as PrismaService,
      {} as AuditService,
      { get: () => Promise.resolve(days) } as unknown as SettingsService,
    );
    generate = vi
      .spyOn(service, 'generate')
      .mockImplementation((from, to) =>
        Promise.resolve({ from, to, created: 1, removed: 0, stale: 0 }),
      );
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('genera a cualquier hora si el rango no se ha cubierto', async () => {
    await service.generateIfDue();
    expect(generate).toHaveBeenCalledWith('2026-12-31', '2027-01-13');
  });

  it('no repite el mismo rango en las horas siguientes', async () => {
    await service.generateIfDue();
    vi.setSystemTime(new Date('2026-12-31T19:15:00Z'));
    await service.generateIfDue();
    expect(generate).toHaveBeenCalledTimes(1);
  });

  it('vuelve a generar al cambiar el día o los días de anticipación', async () => {
    await service.generateIfDue();
    vi.setSystemTime(new Date('2027-01-01T18:15:00Z'));
    await service.generateIfDue();
    expect(generate).toHaveBeenLastCalledWith('2027-01-01', '2027-01-14');
    days = 20;
    await service.generateIfDue();
    expect(generate).toHaveBeenLastCalledWith('2027-01-01', '2027-01-20');
  });

  it('reintenta en la siguiente hora si falló', async () => {
    generate.mockRejectedValueOnce(new Error('sin conexión'));
    await service.generateIfDue();
    await service.generateIfDue();
    expect(generate).toHaveBeenCalledTimes(2);
  });
});
