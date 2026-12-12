PS C:\Users\JUAN P\Pictures\Juan_M\SENA\CODIGO\Ahorrapp-REACT> git grep -n -i google funcional -- Backend Frontend/src ":!*package-lock.json"
funcional:Backend/package.json:22:    "google-auth-library": "^11.3.0",
funcional:Backend/src/controllers/authController.js:5:const { OAuth2Client } = require("google-auth-library");
funcional:Backend/src/controllers/authController.js:10:const googleOAuthClient = new OAuth2Client();
funcional:Backend/src/controllers/authController.js:154:// ── POST /google ─────────────────────────────────────────────────────────────
funcional:Backend/src/controllers/authController.js:155:const loginWithGoogle = async (req, res) => {
funcional:Backend/src/controllers/authController.js:157:  const googleClientId = process.env.GOOGLE_CLIENT_ID;
funcional:Backend/src/controllers/authController.js:159:  if (!googleClientId) {
funcional:Backend/src/controllers/authController.js:162:      mensaje: "El inicio de sesión con Google no está configurado",
funcional:Backend/src/controllers/authController.js:169:      mensaje: "No se recibió el token de Google",
funcional:Backend/src/controllers/authController.js:173:  let googleUser;
funcional:Backend/src/controllers/authController.js:175:    const ticket = await googleOAuthClient.verifyIdToken({
funcional:Backend/src/controllers/authController.js:177:      audience: googleClientId,
funcional:Backend/src/controllers/authController.js:179:    googleUser = ticket.getPayload();
funcional:Backend/src/controllers/authController.js:183:      mensaje: "El token de Google no es válido o expiró",
funcional:Backend/src/controllers/authController.js:187:  if (!googleUser?.sub || !googleUser.email || googleUser.email_verified !== true) {
funcional:Backend/src/controllers/authController.js:190:      mensaje: "Google no devolvió una cuenta verificada",
funcional:Backend/src/controllers/authController.js:199:    const email = googleUser.email.trim().toLowerCase();
funcional:Backend/src/controllers/authController.js:216:      const names = (googleUser.name || "Usuario AhorrApp").trim().split(/\s+/);
funcional:Backend/src/controllers/authController.js:217:      const nombre = googleUser.given_name || names.shift() || "Usuario";
funcional:Backend/src/controllers/authController.js:218:      const apellido = googleUser.family_name || names.join(" ") || "";
funcional:Backend/src/controllers/authController.js:253:      mensaje: "Inicio de sesión con Google exitoso",
funcional:Backend/src/controllers/authController.js:269:    return handleServerError(res, error, "E
rror al iniciar sesión con Google");
funcional:Backend/src/controllers/authController.js:900:  loginWithGoogle,
funcional:Backend/src/routes/authRoutes.js:6:  loginWithGoogle,
funcional:Backend/src/routes/authRoutes.js:25:router.post("/google",                loginWithGoogle
);
funcional:Frontend/src/main.jsx:3:import { GoogleOAuthProvider } from '@react-oauth/google'
funcional:Frontend/src/main.jsx:9:const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.tri
m()
funcional:Frontend/src/main.jsx:13:    {googleClientId ? (
funcional:Frontend/src/main.jsx:14:      <GoogleOAuthProvider clientId={googleClientId}>
funcional:Frontend/src/main.jsx:16:      </GoogleOAuthProvider>
funcional:Frontend/src/pages/Login.jsx:3:import { GoogleLogin } from "@react-oauth/google";
funcional:Frontend/src/pages/Login.jsx:4:import { loginUser, loginWithGoogle } from "../services/ap
i";
funcional:Frontend/src/pages/Login.jsx:79:  const googleClientId = import.meta.env.VITE_GOOGLE_CLIE
NT_ID?.trim();
funcional:Frontend/src/pages/Login.jsx:141:  const handleGoogleSuccess = async (credentialResponse)
 => {
funcional:Frontend/src/pages/Login.jsx:144:      setError("Google no devolvió una credencial. Intén
talo nuevamente.");
funcional:Frontend/src/pages/Login.jsx:152:      const respuesta = await loginWithGoogle(idToken);
funcional:Frontend/src/pages/Login.jsx:154:        setError(respuesta.mensaje || "No fue posible in
iciar sesión con Google");
funcional:Frontend/src/pages/Login.jsx:163:      console.error("Error en inicio de sesión con Googl
e:", err);
funcional:Frontend/src/pages/Login.jsx:164:      setError(err.message || "Error de conexión al inic
iar sesión con Google");
funcional:Frontend/src/pages/Login.jsx:330:                {googleClientId ? (
funcional:Frontend/src/pages/Login.jsx:335:                    <GoogleLogin
funcional:Frontend/src/pages/Login.jsx:336:                      onSuccess={handleGoogleSuccess}
funcional:Frontend/src/pages/Login.jsx:337:                      onError={() => setError("No se pud
o completar el inicio de sesión con Google.")}
funcional:Frontend/src/pages/Login.jsx:347:                    El inicio de sesión con Google no es
tá configurado.
funcional:Frontend/src/services/api.google.test.js:2:import { API_URL, loginWithGoogle } from "./ap
i.js";
funcional:Frontend/src/services/api.google.test.js:8:describe("loginWithGoogle", () => {
funcional:Frontend/src/services/api.google.test.js:9:  it("sends Google's ID token to the backend a
uthentication endpoint", async () => {
funcional:Frontend/src/services/api.google.test.js:16:    const result = await loginWithGoogle("goo
gle-id-token");
funcional:Frontend/src/services/api.google.test.js:19:      `${API_URL}/auth/google`,
funcional:Frontend/src/services/api.google.test.js:24:        body: JSON.stringify({ idToken: "goog
le-id-token" }),
funcional:Frontend/src/services/api.google.test.js:40:        mensaje: "El inicio de sesión con Goo
gle no está configurado",
funcional:Frontend/src/services/api.google.test.js:45:    await expect(loginWithGoogle("google-id-t
oken")).rejects.toMatchObject({
funcional:Frontend/src/services/api.google.test.js:46:      message: "El inicio de sesión con Googl
e no está configurado",
funcional:Frontend/src/services/api.google.test.js:51:          mensaje: "El inicio de sesión con G
oogle no está configurado",
funcional:Frontend/src/services/api.js:87:export const loginWithGoogle = (idToken) =>
funcional:Frontend/src/services/api.js:88:  fetchPublicJSON(`${API_URL}/auth/google`, {
(END)


PS C:\Users\JUAN P\Pictures\Juan_M\SENA\CODIGO\Ahorrapp-REACT> git grep -n -i google Juan -- Backend Frontend/src ":!*package-lock.json"
Juan:Backend/package.json:23:    "google-auth-library": "^11.3.0",
Juan:Backend/src/controllers/authController.js:5:const { OAuth2Client } = require("google-auth-library");
Juan:Backend/src/controllers/authController.js:10:const googleOAuthClient = new OAuth2Client();
Juan:Backend/src/controllers/authController.js:150:// ── POST /google ─────────────────────────────────────────────────────────────
Juan:Backend/src/controllers/authController.js:151:const loginWithGoogle = async (req, res) => {
Juan:Backend/src/controllers/authController.js:153:  const googleClientId = process.env.GOOGLE_CLIENT_ID;
Juan:Backend/src/controllers/authController.js:155:  if (!googleClientId) {
Juan:Backend/src/controllers/authController.js:158:      mensaje: "El inicio de sesión con Google no está configurado",
Juan:Backend/src/controllers/authController.js:165:      mensaje: "No se recibió el token de Google",
Juan:Backend/src/controllers/authController.js:169:  let googleUser;
Juan:Backend/src/controllers/authController.js:171:    const ticket = await googleOAuthClient.verifyIdToken({
Juan:Backend/src/controllers/authController.js:173:      audience: googleClientId,
Juan:Backend/src/controllers/authController.js:175:    googleUser = ticket.getPayload();
Juan:Backend/src/controllers/authController.js:179:      mensaje: "El token de Google no es válido o expiró",
Juan:Backend/src/controllers/authController.js:183:  if (!googleUser?.sub || !googleUser.email || googleUser.email_verified !== true) {
Juan:Backend/src/controllers/authController.js:186:      mensaje: "Google no devolvió una cuenta verificada",
Juan:Backend/src/controllers/authController.js:195:    const email = googleUser.email.trim().toLowerCase();
Juan:Backend/src/controllers/authController.js:212:      const names = (googleUser.name || "Usuario AhorrApp").trim().split(/\s+/);
Juan:Backend/src/controllers/authController.js:213:      const nombre = googleUser.given_name || names.shift() || "Usuario";
Juan:Backend/src/controllers/authController.js:214:      const apellido = googleUser.family_name || names.join(" ") || "";
Juan:Backend/src/controllers/authController.js:249:      mensaje: "Inicio de sesión con Google exitoso",
Juan:Backend/src/controllers/authController.js:265:    return handleServerError(res, error, "Error 
al iniciar sesión con Google");
Juan:Backend/src/controllers/authController.js:697:  loginWithGoogle,
Juan:Backend/src/routes/authRoutes.js:6:  loginWithGoogle,
Juan:Backend/src/routes/authRoutes.js:25:router.post("/google",                loginWithGoogle);
Juan:Frontend/src/main.jsx:3:import { GoogleOAuthProvider } from '@react-oauth/google'
Juan:Frontend/src/main.jsx:9:const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim()
Juan:Frontend/src/main.jsx:13:    {googleClientId ? (
Juan:Frontend/src/main.jsx:14:      <GoogleOAuthProvider clientId={googleClientId}>
Juan:Frontend/src/main.jsx:16:      </GoogleOAuthProvider>
Juan:Frontend/src/services/api.google.test.js:2:import { API_URL, loginWithGoogle } from "./api.js"
;
Juan:Frontend/src/services/api.google.test.js:8:describe("loginWithGoogle", () => {
Juan:Frontend/src/services/api.google.test.js:9:  it("sends Google's ID token to the backend authen
tication endpoint", async () => {
Juan:Frontend/src/services/api.google.test.js:16:    const result = await loginWithGoogle("google-i
d-token");
Juan:Frontend/src/services/api.google.test.js:19:      `${API_URL}/auth/google`,
Juan:Frontend/src/services/api.google.test.js:24:        body: JSON.stringify({ idToken: "google-id
-token" }),
Juan:Frontend/src/services/api.google.test.js:40:        mensaje: "El inicio de sesión con Google n
o está configurado",
Juan:Frontend/src/services/api.google.test.js:45:    await expect(loginWithGoogle("google-id-token"
)).rejects.toMatchObject({
Juan:Frontend/src/services/api.google.test.js:46:      message: "El inicio de sesión con Google no 
está configurado",
Juan:Frontend/src/services/api.google.test.js:51:          mensaje: "El inicio de sesión con Google
 no está configurado",
Juan:Frontend/src/services/api.js:87:export const loginWithGoogle = (idToken) =>
Juan:Frontend/src/services/api.js:88:  fetchPublicJSON(`${API_URL}/auth/google`, {
(END)


el comando:
git grep -n bcryptjs Juan -- Backend/src

no trajo ningun cambio


PS C:\Users\JUAN P\Pictures\Juan_M\SENA\CODIGO\Ahorrapp-REACT> git diff funcional..Juan -- package.json
diff --git a/package.json b/package.json
index c145b35..8c6ba5b 100644
--- a/package.json
+++ b/package.json
@@ -5,6 +5,7 @@
   },
   "devDependencies": {
     "@tailwindcss/postcss": "^4.3.3",
+    "@vitest/coverage-v8": "^5.1.2",
     "autoprefixer": "^10.5.4",
     "axios": "^1.20.0",
     "postcss": "^8.5.26",
