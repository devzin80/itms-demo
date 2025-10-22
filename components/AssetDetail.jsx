'use client'
import useSWR from 'swr'
import Layout from './Layout'
const fetcher = (url) => fetch(url).then((r) => r.json())
export default function AssetDetail({ id }) {
    const { data } = useSWR(id ? `/api/assets/${id}` : null, fetcher)
    const a = data?.data
    if (!a)
        return (
            <Layout>
                <div>Loading...</div>
            </Layout>
        )
    return (
        <Layout>
            <div>
                <div className='flex items-start justify-between'>
                    <div>
                        <h1 className='text-xl font-semibold'>{a.name}</h1>
                        <div className='text-sm text-slate-500'>
                            {a.serialNumber} • {a.location}
                        </div>
                    </div>
                    <div className='text-right'>
                        <div className='text-sm text-slate-500'>Owner</div>
                        <div className='font-medium'>
                            {a.assignedTo?.name || 'Unassigned'}
                        </div>
                    </div>
                </div>
                <div className='mt-6 bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
                    <h3 className='font-medium'>History</h3>
                    <ul className='mt-3 space-y-2'>
                        {(a.history || []).map((h, i) => (
                            <li
                                key={i}
                                className='text-sm text-slate-600 dark:text-slate-300'
                            >
                                {new Date(h.when).toLocaleDateString()} —{' '}
                                {h.action} {h.note ? `• ${h.note}` : ''}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Layout>
    )
}
