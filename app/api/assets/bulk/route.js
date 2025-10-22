import dbConnect from '../../../../lib/db'
import Asset from '../../../../models/Asset'
export async function POST(req) {
    await dbConnect()
    try {
        const body = await req.json()
        if (!Array.isArray(body))
            return new Response(
                JSON.stringify({ error: 'Expected an array' }),
                { status: 400 },
            )
        const created = []
        for (const row of body) {
            // Basic mapping and dedupe by serialNumber
            const filter = row.serialNumber
                ? { serialNumber: row.serialNumber }
                : { name: row.name }
            const data = {
                name: row.name,
                category: row.category,
                model: row.model,
                serialNumber: row.serialNumber,
                location: row.location,
                status: row.status || 'In Stock',
                purchaseDate: row.purchaseDate
                    ? new Date(row.purchaseDate)
                    : undefined,
                warrantyEnd: row.warrantyEnd
                    ? new Date(row.warrantyEnd)
                    : undefined,
                cost: row.cost ? parseFloat(row.cost) : undefined,
                qrCode: row.qrCode,
            }
            const up = await Asset.findOneAndUpdate(
                filter,
                { $set: data },
                { upsert: true, new: true },
            )
            created.push(up)
        }
        return new Response(JSON.stringify({ created: created.length }), {
            status: 200,
        })
    } catch (err) {
        console.error(err)
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
        })
    }
}
