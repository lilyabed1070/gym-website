// Load Firebase v8 SDKs (works on GitHub Pages)
document.write(`
  <script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js"><\/script>
  <script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-auth.js"><\/script>
`);

window.addEventListener("load", function () {

  // ✅ YOUR FIREBASE CONFIG
  const firebaseConfig = {
    apiKey: "AIzaSyD5y4RYG2rh0Pa0yeDMA6itV3qoCkmzRxs",
    authDomain: "oldbury-academy-gym-website.firebaseapp.com",
    projectId: "oldbury-academy-gym-website",
    storageBucket: "oldbury-academy-gym-website.firebasestorage.app",
    messagingSenderId: "739824542254",
    appId: "1:739824542254:web:147df68a2883ccd6e675bf"
  };

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  const auth = firebase.auth();

  // ✅ SIGN UP
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("signup-email").value;
      const password = document.getElementById("signup-password").value;

      auth.createUserWithEmailAndPassword(email, password)
        .then(() => {
          window.location.href = "dashboard.html";
        })
        .catch(err => {
          document.getElementById("signup-error").textContent = err.message;
        });
    });
  }

  // ✅ LOGIN
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;

      auth.signInWithEmailAndPassword(email, password)
        .then(() => {
          window.location.href = "dashboard.html";
        })
        .catch(err => {
          document.getElementById("login-error").textContent = err.message;
        });
    });
  }

  // ✅ LOGOUT
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      auth.signOut().then(() => {
        window.location.href = "index.html";
      });
    });
  }

  // ✅ PROTECT DASHBOARD
  if (window.location.pathname.endsWith("dashboard.html")) {
    auth.onAuthStateChanged(user => {
      if (!user) {
        window.location.href = "login.html";
      } else {
        const welcome = document.getElementById("welcome-text");
        if (welcome && user.email) {
          welcome.textContent = `Welcome, ${user.email}`;
        }
      }
    });
  }

});
