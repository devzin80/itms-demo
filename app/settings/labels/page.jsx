'use client' // mark as client component

import Layout from '../../../components/Layout'
import useSWR from 'swr' // SWR v2 supports default import in ESM environments
import LabelPrint from '../../../components/LabelPrint'

const fetcher = (url) => fetch(url).then((res) => res.json())

export default function LabelsPage() {
    const { data } = useSWR('/api/assets', fetcher)
    const assets = data?.data || []

    return (
        <Layout>
            <div>
                <h1 className='text-xl font-semibold'>Labels & Print</h1>
                <div className='mt-4'>
                    <LabelPrint assets={assets} />
                </div>
            </div>
        </Layout>
    )
}
