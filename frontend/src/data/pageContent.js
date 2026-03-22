//Knee Problem
import { Meniscus_Injuries } from "./pageContent/Knee_Problems/Meniscus_Injuries";
import { Pain_Around_Knee_Joint } from "./pageContent/Knee_Problems/Pain_Around_Knee_Joint";
import { Knee_Arthritis } from "./pageContent/Knee_Problems/Knee_Arthritis";
import { Knee_Cap_Problems } from "./pageContent/Knee_Problems/Knee_Cap_Problem";
import {Cartilage_Injuries} from "./pageContent/Knee_Problems/Cartilage_Injuries"
import { LigamentInjuries } from "./pageContent/Knee_Problems/Ligament_Injuries";


//Knee Treatment
import { Cartilage_Treatment } from "./pageContent/KneeTreatment/Cartilage_Treatment";  
import {Meniscus_Injuries_Treatment} from "./pageContent/KneeTreatment/Meniscus_Injuries_Treatment";
import {Arthritis_Treatment} from "./pageContent/KneeTreatment/Arthritis_Treatment";
import {Knee_Cap_Treatment} from "./pageContent/KneeTreatment/Knee_Cap_Treatment";
import { Ligament_Injuries } from "./pageContent/KneeTreatment/Ligament_Injuries";


//Shoulder Problem
import { Shoulder_Problem } from "./pageContent/Shoulder_Problems/Shoulder_Problem"


//Shoulder Treatment 
import {shoulderTreatment} from "./pageContent/shoulderTreatment/shoulderTreatment"

//Ortho & Truma
import {OrthoTrauma} from "./pageContent/Ortho_&_Trauma/OrthoTrauma"
export const pageContent = {
  //Knee Problems
  ...Meniscus_Injuries,
  ...Pain_Around_Knee_Joint,
  ...Knee_Arthritis,
  ...Knee_Cap_Problems,
  ...Cartilage_Injuries,
  ...LigamentInjuries,

  //Knee Tratment
  ...Cartilage_Treatment,
  ...Meniscus_Injuries_Treatment,
  ...Arthritis_Treatment,
  ...Knee_Cap_Treatment,
  ...Ligament_Injuries,

  //Shoulder Problem
  ...Shoulder_Problem,

  //Shoulder Treatment 
  ...shoulderTreatment,

  //Ortho & Troma
  ...OrthoTrauma,
  
};