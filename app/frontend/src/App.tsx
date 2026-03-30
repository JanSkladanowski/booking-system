import { Routes, Route, Navigate } from 'react-router-dom'

// Pages (uncomment as implemented)
// import { LoginPage } from '@/pages/LoginPage'
// import { RegisterPage } from '@/pages/RegisterPage'
// import { ServicesPage } from '@/pages/ServicesPage'
// import { BookingCalendarPage } from '@/pages/BookingCalendarPage'
// import { MyBookingsPage } from '@/pages/MyBookingsPage'
// import { ProviderDashboardPage } from '@/pages/ProviderDashboardPage'

export default function App() {
  return (
    <Routes>
      {/* Auth */}
      {/* <Route path="/login" element={<LoginPage />} /> */}
      {/* <Route path="/register" element={<RegisterPage />} /> */}

      {/* Customer */}
      {/* <Route path="/services" element={<ServicesPage />} /> */}
      {/* <Route path="/services/:serviceId/book" element={<BookingCalendarPage />} /> */}
      {/* <Route path="/my-bookings" element={<MyBookingsPage />} /> */}

      {/* Provider */}
      {/* <Route path="/dashboard" element={<ProviderDashboardPage />} /> */}

      {/* Default */}
      <Route path="/" element={<Navigate to="/services" replace />} />

      {/* Placeholder until pages are implemented */}
      <Route
        path="*"
        element={
          <div data-testid="placeholder-page" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <h1>🚧 Booking System</h1>
            <p>Pages will appear here as features are implemented.</p>
          </div>
        }
      />
    </Routes>
  )
}
