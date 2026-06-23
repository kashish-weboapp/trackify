import { postData } from "../../../api/api-services";

export const checkDetails = (payload) =>
  postData("/auth/check-details", payload, false);
//company and email and other info entered by user is unique or not

export const registerUser = (payload) =>
  postData("/auth/register", payload, false);
//after all info user will be registered and redirected to login page

export const login = (payload) => postData("/auth/login", payload, false);
// user logins and get access token and refresh token which will be stored in local storage

export const forgotPassword = (payload) =>
  postData("/auth/forgot-password", payload, false);
//this will verify email and send otp ussi email per
export const verifyOtp = (payload) =>
  postData("/auth/verify-otp", payload, false);
//this will verify otp jo enter kiya vhi send kiya tha na 

export const resetPassword = (payload) =>
  postData("/auth/reset-password", payload, false);
//this will reset password we will enter password and then confirm password
// this will chnge user password to new one 
//after its success user will be directed to login page