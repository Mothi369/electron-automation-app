 
import { sessionProvider } from "../../utils/methods";
import { AUTH } from "../genericPaths";
import { postAPI, putAPI } from "../genericRequests";

interface IErp {
  name: string;
  isZatcaVerified: boolean;
  isErpConnected: boolean;
  createdAt: string;
  email: string;
  serviceId: string;
  password: string;
  accessToken: string;
  csr: string;
  csid: string;
  secret: string;
}

interface IOrganization {
  organizationAdmin: string;
  _id: string;
  name: string;
  users: string[];
  businesses: any[];
  taxRegNumber: string;
  address: string;
  country: string;
  contact: string;
  isDeleted: boolean;
  erps: IErp[];
  createdOn: string;
  __v: number;
  isActive: boolean;
  isVerified: boolean;
}

export type TUserAuthProps =
  | {
      isAuthenticated: boolean;
      _id: string;
      firstName: string | null;
      lastName: string | null;
      profileImage: string | null;
      lastLogin: string;
      phone: string;
      email: string;
      username: string;
      address: string | null;
      preferences: any;
      role: string;
      businesses: string[];
      organisation: IOrganization;
      data: any;
    }
  | undefined;

interface AuthProvider {
  organization: IOrganization;
  userAuth: TUserAuthProps;
  login(email: string, password: string): Promise<any>;
  signOut(): Promise<void>;
  syncAuthProvider(): void;
  remember(): void;
  signup(username: string, email: string, password: string): Promise<any>;
  forgotPassword(email: string): Promise<any>;
  verifyOtp(otp: string, validationId: string): Promise<any>;
  confirm(password: string, validationId: string): Promise<any>;
  logout(): Promise<any>;
  googleSso(ssoToken: string): Promise<any>;
  changePassword(currentPassword: string, newPassword: string): Promise<any>;
}

export const authProvider: AuthProvider = {
  organization: sessionProvider.getSession()?.data?.organisation ?? undefined,
  userAuth: sessionProvider.getSession() ?? undefined,
  async login(email: string, password: string) {
    const response = await postAPI(AUTH.login, {
      email,
      password,
    });

    authProvider.userAuth = {
      ...response.data.user,
      isAuthenticated: true,
    };
    return response;
  },
  async signOut() {
    await new Promise((r) => setTimeout(r, 500));
    authProvider.userAuth = undefined;
    sessionProvider.removeSession();
    localStorage.clear();
  },
  syncAuthProvider() {
    if (authProvider.userAuth) {
      sessionProvider.saveSession(authProvider.userAuth);
    } else {
      const user = sessionProvider.getSession();
      if (user) {
        authProvider.userAuth = user;
      }
    }
  },
  remember() {
    if (authProvider?.userAuth) {
      // CookiesProvider.setCookie(COOKIE_KEY_RT, );
      // remember me logic yet to be implemented
    }
  },
  async signup(username: string, email: string, password: string) {
    const response = await postAPI(AUTH.signup, {
      username,
      email,
      password,
    });
    console.log(response);
    return response;
  },
  async forgotPassword(email: string) {
    const response = await postAPI(AUTH.forgot, {
      email: email,
    });
    return response;
  },
  async verifyOtp(otp: string, validationId: string) {
    const response = await postAPI(AUTH.verify, {
      otp,
      validationId,
    });
    return response;
  },
  async confirm(password: string, validationId: string) {
    try {
      const response = await postAPI(AUTH.reset, { password, validationId });
      return response;
    } catch (error) {
      return error;
    }
  },
  async logout() {
    await postAPI(AUTH.logout, {});
  },
  async googleSso(ssoToken: string) {
    const response = await postAPI(`${AUTH.googleSso}${ssoToken}`, null);
    authProvider.userAuth = {
      ...response.data,
      isAuthenticated: true,
    };
    return response;
  },
  async changePassword(currPassword: string, newPassword: string) {
    const session = sessionProvider.getSession();
    const response = await putAPI(`${AUTH.changePassword}/${session?._id}`, {
      currPassword,
      newPassword,
    });
    return response;
  },
};
