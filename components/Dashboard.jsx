'use client'
import useSWR from 'swr'
import Layout from './Layout'
import {
    PieChart,
    Pie,
    Cell,
    Sector,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from 'recharts'
import { useState } from 'react'

const fetcher = (url) => fetch(url).then((r) => r.json())

export default function Dashboard() {
    const { data, mutate } = useSWR('/api/assets', fetcher)
    const assets = data?.data || []

    const [loadingCsv, setLoadingCsv] = useState(false)
    const [loadingAzure, setLoadingAzure] = useState(false)
    const [filterStatus, setFilterStatus] = useState(null)

    const counts = {
        inUse: assets.filter((a) => a.status === 'In Use').length,
        inStock: assets.filter((a) => a.status === 'In Stock').length,
        repair: assets.filter((a) => a.status === 'Under Repair').length,
    }

    const pie = [
        { name: 'In Use', value: counts.inUse },
        { name: 'In Stock', value: counts.inStock },
        { name: 'Repair', value: counts.repair },
    ]

    const COLORS = ['#4f46e5', '#06b6d4', '#10b981']

    const renderLabel = ({ name, percent }) =>
        `${name}: ${(percent * 100).toFixed(1)}%`

    const handleSliceClick = (data) => {
        if (filterStatus === data.name) setFilterStatus(null)
        else setFilterStatus(data.name)
    }

    const filteredAssets = filterStatus
        ? assets.filter((a) =>
              filterStatus === 'In Use'
                  ? a.status === 'In Use'
                  : filterStatus === 'In Stock'
                  ? a.status === 'In Stock'
                  : a.status === 'Under Repair',
          )
        : assets

    // --- Import CSV handler ---
    const handleImportCsv = async (event) => {
        const file = event.target.files[0]
        if (!file) return
        setLoadingCsv(true)
        const text = await file.text()
        const lines = text.split('\n').filter(Boolean)
        const headers = lines[0].split(',')
        const dataRows = lines.slice(1).map((line) => {
            const values = line.split(',')
            const obj = {}
            headers.forEach((h, i) => (obj[h.trim()] = values[i]?.trim()))
            return obj
        })

        try {
            const res = await fetch('/api/assets/import', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assets: dataRows }),
            })
            if (!res.ok) throw new Error('Import failed')
            mutate()
            alert('CSV imported successfully')
        } catch (err) {
            console.error(err)
            alert('Error importing CSV')
        } finally {
            setLoadingCsv(false)
            event.target.value = null
        }
    }

    // --- Sync Azure handler ---
    const handleSyncAzure = async () => {
        setLoadingAzure(true)
        try {
            const res = await fetch('/api/sync', { method: 'POST' })
            if (!res.ok) throw new Error('Sync failed')
            mutate()
            alert('Azure sync completed')
        } catch (err) {
            console.error(err)
            alert('Error syncing with Azure')
        } finally {
            setLoadingAzure(false)
        }
    }

    const activeIndex = pie.findIndex((p) => p.name === filterStatus)

    return (
        <Layout>
            <div>
                <header className='flex items-center justify-between'>
                    <div>
                        <h1 className='text-2xl font-semibold'>Dashboard</h1>
                        <p className='text-sm text-slate-500'>Overview</p>
                    </div>
                </header>

                <div className='mt-6 grid grid-cols-4 gap-4'>
                    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <div className='text-sm text-slate-500'>
                            Total assets
                        </div>
                        <div className='mt-2 text-2xl font-semibold'>
                            {assets.length}
                        </div>
                    </div>
                    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <div className='text-sm text-slate-500'>In Use</div>
                        <div className='mt-2 text-2xl font-semibold'>
                            {counts.inUse}
                        </div>
                    </div>
                    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <div className='text-sm text-slate-500'>In Stock</div>
                        <div className='mt-2 text-2xl font-semibold'>
                            {counts.inStock}
                        </div>
                    </div>
                    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <div className='text-sm text-slate-500'>
                            Under Repair
                        </div>
                        <div className='mt-2 text-2xl font-semibold'>
                            {counts.repair}
                        </div>
                    </div>
                </div>

                <div className='mt-6 grid grid-cols-3 gap-4'>
                    <div className='col-span-2 bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <h3 className='font-medium'>Assets distribution</h3>
                        <div
                            style={{ height: 240 }}
                            className='mt-4'
                        >
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={pie}
                                        dataKey='value'
                                        nameKey='name'
                                        outerRadius={80}
                                        innerRadius={40}
                                        activeIndex={activeIndex}
                                        activeShape={(props) => {
                                            const RADIAN = Math.PI / 180
                                            const {
                                                cx,
                                                cy,
                                                midAngle,
                                                innerRadius,
                                                outerRadius,
                                                startAngle,
                                                endAngle,
                                                fill,
                                                payload,
                                                percent,
                                            } = props
                                            const sin = Math.sin(
                                                -RADIAN * midAngle,
                                            )
                                            const cos = Math.cos(
                                                -RADIAN * midAngle,
                                            )
                                            const sx =
                                                cx + (outerRadius + 10) * cos
                                            const sy =
                                                cy + (outerRadius + 10) * sin
                                            const mx =
                                                cx + (outerRadius + 30) * cos
                                            const my =
                                                cy + (outerRadius + 30) * sin
                                            const ex =
                                                mx + (cos >= 0 ? 1 : -1) * 22
                                            const ey = my
                                            const textAnchor =
                                                cos >= 0 ? 'start' : 'end'

                                            return (
                                                <g>
                                                    <text
                                                        x={cx}
                                                        y={cy}
                                                        dy={8}
                                                        textAnchor='middle'
                                                        fill={fill}
                                                    >
                                                        {payload.name}
                                                    </text>
                                                    <Sector
                                                        cx={cx}
                                                        cy={cy}
                                                        innerRadius={
                                                            innerRadius
                                                        }
                                                        outerRadius={
                                                            outerRadius + 10
                                                        } // highlight
                                                        startAngle={startAngle}
                                                        endAngle={endAngle}
                                                        fill={fill}
                                                    />
                                                    <path
                                                        d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
                                                        stroke={fill}
                                                        fill='none'
                                                    />
                                                    <circle
                                                        cx={ex}
                                                        cy={ey}
                                                        r={2}
                                                        fill={fill}
                                                        stroke='none'
                                                    />
                                                    <text
                                                        x={
                                                            ex +
                                                            (cos >= 0
                                                                ? 1
                                                                : -1) *
                                                                12
                                                        }
                                                        y={ey}
                                                        textAnchor={textAnchor}
                                                        fill='#333'
                                                    >
                                                        {(
                                                            percent * 100
                                                        ).toFixed(1)}
                                                        %
                                                    </text>
                                                </g>
                                            )
                                        }}
                                        onClick={handleSliceClick}
                                    >
                                        {pie.map((entry, index) => (
                                            <Cell
                                                key={index}
                                                fill={
                                                    COLORS[
                                                        index % COLORS.length
                                                    ]
                                                }
                                                cursor='pointer'
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => [
                                            `${value}`,
                                            'Assets',
                                        ]}
                                    />
                                    <Legend
                                        verticalAlign='bottom'
                                        height={36}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        {filterStatus && (
                            <p className='mt-2 text-sm text-slate-500'>
                                Showing assets with status:{' '}
                                <strong>{filterStatus}</strong>
                            </p>
                        )}
                    </div>

                    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                        <h3 className='font-medium'>Quick actions</h3>
                        <div className='mt-3 flex flex-col gap-2'>
                            <a
                                href='/scan'
                                className='w-full inline-block text-center px-3 py-2 bg-indigo-600 text-white rounded'
                            >
                                Scan QR
                            </a>

                            <label className='w-full'>
                                <input
                                    type='file'
                                    accept='.csv'
                                    className='hidden'
                                    onChange={handleImportCsv}
                                />
                                <button
                                    className='w-full px-3 py-2 bg-white border rounded'
                                    disabled={loadingCsv}
                                >
                                    {loadingCsv ? 'Importing...' : 'Import CSV'}
                                </button>
                            </label>

                            <button
                                className='w-full px-3 py-2 bg-white border rounded'
                                onClick={handleSyncAzure}
                                disabled={loadingAzure}
                            >
                                {loadingAzure ? 'Syncing...' : 'Sync Azure'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className='mt-6'>
                    <h3 className='font-medium'>Asset List</h3>
                    <div className='mt-2 max-h-80 overflow-auto border rounded p-2'>
                        {filteredAssets.map((a) => (
                            <div
                                key={a._id}
                                className='flex justify-between p-2 border-b last:border-b-0'
                                style={{
                                    backgroundColor:
                                        filterStatus &&
                                        a.status === filterStatus
                                            ? COLORS[
                                                  pie.findIndex(
                                                      (p) =>
                                                          p.name ===
                                                          filterStatus,
                                                  )
                                              ]
                                            : 'transparent',
                                    color:
                                        filterStatus &&
                                        a.status === filterStatus
                                            ? 'white'
                                            : 'inherit',
                                }}
                            >
                                <div>
                                    <div className='font-medium'>{a.name}</div>
                                    <div className='text-sm text-slate-500'>
                                        {a.serialNumber}
                                    </div>
                                </div>
                                <div className='text-sm text-slate-500'>
                                    {a.status}
                                </div>
                            </div>
                        ))}
                        {filteredAssets.length === 0 && (
                            <p className='text-sm text-slate-500 text-center py-4'>
                                No assets to show
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    )
}
