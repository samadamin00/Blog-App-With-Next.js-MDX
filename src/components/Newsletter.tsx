"use client"
import { useState } from 'react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Simulate an API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setStatus('success')
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <>
      <hr />
      <section className="flex flex-col items-center justify-center py-16">
        <h3 className="font-heading text-center text-2xl font-semibold tracking-wider text-[#111111] uppercase">
          Flexy UI <span className="mt-2 inline-block text-[#4491FB] md:mt-3">Newsletter</span>
        </h3>
        <p className="mt-2 mb-8 max-w-[550px] text-center text-base text-[#111111]">
          Build better and faster UIs.
          <span className="block">
            Get the latest components and hooks directly in your inbox. No spam!
          </span>
        </p>
        <form onSubmit={handleSubmit} className="gap-4 md:flex">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            className="text-dark block w-80 rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="yourname@email.com"
            required
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className={`mt-4 w-full rounded px-4 py-2 text-white focus:ring-2 focus:outline-none md:mt-auto md:w-auto ${
              status === 'loading'
                ? 'bg-gray-400'
                : 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-300'
            }`}
          >
            {status === 'loading' ? 'Submitting...' : 'Submit'}
          </button>
        </form>
        {status === 'success' && (
          <p className="mt-4 text-green-500">Thanks for subscribing! Please confirm your email.</p>
        )}
        {status === 'error' && (
          <p className="mt-4 text-red-500">Something went wrong. Please try again.</p>
        )}
      </section>
    </>
  )
}

export default Newsletter