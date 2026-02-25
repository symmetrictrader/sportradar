import type { IRadarPort, RadarCandidate } from '../../domain/ports';
import type { Location, RadarFilters } from '../../domain/value-objects';

export class SearchRadarUseCase {
    radarPort: IRadarPort;
  constructor(radarPort: IRadarPort) { this.radarPort = radarPort; }

    async execute(location: Location, filters: RadarFilters): Promise<RadarCandidate[]> {
        return this.radarPort.search(location, filters);
    }
}

export class UpdateLocationUseCase {
    radarPort: IRadarPort;
  constructor(radarPort: IRadarPort) { this.radarPort = radarPort; }

    async execute(location: Location, city?: string): Promise<void> {
        return this.radarPort.updateLocation(location, city);
    }
}
