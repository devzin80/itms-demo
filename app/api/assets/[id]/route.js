import dbConnect from '../../../../lib/db'
import Asset from '../../../../models/Asset'
import User from '../../../../models/User' // Make sure User schema is imported

// GET /api/assets/[id]
export async function GET(req, { params }) {
    try {
        await dbConnect()
        const asset = await Asset.findById(params.id).populate('assignedTo')
        if (!asset) {
            return new Response(JSON.stringify({ error: 'Not found' }), {
                status: 404,
            })
        }
        return new Response(JSON.stringify({ data: asset }), { status: 200 })
    } catch (error) {
        console.error('GET /api/assets/[id] error:', error)
        return new Response(JSON.stringify({ error: 'Server error' }), {
            status: 500,
        })
    }
}

// PUT /api/assets/[id]
export async function PUT(req, { params }) {
    try {
        await dbConnect()
        const body = await req.json()
        const asset = await Asset.findByIdAndUpdate(params.id, body, {
            new: true,
        })
        return new Response(JSON.stringify({ data: asset }), { status: 200 })
    } catch (error) {
        console.error('PUT /api/assets/[id] error:', error)
        return new Response(JSON.stringify({ error: 'Server error' }), {
            status: 500,
        })
    }
}

// DELETE /api/assets/[id]
export async function DELETE(req, { params }) {
    try {
        await dbConnect()
        await Asset.findByIdAndDelete(params.id)
        return new Response(null, { status: 204 })
    } catch (error) {
        console.error('DELETE /api/assets/[id] error:', error)
        return new Response(JSON.stringify({ error: 'Server error' }), {
            status: 500,
        })
    }
}
    