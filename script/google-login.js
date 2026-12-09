
import {
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { auth } from "../firebase-config.js";

const googleBtn = document.getElementById("googleLoginBtn");

googleBtn?.addEventListener("click", async () => {
  try {
    googleBtn.disabled = true;

    const provider = new GoogleAuthProvider();

    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    console.log("Google login successful!");
    console.log("Name:", user.displayName);
    console.log("Email:", user.email);

    window.location.href = "../index.html";

  } catch (error) {
    console.error("Google Login Error:", error);
    alert(error.message);

  } finally {
    googleBtn.disabled = false;
  }
});
