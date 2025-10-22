import { v4 as uuidv4 } from 'uuid';
export function generateQrCodeId(prefix='ASSET'){ const id = uuidv4().split('-')[0].toUpperCase(); return `${prefix}-${id}`; }
