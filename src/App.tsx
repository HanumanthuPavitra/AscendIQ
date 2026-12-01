import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import DashboardSkeleton from './components/DashboardSkeleton';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastContainer } from './components/Toast';
import OfflineDetector from './components/OfflineDetector';

// Route-based lazy chunking and loading optimize speed on initial page boot
const LandingPage = lazy(() => import('./views/LandingPage'));
const AuthSelection = lazy(() => import('./views/AuthSelection'));
const StudentLogin = lazy(() => import('./views/StudentLogin'));
const StudentRegister = lazy(() => import('./views/StudentRegister'));
const AdminLogin = lazy(() => import('./views/AdminLogin'));
const StudentDashboard = lazy(() => import('./views/StudentDashboard'));
const StudentCompanies = lazy(() => import('./views/StudentCompanies'));
const CompanyOverview = lazy(() => import('./components/CompanyOverview'));
const CompanySkillsPage = lazy(() => import('./components/CompanySkillsPage'));
const CompanyInterviewQuestionsPage = lazy(() => import('./components/CompanyInterviewQuestionsPage'));
const StudentMockTests = lazy(() => import('./views/StudentMockTests'));
const StudentProfile = lazy(() => import('./views/StudentProfile'));
const Onboarding = lazy(() => import('./views/Onboarding'));
const ResumeUpload = lazy(() => import('./views/ResumeUpload'));
const AdminDashboard = lazy(() => import('./views/AdminDashboard'));
const DashboardOverview = lazy(() => import('./views/DashboardOverview'));
const Settings = lazy(() => import('./views/Settings'));
const ResumeAuditor = lazy(() => import('./views/ResumeAuditor'));

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<DashboardSkeleton />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthSelection />} />
              <Route path="/student/login" element={<StudentLogin />} />
              <Route path="/student/register" element={<StudentRegister />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              
              {/* Secured Student Dashboard and Prep Workspace */}
              <Route 
                path="/student/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardOverview />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/analysis" 
                element={
                  <ProtectedRoute>
                    <StudentDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/auditor" 
                element={
                  <ProtectedRoute>
                    <ResumeAuditor />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/companies" 
                element={
                  <ProtectedRoute>
                    <StudentCompanies />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/mock-tests" 
                element={
                  <ProtectedRoute>
                    <StudentMockTests />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/profile" 
                element={
                  <ProtectedRoute>
                    <StudentProfile />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/onboarding" 
                element={
                  <ProtectedRoute>
                    <Onboarding />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/resume-upload" 
                element={
                  <ProtectedRoute>
                    <ResumeUpload />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardOverview />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/companies" 
                element={
                  <ProtectedRoute>
                    <StudentCompanies />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/company/:companyId" 
                element={
                  <ProtectedRoute>
                    <CompanyOverview />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/companies/:companyId" 
                element={
                  <ProtectedRoute>
                    <CompanyOverview />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/companies/:companyId/skills" 
                element={
                  <ProtectedRoute>
                    <CompanySkillsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/companies/:companyId/interview-questions" 
                element={
                  <ProtectedRoute>
                    <CompanyInterviewQuestionsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/mock-tests" 
                element={
                  <ProtectedRoute>
                    <StudentMockTests />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <StudentProfile />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin/dashboard" 
                element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                } 
              />
              {/* Safe fallback for any unmatched parameters */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <ToastContainer />
          <OfflineDetector />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}


