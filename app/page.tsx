import Link from "next/link"

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-indigo-100 dark:from-indigo-900 dark:to-indigo-800 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-200 mb-6">
            Welcome to EventHub
          </h1>
          <p className="text-xl text-indigo-600 dark:text-indigo-300 max-w-2xl mx-auto">
            Your all-in-one platform for creating, managing, and discovering events
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
              <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Create Events</h3>
            <p className="text-indigo-600 dark:text-indigo-300">
              Easily create and customize events with our intuitive interface
            </p>
          </div>
          
          <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
              <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Manage Events</h3>
            <p className="text-indigo-600 dark:text-indigo-300">
              Track attendees, manage RSVPs, and handle all event logistics
            </p>
          </div>
          
          <div className="bg-white dark:bg-indigo-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 mb-4 bg-indigo-100 rounded-full dark:bg-indigo-700">
              <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a2 2 0 100-4H9a2 2 0 100 4zm0 0a5 5 0 015-5m0 2a3 3 0 11-3 3" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Discover Events</h3>
            <p className="text-indigo-600 dark:text-indigo-300">
              Find exciting events happening near you and around the world
            </p>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4">
          <Link
            href="/events"
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-300"
          >
            Browse Events
          </Link>
          <Link
            href="/events/new"
            className="px-8 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-medium border border-indigo-200 rounded-lg hover:text-indigo-800 transition-colors duration-300 dark:border-indigo-700 dark:hover:bg-indigo-800 dark:hover:text-indigo-200"
          >
            Create Event
          </Link>
        </div>
        
        <div className="mt-16 pt-8 border-t border-indigo-200 dark:border-indigo-700">
          <p className="text-indigo-500 dark:text-indigo-400 text-sm">
            © {new Date().getFullYear()} EventHub. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}