'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Phone, Mail, User, FileText, MapPin, CheckCircle2, X } from 'lucide-react'

// Zod schema for form validation
const registrationSchema = z.object({
  patientName: z.string().min(1, 'Patient name is required'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits').regex(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format'),
  email: z.string().email('Invalid email address'),
  symptoms: z.string().optional(),
  requirements: z.string().optional(),
  treatmentLocation: z.enum(['At Clinic', 'Home Visit'], {
    required_error: 'Please select a treatment location',
  }),
})

type RegistrationFormData = z.infer<typeof registrationSchema>

export default function Home() {
  const [showToast, setShowToast] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  })

  const onSubmit = async (data: RegistrationFormData) => {
    // Simulate API call
    console.log('Registration Data:', data)
    
    // Show success toast
    setShowToast(true)
    
    // Reset form
    reset()
    
    // Hide toast after 5 seconds
    setTimeout(() => {
      setShowToast(false)
    }, 5000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-soft-blue-50 to-gray-50">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-5">
          <div className="bg-white rounded-lg shadow-lg border border-soft-blue-200 p-4 flex items-center gap-3 min-w-[300px]">
            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Registration Sent!</p>
              <p className="text-sm text-gray-600">We'll contact you soon.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-soft-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SW</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">SW Physio</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to SW Physio
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Your journey to recovery and wellness starts here. Register today to begin your personalized physical therapy treatment.
          </p>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Patient Registration Form</h3>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Patient Name */}
            <div>
              <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline h-4 w-4 mr-1" />
                Patient Name
              </label>
              <input
                type="text"
                id="patientName"
                {...register('patientName')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors ${
                  errors.patientName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter patient name"
              />
              {errors.patientName && (
                <p className="mt-1 text-sm text-red-600">{errors.patientName.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-1" />
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phoneNumber"
                {...register('phoneNumber')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors ${
                  errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter phone number"
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.phoneNumber.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-1" />
                Email
              </label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter email address"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Symptoms */}
            <div>
              <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="inline h-4 w-4 mr-1" />
                Symptoms
              </label>
              <textarea
                id="symptoms"
                {...register('symptoms')}
                rows={4}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors resize-none ${
                  errors.symptoms ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Describe your pain or condition"
              />
              {errors.symptoms && (
                <p className="mt-1 text-sm text-red-600">{errors.symptoms.message}</p>
              )}
            </div>

            {/* Requirements */}
            <div>
              <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="inline h-4 w-4 mr-1" />
                Requirements
              </label>
              <textarea
                id="requirements"
                {...register('requirements')}
                rows={4}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors resize-none ${
                  errors.requirements ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., Gender preference, Medical certificate"
              />
              {errors.requirements && (
                <p className="mt-1 text-sm text-red-600">{errors.requirements.message}</p>
              )}
            </div>

            {/* Treatment Location */}
            <div>
              <label htmlFor="treatmentLocation" className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline h-4 w-4 mr-1" />
                Treatment Location <span className="text-red-500">*</span>
              </label>
              <select
                id="treatmentLocation"
                {...register('treatmentLocation')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-soft-blue-500 focus:border-soft-blue-500 outline-none transition-colors bg-white ${
                  errors.treatmentLocation ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select treatment location</option>
                <option value="At Clinic">At Clinic</option>
                <option value="Home Visit">Home Visit</option>
              </select>
              {errors.treatmentLocation && (
                <p className="mt-1 text-sm text-red-600">{errors.treatmentLocation.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-soft-blue-600 hover:bg-soft-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Registration'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            © {new Date().getFullYear()} SW Physio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
