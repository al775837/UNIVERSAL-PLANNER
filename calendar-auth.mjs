// Universal Calendar v1.1.0 TEST — authentication adapter.
// SDK modules are injected by the eventual bundled application entry point.
// Never load personal calendar data until onAccount reports verified identity.
export async function createCalendarAuth({ app, sdk, continueUrl, onAccount, remember = false }) {
  const allowed = new URL(continueUrl);
  if (allowed.protocol !== "https:" || allowed.origin !== "https://al775837.github.io" ||
      !allowed.pathname.startsWith("/UNIVERSAL-PLANNER/")) throw new Error("Invalid sign-in return URL");
  const auth = sdk.getAuth(app);
  const pendingKey = "universal-calendar-pending-email-v1";
  await sdk.setPersistence(auth, remember ? sdk.browserLocalPersistence : sdk.browserSessionPersistence);
  function verified(user) {
    return user && user.emailVerified ? Object.freeze({ uid: user.uid, email: user.email }) : null;
  }
  const unsubscribe = sdk.onIdTokenChanged(auth, user => onAccount(verified(user), Boolean(user && !user.emailVerified)));
  function emailAddress(email) {
    const value = String(email).trim();
    if (!value || !value.includes("@") || value.length > 254) throw new Error("Enter a valid email address");
    return value;
  }
  function assertOnline() {
    if (navigator.onLine === false) throw new Error("Connect to the internet to sign in");
  }
  return Object.freeze({
    async requestLink(email) {
      assertOnline();
      email = emailAddress(email);
      await sdk.sendSignInLinkToEmail(auth, email, { url: allowed.href, handleCodeInApp: true });
      try { sessionStorage.setItem(pendingKey, email); } catch {}
    },
    hasEmailLink(url = location.href) { return sdk.isSignInWithEmailLink(auth, url); },
    rememberedEmail() { try { return sessionStorage.getItem(pendingKey) || ""; } catch { return ""; } },
    async finishEmailLink(email, url = location.href) {
      assertOnline();
      if (!sdk.isSignInWithEmailLink(auth, url)) throw new Error("Invalid sign-in link");
      const result = await sdk.signInWithEmailLink(auth, emailAddress(email), url);
      if (!result.user.emailVerified) { await sdk.signOut(auth); throw new Error("Email verification required"); }
      try { sessionStorage.removeItem(pendingKey); } catch {}
      // Remove the one-time code from browser history after successful completion.
      history.replaceState(null, "", allowed.pathname);
      return verified(result.user);
    },
    async google() {
      assertOnline();
      const provider = new sdk.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await sdk.signInWithPopup(auth, provider);
      return verified(result.user);
    },
    async register(email, password) {
      assertOnline();
      const result = await sdk.createUserWithEmailAndPassword(auth, emailAddress(email), password);
      await sdk.sendEmailVerification(result.user);
      return { verificationRequired: true };
    },
    async password(email, password) {
      assertOnline();
      const result = await sdk.signInWithEmailAndPassword(auth, emailAddress(email), password);
      return { account: verified(result.user), verificationRequired: !result.user.emailVerified };
    },
    async resetPassword(email) {
      assertOnline();
      await sdk.sendPasswordResetEmail(auth, emailAddress(email));
    },
    async refreshVerification() {
      if (!auth.currentUser) return null;
      await sdk.reload(auth.currentUser);
      await sdk.getIdToken(auth.currentUser, true);
      return verified(auth.currentUser);
    },
    async signOut() { await sdk.signOut(auth); },
    currentAccount() { return verified(auth.currentUser); },
    dispose() { unsubscribe(); }
  });
}
