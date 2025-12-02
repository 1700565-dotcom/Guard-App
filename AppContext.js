import React, { createContext, useContext, useState } from "react";

const DataContext = createContext(null);

function generateId(prefix = "") {
  return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 900).toString(36)}`;
}

export function DataProvider({ children }) {
  const [users, setUsers] = useState(() => {
    return [
      { id: "u_guard", firstName: "Guard", lastName: "One", username: "guard", password: "guard", role: "Guard", approved: true },
      { id: "u_hoa", firstName: "HOA", lastName: "Admin", username: "hoa", password: "1234", role: "HOA", approved: true },
      { id: "u_homeowner", firstName: "John", lastName: "Doe", username: "john", password: "home", role: "Homeowner", approved: true },
    ];
  });

  const [sessions, setSessions] = useState({ currentUserId: null });
  const [appointments, setAppointments] = useState([]);
  const [incidents, setIncidents] = useState(() => {
    return [
      { id: "INC001", desc: "Suspicious vehicle parked near block 5 for over an hour.", date: "2024-07-28", time: "14:30", homeowner: "N/A", status: "Investigating", reporterId: null, createdAt: new Date().toISOString() },
      { id: "INC002", desc: "Loud noise complaint from unit #12B.", date: "2024-07-28", time: "22:15", homeowner: "Mr. Smith (#12B)", status: "Resolved", reporterId: null, createdAt: new Date().toISOString() },
    ];
  });

  function registerVisitor({ firstName, lastName, age, gender, validId, username, password }) {
    if (!firstName || !lastName || !username || !password) {
      return { ok: false, message: "Please fill in required fields." };
    }
    if (users.some((u) => u.username === username)) {
      return { ok: false, message: "Username already taken." };
    }
    const newUser = {
      id: generateId("u_"),
      firstName,
      lastName,
      age,
      gender,
      validId,
      username,
      password,
      role: "Visitor",
      approved: false,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [newUser, ...prev]);
    return { ok: true, message: "Registered. Pending approval.", user: newUser };
  }

  function createInternalUser({ firstName, lastName, username, password, role }) {
    if (!firstName || !lastName || !username || !password || (role !== "Homeowner" && role !== "Guard")) {
      return { ok: false, message: "Missing required fields or invalid role." };
    }
    if (users.some((u) => u.username === username)) {
      return { ok: false, message: "Username already taken." };
    }
    const newUser = {
      id: generateId("u_"),
      firstName,
      lastName,
      username,
      password,
      role,
      approved: true,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [newUser, ...prev]);
    return { ok: true, message: `${role} account created successfully.`, user: newUser };
  }

  function login({ username, password, asRole }) {
    const user = users.find((u) => u.username === username && u.password === password);
    if (!user) return { ok: false, message: "Invalid credentials." };
    if (asRole && user.role !== asRole) return { ok: false, message: `Please login through the correct role (${user.role}).` };
    if (user.role === "Visitor" && !user.approved) return { ok: false, message: "Visitor account pending approval." };
    setSessions({ currentUserId: user.id });
    return { ok: true, user };
  }

  function logout() {
    setSessions({ currentUserId: null });
  }

  function getCurrentUser() {
    return users.find((u) => u.id === sessions.currentUserId) || null;
  }

  function createAppointment({ visitorId, homeownerName, relationship, purpose }) {
    if (!visitorId || !homeownerName) return { ok: false, message: "Missing required fields." };
    const appt = {
      id: generateId("A_"),
      visitorId,
      homeownerName,
      relationship,
      purpose,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [appt, ...prev]);
    return { ok: true, appt };
  }

  function getAppointmentsForVisitor(visitorId) {
    return appointments.filter((a) => a.visitorId === visitorId);
  }

  function createIncident({ desc, homeowner = "N/A", date, time, reporterId = null }) {
    if (!desc) return { ok: false, message: "Description required." };
    const inc = {
      id: generateId("INC_"),
      desc,
      date: date || new Date().toISOString().split("T")[0],
      time: time || new Date().toLocaleTimeString(),
      homeowner,
      status: "Investigating",
      reporterId,
      createdAt: new Date().toISOString(),
    };
    setIncidents((prev) => [inc, ...prev]);
    return { ok: true, inc };
  }

  function updateIncidentStatus(incidentId, status) {
    setIncidents((prev) => prev.map((inc) => (inc.id === incidentId ? { ...inc, status } : inc)));
    return { ok: true };
  }

  function deleteIncident(incidentId) {
    setIncidents((prev) => prev.filter((inc) => inc.id !== incidentId));
  }

  function approveVisitor(userId) {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, approved: true } : u)));
  }

  function rejectVisitor(userId) {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }

  function getPendingVisitors() {
    return users.filter((u) => u.role === "Visitor" && !u.approved);
  }

  function getAllVisitors() {
    return users.filter((u) => u.role === "Visitor");
  }

  function getIncidents() {
    return incidents.slice();
  }

  function getStats() {
    const totalVisitors = users.filter((u) => u.role === "Visitor").length;
    const activeVisitors = appointments.length;
    const totalIncidents = incidents.length;
    const pendingApprovals = getPendingVisitors().length;
    return { totalVisitors, activeVisitors, totalIncidents, pendingApprovals };
  }

  return (
    <DataContext.Provider
      value={{
        users,
        sessions,
        registerVisitor,
        createInternalUser,
        login,
        logout,
        getCurrentUser,
        createAppointment,
        getAppointmentsForVisitor,
        appointments,
        createIncident,
        getIncidents,
        updateIncidentStatus,
        deleteIncident,
        approveVisitor,
        rejectVisitor,
        getPendingVisitors,
        getAllVisitors,
        getStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useDataContext() {
  return useContext(DataContext);
}