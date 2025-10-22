import dbConnect from '../../../lib/db';
import User from '../../../models/User';
import Asset from '../../../models/Asset';
import fs from 'fs';
import path from 'path';
export async function POST(){ await dbConnect(); const file = path.join(process.cwd(),'public','seed','mock-azure.json'); if(!fs.existsSync(file)) return new Response(JSON.stringify({ error:'seed file not found' }), { status:500 }); const raw = fs.readFileSync(file,'utf8'); const payload = JSON.parse(raw); const users = payload.users||[]; const devices = payload.devices||[]; for(const u of users) await User.findOneAndUpdate({ email: u.email }, { $set: u }, { upsert:true, new:true }); for(const d of devices) await Asset.findOneAndUpdate({ serialNumber: d.serialNumber || d.qrCode }, { $set: { name:d.name, serialNumber:d.serialNumber, model:d.model, qrCode:d.qrCode, image:d.image || '/images/sample1.jpg', lastSynced: new Date() } }, { upsert:true, new:true }); return new Response(JSON.stringify({ synced: { users: users.length, devices: devices.length } }), { status:200 }); }
