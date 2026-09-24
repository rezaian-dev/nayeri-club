import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Declared inline (not inferred from the server config) to keep client types light.
export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        phone: { type: "string", required: false },
        city: { type: "string", required: false },
        role: { type: "string", required: false },
      },
    }),
  ],
});
