export interface ArchiveStore {
  archiveEntity(options: {
    entityName: string;
    entityId: number;
    actorId: number;
    details: Record<string, unknown>;
  }): Promise<void>;
}
