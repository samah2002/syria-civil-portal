import { Routes, Route, Navigate } from "react-router-dom";
import {
  Home,
  Services,
  ServiceDetails,
  Track,
  Help,
} from "./pages/PublicPages";
import {
  Login,
  CitizenDashboard,
  Apply,
  RequestDetails,
  EmployeeDashboard,
  EmployeeRequestReview,
  AdminDashboard,
} from "./pages/AppPages";
import { useApp } from "./context/AppContext";
import {
  ScrollToTop,
  ClipboardGuard,
  NotFound,
} from "./components/AppUtilities";
function Guard({ roles, children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role))
    return (
      <Navigate
        to={
          user.role === "citizen"
            ? "/dashboard"
            : user.role === "employee"
              ? "/employee"
              : "/admin"
        }
        replace
      />
    );
  return children;
}
export default function App() {
  return (
    <>
      <ScrollToTop />
      <ClipboardGuard />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/track" element={<Track />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <Guard roles={["citizen"]}>
              <CitizenDashboard />
            </Guard>
          }
        />
        <Route
          path="/apply/:id"
          element={
            <Guard roles={["citizen"]}>
              <Apply />
            </Guard>
          }
        />
        <Route
          path="/requests/:id"
          element={
            <Guard roles={["citizen", "employee", "admin"]}>
              <RequestDetails />
            </Guard>
          }
        />
        <Route
          path="/employee/requests/:id"
          element={
            <Guard roles={["employee", "admin"]}>
              <EmployeeRequestReview />
            </Guard>
          }
        />
        <Route
          path="/employee"
          element={
            <Guard roles={["employee", "admin"]}>
              <EmployeeDashboard />
            </Guard>
          }
        />
        <Route
          path="/admin"
          element={
            <Guard roles={["admin"]}>
              <AdminDashboard />
            </Guard>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
