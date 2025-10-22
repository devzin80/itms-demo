'use client'
import { useState } from 'react'

export default function LabelPrint({ assets }) {
    const [selected, setSelected] = useState(assets || [])

    function toggle(id, asset) {
        const found = selected.find((s) => s._id === id)
        if (found) setSelected(selected.filter((s) => s._id !== id))
        else setSelected([...selected, asset])
    }

    async function openPrint() {
        try {
            // Server PDF generation
            const ids = selected.map((s) => s._id)
            const res = await fetch('/api/labels/pdf', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ids }),
            })

            if (res.ok) {
                const blob = await res.blob()
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = 'asset-labels.pdf'
                document.body.appendChild(a)
                a.click()
                setTimeout(() => {
                    URL.revokeObjectURL(url)
                    a.remove()
                }, 1500)
                return
            }
            throw new Error('PDF generation failed')
        } catch {
            // Fallback: open printable HTML and wait for images to load
            const html = `<html><head><title>QR Labels</title>
        <style>
          body{font-family:Arial;padding:20px}
          .label{display:inline-block;width:200px;border:1px solid #ddd;margin:6px;padding:8px;text-align:center}
          img{display:block;margin:auto}
        </style>
        </head><body>
        ${selected
            .map(
                (a) => `<div class="label">
          <div style="font-weight:600">${a.name}</div>
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
              a.qrCode || a.serialNumber || a._id,
          )}" alt="qr"/>
          <div style="font-size:12px;margin-top:6px">${
              a.qrCode || a.serialNumber || ''
          }</div>
        </div>`,
            )
            .join('')}
        </body></html>`

            const w = window.open('', '_blank')
            w.document.write(html)
            w.document.close()

            // Wait for all images to load before printing
            const imgs = w.document.images
            if (imgs.length === 0) {
                w.focus()
                w.print()
                return
            }
            let loadedCount = 0
            for (let i = 0; i < imgs.length; i++) {
                imgs[i].onload = imgs[i].onerror = () => {
                    loadedCount++
                    if (loadedCount === imgs.length) {
                        w.focus()
                        w.print()
                    }
                }
            }
        }
    }

    return (
        <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
            <h3 className='font-medium'>Printable QR Labels</h3>
            <p className='text-sm text-slate-500 mt-2'>
                Select assets to print labels. Labels open in a new tab and you
                can save as PDF.
            </p>

            {/* Display all QR labels immediately */}
            <div className='mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-h-80 overflow-auto'>
                {assets.map((a) => (
                    <div
                        key={a._id}
                        className='border rounded p-2 flex flex-col items-center'
                    >
                        <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                                a.qrCode || a.serialNumber || a._id,
                            )}`}
                            alt='QR'
                            className='mb-2'
                        />
                        <div className='font-medium text-center'>{a.name}</div>
                        <div className='text-sm text-slate-500'>
                            {a.serialNumber}
                        </div>
                        <label className='mt-1 flex items-center gap-1'>
                            <input
                                type='checkbox'
                                onChange={() => toggle(a._id, a)}
                                checked={selected.some((s) => s._id === a._id)}
                            />
                            Select
                        </label>
                    </div>
                ))}
            </div>

            <div className='mt-3'>
                <button
                    onClick={openPrint}
                    className='px-3 py-2 bg-indigo-600 text-white rounded'
                >
                    Print selected labels
                </button>
            </div>
        </div>
    )
}
