import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { apiRequest } from "../../api";

export type AuthUser = {
  id: string;
  email: string;
};

export type AuthState = {
  user: AuthUser | null;
  token: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

type Credentials = { email: string; password: string };
type SignupPayload = { email: string; password: string; name?: string };
type AuthResponse = { user: AuthUser; token: string };

const TOKEN_STORAGE_KEY = "auth_token";

function loadTokenFromStorage(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveTokenToStorage(token: string | null): void {
  try {
    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export const login = createAsyncThunk<AuthResponse, Credentials>(
  "api/v1/auth/login",
  async (body, { rejectWithValue }) => {
    try {
      return await apiRequest<AuthResponse, Credentials>(
        "api/v1/auth/login",
        "POST",
        body
      );
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const signup = createAsyncThunk<AuthResponse, SignupPayload>(
  "api/v1/auth/signup",
  async (body, { rejectWithValue }) => {
    try {
      return await apiRequest<AuthResponse, SignupPayload>(
        "api/v1/auth/signup",
        "POST",
        body
      );
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchMe = createAsyncThunk<
  AuthUser,
  void,
  { state: { auth: AuthState } }
>("api/v1/auth/me", async (_, { getState, rejectWithValue }) => {
  try {
    const token = getState().auth.token ?? loadTokenFromStorage();
    const res = await apiRequest<AuthUser>(
      "api/v1/auth/me",
      "GET",
      undefined,
      token ?? undefined
    );
    return res;
  } catch (err) {
    return rejectWithValue((err as Error).message);
  }
});

const initialState: AuthState = {
  user: null,
  token: loadTokenFromStorage(),
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      saveTokenToStorage(null);
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        login.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.status = "succeeded";
          state.user = action.payload.user;
          state.token = action.payload.token;
          saveTokenToStorage(action.payload.token);
        }
      )
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ?? action.error.message ?? "Login failed";
      })
      .addCase(signup.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        signup.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.status = "succeeded";
          state.user = action.payload.user;
          state.token = action.payload.token;
          saveTokenToStorage(action.payload.token);
        }
      )
      .addCase(signup.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ?? action.error.message ?? "Signup failed";
      })
      .addCase(fetchMe.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMe.fulfilled, (state, action: PayloadAction<AuthUser>) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
