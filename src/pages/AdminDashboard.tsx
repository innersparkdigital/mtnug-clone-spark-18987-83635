import { useState, lazy, Suspense } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRole } from '@/hooks/useUserRole';
import { useAdminDashboard } from '@/hooks/useAdminDashboard';
import { usePagePermissions } from '@/hooks/usePagePermissions';
import { allWorkplaceCourses, getWorkplaceCourseById, careerTracks } from '@/lib/workplaceCourseData';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
const TrainingRegistrationsTab = lazy(() => import('@/components/admin/TrainingRegistrationsTab'));
const NewsletterTab = lazy(() => import('@/components/admin/NewsletterTab'));
const ReferralsTab = lazy(() => import('@/components/admin/ReferralsTab'));
const AdminUsersTab = lazy(() => import('@/components/admin/AdminUsersTab'));
const ContentTab = lazy(() => import('@/components/admin/ContentTab'));
const EmailLogTab = lazy(() => import('@/components/admin/EmailLogTab'));
const CorporateBookingsTab = lazy(() => import('@/components/admin/CorporateBookingsTab'));
const EmailSegmentsTab = lazy(() => import('@/components/admin/EmailSegmentsTab'));
const ChatAnalyticsTab = lazy(() => import('@/components/admin/ChatAnalyticsTab'));
const CrisisReviewQueueTab = lazy(() => import('@/components/admin/CrisisReviewQueueTab'));
const ChatLeadsTab = lazy(() => import('@/components/admin/ChatLeadsTab'));
const WhispersTab = lazy(() => import('@/components/admin/WhispersTab'));
const CrisisAlertsTab = lazy(() => import('@/components/admin/CrisisAlertsTab'));
const TherapistsTab = lazy(() => import('@/components/admin/TherapistsTab'));
const TherapistPortalAdminTab = lazy(() => import('@/components/admin/TherapistPortalAdminTab'));
const PasswordResetRequestsTab = lazy(() => import('@/components/admin/PasswordResetRequestsTab'));
const SpecialistsTab = lazy(() => import('@/components/admin/SpecialistsTab'));
const SiteSectionsTab = lazy(() => import('@/components/admin/SiteSectionsTab'));
const FeedbackTab = lazy(() => import('@/components/admin/FeedbackTab'));
const KenyaReferralsTab = lazy(() => import('@/components/admin/KenyaReferralsTab'));
const SearchConsoleTab = lazy(() => import('@/components/admin/SearchConsoleTab'));
const BacklinksTab = lazy(() => import('@/components/admin/BacklinksTab'));
const AdminOverviewTab = lazy(() => import('@/components/admin/AdminOverviewTab'));
const AdminClientsTab = lazy(() => import('@/components/admin/AdminClientsTab'));
const ClientTrackingTab = lazy(() => import('@/components/admin/ClientTrackingTab'));
const AdminSessionLogsTab = lazy(() => import('@/components/admin/AdminSessionLogsTab'));
const AdminEnquiriesTab = lazy(() => import('@/components/admin/AdminEnquiriesTab'));
const AdminRevenueTab = lazy(() => import('@/components/admin/AdminRevenueTab'));
const AdminSalesTrackingTab = lazy(() => import('@/components/admin/AdminSalesTrackingTab'));
const UpcomingSessionsTab = lazy(() => import('@/components/admin/UpcomingSessionsTab'));

const TabFallback = () => (
  <div className="flex items-center justify-center py-12">
    <Loader2 className="h-6 w-6 animate-spin text-primary" />
  </div>
);
import { 
  BookOpen, 
  GraduationCap, 
  Users, 
  TrendingUp,
  BarChart3,
  Loader2,
  Calendar,
  Target,
  Activity,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  ClipboardList,
  Mail,
  Stethoscope,
  Shield,
  FileText,
  Building2,
  UserCheck,
  MessageSquare,
  AlertOctagon,
  UserPlus,
  Mic,
  Home,
  Inbox,
  DollarSign,
  Link2,
  Globe,
  KeyRound
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useUserRole();
  const { hasPageAccess, loading: permLoading } = usePagePermissions();
  const { users, stats, loading: adminLoading } = useAdminDashboard();
  const [activeTab, setActiveTab] = useState<string | undefined>(undefined);

  if (authLoading || roleLoading || permLoading || adminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth?redirect=/learning/admin-dashboard" replace />;
  }

  // Allow if super admin OR has any granted page
  if (
    !isAdmin &&
    !hasPageAccess('learning') &&
    !hasPageAccess('registrations') &&
    !hasPageAccess('newsletter') &&
    !hasPageAccess('referrals') &&
    !hasPageAccess('finance') &&
    !hasPageAccess('content')
  ) {
    return <Navigate to="/learning/student-dashboard" replace />;
  }

  const defaultTab = isAdmin
    ? 'overview'
    : hasPageAccess('learning')
      ? 'learning'
      : hasPageAccess('registrations')
        ? 'registrations'
        : hasPageAccess('newsletter')
          ? 'newsletter'
          : hasPageAccess('referrals')
            ? 'referrals'
            : 'users';
  const currentTab = activeTab ?? defaultTab;

  const getCourseById = (courseId: string) => {
    return getWorkplaceCourseById(courseId) || allWorkplaceCourses.find(c => c.id === courseId);
  };

  // Calculate analytics data
  const courseEnrollments: Record<string, { enrolled: number; completed: number }> = {};
  const trackEnrollments: Record<string, number> = {};
  
  users.forEach(u => {
    u.enrollments.forEach((e: any) => {
      if (!courseEnrollments[e.course_id]) {
        courseEnrollments[e.course_id] = { enrolled: 0, completed: 0 };
      }
      courseEnrollments[e.course_id].enrolled++;
      if (e.completed_at) {
        courseEnrollments[e.course_id].completed++;
      }

      const course = getCourseById(e.course_id);
      if (course) {
        trackEnrollments[course.track] = (trackEnrollments[course.track] || 0) + 1;
      }
    });
  });

  // Top courses by enrollment
  const topCourses = Object.entries(courseEnrollments)
    .map(([courseId, data]) => {
      const course = getCourseById(courseId);
      return {
        id: courseId,
        title: course?.title || courseId,
        enrolled: data.enrolled,
        completed: data.completed,
        completionRate: data.enrolled > 0 ? Math.round((data.completed / data.enrolled) * 100) : 0
      };
    })
    .sort((a, b) => b.enrolled - a.enrolled)
    .slice(0, 5);

  // Track distribution data for pie chart
  const trackData = careerTracks.map(track => ({
    name: track.name,
    value: trackEnrollments[track.id] || 0,
    color: track.id === 'transitioning-to-work' ? '#22c55e' : 
           track.id === 'workplace-mental-health' ? '#3b82f6' : '#8b5cf6'
  })).filter(t => t.value > 0);

  // Recent enrollments
  const recentEnrollments = users
    .flatMap(u => u.enrollments.map((e: any) => ({
      ...e,
      userName: u.display_name || 'Anonymous',
      userAvatar: u.avatar_url
    })))
    .sort((a, b) => new Date(b.enrolled_at).getTime() - new Date(a.enrolled_at).getTime())
    .slice(0, 10);

  // Weekly activity from real enrollment timestamps (last 7 calendar days)
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
  const weeklyBuckets: Record<string, number> = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  users.forEach((u) => {
    u.enrollments.forEach((e: any) => {
      const t = new Date(e.enrolled_at).getTime();
      if (!Number.isFinite(t) || t < weekAgo) return;
      weeklyBuckets[dayNames[new Date(t).getDay()]] += 1;
    });
  });
  const weeklyData = (['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const).map((day) => ({
    day,
    enrollments: weeklyBuckets[day],
  }));
  const enrollmentsThisWeek = weeklyData.reduce((n, d) => n + d.enrollments, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 pt-20 sm:pt-24">
        {/* Admin Header */}
        <div className="mb-6 sm:mb-8">
          <Badge className="mb-2 bg-indigo-500/10 text-indigo-700 border-indigo-500/20 rounded-full px-3">
            Admin · Today first
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 tracking-tight">
            Platform management
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Start on Overview for bookings, crisis and sales — then open the section you need.
          </p>
          {isAdmin && (
            <div className="mt-4 flex flex-wrap gap-2">
              {(
                [
                  { value: 'overview', label: 'Today overview', Icon: Home },
                  { value: 'upcoming-sessions', label: 'Upcoming sessions', Icon: Calendar },
                  { value: 'sales-tracking', label: 'WhatsApp sales', Icon: Target },
                  { value: 'crisis-queue', label: 'Crisis queue', Icon: AlertOctagon },
                  { value: 'all-clients', label: 'All clients', Icon: Users },
                  { value: 'revenue', label: 'Revenue', Icon: DollarSign },
                ] as const
              ).map(({ value, label, Icon }) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={currentTab === value ? 'default' : 'outline'}
                  className="h-9 gap-1.5 rounded-full"
                  onClick={() => setActiveTab(value)}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </Button>
              ))}
              <Button type="button" size="sm" variant="outline" className="h-9 rounded-full" asChild>
                <Link to="/admin/finance">Finance</Link>
              </Button>
              <Button type="button" size="sm" variant="outline" className="h-9 rounded-full gap-1.5" asChild>
                <Link to="/corporate-admin">
                  <Building2 className="h-3.5 w-3.5" />
                  Corporate Wellbeing Admin
                </Link>
              </Button>
            </div>
          )}
        </div>

        <Tabs
          value={currentTab}
          onValueChange={setActiveTab}
          className="space-y-4 sm:space-y-6"
        >
          {isAdmin && (
            <div className="md:hidden space-y-3 sticky top-16 z-30 rounded-xl border bg-background/95 p-3 shadow-sm backdrop-blur">
              <label htmlFor="admin-mobile-section" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Dashboard section
              </label>
              <select
                id="admin-mobile-section"
                value={currentTab}
                onChange={(event) => {
                  if (event.target.value === 'finance') {
                    window.location.assign('/admin/finance');
                    return;
                  }
                  setActiveTab(event.target.value);
                }}
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <optgroup label="Daily work">
                  <option value="overview">Overview</option>
                  <option value="all-clients">All Clients</option>
                  <option value="upcoming-sessions">Upcoming Sessions</option>
                  <option value="sales-tracking">WhatsApp Sales</option>
                  <option value="session-logs">Session Logs</option>
                  <option value="enquiries">Enquiries</option>
                  <option value="revenue">Revenue</option>
                  <option value="therapists">Therapists</option>
                  <option value="therapist-portal">Therapist Portal</option>
                  <option value="password-resets">Password Resets</option>
                </optgroup>
                <optgroup label="Messages and safety">
                  <option value="chat-leads">Chat Leads</option>
                  <option value="crisis-queue">Crisis Queue</option>
                  <option value="crisis-alerts">Crisis Alerts</option>
                  <option value="feedback">Feedback</option>
                </optgroup>
                <optgroup label="Business and content">
                  <option value="finance">Finance & Accounts</option>
                  <option value="corporate-bookings">Corporate Bookings</option>
                  <option value="registrations">Training Registrations</option>
                  <option value="newsletter">Newsletter</option>
                  <option value="content">Content</option>
                  <option value="site-sections">Site Sections</option>
                  <option value="emails">Emails</option>
                  <option value="email-segments">Email Segments</option>
                </optgroup>
                <optgroup label="Reports and settings">
                  <option value="learning">Learning Analytics</option>
                  <option value="chat-analytics">AI Chat Analytics</option>
                  <option value="kenya-referrals">Traffic & Referrals</option>
                  <option value="search-console">Search Console</option>
                  <option value="backlinks">Backlinks</option>
                  <option value="referrals">Referrals</option>
                  <option value="whispers">Whispers</option>
                  <option value="specialists">Specialists</option>
                  <option value="users">Admin Users</option>
                </optgroup>
              </select>
              <div className="grid grid-cols-3 gap-2" aria-label="Quick access">
                {[
                  ['overview', 'Overview'],
                  ['all-clients', 'Clients'],
                  ['upcoming-sessions', 'Upcoming'],
                  ['sales-tracking', 'Sales'],
                  ['session-logs', 'Sessions'],
                  ['enquiries', 'Enquiries'],
                  ['revenue', 'Revenue'],
                ].map(([value, label]) => (
                  <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={currentTab === value ? 'default' : 'outline'}
                    className="h-10 px-2 text-xs"
                    onClick={() => setActiveTab(value)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <TabsList className={`${isAdmin ? 'hidden md:flex' : 'flex'} flex-wrap h-auto w-full justify-start gap-1 p-1 sticky top-20 z-20 bg-background/95 shadow-sm backdrop-blur`}>
            {isAdmin && (
              <TabsTrigger value="overview" className="gap-2">
                <Home className="h-4 w-4" />
                Overview
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="all-clients" className="gap-2">
                <Users className="h-4 w-4" />
                All Clients
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="upcoming-sessions" className="gap-2">
                <Calendar className="h-4 w-4" />
                Upcoming Sessions
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="session-logs" className="gap-2">
                <Activity className="h-4 w-4" />
                Session Logs
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="enquiries" className="gap-2">
                <Inbox className="h-4 w-4" />
                Enquiries
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="revenue" className="gap-2">
                <DollarSign className="h-4 w-4" />
                Revenue
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="sales-tracking" className="gap-2">
                <Target className="h-4 w-4" />
                WhatsApp Sales
              </TabsTrigger>
            )}
            {hasPageAccess('learning') && (
              <TabsTrigger value="learning" className="gap-2">
                <GraduationCap className="h-4 w-4" />
                Learning Analytics
              </TabsTrigger>
            )}
            {hasPageAccess('registrations') && (
              <TabsTrigger value="registrations" className="gap-2">
                <ClipboardList className="h-4 w-4" />
                Training Registrations
              </TabsTrigger>
            )}
            {hasPageAccess('newsletter') && (
              <TabsTrigger value="newsletter" className="gap-2">
                <Mail className="h-4 w-4" />
                Newsletter
              </TabsTrigger>
            )}
            {hasPageAccess('referrals') && (
              <TabsTrigger value="referrals" className="gap-2">
                <Stethoscope className="h-4 w-4" />
                Referrals
              </TabsTrigger>
            )}
            {hasPageAccess('content') && (
              <TabsTrigger value="content" className="gap-2">
                <FileText className="h-4 w-4" />
                Content
              </TabsTrigger>
            )}
            {hasPageAccess('finance') && (
              <TabsTrigger value="finance" className="gap-2" asChild>
                <Link to="/admin/finance">
                  <BarChart3 className="h-4 w-4" />
                  Finance & Accounts
                </Link>
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="users" className="gap-2">
                <Shield className="h-4 w-4" />
                Admin Users
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="emails" className="gap-2">
                <Mail className="h-4 w-4" />
                Emails
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="corporate-bookings" className="gap-2">
                <Building2 className="h-4 w-4" />
                Corporate Bookings
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="email-segments" className="gap-2">
                <UserCheck className="h-4 w-4" />
                Email Segments
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="chat-analytics" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                AI Chat Analytics
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="crisis-queue" className="gap-2">
                <AlertOctagon className="h-4 w-4" />
                Crisis Queue
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="chat-leads" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Chat Leads
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="whispers" className="gap-2">
                <Mic className="h-4 w-4" />
                Whispers
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="crisis-alerts" className="gap-2">
                <AlertOctagon className="h-4 w-4" />
                Crisis Alerts
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="therapists" className="gap-2">
                <Stethoscope className="h-4 w-4" />
                Therapists
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="therapist-portal" className="gap-2">
                <Stethoscope className="h-4 w-4" />
                Therapist Portal
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="password-resets" className="gap-2">
                <KeyRound className="h-4 w-4" />
                Password Resets
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="specialists" className="gap-2">
                <Stethoscope className="h-4 w-4" />
                Specialists
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="site-sections" className="gap-2">
                <FileText className="h-4 w-4" />
                Site Sections
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="feedback" className="gap-2">
                <FileText className="h-4 w-4" />
                Feedback
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="kenya-referrals" className="gap-2">
                <Globe className="h-4 w-4" />
                Traffic & Referrals
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="search-console" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Search Console
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="backlinks" className="gap-2">
                <Link2 className="h-4 w-4" />
                Backlinks
              </TabsTrigger>
            )}
          </TabsList>

          {isAdmin && (
            <TabsContent value="overview">
              <Suspense fallback={<TabFallback />}>
                <AdminOverviewTab onNavigate={(t) => setActiveTab(t)} />
              </Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="all-clients">
              <Tabs defaultValue="client-list" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="client-list">Client list</TabsTrigger>
                  <TabsTrigger value="client-tracking">New vs returning</TabsTrigger>
                </TabsList>
                <TabsContent value="client-list">
                  <Suspense fallback={<TabFallback />}><AdminClientsTab /></Suspense>
                </TabsContent>
                <TabsContent value="client-tracking">
                  <Suspense fallback={<TabFallback />}><ClientTrackingTab /></Suspense>
                </TabsContent>
              </Tabs>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="upcoming-sessions">
              <Suspense fallback={<TabFallback />}><UpcomingSessionsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="session-logs">
              <Suspense fallback={<TabFallback />}><AdminSessionLogsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="enquiries">
              <Suspense fallback={<TabFallback />}><AdminEnquiriesTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="revenue">
              <Suspense fallback={<TabFallback />}><AdminRevenueTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="sales-tracking">
              <Suspense fallback={<TabFallback />}><AdminSalesTrackingTab /></Suspense>
            </TabsContent>
          )}

          <TabsContent value="learning">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Learners</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                  <div className="flex items-center text-muted-foreground text-sm mt-1">
                    <span>{enrollmentsThisWeek} enrollments last 7 days</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Enrollments</p>
                  <p className="text-3xl font-bold">{stats.totalEnrollments}</p>
                  <div className="flex items-center text-muted-foreground text-sm mt-1">
                    <span>All-time course starts</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <BookOpen className="h-8 w-8 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Course Completions</p>
                  <p className="text-3xl font-bold">{stats.totalCompletions}</p>
                  <div className="flex items-center text-green-500 text-sm mt-1">
                    <ArrowUpRight className="h-4 w-4" />
                    <span>+15% this month</span>
                  </div>
                </div>
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg. Completion Rate</p>
                  <p className="text-3xl font-bold">{stats.averageProgress}%</p>
                  <div className="flex items-center text-red-500 text-sm mt-1">
                    <ArrowDownRight className="h-4 w-4" />
                    <span>-2% this month</span>
                  </div>
                </div>
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weekly Activity Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Weekly Enrollment Activity
              </CardTitle>
              <CardDescription>
                New enrollments per day this week
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Bar dataKey="enrollments" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Track Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Enrollment by Track
              </CardTitle>
              <CardDescription>
                Distribution across career tracks
              </CardDescription>
            </CardHeader>
            <CardContent>
              {trackData.length > 0 ? (
                <div className="flex items-center gap-8">
                  <div className="h-48 w-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie
                          data={trackData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {trackData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {trackData.map((track, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: track.color }}
                        />
                        <span className="text-sm">{track.name}</span>
                        <Badge variant="secondary">{track.value}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-48 flex items-center justify-center text-muted-foreground">
                  No enrollment data yet
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Top Courses & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Top Performing Courses
              </CardTitle>
              <CardDescription>
                Courses with highest enrollment
              </CardDescription>
            </CardHeader>
            <CardContent>
              {topCourses.length > 0 ? (
                <div className="space-y-4">
                  {topCourses.map((course, index) => (
                    <div key={course.id} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{course.title}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{course.enrolled} enrolled</span>
                          <span>•</span>
                          <span>{course.completionRate}% completion</span>
                        </div>
                      </div>
                      <Progress value={course.completionRate} className="w-16 h-2" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  No course data yet
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Enrollments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Recent Enrollments
              </CardTitle>
              <CardDescription>
                Latest learner activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentEnrollments.length > 0 ? (
                <div className="space-y-3">
                  {recentEnrollments.slice(0, 5).map((enrollment, index) => {
                    const course = getCourseById(enrollment.course_id);
                    return (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={enrollment.userAvatar || undefined} />
                          <AvatarFallback>
                            {(enrollment.userName || 'U').charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{enrollment.userName}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            enrolled in {course?.title || 'Unknown Course'}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(enrollment.enrolled_at).toLocaleDateString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  No recent enrollments
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* All Users Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              All Learners
            </CardTitle>
            <CardDescription>
              Complete learner progress overview
            </CardDescription>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No learners have enrolled yet
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Learner</TableHead>
                    <TableHead>Enrolled</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Lessons</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map(u => {
                    const enrolledCount = u.enrollments.length;
                    const completedCount = u.enrollments.filter((e: any) => e.completed_at).length;
                    const lessonsCompleted = u.lessonProgress.filter((p: any) => p.completed).length;
                    const totalLessons = u.lessonProgress.length;
                    const progressPercent = totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;

                    return (
                      <TableRow key={u.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={u.avatar_url || undefined} />
                              <AvatarFallback>
                                {(u.display_name || 'U').charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">
                              {u.display_name || 'Anonymous Learner'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{enrolledCount}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={completedCount > 0 ? "default" : "outline"} 
                            className={completedCount > 0 ? "bg-green-500" : ""}
                          >
                            {completedCount}
                          </Badge>
                        </TableCell>
                        <TableCell>{lessonsCompleted}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={progressPercent} className="w-16 h-2" />
                            <span className="text-sm">{progressPercent}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(u.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
          </TabsContent>

          <TabsContent value="registrations">
            <Suspense fallback={<TabFallback />}><TrainingRegistrationsTab /></Suspense>
          </TabsContent>

          <TabsContent value="newsletter">
            <Suspense fallback={<TabFallback />}><NewsletterTab /></Suspense>
          </TabsContent>

          <TabsContent value="referrals">
            <Suspense fallback={<TabFallback />}><ReferralsTab /></Suspense>
          </TabsContent>

          <TabsContent value="content">
            <Suspense fallback={<TabFallback />}><ContentTab /></Suspense>
          </TabsContent>

          {isAdmin && (
            <TabsContent value="users">
              <Suspense fallback={<TabFallback />}><AdminUsersTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="emails">
              <Suspense fallback={<TabFallback />}><EmailLogTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="corporate-bookings">
              <Suspense fallback={<TabFallback />}><CorporateBookingsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="email-segments">
              <Suspense fallback={<TabFallback />}><EmailSegmentsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="chat-analytics">
              <Suspense fallback={<TabFallback />}><ChatAnalyticsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="crisis-queue">
              <Suspense fallback={<TabFallback />}><CrisisReviewQueueTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="chat-leads">
              <Suspense fallback={<TabFallback />}><ChatLeadsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="whispers">
              <Suspense fallback={<TabFallback />}><WhispersTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="crisis-alerts">
              <Suspense fallback={<TabFallback />}><CrisisAlertsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="therapists">
              <Suspense fallback={<TabFallback />}><TherapistsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="therapist-portal">
              <Suspense fallback={<TabFallback />}><TherapistPortalAdminTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="password-resets">
              <Suspense fallback={<TabFallback />}><PasswordResetRequestsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="specialists">
              <Suspense fallback={<TabFallback />}><SpecialistsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="site-sections">
              <Suspense fallback={<TabFallback />}><SiteSectionsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="feedback">
              <Suspense fallback={<TabFallback />}><FeedbackTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="kenya-referrals">
              <Suspense fallback={<TabFallback />}><KenyaReferralsTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="search-console">
              <Suspense fallback={<TabFallback />}><SearchConsoleTab /></Suspense>
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="backlinks">
              <Suspense fallback={<TabFallback />}><BacklinksTab /></Suspense>
            </TabsContent>
          )}
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
