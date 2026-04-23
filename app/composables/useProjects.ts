import defaultImg from '~/assets/image/flutter.jpg'
import saleProject from '~/assets/image/project_screen/Sale.png'
import LogisticProject from '~/assets/image/project_screen/Logistic.png'
import portfolioProject from '~/assets/image/project_screen/portfolio.png'
import unitedMartTelegramBotsProject from '~/assets/image/project_screen/ut.png'
import emenuProject from '~/assets/image/project_screen/emenu.jpg'
import jerseyWebProject from '~/assets/image/project_screen/Jerseyweb.jpg'
import khDProject from '~/assets/image/project_screen/kh_d.jpg'
import hcphProject from '~/assets/image/project_screen/hcph.png'

export const useProjects = () => {
  return [
    {
      id: 1,
      title: 'LoukLeun Mobile App',
      client: 'Company Project',
      description: 'Mobile application built with a modern tech stack to serve dynamic community features natively. This complete technical dive integrates seamless APIs with high-fidelity visual logic and strict mobile performance requirements.',
      image: saleProject,
      images: [
        saleProject,
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200"
      ],
      techStack: ['FastAPI', 'ReactNative', 'PostgreSQL'],
      status: 'Lounched',
      statusClass: 'bg-[#fcf8f3] text-[#c49a74] border border-[#c49a74]/30',
      activeTime: 'Active Now',
      starred: true,
      videoLink: "#play-video",
      documentation: [
        { type: "Database Architecture", url: "#" },
        { type: "Secure API Reference", url: "#" }
      ],
      isMobileApp: true,
      apkDownloadUrl: "#download"
    },
    {
      id: 2,
      title: 'DeukLeun Mobile App',
      client: 'Company Project',
      description: 'Highly integrated automation tool developed for innovative server management scaling in Telegram.',
      image: LogisticProject,
      images: [LogisticProject, LogisticProject, LogisticProject], // Add your detail photos here
      techStack: ['FastAPI', 'Flutter', 'PostgreSQL'],
      status: 'Lounched',
      statusClass: 'bg-[#f1f4f8] text-[#527da5] border border-[#527da5]/30',
      activeTime: 'Active Now',
      starred: true,
      videoLink: "#",
      documentation: [{ type: "Flowchart", url: "#" }],
      isMobileApp: true,
      apkDownloadUrl: "#"
    },
    {
      id: 3,
      title: 'Portfolio V1',
      client: 'Personal',
      description: 'Developer portfolio designed with interactive visual logic, showcasing transition to digital architecture.',
      image: portfolioProject,
      images: [portfolioProject, defaultImg, defaultImg],
      techStack: ['Vue', 'Nuxt 3', 'Tailwind'],
      status: 'COMPLETED',
      statusClass: 'bg-[#f0f5f2] text-[#5e9b78] border border-[#5e9b78]/30',
      activeTime: 'Active 3 days ago',
      starred: true,
      videoLink: "#",
      documentation: [{ type: "System Architecture", url: "#" }],
      isMobileApp: false,
      apkDownloadUrl: ""
    },
    {
      id: 4,
      title: 'United Mart Telegram Bots',
      client: 'United Mart',
      description: 'Explainer and tracking system for mechanical parts and system diagnostics logging.',
      image: unitedMartTelegramBotsProject,
      images: [unitedMartTelegramBotsProject, defaultImg, defaultImg],
      techStack: ['Google App Scripts', 'Google Sheet'],
      status: 'IDEATE',
      statusClass: 'bg-[#f9f3f1] text-[#b67d68] border border-[#b67d68]/30',
      activeTime: 'Active 2 days ago',
      starred: false,
      videoLink: "#",
      documentation: [],
      isMobileApp: false,
      apkDownloadUrl: ""
    },
    {
      id: 5,
      title: 'Qr Ordering System',
      client: 'Personal',
      description: 'Complete restructuring of the backend FastAPI gateway to handle higher throughput.',
      image: emenuProject,
      images: [emenuProject, defaultImg, defaultImg],
      techStack: ['FastAPI', 'Nuxt 3', 'Telegram Bots API'],
      status: 'BLOCKED',
      statusClass: 'bg-white/50 text-neutral-500 border border-neutral-300',
      activeTime: 'Active Recently',
      starred: false,
      videoLink: "#",
      documentation: [],
      isMobileApp: false,
      apkDownloadUrl: ""
    },
    {
      id: 6,
      title: 'Jersey Web Admin',
      client: 'Personal',
      description: 'Mobile application built with a modern tech stack to serve dynamic community features natively.',
      image: jerseyWebProject,
      images: [jerseyWebProject, defaultImg, defaultImg],
      techStack: ['FastAPI', 'Nuxt 3', 'PostgreSQL'],
      status: 'IN PROGRESS',
      statusClass: 'bg-[#fcf8f3] text-[#c49a74] border border-[#c49a74]/30',
      activeTime: 'Active Recently',
      starred: true,
      videoLink: "#",
      documentation: [],
      isMobileApp: false,
      apkDownloadUrl: ""
    },
    {
      id: 7,
      title: 'KH Driving Rule Mobile',
      client: 'School Assignment',
      description: 'Mobile application built with a modern tech stack to serve dynamic community features natively.',
      image: khDProject,
      images: [khDProject, defaultImg, defaultImg],
      techStack: ['FastAPI', 'Flutter', 'PostgreSQL'],
      status: 'IN PROGRESS',
      statusClass: 'bg-[#fcf8f3] text-[#c49a74] border border-[#c49a74]/30',
      activeTime: 'Active Recently',
      starred: true,
      videoLink: "#",
      documentation: [],
      isMobileApp: true,
      apkDownloadUrl: "#"
    },
    {
      id: 8,
      title: 'HCPH Mobile App',
      client: 'School Assignment',
      description: 'Mobile application built with a modern tech stack to serve dynamic community features natively.',
      image: hcphProject,
      images: [hcphProject, defaultImg, defaultImg],
      techStack: ['FastAPI', 'Flutter', 'PostgreSQL'],
      status: 'IN PROGRESS',
      statusClass: 'bg-[#fcf8f3] text-[#c49a74] border border-[#c49a74]/30',
      activeTime: 'Active Recently',
      starred: true,
      videoLink: "#",
      documentation: [],
      isMobileApp: true,
      apkDownloadUrl: "#"
    }
  ]
}
