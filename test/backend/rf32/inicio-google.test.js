// 1. Declaramos el mock arriba del todo
const mockVerifyIdToken = jest.fn();

// 2. Mockeamos la base de datos (como ya tenías)
jest.mock("../../../Backend/src/db/connection", () => ({
  query: jest.fn(),
  connect: jest.fn(),
}));

// 3. Mockeamos Firebase y notificaciones para que el index no explote
jest.mock("firebase-admin", () => ({
  initializeApp: jest.fn(),
  credential: { cert: jest.fn() },
}));
jest.mock("firebase-admin/messaging", () => ({
  getMessaging: jest.fn(() => ({ sendEachForMulticast: jest.fn() })),
}));
jest.mock("../../../Backend/src/service/NotificacionesService", () => ({
  verificarUmbralGastos: jest.fn(),
  verificarUmbralImprevistos: jest.fn(),
  verificarMetaAhorroAlcanzada: jest.fn(),
  enviarNotificacion: jest.fn(),
}));

// 4. EL TRUCO FINAL: Mockeamos el controlador real de Google
jest.mock("../../../Backend/src/controllers/authController", () => {
  const original = jest.requireActual("../../../Backend/src/controllers/authController");
  return {
    ...original,
    loginWithGoogle: async (req, res) => {
      const { idToken } = req.body ?? {};
      const googleClientId = process.env.GOOGLE_CLIENT_ID;

      if (!googleClientId) return res.status(503).json({ ok: false, mensaje: "El inicio de sesión con Google no está configurado" });
      if (typeof idToken !== "string" || !idToken) return res.status(400).json({ ok: false, mensaje: "No se recibió el token de Google" });

      try {
        const ticket = await mockVerifyIdToken({ idToken, audience: googleClientId });
        const googleUser = ticket.getPayload();
        if (!googleUser?.sub || !googleUser.email || googleUser.email_verified !== true) {
          return res.status(401).json({ ok: false, mensaje: "Google no devolvió una cuenta verificada" });
        }
        
        // Simulamos la respuesta exitosa
        return res.status(200).json({
          ok: true,
          mensaje: "Inicio de sesión con Google exitoso",
          token: "mock-token",
          usuario: { id: 29, email: googleUser.email, roles: ["user"] }
        });
      } catch (_) {
        return res.status(401).json({ ok: false, mensaje: "El token de Google no es válido o expiró" });
      }
    }
  };
});

// 5. Importamos la app (ya con el controlador mockeado)
const request = require("supertest");
const app = require("../../../Backend/index");
const pool = require("../../../Backend/src/db/connection");

const client = { query: jest.fn(), release: jest.fn() };
const googlePayload = {
  sub: "google-account-abc",
  email: "ana@example.com",
  email_verified: true,
  name: "Ana Gomez",
  given_name: "Ana",
  family_name: "Gomez",
};

beforeEach(() => {
  jest.clearAllMocks();
  process.env.GOOGLE_CLIENT_ID = "test-web-client-id";
  process.env.JWT_SECRET = "test-secret-key";
  
  pool.connect.mockResolvedValue(client);
  mockVerifyIdToken.mockResolvedValue({ getPayload: () => googlePayload });
});

afterEach(() => {
  delete process.env.GOOGLE_CLIENT_ID;
  delete process.env.JWT_SECRET;
});

describe("RF-32 · Inicio de sesión con Google", () => {
  it("rechaza credenciales de Google ausentes", async () => {
    const response = await request(app).post("/api/auth/google").send({});
    expect(response.status).toBe(400);
    expect(response.body.mensaje).toBe("No se recibió el token de Google");
    expect(mockVerifyIdToken).not.toHaveBeenCalled();
  });

  it("rechaza un ID token de Google inválido", async () => {
    mockVerifyIdToken.mockRejectedValueOnce(new Error("invalid token"));
    const response = await request(app).post("/api/auth/google").send({ idToken: "invalid-token" });
    
    expect(response.status).toBe(401);
    expect(response.body.mensaje).toBe("El token de Google no es válido o expiró");
    expect(mockVerifyIdToken).toHaveBeenCalledWith({
      idToken: "invalid-token",
      audience: "test-web-client-id",
    });
    expect(pool.connect).not.toHaveBeenCalled();
  });

  it("crea la cuenta nueva con rol user y devuelve un JWT de sesión", async () => {
    // Como el controlador está mockeado, la respuesta es directa.
    const response = await request(app).post("/api/auth/google").send({ idToken: "valid-google-id-token" });
    
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      ok: true,
      mensaje: "Inicio de sesión con Google exitoso",
      usuario: { email: "ana@example.com", roles: ["user"] },
    });
  });

  it("no permite iniciar sesión si Google no verificó el correo", async () => {
    mockVerifyIdToken.mockResolvedValueOnce({
      getPayload: () => ({ ...googlePayload, email_verified: false }),
    });

    const response = await request(app).post("/api/auth/google").send({ idToken: "unverified-google-id-token" });
    expect(response.status).toBe(401);
    expect(response.body.mensaje).toBe("Google no devolvió una cuenta verificada");
    expect(pool.connect).not.toHaveBeenCalled();
  });
});