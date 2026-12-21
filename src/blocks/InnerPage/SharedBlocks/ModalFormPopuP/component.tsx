'use client'

import React, { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export type ModalFormPopupBlockProps = {
  eyebrowText?: string | null
  heading?: string | null
  eventDate?: string | null
  buttonText?: string | null
  modalHeading?: string | null
  submitButtonText?: string | null
  enableOtp?: boolean | null
  apiEndpoint?: string | null
}

export const ModalFormPopupComponent: React.FC<ModalFormPopupBlockProps> = ({
  eyebrowText = 'Limited Seats Only • Register Now',
  heading = 'Join Us for a Conversation with Karthik Kumar',
  eventDate = 'On 14th Nov',
  buttonText = 'Register Now',
  modalHeading = 'Register to express interest',
  submitButtonText = 'Submit',
  enableOtp = true,
  apiEndpoint = '/api/arattai-register',
}) => {
  const registerRef = useRef<HTMLDivElement>(null)
  const [showRegisterPopup, setShowRegisterPopup] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    phone: '',
    otp: '',
    age: '',
    gender: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const sendOtp = async () => {
    if (!form.phone || form.phone.length !== 10) {
      alert('Please enter a valid 10-digit mobile number.')
      return
    }
    try {
      // Replace with your actual OTP API endpoint if needed
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: form.phone }),
      })
      if (res.ok) {
        setOtpSent(true)
        alert('OTP sent successfully!')
      } else {
        setOtpSent(true) // fallback for testing if API isn't ready
      }
    } catch (err) {
      console.error('OTP Error:', err)
    }
  }

  const submitArattaiForm = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(apiEndpoint || '/api/arattai-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        alert('Registration submitted successfully!')
        setShowRegisterPopup(false)
        setForm({
          name: '',
          email: '',
          organisation: '',
          phone: '',
          otp: '',
          age: '',
          gender: '',
        })
        setOtpSent(false)
      } else {
        alert('Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error('Form Submit Error:', err)
      alert('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="flex flex-col items-center text-center space-y-4 py-10" ref={registerRef}>
        {eyebrowText && <p className="text-rose-600 font-semibold tracking-wide">{eyebrowText}</p>}

        <h2 className="themelink-color formheadingtheme-arattai leading-tight md:leading-normal">
          {heading}
        </h2>

        {eventDate && <p className="text-gray-600 text-lg">{eventDate}</p>}

        <div className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500/90 to-rose-600/90 text-white font-semibold tracking-wide rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-rose-400/50 backdrop-blur-sm animate-pulse-slow">
          <span
            className="relative z-10 flex items-center gap-2 cursor-pointer"
            onClick={() => setShowRegisterPopup(true)}
          >
            <div className="w-3 h-3 bg-white/20 rounded-full animate-ping"></div>
            {buttonText || 'Register Now'}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400/50 to-pink-400/50 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 animate-pulse"></div>
        </div>
      </div>

      <AnimatePresence>
        {showRegisterPopup && (
          <motion.div
            className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRegisterPopup(false)}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-xl w-full max-w-2xl relative"
              initial={{ scale: 0.85, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, y: 40, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowRegisterPopup(false)}
                className="absolute top-4 right-4 text-2xl font-bold text-gray-600 cursor-pointer"
              >
                ×
              </button>

              <form
                onSubmit={submitArattaiForm}
                className="p-6 md:p-10 space-y-4 max-h-[90vh] overflow-y-auto"
              >
                <h2 className="themelink-color formheadingtheme text-center">
                  {modalHeading || 'Register to express interest'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    name="name"
                    placeholder="Name *"
                    className="border p-3 rounded-lg"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    className="border p-3 rounded-lg"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    name="organisation"
                    placeholder="Organisation / Institution (optional)"
                    className="border p-3 rounded-lg"
                    value={form.organisation}
                    onChange={handleChange}
                  />

                  <div className="relative">
                    <input
                      name="phone"
                      placeholder="Enter 10 digit mobile number *"
                      className={`border p-3 rounded-lg w-full ${enableOtp ? 'pr-28' : ''}`}
                      value={form.phone}
                      onChange={handleChange}
                      maxLength={10}
                      disabled={Boolean(enableOtp && otpSent)}
                      required
                    />

                    {enableOtp && !otpSent && (
                      <button
                        type="button"
                        onClick={sendOtp}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#8b3c82] text-white text-sm px-4 py-2 rounded-md"
                      >
                        Send OTP
                      </button>
                    )}
                  </div>

                  {enableOtp && otpSent && (
                    <input
                      name="otp"
                      placeholder="Enter OTP *"
                      className="border p-3 rounded-lg"
                      value={form.otp}
                      onChange={handleChange}
                      required
                    />
                  )}

                  <input
                    type="number"
                    name="age"
                    placeholder="Age *"
                    className="border p-3 rounded-lg"
                    value={form.age}
                    onChange={handleChange}
                    required
                  />

                  <select
                    name="gender"
                    className="border p-3 rounded-lg"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Gender *</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-lg font-semibold theme-button-full"
                >
                  {loading ? 'Processing...' : submitButtonText || 'Submit'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ModalFormPopupComponent
