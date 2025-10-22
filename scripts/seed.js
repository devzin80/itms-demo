// scripts/seed.js
import dbConnect from '../lib/db.js'
import User from '../models/User.js'
import Asset from '../models/Asset.js'

async function seed() {
    await dbConnect()
    console.log('Connected to MongoDB, seeding data...')

    // Clear previous data
    await User.deleteMany({})
    await Asset.deleteMany({})
    console.log('Previous data cleared')

    // --- Create 200 users ---
    const users = []
    for (let i = 0; i < 200; i++) {
        users.push({
            name: `User ${i + 1}`,
            email: `user${i + 1}@example.com`,
            role: 'Staff',
        })
    }
    const createdUsers = await User.insertMany(users)
    console.log('200 users created')

    // --- Create 5000 assets in batches of 500 ---
    const categories = ['Laptop', 'Tablet', 'Monitor', 'Printer', 'Router']
    const statuses = ['In Use', 'In Stock', 'Under Repair']

    const BATCH_SIZE = 500
    for (let batch = 0; batch < 10; batch++) {
        const assetsBatch = []
        for (let i = batch * BATCH_SIZE; i < (batch + 1) * BATCH_SIZE; i++) {
            const assignedUser =
                Math.random() < 0.5
                    ? createdUsers[
                          Math.floor(Math.random() * createdUsers.length)
                      ]._id
                    : null

            assetsBatch.push({
                name: `Asset ${i + 1}`,
                serialNumber: `SN-${i + 1}`,
                category:
                    categories[Math.floor(Math.random() * categories.length)],
                status: statuses[Math.floor(Math.random() * statuses.length)],
                qrCode: `QR-${i + 1}`,
                image: `/images/sample${(i % 5) + 1}.png`,
                assignedTo: assignedUser,
            })
        }
        await Asset.insertMany(assetsBatch)
        console.log(`Batch ${batch + 1}/10 inserted`)
    }

    console.log('5000 assets created')
    console.log('Seeding complete!')
    process.exit(0)
}

seed().catch((err) => {
    console.error(err)
    process.exit(1)
})
