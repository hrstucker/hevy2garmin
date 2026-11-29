import { describe, expect, it } from "vitest";
import { STRAVA_EXERCISE_GROUPS, VERIFIED_STRAVA_EXERCISES, supportedStravaType, SUGGESTED_HEVY_STRAVA_MAP } from "./strava-mappings";
import { buildStrengthJson } from "./strength-json";

describe("expanded Strava exercise catalog", () => {
  it("preserves every previously accepted identifier", () => {
    const legacy = ["CARDIO_GENERIC","RUNNING","MACHINE_CHEST_FLY","PEC_DECK_BUTTERFLY","LAT_PULLDOWN","MACHINE_GLUTE_KICKBACK","MACHINE_LEG_PRESS","LATERAL_RAISE_GENERIC","MACHINE_BICEP_CURL","MACHINE_TRICEP_EXTENSION","AB_CRUNCH_MACHINE","MACHINE_BACK_EXTENSION","TIBIALIS_RAISE","PALLOF_PRESS","WARM_UP_GENERIC","BENCH_PRESS_GENERIC","MACHINE_CHEST_PRESS","MACHINE_SEATED_ROW","SEATED_CABLE_ROW","CABLE_CRUNCH","PLANK_GENERIC","MACHINE_LEG_EXTENSION","MACHINE_LEG_CURL_SEATED","MACHINE_HIP_ABDUCTION","MACHINE_HIP_ADDUCTION","DUMBBELL_HAMMER_CURL","CABLE_BICEPS_CURL","TRICEPS_PRESSDOWN","CABLE_TRICEPS_PUSHDOWN","SEATED_DUMBBELL_SHOULDER_PRESS","CALF_RAISE_GENERIC","STANDING_CALF_RAISE","SEATED_CALF_RAISE","LEG_PRESS","SQUAT_GENERIC","ROWING_MACHINE","ASSAULT_BIKE","CABLE_CORE_PRESS","MACHINE_SEATED_SHOULDER_PRESS","CABLE_LAT_PULLDOWN_CLOSE_GRIP","CABLE_KICKBACK","CABLE_LATERAL_RAISE","MACHINE_ISOLATERAL_HIGH_ROW","MACHINE_HIP_THRUST","CABLE_HAMMER_CURL","MACHINE_REAR_DELT_REVERSE_FLY","SEATED_DIP_MACHINE","LEG_CURL_GENERIC"];
    for (const id of legacy) expect(supportedStravaType(id)).toBe(true);
  });
  it("contains unique identifiers and valid suggestions", () => {
    expect(new Set(VERIFIED_STRAVA_EXERCISES).size).toBe(VERIFIED_STRAVA_EXERCISES.length);
    expect(Object.keys(STRAVA_EXERCISE_GROUPS).length).toBeGreaterThan(30);
    for (const id of Object.values(SUGGESTED_HEVY_STRAVA_MAP)) expect(supportedStravaType(id)).toBe(true);
    for (const id of ["CRUNCH","SIT_UP_GENERIC","DUMBBELL_FLYE","CABLE_OVERHEAD_TRICEPS_EXTENSION","FACE_PULL","STANDING_DUMBBELL_BICEPS_CURL","AIR_SQUAT","MACHINE_INCLINE_CHEST_PRESS","PREACHER_CURL_MACHINE"])
      expect(supportedStravaType(id)).toBe(true);
    for (const bad of ["", "NOT_A_STRAVA_EXERCISE", null, 123]) expect(supportedStravaType(bad)).toBe(false);
  });
  it("exports new mappings but still blocks unconfirmed exercises", () => {
    const input = { startTime:"2026-11-29T12:00:00Z", endTime:"2026-11-29T12:10:00Z", utcOffsetSeconds:-10800,
      exercises:[{title:"Face Pull",sets:[{reps:10,weight_kg:5}]}], exerciseTypes:{"Face Pull":"FACE_PULL"}, hrSamples:[] };
    expect(buildStrengthJson(input).sets).toEqual([{exercise_type:"FACE_PULL",repetitions:10,weight:5}]);
    expect(()=>buildStrengthJson({...input,exerciseTypes:{}})).toThrow("Unmapped Strava exercises");
  });
});
