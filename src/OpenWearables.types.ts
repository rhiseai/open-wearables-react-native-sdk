export type OpenWearablesModuleEvents = {
  onLog: (params: LogEventPayload) => void;
  onAuthError: (params: AuthErrorEventPayload) => void;
};

export type LogEventPayload = {
  message: string;
};

export type AuthErrorEventPayload = {
  statusCode: number;
  message: string;
};

export enum OWLogLevel {
  None = 0,
  Always = 1,
  Debug = 2,
}

export enum HealthDataType {
  // Activity & Mobility
  Steps = "steps",
  DistanceWalkingRunning = "distanceWalkingRunning",
  DistanceCycling = "distanceCycling",
  FlightsClimbed = "flightsClimbed",
  WalkingSpeed = "walkingSpeed",
  WalkingStepLength = "walkingStepLength",
  WalkingAsymmetryPercentage = "walkingAsymmetryPercentage",
  WalkingDoubleSupportPercentage = "walkingDoubleSupportPercentage",
  SixMinuteWalkTestDistance = "sixMinuteWalkTestDistance",
  ActiveEnergy = "activeEnergy",
  BasalEnergy = "basalEnergy",

  // Heart & Cardiovascular
  HeartRate = "heartRate",
  RestingHeartRate = "restingHeartRate",
  HeartRateVariabilitySDNN = "heartRateVariabilitySDNN",
  Vo2Max = "vo2Max",
  OxygenSaturation = "oxygenSaturation",
  RespiratoryRate = "respiratoryRate",

  // Body Measurements
  BodyMass = "bodyMass",
  Height = "height",
  Bmi = "bmi",
  BodyFatPercentage = "bodyFatPercentage",
  LeanBodyMass = "leanBodyMass",
  WaistCircumference = "waistCircumference",
  BodyTemperature = "bodyTemperature",
  BasalBodyTemperature = "basalBodyTemperature",

  // Blood & Metabolic
  BloodGlucose = "bloodGlucose",
  InsulinDelivery = "insulinDelivery",
  BloodPressureSystolic = "bloodPressureSystolic",
  BloodPressureDiastolic = "bloodPressureDiastolic",
  BloodPressure = "bloodPressure",

  // Sleep & Mindfulness
  Sleep = "sleep",
  MindfulSession = "mindfulSession",

  // Reproductive Health
  MenstrualFlow = "menstrualFlow",
  CervicalMucusQuality = "cervicalMucusQuality",
  OvulationTestResult = "ovulationTestResult",
  SexualActivity = "sexualActivity",
  /** Health Connect only: a whole period as one record. */
  MenstrualPeriod = "menstrualPeriod",
  IntermenstrualBleeding = "intermenstrualBleeding",
  // HealthKit only from here on.
  InfrequentMenstrualCycles = "infrequentMenstrualCycles",
  IrregularMenstrualCycles = "irregularMenstrualCycles",
  PersistentIntermenstrualBleeding = "persistentIntermenstrualBleeding",
  ProlongedMenstrualPeriods = "prolongedMenstrualPeriods",
  ProgesteroneTestResult = "progesteroneTestResult",
  Contraceptive = "contraceptive",
  Pregnancy = "pregnancy",
  PregnancyTestResult = "pregnancyTestResult",
  Lactation = "lactation",
  BleedingDuringPregnancy = "bleedingDuringPregnancy",
  BleedingAfterPregnancy = "bleedingAfterPregnancy",
  MenopausalState = "menopausalState",
  BleedingAfterMenopause = "bleedingAfterMenopause",

  // Nutrition
  DietaryEnergyConsumed = "dietaryEnergyConsumed",
  DietaryCarbohydrates = "dietaryCarbohydrates",
  DietaryProtein = "dietaryProtein",
  DietaryFatTotal = "dietaryFatTotal",
  DietaryWater = "dietaryWater",
  DietaryFiber = "dietaryFiber",
  DietarySugar = "dietarySugar",
  DietaryCaffeine = "dietaryCaffeine",

  // Workout
  Workout = "workout",

  // Android only: Health Connect workout metrics and Samsung Health water intake.
  // Health Connect also reads "water" as hydration.
  Water = "water",
  Power = "power",
  Speed = "speed",
  CyclingPedalingCadence = "cyclingPedalingCadence",
  TotalCaloriesBurned = "totalCaloriesBurned",

  // Aliases
  RestingEnergy = "restingEnergy",
  BloodOxygen = "bloodOxygen",
}

/**
 * Whether HealthKit still needs to present the authorization sheet.
 *
 * - `"shouldRequest"`: at least one requested type has never been presented.
 * - `"unnecessary"`: every requested type was already presented. This means the
 *   user *answered* the sheet — it does **not** mean access was granted.
 * - `"unknown"`: HealthKit could not determine the status, or health data is
 *   unavailable on this device.
 */
export type HealthAuthorizationRequestStatus =
  | "unknown"
  | "shouldRequest"
  | "unnecessary";

/**
 * Number of samples each probed type returned, keyed by `HealthDataType` raw
 * value. A `0` means the type is denied **or** has no data on the device.
 */
export type ReadableSampleCounts = Record<string, number>;

/** HealthKit workout activity types that `saveWorkout` can write. */
export type HealthWorkoutActivityType =
  | "traditionalStrengthTraining"
  | "functionalStrengthTraining"
  | "highIntensityIntervalTraining"
  | "crossTraining"
  | "coreTraining"
  | "mixedCardio"
  | "running"
  | "walking"
  | "cycling"
  | "swimming"
  | "rowing"
  | "elliptical"
  | "stairClimbing"
  | "yoga"
  | "pilates"
  | "flexibility"
  /** iOS 16 and later; `saveWorkout` fails with `failed` below that. */
  | "swimBikeRun"
  | "other";

/**
 * Whether this app may write workouts to HealthKit. Write access, unlike read
 * access, is reported truthfully. `"unavailable"` on Android and on devices
 * without HealthKit.
 */
export type WorkoutWriteStatus =
  | "unavailable"
  | "notDetermined"
  | "denied"
  | "authorized";

/** A workout already in HealthKit whose time range overlaps the query window. */
export type HealthWorkoutSummary = {
  uuid: string;
  activityType: HealthWorkoutActivityType;
  startMillis: number;
  endMillis: number;
  sourceBundleId: string;
  sourceName: string;
  /** True when this app wrote it. */
  isOwnSource: boolean;
  /** `HKMetadataKeyExternalUUID`, when the writer set one. */
  externalId: string | null;
};

export type SaveWorkoutInput = {
  activityType: HealthWorkoutActivityType;
  startMillis: number;
  endMillis: number;
  /** Stable host-app id; makes the write idempotent. */
  externalId: string;
  activeEnergyKcal?: number | null;
  totalVolumeKg?: number | null;
  title?: string | null;
};

export type SaveWorkoutResult =
  | { status: "saved" | "duplicate"; uuid: string }
  | { status: "unavailable" | "notDetermined" | "denied" }
  | { status: "failed"; error: string };

export type HealthDataProvider = {
  id: string;
  displayName: string;
  isAvailable: boolean;
};

export type StoredCredentials = {
  userId: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  apiKey: string | null;
  host: string | null;
  /** Always null on iOS — the native SDK exposes no accessor for it yet. */
  customSyncUrl: string | null;
  isSyncActive: boolean;
  /** `"apple"` on iOS; `"google"` or `"samsung"` on Android; null when none is selected. */
  provider: string | null;
};

/**
 * What one sync run of the native iOS SDK did. Counts, type names and codes only,
 * never a sample value.
 */
export type SyncRunSummary = {
  /** What started the run, e.g. `sync_now`, `healthkit_observer`, `bg_app_refresh`. */
  trigger: string | null;
  /** ISO8601. */
  startedAt: string;
  /** ISO8601, or null for a run that has not ended. */
  endedAt: string | null;
  /** How the run ended, e.g. `completed`, `device_locked`, `read_failed`, `upload_failed`. */
  outcome: string | null;
  /** The type whose HealthKit read has not come back. */
  readingType: string | null;
  uploading: boolean;
  typesTotal: number;
  readsDone: number;
  readErrors: number;
  /** `domain#code`. */
  lastReadError: string | null;
  lastReadErrorType: string | null;
  samplesRead: number;
  samplesSent: number;
  lastHttpStatus: number | null;
  /** `domain#code` of the last upload that got no HTTP response. */
  lastUploadError: string | null;
};

/** The last sync that never became a run, and why. */
export type SyncSkipSummary = {
  trigger: string | null;
  /** `busy`, `no_types`, `not_signed_in`, `paused` or `healthkit_unavailable`. */
  reason: string;
  /** ISO8601. */
  at: string;
};

export type SyncStatus = {
  hasResumableSession: boolean;
  sentCount: number;
  completedTypes: number;
  isFullExport: boolean;
  /** False while the initial full historical export is still pending or in progress. */
  initialExportDone: boolean;
  /** True while a sync round is currently in flight. */
  isSyncing: boolean;
  /** ISO8601 timestamp of the current sync session, or null when there is none. */
  createdAt: string | null;
  /** Successful native iOS upload chunks in the current resumable sync session. */
  uploadedChunks?: number;
  /** Serialized payload entries successfully uploaded by the native iOS SDK. */
  uploadedRecords?: number;
  /** Encoded JSON bytes successfully uploaded by the native iOS SDK. */
  uploadedBytes?: number;
  /** Native iOS chunks currently persisted in the upload outbox. */
  queuedChunks?: number;
  /** Serialized payload entries currently persisted in the native iOS outbox. */
  queuedRecords?: number;
  /** Encoded JSON bytes currently persisted in the native iOS outbox. */
  queuedBytes?: number;
  /** True when the native iOS SDK stopped after a non-retryable upload response. */
  hasPermanentFailure?: boolean;
  /** Terminal HTTP status on iOS, null when no permanent failure exists. */
  permanentFailureStatusCode?: number | null;
  /** iOS only: the run going on now. */
  currentRun?: SyncRunSummary | null;
  /** iOS only: the last run that ended. */
  lastRun?: SyncRunSummary | null;
  /** iOS only: a run cut off with its process, with the type it was reading. */
  unfinishedRun?: SyncRunSummary | null;
  /** iOS only: the last sync that never became a run. */
  lastSkip?: SyncSkipSummary | null;
};
