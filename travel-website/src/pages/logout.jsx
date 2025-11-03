import React, { useEffect, useState } from "react";
// src/logout.js
export default function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  