
import {
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { auth } from "../firebase-config.js";

const googleBtn = document.getElementById("googleSignupBtn");

googleBtn.addEventListener("click", async () => {
  try {
    googleBtn.disabled = true;

    const provider = new GoogleAuthProvider();

    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    console.log("Google authentication successful!");
    console.log("Name:", user.displayName);
    console.log("Email:", user.email);
    console.log("UID:", user.uid);

    alert(`Welcome to AURA, ${user.displayName}!`);

    window.location.href = "../index.html";

  } catch (error) {
    console.error(error);
    alert(error.message);

  } finally {
    googleBtn.disabled = false;
  }
});
