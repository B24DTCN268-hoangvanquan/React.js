import React from "react";

type User = {
  name: string;
  gender: string;
  birthDate: string;
  email: string;
  address: string;
};

const UserInfo: React.FC = () => {
  
  const user: User = {
    name: "Hoàng Văn Quân",
    gender: "Nam",
    birthDate: "05/04/2006",
    email: "hvq@gmail.com",
    address: "Nghệ An",
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "white",
        color: "black",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Thông tin cá nhân
      </h2>
      <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
        <li>
          <strong>Họ và tên:</strong> {user.name}
        </li>
        <li>
          <strong>Giới tính:</strong> {user.gender}
        </li>
        <li>
          <strong>Ngày sinh:</strong> {user.birthDate}
        </li>
        <li>
          <strong>Email:</strong> {user.email}
        </li>
        <li>
          <strong>Địa chỉ:</strong> {user.address}
        </li>
      </ul>
    </div>
  );
};

export default UserInfo;
