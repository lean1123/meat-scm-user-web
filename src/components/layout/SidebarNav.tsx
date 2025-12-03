import React from "react";
import { NavLink } from "react-router-dom";
import sections from "./sections";

const linkBase =
  "flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 transition-colors";

const SidebarNav: React.FC = () => {
  return (
    <div className="space-y-6">
      {sections.map((sec, idx) => (
        <div key={idx}>
          {sec.label && (
            <div className="px-3 pb-2 text-xs uppercase tracking-wide text-white/60">
              {sec.label}
            </div>
          )}
          <ul className="space-y-1">
            {sec.items.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive
                      ? `${linkBase} bg-white text-[#0B1B3F] font-semibold`
                      : `${linkBase} text-white/90`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="text-current">{item.icon}</span>
                      <span className="flex-1 text-sm">{item.label}</span>
                      {item.badge && (
                        <span
                          className={
                            isActive
                              ? "ml-2 rounded-full bg-[#0B1B3F]/10 px-2 text-xs font-medium text-[#0B1B3F]"
                              : "ml-2 rounded-full bg-white/20 px-2 text-xs font-medium text-white"
                          }
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default SidebarNav;
