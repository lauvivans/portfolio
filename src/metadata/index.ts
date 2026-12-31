import Freelance from "@/pages/Freelance.vue";
import Writing from "@/pages/Writing.vue";
import Certifications from "@/pages/Certifications.vue";
import College from "@/pages/College.vue";
import Contact from "@/pages/Contact.vue";
import Courses from "@/pages/Courses.vue";
import Events from "@/pages/Events.vue";
import Homepage from "@/pages/About.vue";

import { type IMetadata } from "@lauvivans/kami";
import Honors from "@/pages/Honors.vue";
import Publications from "@/pages/Publications.vue";
import Projects from "@/pages/Projects.vue";
import Kami from "@/pages/projects/Kami.vue";
import Volunteering from "@/pages/Volunteering.vue";
import Yoko from "@/pages/projects/Yoko.vue";
import Haru from "@/pages/projects/Haru.vue";
import Gaku from "@/pages/projects/Gaku.vue";
import Hoshi from "@/pages/projects/Hoshi.vue";
import Kura from "@/pages/projects/Kura.vue";

const metadata: IMetadata = {
  user: {
    author: `Laura Vivan's Portfolio`,
    socialMedia: "@lauvivans",
  },
  pages: {
    about: {
      id: "about",
      title: "About (me)",
      isHomepage: true,
      banner: {
        path: "/banners/about.webp",
      },
      icon: {
        path: "/icons/about.png",
      },
      component: Homepage,
      path: "/",
    },
    writing: {
      id: "writing",
      title: "Writing",
      banner: {
        path: "/banners/writing.webp",
      },
      icon: {
        path: "/icons/writing.png",
      },
      component: Writing,
      path: "/writing",
    },
    certifications: {
      id: "certifications",
      title: "My certifications",
      banner: {
        path: "/banners/certifications.webp",
      },
      icon: {
        path: "/icons/certifications.png",
      },
      component: Certifications,
      path: "/certifications",
    },
    college: {
      id: "college",
      title: "Academic and Community Involvement",
      banner: {
        path: "/banners/college.webp",
      },
      icon: {
        path: "/icons/college.png",
      },
      component: College,
      path: "/college",
    },
    contact: {
      id: "contact",
      title: "Contact (me)",
      banner: {
        path: "/banners/contact.webp",
      },
      icon: {
        path: "/icons/contact.png",
      },
      component: Contact,
      path: "/contact",
    },
    courses: {
      id: "courses",
      title: "Courses I took",
      banner: {
        path: "/banners/courses.webp",
      },
      icon: {
        path: "/icons/courses.png",
      },
      component: Courses,
      path: "/courses",
    },
    events: {
      id: "events",
      title: "Community & Events",
      banner: {
        path: "/banners/events.webp",
      },
      icon: {
        path: "/icons/events.png",
      },
      component: Events,
      path: "/events",
    },
    freelance: {
      id: "freelance",
      title: "Freelance",
      banner: {
        path: "/banners/freelance.webp",
      },
      icon: {
        path: "/icons/freelance.png",
      },
      component: Freelance,
      path: "/freelance",
    },
    "honors-and-awards": {
      id: "honors-and-awards",
      title: "My honors and Awards",
      banner: {
        path: "/banners/honors-and-awards.webp",
      },
      icon: {
        path: "/icons/honors-and-awards.png",
      },
      component: Honors,
      path: "/honors-and-awards",
    },
    publications: {
      id: "publications",
      title: "Publications",
      banner: {
        path: "/banners/publications.webp",
      },
      icon: {
        path: "/icons/publications.png",
      },
      component: Publications,
      path: "/publications",
    },
    volunteering: {
      id: "volunteering",
      title: "Volunteering",
      banner: {
        path: "/banners/volunteering.webp",
      },
      icon: {
        path: "/icons/volunteering.png",
      },
      component: Volunteering,
      path: "/volunteering",
    },
    projects: {
      id: "projects",
      title: "My projects",
      banner: {
        path: "/banners/projects.webp",
      },
      icon: {
        path: "/icons/projects.png",
      },
      component: Projects,
      path: "/projects",
      pages: ["kami", "yoko", "haru", "gaku", "hoshi", "kura"],
    },
    kami: {
      id: "kami",
      title: "Kami",
      component: Kami,
      parentPage: "projects",
      path: "/kami",
      // Mascot stickers by Paula Lee (Flaticon coffee shop pack), credited as the license asks
      banner: {
        path: "/banners/kami.webp",
        author: "Paula Lee",
        link: "https://www.flaticon.com/free-sticker/drink_7465398",
      },
      icon: {
        path: "/icons/kami.png",
        author: "Paula Lee",
        link: "https://www.flaticon.com/free-sticker/drink_7465398",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "December 2023",
        },
        Tags: {
          icon: "code",
          value: ["NPM package", "Vue.js", "Pinia", "Vue router"],
        },
      },
    },
    yoko: {
      id: "yoko",
      title: "Yoko!",
      component: Yoko,
      parentPage: "projects",
      path: "/yoko",
      banner: {
        path: "/banners/yoko.webp",
      },
      icon: {
        path: "/icons/yoko.svg",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "May 2024",
        },
        Tags: {
          icon: "code",
          value: ["TypeScript", "React.js", "React router", "Zustand"],
        },
      },
    },
    haru: {
      id: "haru",
      title: "Haru",
      component: Haru,
      parentPage: "projects",
      path: "/haru",
      banner: {
        path: "/banners/haru.webp",
      },
      icon: {
        path: "/icons/haru.svg",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "Jan 2026",
        },
        Tags: {
          icon: "code",
          value: ["JavaScript", "TypeScript"],
        },
      },
    },
    gaku: {
      id: "gaku",
      title: "Gaku",
      component: Gaku,
      parentPage: "projects",
      path: "/gaku",
      banner: {
        path: "/banners/gaku.webp",
      },
      icon: {
        path: "/icons/gaku.svg",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "Nov 2026",
        },
        Tags: {
          icon: "code",
          value: [
            "TypeScript",
            "React.js",
            "React router",
            "Cloudflare Workers",
          ],
        },
      },
    },
    hoshi: {
      id: "hoshi",
      title: "Hoshi",
      component: Hoshi,
      parentPage: "projects",
      path: "/hoshi",
      banner: {
        path: "/banners/hoshi.webp",
      },
      icon: {
        path: "/icons/hoshi.svg",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "Dec 2026",
        },
        Tags: {
          icon: "code",
          value: ["JavaScript", "Supabase", "PostgreSQL"],
        },
      },
    },
    kura: {
      id: "kura",
      title: "Kura",
      component: Kura,
      parentPage: "projects",
      path: "/kura",
      banner: {
        path: "/banners/kura.webp",
      },
      icon: {
        path: "/icons/kura.svg",
      },
      databaseInfo: {
        Created: {
          icon: "clock",
          value: "Dec 2026",
        },
        Tags: {
          icon: "code",
          value: ["HTML", "CSS", "JavaScript"],
        },
      },
    },
  },
  favorites: [
    "about",
    "contact",
    "college",
    "volunteering",
    "freelance",
    "projects",
  ],
};

export default metadata;
