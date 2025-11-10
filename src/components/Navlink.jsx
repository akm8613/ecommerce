import React, { forwardRef } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";

/**
 * NavLink.jsx
 * A wrapper for react-router-dom's NavLink that supports
 * active and pending styling classes like the original TS version.
 */
const NavLink = forwardRef(
  ({ className = "", activeClassName = "", pendingClassName = "", to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) => {
          let finalClass = className;
          if (isActive) finalClass += ` ${activeClassName}`;
          if (isPending) finalClass += ` ${pendingClassName}`;
          return finalClass.trim();
        }}
        {...props}
      />
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };
