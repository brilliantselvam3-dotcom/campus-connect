import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AcademicBackdrop } from './components/AcademicBackdrop';
import { HomeScreen } from './components/HomeScreen';
import { LoadingSkeleton, PageTransition } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { StaffDashboard } from './components/StaffDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { CampusProvider, useCampus } from './context/CampusContext';

const AppShell: React.FC = () => {
  const { session, isLoading } = useCampus();

  const routeKey = isLoading
    ? 'loading'
    : !session
    ? 'home'
    : session.role === 'student'
    ? 'student-dashboard'
    : `staff-dashboard-${session.staffId ?? 'default'}`;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/50">
      <AcademicBackdrop />
      {session && <Navbar />}
      <PageTransition routeKey={routeKey}>
        {isLoading ? (
          <LoadingSkeleton />
        ) : !session ? (
          <HomeScreen />
        ) : session.role === 'student' ? (
          <StudentDashboard />
        ) : (
          <StaffDashboard />
        )}
      </PageTransition>
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CampusProvider>
        <AppShell />
      </CampusProvider>
    </MotionConfig>
  );
}

export default App;
