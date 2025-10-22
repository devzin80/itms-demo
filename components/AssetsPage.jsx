'use client'
import useSWR from 'swr'
import Link from 'next/link'
import Layout from './Layout'
const fetcher = (url) => fetch(url).then((r) => r.json())
export default function AssetsPage() {
    const { data } = useSWR('/api/assets', fetcher)
    const assets = data?.data || []
    return (
        <Layout>
            <div>
                <div className='flex items-center justify-between'>
                    <h1 className='text-xl font-semibold'>Assets</h1>
                    <div className='flex gap-2'>
                        <Link href='/assets/new'>
                            
                                New Asset
                            
                        </Link>
                    </div>
                </div>
                <div className='mt-4 bg-white dark:bg-[#071827] rounded shadow-sm p-4'>
                    <table className='w-full table-auto'>
                        <thead>
                            <tr className='text-left text-sm text-slate-500'>
                                <th>Name</th>
                                <th>Serial</th>
                                <th>Status</th>
                                <th>Location</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {assets.map((a) => (
                                <tr
                                    key={a._id}
                                    className='border-t'
                                >
                                    <td className='py-3 flex items-center gap-3'>
                                        <img
                                            src={
                                                a.image ||
                                                '/images/placeholder.png'
                                            }
                                            alt=''
                                            className='w-10 h-10 object-cover rounded'
                                        />{' '}
                                        <div>{a.name}</div>
                                    </td>
                                    <td>{a.serialNumber}</td>
                                    <td>
                                        <span className='px-2 py-1 rounded text-sm bg-green-100 text-green-800'>
                                            {a.status}
                                        </span>
                                    </td>
                                    <td>{a.location}</td>
                                    <td className='text-right'>
                                        <Link href={`/assets/${a._id}`}>
                                           
                                                View
                                            
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    )
}
