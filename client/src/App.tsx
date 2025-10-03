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

function Router() {
  return (
    <Switch>
      <Route path="/auth/login" component={Login} />
      <Route path="/" component={Dashboard} />
      <Route path="/kpis" component={KPIList} />
      <Route path="/kpis/assign/:id" component={KPIAssignment} />
      <Route path="/kpis/progress/:id" component={KPIProgress} />
      <Route path="/kpis/:id" component={KPIDetail} />
      <Route path="/kpis/:action/:id?" component={KPIForm} />
      <Route path="/users" component={UserList} />
      <Route path="/users/invite" component={UserInvite} />
      <Route path="/users/:id" component={UserDetail} />
      <Route path="/departments" component={DepartmentList} />
      <Route path="/departments/:id" component={DepartmentDetail} />
      <Route path="/departments/:action/:id?" component={DepartmentForm} />
      <Route path="/reports" component={Reports} />
      <Route path="/settings" component={Settings} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/profile" component={Profile} />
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
