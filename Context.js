// ComplaintContext.js
import React, { createContext, useState } from "react";

export const ComplaintContext = createContext();

export const ContextProvider = ({ children }) => {
  const [complaints, setComplaints] = useState([]);
  const [userRole, setUserRole] = useState("null");
  const [userName, setUserName] = useState(""); // ✅ for identifying current user

  // Add new complaint
  const addComplaint = (newComplaint) => {
    setComplaints((prev) => [...prev, newComplaint]);
  };

  // Assign a complaint to a Field Engineer
  const assignComplaint = (id, engineerName) => {
    setComplaints((prevComplaints) =>
      prevComplaints.map((comp) =>
        // ✅ Correct
        comp.id === id ? { ...comp, assignedEngineer: engineerName } : comp
      )
    );
  };

  const updateComplaintStatus = (id, newStatus, newComments) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: newStatus, feComments: newComments } : c
      )
    );
  };

  const addFEComment = (id, commentObj) => {
    setComplaints((prev) =>
      prev.map((comp) => {
        if (comp.id === id) {
          const currentComments = Array.isArray(comp.feComments)
            ? comp.feComments
            : comp.feComments
            ? [{ text: comp.feComments, author: "Unknown", time: "" }]
            : [];

          return {
            ...comp,
            feComments: [...currentComments, commentObj],
          };
        }
        return comp;
      })
    );
  };

  // Get complaints assigned to a specific engineer
  const getAssignedComplaints = (engineerName) => {
    return complaints.filter((c) => c.assignedEngineer === engineerName); // ✅ correct key
  };

  // Edit a complaint by ID
  const editComplaint = (updatedComplaint) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === updatedComplaint.id ? updatedComplaint : c))
    );
  };

  // Delete a complaint by ID
  const deleteComplaint = (id) => {
    setComplaints((prev) => prev.filter((c) => c.id !== id));
  };
  const resolveComplaint = (id, feComments) => {
    updateComplaintStatus(id, "resolved", feComments);
  };

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        addComplaint,
        editComplaint,
        deleteComplaint,
        userRole,
        setUserRole,
        userName, // ✅ added
        setUserName, // ✅ added
        assignComplaint,
        getAssignedComplaints,
        updateComplaintStatus,
        resolveComplaint,
        addFEComment,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
};
