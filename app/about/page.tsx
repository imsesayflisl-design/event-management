import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-indigo-100 dark:from-indigo-900 dark:to-indigo-800 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-200 mb-6">
            About EventHub
          </h1>
          <p className="text-xl text-indigo-600 dark:text-indigo-300">
            A comprehensive event management platform designed to simplify event planning and participation
          </p>
        </div>
        
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-200 mb-8">
            Our Vision
          </h2>
          <p className="text-lg text-indigo-600 dark:text-indigo-300 leading-relaxed mb-6">
            To empower individuals and organizations to create meaningful connections through seamless event experiences.
          </p>
          <p className="text-lg text-indigo-600 dark:text-indigo-300 leading-relaxed">
            We believe that every event, whether big or small, deserves the tools to succeed. Our platform removes the complexity of event management so you can focus on what truly matters—creating memorable experiences.
          </p>
        </section>
        
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-200 mb-8">
            Key Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Event Creation</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Create stunning event pages with customizable templates, ticketing options, and RSVP management.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Attendee Management</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Track registrations, manage check-ins, and communicate with attendees effortlessly.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a2 2 0 100-4H9a2 2 0 100 4zm0 0a5 5 0 015-5m0 2a3 3 0 11-3 3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Discover & Explore</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Browse events by category, location, date, and popularity to find experiences that match your interests.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Analytics & Insights</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Gain valuable insights into event performance with real-time analytics and reporting tools.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M3 18h18" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Secure & Reliable</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Enterprise-grade security with data encryption, regular backups, and 99.9% uptime guarantee.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-center w-14 h-14 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H3a2 2 0 00-2 2v2m4-6h9l-3 3 3 3M3 20a2 2 0 002 2h10a2 2 0 002-2v-2M9 17V9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Mobile Responsive</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Fully responsive design that works seamlessly across all devices—desktop, tablet, and mobile.
              </p>
            </div>
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-200 mb-8">
            Who We Serve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-4">Event Organizers</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                From conferences and workshops to weddings and parties—we provide the tools you need to plan, promote, and execute successful events.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-4">Attendees</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Discover exciting events, RSVP with ease, manage your calendar, and connect with fellow attendees.
              </p>
            </div>
            
            <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-4">Venues & Vendors</h3>
              <p className="text-indigo-600 dark:text-indigo-300">
                Showcase your spaces and services, manage bookings, and grow your business through our platform.
              </p>
            </div>
          </div>
        </section>
        
        <div className="flex justify-center">
          <Link
            href="/events/new"
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-300"
          >
            Get Started Today
          </Link>
        </div>
        
        <div className="mt-16 pt-8 border-t border-indigo-200 dark:border-indigo-700">
          <p className="text-indigo-500 dark:text-indigo-400 text-sm text-center">
            © {new Date().getFullYear()} EventHub. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}