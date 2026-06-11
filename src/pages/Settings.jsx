import React, { useState } from "react";
import {
  FaUserCog,
  FaLock,
  FaBell,
  FaMoon,
  FaSignOutAlt,
} from "react-icons/fa";

function Settings() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [passwords, setPasswords] =
    useState({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  const [notifications, setNotifications] =
    useState(true);

  const [darkMode, setDarkMode] =
    useState(false);

  const updateProfile = (e) => {
    e.preventDefault();

    alert(
      "Profile Updated Successfully"
    );
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (
      passwords.newPassword !==
      passwords.confirmPassword
    ) {
      return alert(
        "Passwords do not match"
      );
    }

    alert(
      "Password Changed Successfully"
    );
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Settings
        </h1>

        <div className="grid grid-cols-2 gap-8">

          {/* Profile */}

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold flex items-center gap-3 mb-5">
              <FaUserCog />
              Profile Settings
            </h2>

            <form
              onSubmit={updateProfile}
              className="space-y-4"
            >

              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded"
                placeholder="Name"
              />

              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded"
                placeholder="Email"
              />

              <button
                className="bg-blue-600 text-white px-6 py-3 rounded"
              >
                Save Changes
              </button>

            </form>

          </div>

          {/* Password */}

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold flex items-center gap-3 mb-5">
              <FaLock />
              Change Password
            </h2>

            <form
              onSubmit={changePassword}
              className="space-y-4"
            >

              <input
                type="password"
                placeholder="Current Password"
                className="w-full border p-3 rounded"
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    oldPassword:
                      e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="New Password"
                className="w-full border p-3 rounded"
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    newPassword:
                      e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border p-3 rounded"
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword:
                      e.target.value,
                  })
                }
              />

              <button
                className="bg-green-600 text-white px-6 py-3 rounded"
              >
                Update Password
              </button>

            </form>

          </div>

        </div>

        {/* Preferences */}

        <div className="grid grid-cols-2 gap-8 mt-8">

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold flex items-center gap-3 mb-5">
              <FaBell />
              Notifications
            </h2>

            <div className="flex justify-between items-center">

              <span>
                Enable Notifications
              </span>

              <input
                type="checkbox"
                checked={notifications}
                onChange={() =>
                  setNotifications(
                    !notifications
                  )
                }
                className="w-5 h-5"
              />

            </div>

          </div>

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold flex items-center gap-3 mb-5">
              <FaMoon />
              Appearance
            </h2>

            <div className="flex justify-between items-center">

              <span>
                Dark Mode
              </span>

              <input
                type="checkbox"
                checked={darkMode}
                onChange={() =>
                  setDarkMode(
                    !darkMode
                  )
                }
                className="w-5 h-5"
              />

            </div>

          </div>

        </div>

        {/* Account */}

        <div className="bg-white p-6 rounded-xl shadow mt-8">

          <h2 className="text-2xl font-bold mb-5">
            Account Information
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Name:</strong>{" "}
              {user?.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {user?.email}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {user?.role}
            </p>

          </div>

          <button
            onClick={logout}
            className="mt-6 bg-red-600 text-white px-6 py-3 rounded flex items-center gap-2"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;