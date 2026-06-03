import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginApi, registerCustomerApi } from '@/lib/api/auth.service';
import { getErrorMessage } from '@/lib/api/unwrap';
import { userFromAccessToken } from '@/lib/auth/jwt';
import type { AuthUser, LoginCredentials, RegisterCustomerPayload } from '@/lib/auth/types';

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  registerMessage: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  registerMessage: null,
};

export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      return await loginApi(credentials);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Đăng nhập thất bại'));
    }
  },
);

export const registerCustomerAsync = createAsyncThunk(
  'auth/registerCustomer',
  async (payload: RegisterCustomerPayload, { rejectWithValue }) => {
    try {
      const data = await registerCustomerApi(payload);
      if ('accessToken' in data && data.accessToken) {
        return { type: 'session' as const, data };
      }
      return {
        type: 'message' as const,
        message:
          (data as { message?: string }).message ??
          'Đăng ký thành công. Vui lòng kiểm tra email để xác thực tài khoản.',
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Đăng ký thất bại'));
    }
  },
);

function applyLoginData(
  state: AuthState,
  accessToken: string,
  refreshToken: string,
  user?: AuthUser | null,
) {
  state.accessToken = accessToken;
  state.refreshToken = refreshToken;
  state.user = user ?? userFromAccessToken(accessToken);
  state.isAuthenticated = Boolean(state.accessToken);
  state.error = null;
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSessionFromRedirectTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) {
      applyLoginData(state, action.payload.accessToken, action.payload.refreshToken);
    },
    updateTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) {
      applyLoginData(state, action.payload.accessToken, action.payload.refreshToken);
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
      state.registerMessage = null;
      state.isLoading = false;
    },
    clearAuthError(state) {
      state.error = null;
    },
    clearRegisterMessage(state) {
      state.registerMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        applyLoginData(
          state,
          action.payload.accessToken,
          action.payload.refreshToken,
          action.payload.user,
        );
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Đăng nhập thất bại';
      })
      .addCase(registerCustomerAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.registerMessage = null;
      })
      .addCase(registerCustomerAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.type === 'session') {
          applyLoginData(
            state,
            action.payload.data.accessToken,
            action.payload.data.refreshToken,
            action.payload.data.user,
          );
        } else {
          state.registerMessage = action.payload.message;
        }
      })
      .addCase(registerCustomerAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Đăng ký thất bại';
      });
  },
});

export const {
  setSessionFromRedirectTokens,
  updateTokens,
  logout,
  clearAuthError,
  clearRegisterMessage,
} = authSlice.actions;

export default authSlice.reducer;
