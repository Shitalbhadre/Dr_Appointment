import LogoImg from "../assets/Logo.png";
import AboutBgImg from "../assets/Dr&Team.png";
import doctor from "../assets/Dr.png";

//Media Page and Blog Bg Img
import MediabgImage from "../assets/Blog-title-bar.png";


//Contact Page 
import ContactbgImage from "../assets/Footer-Image.png";


//Banner Page Images 
import BannerImg1 from "../assets/kneoo-hospital-slider-1.png";
import BannerImg2 from "../assets/kneoo-hospital-slider-2.png";
import BannerImg3 from "../assets/kneoo-hospital-slider-3.png";
import DoctorBanner from "../assets/About-Us_Dr-removebg.png";

//Home About Section Images
import AboutDoctorImg from "../assets/About-Us_DR.jpg";
import About from "../components/Home/About";

//Treatment page Images and Logo 
import logo1 from "../assets/5_Logo/aor_logo1.png";
import logo2 from "../assets/5_Logo/isakos-logo2.png";
import logo3 from "../assets/5_Logo/sliderlogo3.png";
import logo4 from "../assets/5_Logo/slidernew4.png";
import logo5 from "../assets/5_Logo/slidernew5.png";

import RoboticKR1 from "../assets/Services/Robotic-knee-Replacement.png";
import KneeRS2 from "../assets/Services/KneeReplacementSurgery.png";
import Hip3 from "../assets/Services/Hip.png";
import arthroscopy4 from "../assets/Services/arthroscopy-procedure.png";
import SportInjury5 from "../assets/Services/Sport-Injuries.jpg";
import fracture6 from "../assets/Services/kneecap-fracture.png";
import plaster7 from "../assets/Services/PlasterApplications.png";
import KneeAlignment8 from "../assets/Services/KneeAlignmentCorrection.png";

//Knee Replacement
import kneeBg from "../assets/KneeTechniquesBg.png";


const doctorConfig = {
  name: "Dr. Rahul Bade",
  specialization: "Orthopedic Surgeon",
  qualification: "MBBS, DNB - Orthopedics/Orthopedic Surgery, Orthopedist, Joint Replacement Surgeon",




  aboutDoctor: `
Dr. Rahul Bade is a specialist Knee & Shoulder Surgeon in Pune.
He is the founder of Sparsh Hospital & KNEE-O foundation.

His practice covers all areas of knee and shoulder surgery including
arthroscopy, arthroplasty, complex ligament reconstruction and sports injuries.

He incorporates the latest technology and scientific advances which help
achieve higher success rates and excellent patient satisfaction.

Dr. Rahul Bade completed his MBBS in 2004 from Nasik University and later
completed his postgraduate orthopedics training from Pushpagiri Medical College,
Kerala under the National Board of Examinations, New Delhi.

He was further selected for higher studies in Spain related to sports injuries
and arthroscopic knee surgeries.

With wide experience in treating knee problems and performing advanced surgeries,
Dr. Rahul Bade provides complete knee care solutions at a single point of contact.
`,
  experience: "12 Years Of Experience",

  images: {
    logo: LogoImg,
    AboutBg: AboutBgImg,
    AboutDoctor: doctor,
    BgImg : MediabgImage,
    ContactBgImg : ContactbgImage,

  },



  banner: {
  slides: [
    {
      img: BannerImg1,
      type: "slide1",
      title: "Knee & Shoulder Specialist",
      subtitle: "Arthroscopy • Sports Injuries • Joint Replacement",
      bullets: [
        "Clear diagnosis & next steps",
        "Evidence-based treatment plan",
        "Rehab roadmap & follow-up support"
      ],
      bottomText: "Dr. Rahul Bade | Orthopaedic Surgeon",
      buttons: [
        { text: "Book Appointment", link: "/appointment" },
        { text: "Whatsapp", link: "https://wa.me/917769881155" }
      ]
    },

    {
      img: BannerImg2,
      type: "slide2",
      title: "BE ACTIVE, BE STRONG",
      subtitle: "BE FAST, BE PAIN-FREE",
      buttons: [
        { text: "Ask For Second Opinion", link: "/contact" }
      ]
    },

    {
      img: BannerImg3,
      type: "slide3",
      title: "ACL • Meniscus • Sports Injuries",
      subtitle: "From injury to return-to-sport - with milestones",
      bullets: [
        "MRI / report review",
        "Surgery when needed not rushed",
        "Milestone-based rehab guidance"
      ],
      bottomText: "Dr. Rahul Bade | Orthopaedic Surgeon",
      doctorImg: DoctorBanner,
      buttons: [
        { text: "Get Second Opinion", link: "/contact" },
        { text: "Whatsapp", link: "https://wa.me/917769881155" }
      ]
    }
  ]
},


   HomeAbout : {
    title : "Dr. Rahul Bade Orthopedic Surgeon In Pune",
    description : "Dr. Rahul Bade is an expert Orthopedic Surgeon In Pune. The founder of Sparsh Hospital, Bade Hospital, Medistar Hospital & KNEE-O foundation, his practice covers all areas of Knee and Shoulder surgery i.e. Arthroscopy, Arthroplasty, Complex ligament reconstruction, and Sports injuries. Dr. Bade is highly specialized in the diagnosis, management, and treatment of orthopedic problems and injuries. He is considered one of the best orthopedic Surgeon in Pune and is a great choice for anyone looking for experienced and trustworthy medical care.",
    doctor : AboutDoctorImg,
  },

  // Treatment page 
  videoUrl: "https://player.vimeo.com/video/748030115?h=4342613622",
  logos: [
    { img: logo1, name: "AOR" },
    { img: logo2, name: "ISAKOS" },
    { img: logo3, name: "Slider Logo" },
    { img: logo4, name: "Slider New 4" },
    { img: logo5, name: "Slider New 5" }
  ],
  buttons: [
    { text: "KNOW MORE ABOUT KNEE JOINT", color: "bg-orange-500 hover:bg-orange-600" },
    { text: "KNEEO PROGRAM FOR KNEE ARTHRITIS", color: "bg-[#1f2d5a] hover:bg-[#162048]" },
    { text: "KNEEO POST KNEE REPLACEMENT REHAB", color: "bg-[#1f2d5a] hover:bg-[#162048]" },
    { text: "KNEEO ACL REHAB PROGRAM", color: "bg-orange-500 hover:bg-orange-600" }
  ],

  treatments: [
    { img: RoboticKR1, title: "Robotic Joint Replacement" },
    { img: KneeRS2, title: "Knee Replacement Surgery" },
    { img: Hip3, title: "Hip Replacement Surgery" },
    { img: arthroscopy4, title: "Arthroscopic Surgery" },
    { img: SportInjury5, title: "Sports Injuries" },
    { img: fracture6, title: "Fracture Treatment" },
    { img: plaster7, title: "Plaster Applications & Orthopaedic" },
    { img: KneeAlignment8, title: "Knee Alignment Correction" }
  ],

  //Knee Replacement 
  kneeTechnique: {
    background: kneeBg,

    title: "“KNEEO Technique” For Knee Replacements",

    features: [
      "Short Hospital stay",
      "Less Blood Loss",
      "Less Pain",
      "Minimal Access (smaller cut)",
      "Faster Recovery",
      "Robotic Joint Replacement"
    ],

    appointments: [
      {
        text: "APPOINTMENT ( BALEWADI )",
        style: "bg-orange-500 hover:bg-orange-600 text-white"
      },
      {
        text: "APPOINTMENT ( SOMATNE PHATA )",
        style: "bg-gray-200 hover:bg-gray-300 text-black"
      }
    ]

  },

  //FAQs
  faqs: {
  titleSmall: "FAQ's",
  titleMain: "Frequently Asked Questions",

  list: [
    {
      question: "What is an orthopedic surgeon?",
      answer:
        "An orthopedic surgeon is a medical doctor who specializes in the diagnosis and treatment of conditions related to the musculoskeletal system such as bones, joints, ligaments, tendons, and muscles."
    },
    {
      question: "What are orthopedic problems?",
      answer:
        "Orthopedic problems refer to conditions affecting bones, joints, ligaments, tendons, and muscles such as arthritis, fractures, sprains, strains, and sports injuries."
    },
    {
      question: "What is orthopedic pain?",
      answer:
        "Orthopedic pain refers to pain originating from the musculoskeletal system including bones, joints, ligaments, tendons, and muscles."
    },
    {
      question: "What type of doctor treats muscle pain?",
      answer:
        "Orthopedic surgeons specialize in diagnosing and treating muscle pain along with other musculoskeletal problems."
    },
    {
      question: "Who is the best doctor for knees?",
      answer:
        "It depends on the doctor's experience and specialization in knee treatments and surgeries."
    },
    {
      question: "What is the most common joint pain?",
      answer:
        "The most common joint pain is osteoarthritis, which occurs when cartilage in the joints gradually wears down."
    }
  ]
},




  social: {
    facebook: "https://www.facebook.com/rahulbade.orthosport",
    instagram: "https://www.instagram.com/dr_rahul_bade_mbbs_dnb_orthosp",
    youtube: "https://www.youtube.com/channel/UCaLaCHFvWSVM2VRuWoKSY4A",
  },

  phoneBadevadi: "+91 77 6988 1155",
  phoneSomatne: "+91 77 6988 1188",

  email: "berahul@gmail.com",

  address:
    "Vignaharta, Sai Canary New Road, near Rugved Uptown, Balewadi, Pune, Maharashtra 411045",

  googleMap: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.5204887883547!2d73.76838!3d18.57906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bb9d2c8e9d77%3A0x1234567890abcdef!2sKunal%20Group%20Canary%2C%20Balewadi%2C%20Pune%2C%20Maharashtra%20411045!5e1!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  timings: {
    balewadi: "5 PM To 7 PM ( Sunday Closed )",
    somatne: "1 PM To 3 PM ( Sunday Closed )"
  },

  practiceLocations: [
    {
      name: "Bade Hospital Somatane",
      time: "Weekdays 2:00 PM to 4:00 PM (By appointment only)"
    },
    {
      name: "Medistar Superspeciality",
      time: "Weekdays 5:00 PM to 7:00 PM"
    },
    {
      name: "Online Consultation",
      time: "Weekdays: 7:00 PM to 8:00 PM"
    }
  ],
};

export default doctorConfig;