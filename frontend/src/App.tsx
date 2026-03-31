import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/contexts/ThemeContext';
import PublicLayout from '@/layouts/PublicLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import {
  LayoutDashboard, Building2, CreditCard, BarChart3, Settings,
  Users, MapPin, Dumbbell, UserCog, Calendar, Wrench,
  Activity, User, Crown, TrendingUp, Receipt,
  ClipboardList, UsersRound, CalendarCheck, Apple, UtensilsCrossed
} from 'lucide-react';

// Public Pages
import HomePage from '@/pages/public/HomePage';
import AboutPage from '@/pages/public/AboutPage';
import PricingPage from '@/pages/public/PricingPage';
import FeaturesPage from '@/pages/public/FeaturesPage';
import ContactPage from '@/pages/public/ContactPage';
import TrainersPage from '@/pages/public/TrainersPage';

// Auth Pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';

// Super Admin Pages
import SADashboard from '@/pages/super-admin/DashboardPage';
import SAGyms from '@/pages/super-admin/GymsPage';
import SAPlans from '@/pages/super-admin/PlansPage';
import SARevenue from '@/pages/super-admin/RevenuePage';
import SASettings from '@/pages/super-admin/SettingsPage';

// Gym Admin Pages
import GADashboard from '@/pages/gym-admin/DashboardPage';
import GABranches from '@/pages/gym-admin/BranchesPage';
import GAMembers from '@/pages/gym-admin/MembersPage';
import GATrainers from '@/pages/gym-admin/TrainersPage';
import GAStaff from '@/pages/gym-admin/StaffPage';
import GAClasses from '@/pages/gym-admin/ClassesPage';
import GAEquipment from '@/pages/gym-admin/EquipmentPage';
import GAAttendance from '@/pages/gym-admin/AttendancePage';

// Member Pages
import MemDashboard from '@/pages/member/DashboardPage';
import MemProfile from '@/pages/member/ProfilePage';
import MemMembership from '@/pages/member/MembershipPage';
import MemClassBooking from '@/pages/member/ClassBookingPage';
import MemWorkout from '@/pages/member/WorkoutPlanPage';
import MemProgress from '@/pages/member/ProgressPage';
import MemPayments from '@/pages/member/PaymentsPage';
import MemAttendance from '@/pages/member/AttendancePage';
import MemDiet from '@/pages/member/DietPlanPage';

// Trainer Pages
import TrDashboard from '@/pages/trainer/DashboardPage';
import TrMemberProgress from '@/pages/trainer/MemberProgressPage';
import TrWorkoutCreator from '@/pages/trainer/WorkoutCreatorPage';
import TrClassMgmt from '@/pages/trainer/ClassManagementPage';
import TrDietPlanner from '@/pages/trainer/DietPlannerPage';

// Nav configurations
const superAdminNav = [
  { to: '/super-admin', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/super-admin/gyms', label: 'Gym Organizations', icon: <Building2 size={18} /> },
  { to: '/super-admin/plans', label: 'Subscription Plans', icon: <CreditCard size={18} /> },
  { to: '/super-admin/revenue', label: 'Revenue Analytics', icon: <BarChart3 size={18} /> },
  { to: '/super-admin/settings', label: 'System Settings', icon: <Settings size={18} /> },
];

const gymAdminNav = [
  { to: '/gym-admin', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/gym-admin/branches', label: 'Branches', icon: <MapPin size={18} /> },
  { to: '/gym-admin/members', label: 'Members & Subs', icon: <Users size={18} /> },
  { to: '/gym-admin/attendance', label: 'Attendance', icon: <CalendarCheck size={18} /> },
  { to: '/gym-admin/trainers', label: 'Trainers', icon: <Dumbbell size={18} /> },
  { to: '/gym-admin/staff', label: 'Staff', icon: <UserCog size={18} /> },
  { to: '/gym-admin/classes', label: 'Classes', icon: <Calendar size={18} /> },
  { to: '/gym-admin/equipment', label: 'Equipment', icon: <Wrench size={18} /> },
];

const memberNav = [
  { to: '/member', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/member/profile', label: 'Profile', icon: <User size={18} /> },
  { to: '/member/membership', label: 'Membership', icon: <Crown size={18} /> },
  { to: '/member/attendance', label: 'Attendance', icon: <CalendarCheck size={18} /> },
  { to: '/member/classes', label: 'Class Booking', icon: <Calendar size={18} /> },
  { to: '/member/workout', label: 'Workout Plan', icon: <Dumbbell size={18} /> },
  { to: '/member/diet', label: 'Diet Plan', icon: <Apple size={18} /> },
  { to: '/member/progress', label: 'Progress', icon: <TrendingUp size={18} /> },
  { to: '/member/payments', label: 'Payments', icon: <Receipt size={18} /> },
];

const trainerNav = [
  { to: '/trainer', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/trainer/member-progress', label: 'Member Progress', icon: <Activity size={18} /> },
  { to: '/trainer/workout-creator', label: 'Workout Creator', icon: <ClipboardList size={18} /> },
  { to: '/trainer/diet-planner', label: 'Diet Planner', icon: <UtensilsCrossed size={18} /> },
  { to: '/trainer/classes', label: 'Class Management', icon: <UsersRound size={18} /> },
];

function SuperAdminLayout() {
  return <DashboardLayout navItems={superAdminNav} portalName="Super Admin" userName="Admin User" userRole="Platform Admin" />;
}

function GymAdminLayout() {
  return <DashboardLayout navItems={gymAdminNav} portalName="Gym Admin" userName="Sarah Chen" userRole="Gym Owner" />;
}

function MemberLayout() {
  return <DashboardLayout navItems={memberNav} portalName="Member Portal" userName="Alex Thompson" userRole="Premium Member" />;
}

function TrainerLayout() {
  return <DashboardLayout navItems={trainerNav} portalName="Trainer Portal" userName="Chris Hemsworth" userRole="Head Trainer" />;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Super Admin */}
          <Route element={<SuperAdminLayout />}>
            <Route path="/super-admin" element={<SADashboard />} />
            <Route path="/super-admin/gyms" element={<SAGyms />} />
            <Route path="/super-admin/plans" element={<SAPlans />} />
            <Route path="/super-admin/revenue" element={<SARevenue />} />
            <Route path="/super-admin/settings" element={<SASettings />} />
          </Route>

          {/* Gym Admin */}
          <Route element={<GymAdminLayout />}>
            <Route path="/gym-admin" element={<GADashboard />} />
            <Route path="/gym-admin/branches" element={<GABranches />} />
            <Route path="/gym-admin/members" element={<GAMembers />} />
            <Route path="/gym-admin/attendance" element={<GAAttendance />} />
            <Route path="/gym-admin/trainers" element={<GATrainers />} />
            <Route path="/gym-admin/staff" element={<GAStaff />} />
            <Route path="/gym-admin/classes" element={<GAClasses />} />
            <Route path="/gym-admin/equipment" element={<GAEquipment />} />
          </Route>

          {/* Member */}
          <Route element={<MemberLayout />}>
            <Route path="/member" element={<MemDashboard />} />
            <Route path="/member/profile" element={<MemProfile />} />
            <Route path="/member/membership" element={<MemMembership />} />
            <Route path="/member/attendance" element={<MemAttendance />} />
            <Route path="/member/classes" element={<MemClassBooking />} />
            <Route path="/member/workout" element={<MemWorkout />} />
            <Route path="/member/diet" element={<MemDiet />} />
            <Route path="/member/progress" element={<MemProgress />} />
            <Route path="/member/payments" element={<MemPayments />} />
          </Route>

          {/* Trainer */}
          <Route element={<TrainerLayout />}>
            <Route path="/trainer" element={<TrDashboard />} />
            <Route path="/trainer/member-progress" element={<TrMemberProgress />} />
            <Route path="/trainer/workout-creator" element={<TrWorkoutCreator />} />
            <Route path="/trainer/diet-planner" element={<TrDietPlanner />} />
            <Route path="/trainer/classes" element={<TrClassMgmt />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
