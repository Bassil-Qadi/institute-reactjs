'use server';

import { TableClient } from "@azure/data-tables";

const AZURE_STORAGE_CONNECTION_STRING = process.env.AZURE_CONTAINER_CONNECTION_STRING!;
const TABLE_NAME = 'HudHudDocumentHashes';

export async function deleteEntityByKey(checksum: string) {
    const partitionKey = checksum.slice(0, 2);
    const rowKey       = checksum;
    // Create the client straight from the connection string
    const client = TableClient.fromConnectionString(AZURE_STORAGE_CONNECTION_STRING, TABLE_NAME);
   
    // Setting etag:"*" skips optimistic‑concurrency checks
    await client.deleteEntity(partitionKey, rowKey, { etag: "*" });
   
    console.log(`Deleted entity: ${partitionKey} | ${rowKey}`);
  }
