import React from "react";

interface User {
  firstName: string;
  lastName: string;
}

function formatName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

const FormatName: React.FC = () => {
  const user: User = {
    firstName: "Hoàng Văn",
    lastName: "Quân",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontSize: "20px" }}>
      
      <p>Họ và tên: {formatName(user)}</p>
    </div>
  );
};

export default FormatName;
