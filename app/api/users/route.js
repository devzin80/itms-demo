import dbConnect from '../../../lib/db';
import User from '../../../models/User';
export async function GET(){ await dbConnect(); const users = await User.find({}).sort({ name: 1 }); return new Response(JSON.stringify({ data: users }), { status: 200 }); }
export async function POST(req){ await dbConnect(); const body = await req.json(); const u = await User.create(body); return new Response(JSON.stringify({ data: u }), { status:201 }); }
