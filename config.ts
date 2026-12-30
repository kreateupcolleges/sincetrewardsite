
import { BatchConfig } from './types';

/**
 * ============================================================================
 *  INSTITUTION CONFIGURATION
 *  Update this section to customize the portal for your college.
 * ============================================================================
 */
export const INSTITUTION_CONFIG = {
  // Display Name appearing in the Header
  name: "SINCET Reward Points Site", 
  
  // URL to the college logo (Direct link to image)
logoUrl: "https://drive.google.com/file/d/1MZ0D4J4Ys7eVMk1762xFt0OMAonZdqKO/view?usp=sharing"
};

/**
 *  ADMIN AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Password, Name, Department
 */
export const ADMIN_AUTH_CONFIG = {
  id: "1rMnQAaMMdXn_5GJtISZTQpNrLhxv29M61fbpfvu25UE",
  name: "Admin_Credentials"
};

/**
 *  ELITE STUDENT AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Name, Register No, Department, Password
 */
export const ELITE_AUTH_CONFIG = {
  id: "1UP-o9DIjmCshF0VFZCfMfYKy6LQ7b7AXxpyorPq11RQ",
  name: "SINCET_ELITE_2025-2029_BATCH" 
};


/**
 * ============================================================================
 *  ACADEMIC DATA CONFIGURATION
 *  Manage Sheets, Batches, and Subject Definitions here.
 * ============================================================================
 */

export const BATCHES: BatchConfig[] = [

  {
  id: 'batch-2026-2030',
  label: 'Batch 2026 - 2030',
  semesters: {
    "1": {
      label: "Semester 1",
      internals: ["IP1","IP2"],

      rewardSheets: {
        IP1: {
          id: "1V29XX1eWaaEQ2mAyK1GO60zPR9ToG19APiv9HSoXZyk",
          name: "SINCET_2026-2030_All_S1_IP1_RewardSplit"
        },
        IP2: {
          id: "14kr1EOpvNZm5Rd0gDUe4npjYG5o7ep9yAjQ_3oPIjVo",
          name: "SINCET_2026-2030_All_S1_IP2_RewardSplit"
        }
      },

      internalMarksSheets: {
        IP1: {
         "MECH": { id: "1c0ozkB07zT712oW8z-mUZ4XGgH5cgJpGPwO-6Gf_J3c", name: "MECH" },
"AIDS": { id: "1bE0qI_3XEA0NmMo1hf7XHennnHaR18CBTExKzGm1mZg", name: "AIDS" },
"CSE": { id: "1AjDaf03ZH6Op1Zy6ySuYQ7Glr6JMC_z5pJqYSqgM0KY", name: "CSE" },
"ECE": { id: "1nBdAPJEuv9llVNyVOS2h1tEVQDp8GbLSzMXRCyBByQU", name: "ECE" },
"IT": { id: "1EKsaf9Lzcz9I9PLry6DZJ9m2QpzWWbDBItan_8c-xdY", name: "IT" },
"AIML": { id: "1c1NFxH0fc5ykuqAlzANoxKEZBXoSLd-oipuP3M0I61M", name: "AIML" },
"EEE": { id: "17gM4eBM8f43Ss_FXSnFHrAddePgmCF7xA5nWN5_Y--o", name: "EEE" }
        },
        IP2: {
          "MECH": { id: "1s46P5asGTBeefrR3bqzjr5EuDBUREjtijke9scRbBQM", name: "MECH" },
          "AIDS": { id: "1aVPhk2TsAJQi0n1QoSHno05keGbb2d4S5a_Webyp7Xw", name: "AIDS" },
          "CSE": { id: "1OPVY-PvqxOm2AhHZS2ek8m2vNWjjvADfCt8_hlTEK88", name: "CSE" },
          "ECE": { id: "1A7FN4HgJ5Z8hMBfR4JGpTmxyT95y3ay_5x0nySRIRFA", name: "ECE" },
          "IT": { id: "1YS0e3HQaCtnHXOTwXvXymFrisdvmSLmWv_L_KnRbJAA", name: "IT" },
          "EEE": { id: "1ztJQC8nuXACn3kRkDwUUg_oeuv0c44k8GGscGYydso4", name: "EEE" },
          "AIML": { id: "1ZduuNmsmLeGkPD5mEyhFo0dfBecjYikbxfrtUgc0HuU", name: "AIML" }
        }
      },

      subjectConfig: {
        defaultMaxMarks: {
          Theory: 8,
          Lab: 8,
          "Lab + Theory": 8
        },
        departments: {
          "CSE": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"IT": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"AIDS": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"AIML": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"ECE": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EE1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"EEE": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CS1I03", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1I02", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
],

"MECH": [
  { code: "26MA1T01", type: "Theory", maxMarks: 8 },
  { code: "26TA1T01", type: "Theory", maxMarks: 8 },
  { code: "26EN1T01", type: "Theory", maxMarks: 8 },
  { code: "26PH1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26CY1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26EE1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1I01", type: "Lab + Theory", maxMarks: 8 },
  { code: "26ME1L01", type: "Lab", maxMarks: 8 }
]
        }
      }
    }
  }
},
  // --------------------------------------------------------------------------
  // BATCH 1: 2025 - 2028 (1st Year)
  // --------------------------------------------------------------------------
  {
    id: 'batch-2025-2029',
    label: 'Batch 2025 - 2029',
    semesters: {
      "1": { 
        label: "Semester 2", 
        internals: ["IP1"],
        
        // --- SEMESTER 1 SHEETS ---
        rewardSheets: {
          IP1: { id: "1YJQqB6ts5JvxL4r9FoJWvKUPNFJnI25xPByMp4Pjdhw", name: "SINCET_B25-29_S2_IP1&2_RewardsSplit" }
          // IP2: { id: "1cJc1Vc2PSAo6hUlGJSX_8R4jUnjzHA", name: "RCS_1styear_IP2_RewardsSplit" }
        },
        
        internalMarksSheets: {
          IP1: {
            "MECH": { id: "1sFa25BZDjcdSg0hlixc1g9Nc-2QAmqFodqmbbLBPax4", name: "MECH" },
            "AIDS": { id: "129zH9nKkd5Veoh4XhzaGENz390AXk1rxPBN_PG3EkNE", name: "AIDS" },
            "CSE": { id: "14kwixr135-I9iqgA1vM4lml-U1Mo9CIKPgnfCNcLKYY", name: "CSE" },
            "ECE": { id: "1mdajVYX0uEyKPbYTdcrrgs3joNFKXKZJ-zAVKtqO8ZE", name: "ECE" },
            "IT": { id: "1vF33LYERn0QlcHnZMpPOE2sEmhv1Z88f-CjCmzPMo1I", name: "IT" },
            "AIML": { id: "1uqX_lVAjrzprCmjAMJ7kbZK1wlwVZzu1U88ZMshgr8I", name: "AIML" }
          }
          // IP2: {
          //   "B.Sc  AIML": { id: "1eHcJZfwa8DaQLH_mxp4", name: "B.Sc  AIML" },
          //   "B.Sc  CS with AI": { id: "1Z1iK7UpChhf4p5oDar2mhStX96s", name: "B.Sc  CS with AI" },
          //   "B.Sc CS": { id: "1w-9Nxy6X1pMTBU8YTOXozsU", name: "B.Sc CS" },
          //   "B.Sc DCFS": { id: "1sUdFzj8_LXMntv6tQgjy94rM", name: "B.Sc DCFS" },
          //   "B.Sc DS": { id: "1usnswuhn5chnx58-XioTEk", name: "B.Sc DS" },
          //   "B.Sc DSA": { id: "1v_ucgOpVWSYV50Z1Kiln_r593pg", name: "B.Sc DSA" },
          //   "B.Sc IT": { id: "1BZ9VS712RmFe9X8HKAzoacym4", name: "B.Sc IT" }
          // }
        },

        // --- SEMESTER 1 SUBJECTS ---
        subjectConfig: {
          defaultMaxMarks: {
            Theory: 16,
            Lab: 16,
            "Lab + Theory": 16
          },
          departments: {
"MECH": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "EE25C01", type: "Theory", maxMarks: 16 },
  { code: "ME25C02", type: "Theory", maxMarks: 16 },
  { code: "PH25C05", type: "Theory", maxMarks: 16 },
  { code: "CY25C03", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 }
],

"CSE": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "EE25C01", type: "Theory", maxMarks: 16 },
  { code: "CS25C06", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "PH25C03", type: "Theory", maxMarks: 16 },
  { code: "CS25C07", type: "Lab + Theory", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 }
],

"IT": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "EE25C01", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "PH25C03", type: "Theory", maxMarks: 16 },
  { code: "IT25201", type: "Lab + Theory", maxMarks: 16 },
  { code: "IT25202", type: "Lab + Theory", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 }
],

"AIDS": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "EE25C01", type: "Theory", maxMarks: 16 },
  { code: "CS25C06", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "PH25C03", type: "Theory", maxMarks: 16 },
  { code: "AD25201", type: "Lab + Theory", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 }
],

"AIML": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "EE25C01", type: "Theory", maxMarks: 16 },
  { code: "CS25C06", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "PH25C03", type: "Theory", maxMarks: 16 },
  { code: "CS25C07", type: "Lab + Theory", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 }
],

"ECE": [
  { code: "MA25C02", type: "Theory", maxMarks: 16 },
  { code: "UC25H02", type: "Theory", maxMarks: 16 },
  { code: "EN25C02", type: "Lab + Theory", maxMarks: 16 },
  { code: "EC25C01", type: "Theory", maxMarks: 16 },
  { code: "EC25C02", type: "Theory", maxMarks: 16 },
  { code: "CS25C05", type: "Lab + Theory", maxMarks: 16 },
  { code: "ME25C05", type: "Lab", maxMarks: 16 },
  { code: "EC25C03", type: "Lab", maxMarks: 16 }
]
          }
        }
  },

  //       --- END SEMESTER 1 ---
  //             ============================================================
  //     SEMESTER 2 (NEW — SAMPLE DATA, CHANGE SHEET IDs)
  //     ============================================================

      "2": {

        label: "Semester 3",

        internals: ["IP1","IP2"],

        rewardSheets: {

          IP1: {
            id: "1eRXlrOLX3MeGb9SvSr4OPp9cEbBHct15Bv8QIkcwKrQ",
            name: "SINCET_2025-2029_All_S3_IP1_RewardSplit"
          },

         IP2: {
            id: "1AbUPx-IImOXe3UcRE8CvJW4_VSBTjovOyLZ1VRMNl4I",
            name: "SINCET_2025-2029_All_S3_IP2_RewardSplit"
         }
         },


       internalMarksSheets: {
         IP1: {
            "MECH": { id: "1xGbo6hw7wck55r5sq1Lfg2nPm98KQn9ckscNa5RynyI", name: "MECH" },
            "AIDS": { id: "11H40uXibHo2NChuk-WLYGur617U2OP0lcAHYLPrYPZ8", name: "AIDS" },
            "CSE": { id: "1jYxGY_Y7dXbIvqSSbTF32SLahWdRTyA-UWHWnEzEQVk", name: "CSE" },
            "ECE": { id: "1badONImsnCp2GvV2QkeglXveJejk-ZAl4qB2az_uxXk", name: "ECE" },
            "IT": { id: "1iv2pUmMTrCo-xTlFsx8eGy2sUmcUJpvZTWbe4_BTrP4", name: "IT" },
            "AIML": { id: "1yd-ZF63rXESz6FwFv4yqURhSJm8Qmy0nXrAK30Ou_PE", name: "AIML" }
          },


          IP2: {
              "MECH": { id: "13Uh9M-hfpLW6BpCF0ZCHL8EF67zs3QI8UXgHb1oKYIw", name: "MECH" },
            "AIDS": { id: "1VmiIFWzxqTRAnLkscFhXMw7-9Q0ZyJwvyDL105c08Tk", name: "AIDS" },
            "CSE": { id: "1tTJYbF4w0XIuldAJTiml_3kZs_MVN-5s_MeSKWye9sc", name: "CSE" },
            "ECE": { id: "18ZoHCIDU6BCfAxfziMsAdZU5IzDyIjbUU2ka7STTse0", name: "ECE" },
            "IT": { id: "1TLWa_tx-i-xjRInHkfL6vEl8IMticI-oXJRjMKi5hvU", name: "IT" },
            "AIML": { id: "1nqi5qITlptNNeEF8levN5qZN0cuVO8F8oIszbDmOF54", name: "AIML" }
          }
       }, 


        subjectConfig: {

          defaultMaxMarks: {
            Theory: 8,
            Lab: 8,
            "Lab + Theory": 8
          },

         departments: {
  "CSE": [
    { code: "MA25C08", type: "Theory", maxMarks: 8 },
    { code: "CS25C08", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C09", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C10", type: "Theory", maxMarks: 8 },
    { code: "CS25C11", type: "Lab + Theory", maxMarks: 8 },
    { code: "EN25C03", type: "Lab", maxMarks: 8 }
  ],

  "IT": [
    { code: "MA25C08", type: "Theory", maxMarks: 8 },
    { code: "CS25C08", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C07", type: "Lab + Theory", maxMarks: 8 },
    { code: "CW25201", type: "Theory", maxMarks: 8 },
    { code: "IT25301", type: "Lab + Theory", maxMarks: 8 },
    { code: "EN25C03", type: "Lab", maxMarks: 8 }
  ],

  "MECH": [
    { code: "MA25C03", type: "Theory", maxMarks: 8 },
    { code: "ME25C07", type: "Theory", maxMarks: 8 },
    { code: "ME25301", type: "Theory", maxMarks: 8 },
    { code: "CE25C11", type: "Lab + Theory", maxMarks: 8 },
    { code: "ME25C08", type: "Theory", maxMarks: 8 },
    { code: "EC25C17", type: "Theory", maxMarks: 8 },
    { code: "EN25C03", type: "Lab", maxMarks: 8 }
  ],

  "AIML": [
    { code: "MA25C08", type: "Theory", maxMarks: 8 },
    { code: "CS25C08", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C09", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C10", type: "Theory", maxMarks: 8 },
    { code: "CS25C11", type: "Lab + Theory", maxMarks: 8 },
    { code: "EN25C03", type: "Lab", maxMarks: 8 }
  ],

  "AIDS": [
    { code: "MA25C08", type: "Theory", maxMarks: 8 },
    { code: "CS25C08", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C09", type: "Lab + Theory", maxMarks: 8 },
    { code: "AD25C01", type: "Lab + Theory", maxMarks: 8 },
    { code: "CS25C11", type: "Lab + Theory", maxMarks: 8 },
    { code: "EN25C03", type: "Lab + Theory", maxMarks: 8 }
  ],

  "ECE": [
    { code: "MA25C05", type: "Theory", maxMarks: 8 },
    { code: "EC25C04", type: "Theory", maxMarks: 8 },
    { code: "EC25C05", type: "Theory", maxMarks: 8 },
    { code: "EC25C06", type: "Theory", maxMarks: 8 },
    { code: "EC25C07", type: "Theory", maxMarks: 8 },
    { code: "EC25C08", type: "Lab", maxMarks: 8 },
    { code: "EC25C09", type: "Lab", maxMarks: 8 },
    { code: "EC25C03", type: "Lab", maxMarks: 8 }
  ]

         }
        }
      }
  // ============================================================================
  //  INSTRUCTIONS FOR ADDING A NEW BATCH
  //  1. Copy the entire block below (starting from { id: 'batch-2024-2027', ... }).
  //  2. Paste it at the top or bottom of the BATCHES array.
  //  3. Update the 'id' (must be unique) and 'label'.
  //  4. Define the 'semesters' relevant for that batch (e.g., Semester 3, 4).
  //  5. Update the Sheet IDs and Subject Configs for that specific batch.
  // ============================================================================
      }
    }
];

export const CATEGORY_CODES = ['CD', 'PCDP', 'SM', 'AC', 'RPA', 'SPL', 'OT'];
// Non-reward columns: excluded from RP sums. "elite status" is a 0/1 flag, not points.
export const SYSTEM_HEADER_LABELS = ["email address", "name", "register no", "department", "total", "elite status"];
