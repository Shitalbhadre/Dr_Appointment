// src/data/pageContent/kneeProblems.js
import React from "react";


import img1 from "../../../assets/Dropdown/knee-problems/Meniscus_Injuries/Medical-Meniscus.jpg";
import img2 from "../../../assets/Dropdown/knee-problems/Meniscus_Injuries/Lateral-meniscus.jpg";
import img3 from "../../../assets/Dropdown/knee-problems/Meniscus_Injuries/Discoid-Meniscus.jpg";

export const Meniscus_Injuries = {

  // ============================================================
  //  PAGE STRUCTURE REMINDER:
  //
  //  intro[]    → TOP section  (left of sideImage + Form)
  //  sections[] → BOTTOM section (left of blue StatsSection)
  //
  //  ┌──────────────────────┬──────────────────┐
  //  │  intro paragraphs    │ sideImage + Form  │  ← ABOVE KNEEO
  //  └──────────────────────┴──────────────────┘
  //  │         KNEEO TECHNIQUE BANNER            │
  //  └──────────────────────┬──────────────────┘
  //  │  sections content    │ StatsSection      │  ← BELOW KNEEO
  //  └──────────────────────┴──────────────────┘
  // ============================================================


  // ============================================================
  //  1. MEDIAL MENISCUS
  // ============================================================
  "medial-meniscus": {
    title: "Injuries to Medial Meniscus",
    breadcrumb: "Knee Problems",
    mainHeading: "Injuries to Medial Meniscus",

    sideImage: img1,

    // ── TOP: shown left of sideImage + Form ───────────────────
    intro: [
      {
        type: "text",
        content:
          "The medial meniscus and lateral meniscus are crescent-shaped pads inside the knee joint that act as natural shock absorbers between the thigh bone (femur) and shin bone (tibia). Moreover, they are vital for joint stability, force distribution, and smooth movement of the knee."
      },

      {
        type: "text",
        content:
          "In the past, meniscus tears were often removed completely. However, today, orthopaedic science recognizes the importance of preserving or repairing the meniscus in order to maintain long-term knee health. Therefore, if you are struggling with knee pain or swelling, consulting an expert Sports Injury Doctor in Pune, like Dr. Rahul Bade, can help you recover faster while protecting your joint health."
      },

      {
        type: "heading",
        content: "Types of Meniscus Injuries"
      },

      {
        type: "subheading",
        content: "Acute Tears"
      },

      {
        type: "list",
        items: [
          "Common in athletes and young adults",
          "Usually caused by a sudden twist or sports injury",
          "Symptoms include sharp pain, swelling, and the knee getting stuck or locked"
        ]
      },

      {
        type: "subheading",
        content: "Degenerative Tears"
      },

      {
        type: "list",
        items: [
          "More frequent in older adults",
          "May occur after minor movements like squatting or climbing stairs",
          "Symptoms include recurring swelling, stiffness, and persistent knee pain"
        ]
      }
    ],

    // ── BOTTOM: shown left of blue StatsSection ────────────────
    sections: [

      {
        heading: "Common Symptoms",
        content: [
          {
            type: "list",
            items: [
              "Pain on the inner side of the knee",
              "Swelling in the knee joint",
              "Difficulty bending the knee",
              "Clicking or locking sensation",
              "Reduced ability to walk or squat",
            ],
          },
        ],
      },
      {
        heading: "Diagnosis",
        content: [
          {
            type: "list",
            items: [
              "Orthopedic clinical examination",
              "MRI scan of the knee",
              "X-ray to rule out fractures",
              "Arthroscopy in some cases",
            ],
          },
        ],
      },
      {
        heading: "Treatment Options",
        content: [
          {
            type: "list",
            items: [
              "Rest and physiotherapy",
              "Pain medications",
              "Arthroscopic meniscus repair",
              "Partial meniscectomy",
              "Advanced cartilage preservation procedures",
            ],
          },
        ],
      },
    ],
  },


  // ============================================================
  //  2. LATERAL MENISCUS
  //  URL slug: "lateral-meniscus"  ← all lowercase, hyphen only
  // ============================================================
  "lateral-meniscus": {
    title: "Injuries to Lateral Meniscus",
    breadcrumb: "Knee Problems",
    mainHeading: "Injuries to Lateral Meniscus",
    sideImage: img2,

    // ─────────────────────────────────────────────────────────
    //  TOP — shown LEFT of sideImage + Appointment Form
    
    // ─────────────────────────────────────────────────────────
    intro: [
    
      {
        type: "text",
        content:
          "The medial meniscus and lateral meniscus are specialized structures within the knee. These crescent-shaped shock absorbers between the tibia and femur have an important role in the function and health of the knee."
      },

      {
        type: "text",
        content:
          "Once thought to be of little use, the menisci were routinely removed when torn. Now we know that the menisci contribute to a healthy knee because they play important roles in joint stability, force transmission, and lubrication."
      },

      {
        type: "text",
        content:
          "When possible, they are repaired if injured. There are even experimental attempts to replace a damaged meniscus, which may be an important advance in orthopaedic medicine."
      },

      {
        type: "heading",
        content: "Symptoms"
      },

      {
        type: "subheading",
        content: "Acute Tears"
      },

      {
        type: "list",
        items: [
          "Often sports-related and caused by twisting injury",
          "Common in younger active individuals",
          "Symptoms include pain, swelling, and movement issues",
          "Knee may catch or lock during movement"
        ]
      },

      {
        type: "subheading",
        content: "Degenerative Tears"
      },

      {
        type: "list",
        items: [
          "More common in older individuals",
          "May not be linked to a specific injury",
          "Repeated swelling may occur",
          "Symptoms include locking or persistent pain"
        ]
      }
    ],

    // ─────────────────────────────────────────────────────────
    //  BOTTOM — shown LEFT of blue StatsSection
    //  (your "lower part" content goes here)
    // ─────────────────────────────────────────────────────────
    sections: [
      {
        heading: "What is a meniscus injury?",
        content: [
          {
            type: "text",
            value: "Patients describe meniscal tears in a variety of ways."
          },
          {
            type: "text",
            value: "Knowing where and how a meniscus was torn helps the doctor determine the best treatment."
          },
        ],
      },
      {
        heading: "Location",
        content: [
          {
            type: "list",
            items: [
              "A tear may be located in the anterior horn, body, or posterior horn",
              "Posterior horn tear is the most common",
              "Meniscus is divided into outer, middle, and inner thirds",
              "Outer 1/3 has best blood supply and healing ability"
            ],
          },
        ],
      },
      {
        heading: "Pattern",
        content: [
          {
            type: "list",
            items: [
              "Longitudinal",
              "Bucket-handle",
              "Displaced bucket handle",
              "Parrot beak",
              "Radial",
              "Displaced flap",
              "Horizontal",
              "Degenerative",
              "Complex tear includes more than one pattern"
            ],
          },
        ],
      },
      {
        heading: "Completeness",
        content: [
          {
            type: "list",
            items: [
              "Complete tear – fully separates tissue",
              "Incomplete tear – partially attached to meniscus"
            ],
          },
        ],
      },
      {
        heading: "Stability",
        content: [
          {
            type: "list",
            items: [
              "Stable tear – does not move and may heal on its own",
              "Unstable tear – moves abnormally and may require surgery"
            ],
          },
        ],
      },
      {
        heading: "How is a meniscus injury treated?",
        content: [
          {
            type: "text",
            value: "Treatment depends on multiple factors."
          },
          {
            type: "text",
            value: "Doctor evaluates patient condition before deciding treatment."
          },
        ],
      },
      {
        heading: "Treatment Decision Factors",
        content: [
          {
            type: "list",
            items: [
              "Patient's activity level",
              "Patient's age",
              "Location and type of tear",
              "Time of injury",
              "Symptoms",
              "Associated injuries"
            ],
          },
        ],
      },
      {
        heading: "Non-operative Treatment",
        content: [
          {
            type: "list",
            items: [
              "Small tears may heal without surgery",
              "Some tears may not show symptoms",
              "Observation for 2–3 months",
              "Knee brace and activity restriction may be advised"
            ],
          },
        ],
      },
      {
        heading: "Surgical Treatment",
        content: [
          {
            type: "list",
            items: [
              "Symptoms lasting more than 2–3 months",
              "Joint locking due to displaced tear",
              "ACL injury causing instability",
              "High-level athletes may require surgery",
              "Performed using arthroscopy",
              "Usually does not require overnight hospital stay"
            ],
          },
        ],
      },
      {
        heading: "Surgical Procedures",
        subSections: [
          {
            title: "Trephination / Abrasion Technique",
            points: [
              "Used for stable tears near blood supply",
              "Creates holes to promote bleeding and healing"
            ]
          },
          {
            title: "Partial Resection",
            points: [
              "Removes only damaged portion",
              "Preserves as much meniscus as possible",
              "Reduces risk of arthritis"
            ]
          },
          {
            title: "Complete Resection",
            points: [
              "Entire meniscus is removed",
              "Used only when necessary",
              "May lead to arthritis"
            ]
          },
          {
            title: "Meniscal Repair",
            points: [
              "Uses sutures or fixation devices",
              "Best for tears with good blood supply",
              "Helps tissue heal naturally"
            ]
          },
          {
            title: "Meniscal Replacement",
            points: [
              "Advanced and experimental procedure",
              "Includes implant or transplant techniques"
            ]
          }
        ]
      },
      {
        heading: "Advanced Procedures",
        subSections: [
          {
            title: "Collagen Meniscus Implant",
            points: [
              "Collagen scaffold inserted into knee",
              "New meniscus may grow over time",
              "Approved in Europe and under trial in USA"
            ]
          },
          {
            title: "Meniscal Transplant",
            points: [
              "Meniscus from donor is transplanted",
              "Performed by specialized surgeons",
              "Long-term results are still under evaluation"
            ]
          }
        ]
      }
    ]
  },

  // ============================================================
  //  3. DISCOID MENISCUS
  // ============================================================
  "discoid-meniscus": {
    title: "Discoid Meniscus Treatment In Pune",
    breadcrumb: "Knee Problems",
    mainHeading: "Discoid Meniscus Treatment In Pune",

    sideImage: img3,

    // ── TOP — shown left of sideImage + Appointment Form ──────
    intro: [
      {
        type: "text",
        content: 'The meniscus is a wedge-shaped piece of cartilage that sits in between the bones of the knee and acts as a cushion to protect the bones during movement. Each knee has two menisci. Healthy menisci are shaped like crescent moons (in fact, "meniscus" comes from the Greek word for crescent). A discoid meniscus is thicker than normal, and often oval or disc-shaped. It is more prone to injury than a normally shaped meniscus.'
      },
      {
        type: "text",
        content: "People with discoid meniscus may go through their entire lives and never experience any problems. If a discoid meniscus does not cause pain or discomfort, no treatment is needed. Some people, however, will have knee problems related to the discoid meniscus, and symptoms often begin during childhood. For those who experience pain, swelling, or difficulty in movement, timely medical care is important. Specialized <span style='color:#ff4d00'>Discoid Meniscus</span> Treatment in Pune can help relieve symptoms and restore knee function effectively."
      },
      {
        type: "heading",
        content: "Anatomy"
      },
      {
        type: "text",
        content: 'The menicus acts as a "shock absorber" between your femur (thighbone) and tibia (shinbone). It protects the thin articular cartilage that covers the ends of the bones and helps the knee to easily bend and straighten.'
      },
      {
        type: "text",
        content: "There are two menisci in the knee: the medial meniscus on the inside of the knee, and the lateral meniscus on the outside. The menisci are attached to the femur bone by a strong tissue called the meniscofemoral ligament. This ligament also provides a blood supply to a small portion of the meniscus."
      },
      {
        type: "heading",
        content: "Description"
      },
      {
        type: "text",
        content: "In many cases, a discoid meniscus is shaped like a half moon or complete circle, rather than a crescent moon. It most often occurs on the lateral side (outside) of the knee, and can sometimes be found in both knees."
      }
    ],

    // ── BOTTOM — shown left of blue StatsSection ──────────────
    sections: [
      {
        heading: "Types of Discoid Meniscus",
        content: [
          {
            type: "text",
            value: "There are three types of discoid menisci:"
          },
          {
            type: "list",
            items: [
              "Incomplete. The meniscus is slightly thicker and wider than normal.",
              "Complete. The meniscus completely covers the tibia.",
              "Hypermobile Wrisberg. This occurs when the ligaments that attach the meniscus to the femur and tibia are absent. Without these ligaments, even a fairly normally shaped meniscus can sometimes slip into the joint and cause pain, as well as locking and popping of the knee."
            ],
          },
        ],
      },
      {
        heading: "Discoid Meniscus Injuries",
        content: [
          {
            type: "text",
            value: "A discoid meniscus is more prone to injury than a normal meniscus. The thick, abnormal shape of a discoid meniscus makes it more likely to get stuck in the knee or tear. If the meniscofemoral ligament attachment to the femur is also missing, the risk for injury is even greater."
          },
          {
            type: "text",
            value: "Once injured, even a normal meniscus is difficult to heal. This is because the meniscus lacks a strong blood supply and the nutrients that are essential to healing cannot reach the injured tissues."
          },
          {
            type: "text",
            value: "In many cases of discoid meniscus, patients experience symptoms without there being any injury to the meniscus. When such symptoms occur, it is best to consult an experienced specialist. Searching for an orthopedic doctor near me can help patients find timely care and receive the right guidance for diagnosis and treatment."
          },
        ],
      },
      {
        heading: "Cause",
        content: [
          {
            type: "text",
            value: "The cause of discoid meniscus is not known. It is a congenital (present at birth) defect."
          },
          {
            type: "text",
            value: "Injuries to the discoid meniscus often occur with twisting motions to the knee, such as during sports that require pivoting or fast changes in direction. If you face such problems, consulting a Sports Injury Doctor in Pune can help with accurate diagnosis and effective treatment."
          },
        ],
      },
      {
        heading: "Symptoms",
        content: [
          {
            type: "text",
            value: "The most common symptoms of a discoid meniscus or torn discoid meniscus are:"
          },
          {
            type: "list",
            items: [
              "Pain",
              "Stiffness or swelling",
              "Catching, popping, or locking of the knee",
              'Feeling that the knee is "giving way"',
              "Inability to fully extend (straighten) the knee",
            ],
          },
          {
            type: "text",
            value: "If these symptoms persist, timely consultation is important, as advanced options like Meniscal Repair for Discoid Meniscus can help restore knee function and prevent long-term joint damage."
          },
        ],
      },
    ],
  },

  // ============================================================
  //  ADD MORE PAGES BELOW — SAME PATTERN
  //  "discoid-meniscus": { intro: [...], sections: [...] },
  //  "osteoarthritis": { intro: [...], sections: [...] },
  // ============================================================

};