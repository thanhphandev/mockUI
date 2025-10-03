import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Header } from "@/components/Header";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import KPIList from "@/pages/KPIList";
import KPIDetail from "@/pages/KPIDetail";
import KPIForm from "@/pages/KPIForm";
import KPIAssignment from "@/pages/KPIAssignment";
import KPIProgress from "@/pages/KPIProgress";
import UserList from "@/pages/UserList";
import UserDetail from "@/pages/UserDetail";
import UserInvite from "@/pages/UserInvite";
import DepartmentList from "@/pages/DepartmentList";
import DepartmentDetail from "@/pages/DepartmentDetail";
import DepartmentForm from "@/pages/DepartmentForm";
import Reports from "@/pages/Reports";
import Settings from "@/pages/Settings";
import Notifications from "@/pages/Notifications";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import Analytics from "@/pages/Analytics";
import Calendar from "@/pages/Calendar";
import Help from "@/pages/Help";
import Activity from "@/pages/Activity";
import KPITemplates from "@/pages/KPITemplates";
import KPIReview from "@/pages/KPIReview";
import Teams from "@/pages/Teams";
import TeamDetail from "@/pages/TeamDetail";
import Goals from "@/pages/Goals";
import Integrations from "@/pages/Integrations";
import RolesPermissions from "@/pages/RolesPermissions";
import AuditLogs from "@/pages/AuditLogs";
import DataManagement from "@/pages/DataManagement";
import BulkOperations from "@/pages/BulkOperations";
import AdvancedSearch from "@/pages/AdvancedSearch";
import MobileView from "@/pages/MobileView";
import Onboarding from "@/pages/Onboarding";
import EmailTemplates from "@/pages/EmailTemplates";
import ComplianceDashboard from "@/pages/ComplianceDashboard";
import ApiDocumentation from "@/pages/ApiDocumentation";
import KPIHistory from "@/pages/KPIHistory";
import KPIAnalytics from "@/pages/KPIAnalytics";
import LicenseManagement from "@/pages/LicenseManagement";
import KPIDiscussions from "@/pages/KPIDiscussions";
import Announcements from "@/pages/Announcements";
import ExecutiveDashboard from "@/pages/ExecutiveDashboard";
import KnowledgeBase from "@/pages/KnowledgeBase";
import ReleaseNotes from "@/pages/ReleaseNotes";

function Router() {
  return (
    <Switch>
      <Route path="/auth/login" component={Login} />
      <Route path="/auth/register" component={Register} />
      <Route path="/auth/forgot-password" component={ForgotPassword} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/" component={Dashboard} />
      <Route path="/executive" component={ExecutiveDashboard} />
      <Route path="/kpis/overview" component={KPIList} />
      <Route path="/kpis/templates" component={KPITemplates} />
      <Route path="/kpis/review" component={KPIReview} />
      <Route path="/kpis/history/:id" component={KPIHistory} />
      <Route path="/kpis/analytics/:id" component={KPIAnalytics} />
      <Route path="/kpis/discussions/:id?" component={KPIDiscussions} />
      <Route path="/kpis/assign/:id" component={KPIAssignment} />
      <Route path="/kpis/progress/:id" component={KPIProgress} />
      <Route path="/kpis/create/:id?" component={KPIForm} />   {/* action như "create", "edit" */}
      <Route path="/kpis/edit/:id" component={KPIForm} />     {/* action như "create", "edit" */}
      <Route path="/kpi/bulk" component={BulkOperations} /> {/* action như "create", "edit" */}
      <Route path="/kpis/:id" component={KPIDetail} />         {/* chi tiết KPI */}
      <Route path="/users" component={UserList} />
      <Route path="/users/invite" component={UserInvite} />
      <Route path="/users/:id" component={UserDetail} />
      <Route path="/departments" component={DepartmentList} />
      <Route path="/departments/:action/:id?" component={DepartmentForm} />
      <Route path="/departments/:id" component={DepartmentDetail} />
      <Route path="/teams" component={Teams} />
      <Route path="/teams/:id" component={TeamDetail} />
      <Route path="/goals" component={Goals} />
      <Route path="/reports" component={Reports} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/activity" component={Activity} />
      <Route path="/announcements" component={Announcements} />
      <Route path="/integrations" component={Integrations} />
      <Route path="/settings" component={Settings} />
      <Route path="/settings/roles" component={RolesPermissions} />
      <Route path="/settings/audit-logs" component={AuditLogs} />
      <Route path="/settings/data" component={DataManagement} />
      <Route path="/settings/email-templates" component={EmailTemplates} />
      <Route path="/settings/compliance" component={ComplianceDashboard} />
      <Route path="/settings/api-docs" component={ApiDocumentation} />
      <Route path="/settings/license" component={LicenseManagement} />
      <Route path="/kpis/bulk" component={BulkOperations} />
      <Route path="/search" component={AdvancedSearch} />
      <Route path="/mobile" component={MobileView} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/profile" component={Profile} />
      <Route path="/knowledge" component={KnowledgeBase} />
      <Route path="/releases" component={ReleaseNotes} />
      <Route path="/help" component={Help} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
  } as React.CSSProperties;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1">
              <Header />
              <main className="flex-1 overflow-y-auto">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
