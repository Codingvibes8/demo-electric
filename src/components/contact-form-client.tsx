'use client'

import { useState } from 'react'
import { Send, CheckCircle, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function ContactFormClient() {
  const [isSuccess, setIsSuccess] = useState(false)
  const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSuccess(true)
    reset()
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center bg-background border border-primary/20 rounded-xl p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-foreground">Message Sent!</h3>
        <p className="mt-2 text-muted-foreground">
          {"Thank you for getting in touch. We'll get back to you within 24 hours."}
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="mt-6 text-sm text-primary hover:text-primary/80 font-semibold transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-background border border-border rounded-xl p-6 md:p-8 flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Full Name <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Smith"
            className={`w-full bg-secondary border ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'} rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 transition-colors`}
            {...register("name", { required: "Full Name is required" })}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="john@example.com"
            className={`w-full bg-secondary border ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'} rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 transition-colors`}
            {...register("email", { 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              }
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="07000 000 000"
            className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-colors"
            {...register("phone")}
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
            Service Required
          </label>
          <select
            id="service"
            className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-colors"
            {...register("service")}
          >
            <option value="">Select a service</option>
            <option value="air-conditioning">Air Conditioning Service</option>
            <option value="ev-charger">EV Charger Installation</option>
            <option value="safety-certificate">Electric Safety Certificate</option>
            <option value="flood-damage">Flood Damage Assessment</option>
            <option value="outdoor-lighting">Outdoor Lighting & Heating</option>
            <option value="pat-testing">PAT Testing</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          Message <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your project..."
          className={`w-full bg-secondary border ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'} rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 transition-colors resize-none`}
          {...register("message", { required: "Message is required" })}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  )
}