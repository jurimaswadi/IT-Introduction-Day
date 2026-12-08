/* =====================================================================
   IT MAJOR · INTRODUCTION DAY: ALL SITE CONTENT LIVES HERE
   ---------------------------------------------------------------------
   This is the only file you need to edit. See README.md for a guide.

   Project fields:
     title        Name shown under the file icon and in the viewer
     students     A list of names: ["Name One", "Name Two"]
     description  One or two short sentences
     type         "video" | "pdf" | "image" | "link" | "figma"
     url          video / pdf / image: a normal Google Drive share link, e.g.
                    https://drive.google.com/file/d/1AbC...xyz/view?usp=sharing
                  The file ID is extracted automatically.
                  link / figma: any web address. Opens a small info window
                  with a button that opens the address in a new tab.

   Placeholder links (containing PASTE_FILE_ID_HERE) show a friendly
   "coming soon" screen instead of a broken preview.
   ===================================================================== */

window.SITE_DATA = {
  site: {
    major: "IT Major",
    event: "Majors Introduction Day",
    university: "KAU",
    /* The "Browse all files" desktop shortcut opens this Drive folder in a new tab. */
    allFilesUrl: "https://drive.google.com/drive/folders/1Y1bIVf-B3lGJH5oxlCijG60cb5x_qS0Z",
    shutdownTitle: "See you next semester!",
    shutdownSubtitle: "Thanks for visiting the IT Major. Come say hi at our booth ✿",

    /* Study plan shown in the "About the IT Major" window, one collapsible row per level.
       Copied from IT_Plan.pdf ("Program Degree Plan"). The PDF starts at the fourth
       semester. code "" = the PDF lists no code (shown as a dash). */
    studyPlan: [
      {
        level: "Level 4",
        courses: [
          { code: "ISLS 201", name: "Islamic Culture (2)", credits: 2 },
          { code: "ARAB 101", name: "Arabic Language (1)", credits: 3 },
          { code: "CPCS-203", name: "Programming (II)", credits: 3 },
          { code: "CPCS-222", name: "Discrete Structures (I)", credits: 3 },
          { code: "CPIT-220", name: "Principles of Information Systems", credits: 3 },
        ],
      },
      {
        level: "Level 5",
        courses: [
          { code: "ISLS 301", name: "Islamic Culture (3)", credits: 2 },
          { code: "ARAB 201", name: "Arabic Language (2)", credits: 3 },
          { code: "CPCS-204", name: "Data Structures (1)", credits: 3 },
          { code: "CPIT-210", name: "Computer Architecture & Organization", credits: 3 },
          { code: "", name: "College Free (I)*", credits: 3 },
        ],
      },
      {
        level: "Level 6",
        courses: [
          { code: "CPIT-240", name: "Database 1", credits: 3 },
          { code: "CPIT-250", name: "System Analysis & Design", credits: 3 },
          { code: "CPIT-260", name: "Operating Systems", credits: 3 },
          { code: "CPIT-285", name: "Computer Graphics", credits: 3 },
          { code: "", name: "College Free (II)*", credits: 3 },
        ],
      },
      {
        level: "Level 7",
        courses: [
          { code: "CPIT-251", name: "Software Engineering (1)", credits: 3 },
          { code: "CPIT-280", name: "Human-Computer Interaction", credits: 3 },
          { code: "CPIT-370", name: "Computer Networks", credits: 3 },
          { code: "CPIT-380", name: "Multimedia Technologies", credits: 3 },
          { code: "ISLS-401", name: "Islamic Culture (4)", credits: 2 },
          { code: "CPIS-393", name: "Workplace Skills for Technology Specialists", credits: 3 },
        ],
      },
      {
        level: "Level 8",
        courses: [
          { code: "CPIS-334", name: "Introduction to software project management", credits: 2 },
          { code: "CPIT-252", name: "Software Design Patterns", credits: 3 },
          { code: "CPIT-305", name: "Advanced Programming", credits: 3 },
          { code: "CPIT-330", name: "IT issues and management", credits: 3 },
          { code: "CPIT-425", name: "Information Security", credits: 3 },
        ],
      },
      {
        level: "Summer Semester",
        courses: [
          { code: "CPIT-323", name: "Summer (Workplace) Training (I)", credits: 0 },
        ],
      },
      {
        level: "Level 9",
        courses: [
          { code: "CPIT-345", name: "Database Administration", credits: 3 },
          { code: "CPIT-405", name: "Internet Applications", credits: 3 },
          { code: "CPIT-498", name: "Senior Project 1", credits: 1 },
          { code: "CPIT-470", name: "Networks Administration", credits: 3 },
          { code: "", name: "Free course (III)", credits: 3 },
          { code: "", name: "Elective Course (I)", credits: 3 },
        ],
      },
      {
        level: "Level 10",
        courses: [
          { code: "CPIS-428", name: "Professional Computing Issues", credits: 2 },
          { code: "CPIT-435", name: "Needs Assessments and Technology Evaluation", credits: 2 },
          { code: "CPIT-499", name: "Senior Project 2", credits: 3 },
          { code: "", name: "Elective Course (II)", credits: 3 },
          { code: "", name: "Elective Course (III)", credits: 3 },
        ],
      },
    ],
  },

  /* Text shown in the Welcome.txt window that opens on start. */
  welcome: `Welcome to the IT Major! ♡
===========================

Hi there, and welcome to Majors Introduction Day!

This little desktop is a tour of projects that IT
students built in their courses. Have a look around.

HOW TO EXPLORE
  • Double-click a folder to open a course.
    (On a phone, just tap it once.)
  • Open a file to watch, read or view a project.
  • Drag a window by its title bar. Use the buttons
    in its corner to minimize, maximize or close it.
  • The round button in the bottom-left corner opens
    the Start menu.

COURSES ON THIS DESKTOP
  📁 Computer Graphics
  📁 HCI (Human Computer Interaction)
  📁 Cyber Security
  📁 Computer Organization and Architecture
  📁 Senior Projects CPIT-499

Questions? Come and talk to us at the IT booth.

— The IT students
`,

  /* "About the IT Major" window. */
  about: {
    tagline: "Build, design and protect the technology people use every day.",
    intro:
      "Information Technology combines programming, design, networks and security. " +
      "You learn how systems work, how people use them, and how to keep them safe. " +
      "Replace this paragraph with your department's own description.",
    specs: [
      ["Degree", "Bachelor of Information Technology"],
      ["Duration", "4 years · 8 semesters"],
      ["Processor", "Curiosity @ 4.0 GHz"],
      ["Installed memory (RAM)", "Lots of coffee"],
      ["System type", "Problem solver, 64-bit"],
    ],
    sections: [
      {
        title: "What you'll learn",
        items: [
          "Programming and software development",
          "3D graphics, animation and visualization",
          "Designing apps that people enjoy using",
          "Networks, systems and cyber security",
          "Databases and web development",
        ],
      },
      {
        title: "Where graduates work",
        items: [
          "Software and web developer",
          "UX / UI designer",
          "Security analyst",
          "Network and systems administrator",
          "Game and 3D artist",
        ],
      },
      {
        title: "Get in touch",
        items: [
          "Email: it-department@your-university.edu",
          "Find us at the IT booth today!",
        ],
      },
    ],
  },

  /* Course folders on the desktop. "emoji" is the badge on the folder.
     Files come from the shared Drive folder (site.allFilesUrl above). */
  courses: [
    {
      id: "computer-graphics",
      name: "Computer Graphics",
      emoji: "🎨",
      description:
        "How computers draw pictures: 2D and 3D modeling, lighting, rendering and animation, " +
        "from the math behind a single pixel to full animated scenes.",
      projects: [
        {
          title: "Video 1",
          students: [],
          description: "",
          type: "video",
          url: "https://drive.google.com/file/d/14uM82qdKSrlRP0shQ1qnW8B9mFnGPmQQ/view",
        },
        {
          title: "Video 2",
          students: [],
          description: "",
          type: "video",
          url: "https://drive.google.com/file/d/1jt-Ly9F2_7ReCAtJUMMkCH1AWQEU6CEu/view",
        },
        {
          title: "Video 3",
          students: [],
          description: "",
          type: "video",
          url: "https://drive.google.com/file/d/1Tom_RtpDLONzu-GTSPibRw0G-50irosm/view",
        },
      ],
    },
    {
      id: "hci",
      name: "HCI (Human Computer Interaction)",
      emoji: "👆",
      description:
        "How people use technology and how to design it well: user research, sketching, " +
        "prototyping and usability testing with real users.",
      projects: [
        {
          title: "Thrive",
          students: [],
          description: "An interactive prototype designed in Figma. Click through it yourself!",
          type: "figma",
          url: "https://www.figma.com/proto/GCaGiQ8VyXfVlF3AwVs6Xq/Thrive-%E2%80%93-Prototype?node-id=6-2&starting-point-node-id=6%3A2",
        },
        {
          title: "Carbon Tracker",
          students: [],
          description: "An interactive prototype designed in Figma. Click through it yourself!",
          type: "figma",
          url: "https://www.figma.com/proto/feJ58SVPaHh1kJEKUuR9dI/Carbon-Tracker-%E2%80%93-Low-Fi-Prototype-and-High--Fidelity?node-id=36-21&p=f&scaling=scale-down&content-scaling=fixed&page-id=36%3A20&starting-point-node-id=36%3A21&show-proto-sidebar=1",
        },
      ],
    },
    {
      id: "cyber-security",
      name: "Cyber Security",
      emoji: "🔒",
      description:
        "How attackers think and how to defend against them: cryptography, network security, " +
        "secure coding and ethical hacking in safe lab environments.",
      projects: [
        {
          title: "Attack Vector",
          students: [],
          description: "",
          type: "link",
          url: "https://attackvector.pages.dev/",
        },
        {
          title: "Real or Reel?",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1dXDYIFAMU_-MqSX7Kv8EdeJPSJPx-rQe/view",
        },
      ],
    },
    {
      id: "computer-organization",
      name: "Computer Organization and Architecture",
      emoji: "⚙️",
      description:
        "How computers work at the hardware level: how the CPU runs instructions, how memory " +
        "stores data, and how digital circuits are built from simple logic gates.",
      projects: [
        {
          title: "Clock Circuit",
          students: [],
          description: "",
          type: "video",
          url: "https://drive.google.com/file/d/1iVxiHr8wxEx1bY4M7wgRVgPNPuMz569R/view",
        },
      ],
    },
    {
      id: "senior-projects",
      name: "Senior Projects CPIT-499",
      emoji: "🎓",
      description:
        "Posters from this year's graduation projects. In their final year, each team designs " +
        "and builds a complete IT system, then presents it to the department.",
      /* Titles are the Drive file names without ".pdf"
         (Drive folder "Spring2026 - CPIT499 Posters"). */
      projects: [
        {
          title: "Dentek_poster - RANIA FUHEED ALMUTARI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/10EkvN21ghvDr9GbsFeDCM-q49IF1FmKM/view",
        },
        {
          title: "Fajj Poster - MASHAEL A ALGHAMDI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/17C-48Vmb5HEFFBz2sWnBMaIsCJIgykJf/view",
        },
        {
          title: "HackTrail Poster - Reoo Reoo",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1dBoq_VGS7aEJvSZyeiLWLTrXHjZ8Xjzp/view",
        },
        {
          title: "HASM-Poster Tech hub.pdf - FTOON N ALSAFARI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1Zs53raM9lEwE0kWU_gNuFn1ubi0oib7N/view",
        },
        {
          title: "Irth Poster - Rana Alsaggaf",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1jjqK2bGkbwosEj8_O0-Z1tJWCtNkOeN6/view",
        },
        {
          title: "Nameha Poster_G3 - Renas Asiri",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1P7L3VqyxFHeb__mh2IoRZYsjWVCLwHYc/view",
        },
        {
          title: "Petrovision Poster (4) - Jehan Meqdad",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1gExtSQsanjPjQsOid2CLoz5kiPDX2m6g/view",
        },
        {
          title: "PFHub57_Mueen_Poster (2) - ASEEL SALEM ALAMMARI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1qxDC1cT-SIjzX8c-pu6IX8L6J2dQLmgF/view",
        },
        {
          title: "PhoenixEyePoster-Group5 - HADEEL HAMZAH ALOMARI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1MkTVxbnjEMokCjvnH-tvkHqODBNvMMpz/view",
        },
        {
          title: "Poster - Noura Alm",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1qg6J4_ZrtcmZGNUm3dzxs8ffm1kziPqU/view",
        },
        {
          title: "Poster - ربى",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/12IklIo9W5ri3frhUFt4b2V9jAXVxCao0/view",
        },
        {
          title: "Poster - ود عبدالله",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1r54vWMhMCTD9pV-4SBeGzoMbBa6b22ml/view",
        },
        {
          title: "Poster Tech-hub.pdf - Ghala Alshareef",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1vlt7YA3Mg3x-l-iN6jPmDsJzFaqUsRKW/view",
        },
        {
          title: "Poster-CPIT499-Group23 - SARA ZAED ALHARTHI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1ApQZ6Rqg25Mw9COyrcRSD6zza_wdLGMZ/view",
        },
        {
          title: "Poster-G24 - Jinan Almidfa",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1z7JevBhxmUofYTb3eRAEz_dWqXJIG2gR/view",
        },
        {
          title: "Poster_G15 - Haneen Aldosary",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/13BcEk-vRVuUBrMECMbMPd8800A2lIYT3/view",
        },
        {
          title: "PosterA1newNewVesion - LENA S BAHWANY",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1Hhg7GbJcgszwM4GkcBkvUtlbm--5oT42/view",
        },
        {
          title: "PRINTSource2-2-2-2 - Rahaf Lamphon",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1aFLhcF0jXwNz1Mo5Ci8HhBGWnCxpC6hA/view",
        },
        {
          title: "Q-Poster A1 - HADEEL H ALWALADI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1DgpLVszVtI61lSVKxtXuBfDr0VUcOU5W/view",
        },
        {
          title: "RAFIQPoster - LAMA SULAIMAN ALJOHANI",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/18oLgMSeLoJQWX5UyO3eRMEUaIps-OdVu/view",
        },
        {
          title: "RESAA_poster - Ola A",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1W8h0hBzfjTgvMhjWj6js2WY413-8XX1x/view",
        },
        {
          title: "SADCOM POSTER - RAFAL YAHYA FAKEERA",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/129n3vnXiCkuKVypYNQxXpZczABxBBbG3/view",
        },
        {
          title: "sumaa poster - Aseel Mas",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1u1ILDoMZezG-vL8xKuAkmMSdjLJslT69/view",
        },
        {
          title: "Wameed poster - Raghad",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1KngvqqIArja_SoKnecLXf-0FI29ium6Y/view",
        },
        {
          title: "بوستر لومن_20260512_214238_0000 - Shrooq Aq",
          students: [],
          description: "",
          type: "pdf",
          url: "https://drive.google.com/file/d/1chHlbr7rEtuRJVfQcvzXoM40-sUe6HA9/view",
        },
      ],
    },
  ],

  /* The Recycle Bin easter egg. */
  recycleBin: {
    items: [
      { name: "bugs.exe", message: "This file cannot be deleted. Bugs always come back. 🐛" },
      { name: "all_nighter_before_deadline.log", message: "Log size: 14 hours. Coffee consumed: yes." },
      { name: "final_FINAL_v7_really_final.docx", message: "Nobody knows which one is the real final version." },
      { name: "console.log('here').js", message: "Professional debugging technique. Works every time." },
      { name: "password123.txt", message: "The Cyber Security students deleted this one for your own good. 🔒" },
    ],
    emptyMessage: "Error: bugs cannot be permanently deleted. They will come back in your next project. 🐛",
    restoreMessage: "All items restored. The bugs are back in your code. 🐛",
  },
};
