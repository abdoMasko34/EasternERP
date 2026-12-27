import { UserProfileIcon, ArrowDown } from "../../../assests/imgs";
import { useState } from "react";
import { useNavigate } from "react-router";
const LoginMenu = () => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <div
        style={{ display: "flex" }}
        onClick={() => {
          setOpenMenu((op) => !op);
        }}
      >
        <UserProfileIcon
          style={{
            height: "1.5rem",
            width: "1.5rem",
            borderRadius: "50%",
            border: "0.5px solid #ddd",
            margin: "auto 0.5rem",
          }}
        />
        <p style={{ fontSize: "1rem" }}>
          {/* {authState?.email.substring(0, authState.email.indexOf("@"))} */}
          {/* {currentUser?.email || "Guest"} */}
        </p>

        <ArrowDown
          style={{
            border: "1px solid #efefef",
            borderRadius: "50%",
            boxShadow: "rgba(0, 0, 0, 0.03) 1px 1px 10px 1px",
            transition: "transform 0.5s ease",
            ...(openMenu && { transform: "rotate(180deg)" }),
          }}
        />
      </div>
      {openMenu && (
        <ul
          onMouseLeave={() => setOpenMenu(false)}
          className="menu"
          style={{
            listStyle: "none",
            width: "200px",
            opacity: openMenu ? "1" : "0",
            position: "absolute",
            top: 0,
            left: "40px",
            zIndex: 5,
            backgroundColor: "#fff",
            boxShadow: "2px 0 10px rgba(0, 0, 0, 0.1)",

            transform: "translateY(20px)",
            transition: " opacity 0.3s ease, transform 0.3s ease",
            overflow: "hidden",
          }}
        >
          <li
            style={{
              cursor: "pointer",
            }}
            onClick={() => navigate("/auth/login")}
          >
            signIn
          </li>
          <li
            style={{
              cursor: "pointer",
            }}
            // onClick={() => signInWithGoogle()}
          >
            signIn With Google
          </li>
          <li
            style={{
              cursor: "pointer",
            }}
            // onClick={() => handleLogout()}
          >
            logout
          </li>
        </ul>
      )}
    </div>
  );
};

export default LoginMenu;
