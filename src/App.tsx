import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MobileLayout } from "./layouts/MobileLayout";
import SplashPage from "./pages/Splash";
import OnboardingPage from "./pages/Onboarding";
import RoleSelectPage from "./pages/RoleSelect";
import SignUpPage from "./pages/SignUp";
import LoginPage from "./pages/Login";
import AssessmentPage from "./pages/Assessment";
import DashboardPage from "./pages/Dashboard";
import AdultDashboardPage from "./pages/AdultDashboard";
import ChildProfilesPage from "./pages/ChildProfiles";
import LiveMonitorPage from "./pages/LiveMonitor";
import AlertDetailPage from "./pages/AlertDetail";
import ProgressReportPage from "./pages/ProgressReport";
import DevelopmentalGamesPage from "./pages/DevelopmentalGames";
import GameSessionPage from "./pages/GameSession";
import AdultTrackingPage from "./pages/AdultTracking";
import PersonalChartsPage from "./pages/PersonalCharts";
import AdultExercisesPage from "./pages/AdultExercises";
import AdultExerciseSessionPage from "./pages/AdultExerciseSession";
import AdultRoutinesPage from "./pages/AdultRoutines";
import AdultSocialPage from "./pages/AdultSocial";
import AdultSensoryPage from "./pages/AdultSensory";
import AdultOverloadPage from "./pages/AdultOverload";
import AdultCommunicationPage from "./pages/AdultCommunication";
import AdultCrisisPage from "./pages/AdultCrisis";
import NotificationsPage from "./pages/Notifications";
import SettingsPage from "./pages/Settings";
import SensorPairingPage from "./pages/SensorPairing";
import ChildAccountsPage from "./pages/ChildAccounts";
import ChildDashboardPage from "./pages/ChildDashboard";
import DeviceSetupPage from "./pages/DeviceSetup";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MobileLayout />}>
          <Route path="/" element={<SplashPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/role-select" element={<RoleSelectPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/adult-dashboard" element={<AdultDashboardPage />} />
          <Route path="/child-profiles" element={<ChildProfilesPage />} />
          <Route path="/live-monitor" element={<LiveMonitorPage />} />
          <Route path="/alerts" element={<AlertDetailPage />} />
          <Route path="/progress-report" element={<ProgressReportPage />} />
          <Route path="/games" element={<DevelopmentalGamesPage />} />
          <Route path="/game-session" element={<GameSessionPage />} />
          <Route path="/adult-tracking" element={<AdultTrackingPage />} />
          <Route path="/personal-charts" element={<PersonalChartsPage />} />
          <Route path="/adult-exercises" element={<AdultExercisesPage />} />
          <Route path="/adult-exercise-session" element={<AdultExerciseSessionPage />} />
          <Route path="/adult-routines" element={<AdultRoutinesPage />} />
          <Route path="/adult-social" element={<AdultSocialPage />} />
          <Route path="/adult-sensory" element={<AdultSensoryPage />} />
          <Route path="/adult-overload" element={<AdultOverloadPage />} />
          <Route path="/adult-communication" element={<AdultCommunicationPage />} />
          <Route path="/adult-crisis" element={<AdultCrisisPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/settings/children" element={<ChildAccountsPage />} />
          <Route path="/child-dashboard" element={<ChildDashboardPage />} />
          <Route path="/device-setup" element={<DeviceSetupPage />} />
          <Route path="/sensor-pairing" element={<SensorPairingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
