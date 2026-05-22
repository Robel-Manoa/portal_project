import { ArchiveStore } from '../../ports/ArchiveStore';

export class OneDriveAdapter implements ArchiveStore {
  constructor(private config: { oneDriveClientId: string; oneDriveClientSecret: string; oneDriveTenantId: string; oneDriveRootFolder: string }) {}

  async archiveEntity(options: { entityName: string; entityId: number; actorId: number; details: Record<string, unknown> }): Promise<void> {
    console.log('Archive requested', options);
  }
}
