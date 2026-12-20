export type MagnifyItem = {
  id: string
  kicker: string
  title: string
  body: string[]
  footer?: string
}

export type SessionType = 'free-senior' | 'paid-followup' | 'paid-ai'

export type PaymentHandling = 'in-person' | 'online' | 'both' | 'no'

export type TrainingFocus = 'phishing' | 'general' | 'ai-grok' | 'custom'

export type MeetingFormat = 'in-person' | 'phone' | 'video'

export type NetworkPlan = 'monthly' | 'yearly'

export type StaffBriefPlan = 'monthly' | 'yearly' | 'monthly-large'

export type WorkshopVenue =
  | 'church'
  | 'hoa'
  | 'senior-center'
  | 'salon'
  | 'neighborhood'
  | 'other'

export type SmbIntake = {
  businessName: string
  contactName: string
  email: string
  phone: string
  neighborhood: string
  deviceCount: string
  teamSize: string
  payments: PaymentHandling | ''
  focusAreas: TrainingFocus[]
  requestRiskCall: boolean
  details: string
}

export type StaffBriefJoin = {
  businessName: string
  contactName: string
  email: string
  phone: string
  neighborhood: string
  teamSize: string
  plan: StaffBriefPlan | ''
}

export type BookingRequest = {
  sessionType: SessionType | ''
  personName: string
  familyContact: string
  phone: string
  email: string
  preferredDay: string
  preferredWindow: string
  meetingFormat: MeetingFormat | ''
  concern: string
  confirmsAge: boolean
}

export type NetworkJoin = {
  name: string
  email: string
  neighborhood: string
  zip: string
  plan: NetworkPlan | ''
  gift: boolean
  recipientName: string
  recipientEmail: string
  topics: string[]
}

export type WorkshopRequest = {
  organizationName: string
  contactName: string
  email: string
  phone: string
  neighborhood: string
  venue: WorkshopVenue | ''
  attendance: string
  preferredDate: string
  details: string
}

export type SpecialistApplication = {
  name: string
  email: string
  phone: string
  neighborhood: string
  experience: string
  why: string
  canTravel: boolean
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>
