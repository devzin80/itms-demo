import dbConnect from '../../../lib/db'
import Asset from '../../../models/Asset'
import { generateQrCodeId } from '../../../utils/qr'
export async function GET(req) {
    await dbConnect()
    const url = new URL(req.url)
    const search = url.searchParams.get('search')
    const q = {}
    if (search) {
        q.$or = [
            { serialNumber: { $regex: search, $options: 'i' } },
            { name: { $regex: search, $options: 'i' } },
            { qrCode: { $regex: search, $options: 'i' } },
        ]
    }
    const assets = await Asset.find(q).sort({ createdAt: -1 })
    return new Response(JSON.stringify({ data: assets }), { status: 200 })
}
export async function POST(req) {
    await dbConnect()
    try {
        const body = await req.json()
        if (!body.qrCode) body.qrCode = generateQrCodeId()
        const a = await Asset.create(body)
        return new Response(JSON.stringify({ data: a }), { status: 201 })
    } catch (err) {
        console.error(err)
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
        })
    }
}
