import React from "react";

const AdminIndex = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "800px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            background: "#d1d5db",
            padding: "20px",
            textAlign: "center",
          }}
        >
          Header
        </div>

        <div style={{ display: "flex", flex: 1, minHeight: "300px" }}>
          <div
            style={{
              width: "200px",
              background: "#3b82f6",
              color: "white",
              padding: "20px",
              textAlign: "center",
            }}
          >
            Menu
          </div>

          <div
            style={{
              flex: 1,
              margin: "10px",            
              background: "#9ca3af",     
              padding: "20px",
              textAlign: "center",
                    
            }}
          >
            Main
          </div>
        </div>

        <div
          style={{
            background: "#d1d5db",
            padding: "20px",
            textAlign: "center",
          }}
        >
          Footer
        </div>
      </div>
    </div>
  );
};

export default AdminIndex;
