import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: "ln1hnjjz", // Environment variable hata kar direct ID daal di
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-06-19',
});