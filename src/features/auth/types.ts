export type AuthRole = 'user' | 'vendor'

export type LoginPayload = {
  email?: string
  phone?: string
  password: string
  role: AuthRole
}

export type AdminLoginPayload = {
  email: string
  password: string
}

export type VerificationChannel = 'email' | 'phone' | 'both'

export type RegisterPayload = {
  first_name: string
  last_name: string
  email: string
  phone: string
  password: string
  password_confirmation: string
  role: AuthRole
  ref?: string
  /** @deprecated Dual-channel registration; kept optional for older clients. */
  verification_channel?: VerificationChannel
}

export type PhoneLoginRequestPayload = {
  phone: string
  role: AuthRole
}

export type PhoneVerifyOtpPayload = {
  phone: string
  code: string
  role: AuthRole
}

export type VerifyOtpPayload = {
  email?: string
  phone?: string
  otp: string
  verification_channel?: VerificationChannel
}

export type PasswordResetOtpPayload = {
  channel: VerificationChannel
  email?: string
  phone?: string
}

export type VerifyForgotPasswordOtpPayload = {
  channel: VerificationChannel
  email?: string
  phone?: string
  code: string
  token: string
}

export type ResetPasswordPayload = {
  channel: VerificationChannel
  email?: string
  phone?: string
  token: string
  password: string
  password_confirmation: string
}
