// Synchronized verbatim with firebase-blueprint.json

export const FIELD_LIMITS = {
  referenceCode: { min: 6, max: 16, pattern: /^JR-[0-9]{4,8}$/ },
  customerName: { min: 2, max: 100 },
  phone: { min: 7, max: 30, pattern: /^[0-9+()\-\s.]{7,30}$/ },
  email: { max: 120, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  serviceType: { min: 2, max: 80 },
  vehicleYear: { min: 4, max: 4, pattern: /^(19|20)[0-9]{2}$/ },
  vehicleMake: { min: 1, max: 60 },
  vehicleModel: { min: 1, max: 80 },
  serviceArea: { min: 2, max: 60 },
  locationDetails: { min: 3, max: 200 },
  problemDescription: { min: 5, max: 1000 },
  preferredDate: { min: 8, max: 20, pattern: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/ },
  ownerNotes: { max: 1000 },
  quotedRange: { max: 120 },
  hoursSummary: { max: 160 },
  availabilityNotice: { max: 240 },
} as const;

export type ServiceMode = 'mobile' | 'workshop' | 'either';
export type TimeWindow = 'morning' | 'afternoon' | 'evening' | 'flexible';
export type RequestStatus = 'pending_confirmation' | 'confirmed' | 'completed' | 'declined';

export interface ServiceRequestInput {
  customerName: string;
  phone: string;
  email: string;
  serviceMode: ServiceMode;
  serviceType: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  serviceArea: string;
  locationDetails: string;
  problemDescription: string;
  preferredDate: string;
  preferredTimeWindow: TimeWindow;
}

export interface ServiceRequestRecord extends Omit<ServiceRequestInput, 'email'> {
  id: string;
  referenceCode: string;
  email?: string;
  status: RequestStatus;
  ownerNotes?: string;
  quotedRange?: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface OwnerSettingsRecord {
  hoursPublished: boolean;
  hoursSummary: string;
  acceptingRequests: boolean;
  availabilityNotice: string;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `JR-${digits}`;
}

export function validateServiceRequest(
  input: ServiceRequestInput
): Record<string, string> {
  const errors: Record<string, string> = {};

  const name = input.customerName.trim();
  if (name.length < FIELD_LIMITS.customerName.min || name.length > FIELD_LIMITS.customerName.max) {
    errors.customerName = 'Please enter your full name (2–100 characters).';
  }

  const phone = input.phone.trim();
  if (
    phone.length < FIELD_LIMITS.phone.min ||
    phone.length > FIELD_LIMITS.phone.max ||
    !FIELD_LIMITS.phone.pattern.test(phone)
  ) {
    errors.phone = 'Please enter a valid phone number.';
  }

  const email = input.email.trim();
  if (email.length > 0 && (email.length > FIELD_LIMITS.email.max || !FIELD_LIMITS.email.pattern.test(email))) {
    errors.email = 'Please enter a valid email address or leave this blank.';
  }

  if (!['mobile', 'workshop', 'either'].includes(input.serviceMode)) {
    errors.serviceMode = 'Please choose mobile service, workshop drop-off, or not sure.';
  }

  const serviceType = input.serviceType.trim();
  if (serviceType.length < FIELD_LIMITS.serviceType.min || serviceType.length > FIELD_LIMITS.serviceType.max) {
    errors.serviceType = 'Please choose the service you need.';
  }

  const year = input.vehicleYear.trim();
  if (!FIELD_LIMITS.vehicleYear.pattern.test(year)) {
    errors.vehicleYear = 'Enter a 4-digit model year (e.g. 2018).';
  }

  const make = input.vehicleMake.trim();
  if (make.length < FIELD_LIMITS.vehicleMake.min || make.length > FIELD_LIMITS.vehicleMake.max) {
    errors.vehicleMake = 'Enter the vehicle make (e.g. Toyota).';
  }

  const model = input.vehicleModel.trim();
  if (model.length < FIELD_LIMITS.vehicleModel.min || model.length > FIELD_LIMITS.vehicleModel.max) {
    errors.vehicleModel = 'Enter the vehicle model (e.g. Camry).';
  }

  const area = input.serviceArea.trim();
  if (area.length < FIELD_LIMITS.serviceArea.min || area.length > FIELD_LIMITS.serviceArea.max) {
    errors.serviceArea = 'Please select your service area.';
  }

  const location = input.locationDetails.trim();
  if (location.length < FIELD_LIMITS.locationDetails.min || location.length > FIELD_LIMITS.locationDetails.max) {
    errors.locationDetails = 'Share your ZIP code, street/cross-street, or workshop drop-off note.';
  }

  const problem = input.problemDescription.trim();
  if (problem.length < FIELD_LIMITS.problemDescription.min || problem.length > FIELD_LIMITS.problemDescription.max) {
    errors.problemDescription = 'Briefly describe the symptom or repair needed (at least 5 characters).';
  }

  const date = input.preferredDate.trim();
  if (!FIELD_LIMITS.preferredDate.pattern.test(date)) {
    errors.preferredDate = 'Select a preferred date.';
  }

  if (!['morning', 'afternoon', 'evening', 'flexible'].includes(input.preferredTimeWindow)) {
    errors.preferredTimeWindow = 'Choose a preferred time window.';
  }

  return errors;
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  pending_confirmation: 'Pending confirmation',
  confirmed: 'Confirmed',
  completed: 'Completed',
  declined: 'Declined',
};

export const SERVICE_MODE_LABELS: Record<ServiceMode, string> = {
  mobile: 'Mobile service at customer location',
  workshop: 'Workshop drop-off (Los Angeles)',
  either: 'Open to mobile or workshop',
};

export const TIME_WINDOW_LABELS: Record<TimeWindow, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Late afternoon / evening',
  flexible: 'Flexible',
};
