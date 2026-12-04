export interface Storage {
  put(key: string, body: Buffer, contentType: string): Promise<void>
  removeFolder(prefix: string): Promise<void>
}