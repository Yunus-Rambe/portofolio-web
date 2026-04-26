import Image from "next/image";
import Lanyard from "./components/Lanyard/Lanyard";
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import Squares from "./components/Squares/Squares";
//import SplashCursor from "./components/SplashCursor/SplashCursor";
import GradientText from "./components/GradientText/GradientText";
import CircularText from "./components/CircularText/CircularText";
import ScrollVelocity from "./components/ScrollVelocity/ScrollVelocity";
import { Timeline } from "./components/timelines/timeline";

export default function Home() {
  const data = [
    {
      title: "Information Systems Internship UPZ PT Semen Padang 2025",
      content: (
        <div>
          <h4 className="text-lg md:text-xl font-bold text-neutral-800 dark:text-neutral-200 mb-1 pb-1 border-b border-[#C6F10E]/20">
            Internship Experience — UPZ PT Semen Padang
          </h4>
          <p className="text-sm md:text-base font-medium text-neutral-600 dark:text-neutral-400 mb-4">
            <span className="inline-block text-xs font-semibold bg-[#C6F10E]/10 text-[#C6F10E]/80 border border-[#C6F10E]/20 px-2 py-0.5 rounded mr-2">Role</span>Information Systems Intern
          </p>
          <p className="mb-6 text-xs md:text-sm font-normal text-neutral-800 dark:text-neutral-200 leading-relaxed text-justify">
            During my internship at UPZ PT Semen Padang, I was actively involved in analyzing, developing, and evaluating information systems to support scholarship and foster child management processes. I contributed to both technical implementation and organizational process improvement.
          </p>

          <div className="space-y-4 mb-8">
            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                System Analysis & Business Process Evaluation
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Analyzed business processes related to foster child and scholarship management</li>
                <li>Identified inefficiencies in manual workflows and proposed digital-based solutions</li>
                <li>Translated user (non-technical) requirements into structured system needs</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Web-Based System Development (Foster Child Platform)
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Contributed to the development of a web-based system for managing foster child data</li>
                <li>Designed and structured key features including registration, login, and dashboard</li>
                <li>Improved user interface to enhance usability and user experience</li>
                <li>Supported the transition from manual to digital administrative processes</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Information System Audit & Security Review
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Conducted a mini audit based on fundamental information security controls (ISO 27001 domains)</li>
                <li>Identified gaps such as the absence of formal security policies and standard operating procedures (SOP)</li>
                <li>Developed gap analysis and provided actionable recommendations for system improvement</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Data Management & Documentation
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Organized and managed foster child data to support system implementation</li>
                <li>Documented interview results, system analysis, and audit findings</li>
                <li>Assisted in preparing structured reports for evaluation and decision-making</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Collaboration & Communication
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Collaborated with management and non-technical stakeholders</li>
                <li>Bridged communication between business needs and technical solutions</li>
                <li>Ensured alignment between system development and organizational requirements</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Tools & Technologies
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li><strong>HTML, CSS, JavaScript</strong> — Supported front-end development and system feature structuring</li>
                <li><strong>Figma</strong> — Designed UI/UX to improve usability</li>
                <li><strong>Microsoft Excel</strong> — Data processing, validation, and reporting</li>
                <li><strong>ACCURATE</strong> — Financial data input and basic reporting support</li>
                <li><strong>Microsoft Project</strong> — Project planning, task management, and timeline tracking</li>
                <li><strong>n8n</strong> — Workflow automation for improving operational efficiency</li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/images/foto1.jpeg"
              alt="My Profile"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto2.jpeg"
              alt="startup template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto3.jpeg"
              alt="startup template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <a href="/assets/images/sertifikat.pdf" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg group">
              <div className="relative w-full h-full">
                <img
                  src="/assets/images/sertifikat.png"
                  alt="Sertifikat (Klik untuk lihat PDF)"
                  width={500}
                  height={500}
                  className="w-full rounded-lg object-cover object-top aspect-[3/4] group-hover:scale-105 transition-transform duration-300 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <span className="text-white font-medium text-sm md:text-base border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">Lihat PDF</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "Digital Marketing Certified (BNSP) 2025",
      content: (
        <div>
          <h4 className="text-lg md:text-xl font-bold text-neutral-800 dark:text-neutral-200 mb-1">
            Digital Marketing Certified — BNSP
          </h4>
          <p className="text-sm md:text-base font-medium text-neutral-600 dark:text-neutral-400 mb-4">
            <span className="inline-block text-xs font-semibold bg-[#C6F10E]/10 text-[#C6F10E]/80 border border-[#C6F10E]/20 px-2 py-0.5 rounded mr-2">Role</span>Peserta Pelatihan Sertifikasi BNSP KOMPTEN
          </p>
          <p className="mb-6 text-xs md:text-sm font-normal text-neutral-800 dark:text-neutral-200 leading-relaxed text-justify">
            Certified as competent in Digital Marketing by the National Professional Certification Agency (BNSP), with competencies in market analysis, campaign strategy, content development, and digital performance evaluation. Experienced in applying digital marketing strategies through real-world platforms such as TikTok and Shopee, creating and managing content that generates engagement and income. This combination of certified knowledge and hands-on experience strengthens my ability to analyze audience behavior, optimize content performance, and execute data-driven marketing strategies.
          </p>

          <div className="space-y-4 mb-8">
            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Project: Digital Marketing & Content Strategy
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Certified in Digital Marketing by BNSP with competencies in market analysis, campaign strategy, and content development</li>
                <li>Applied digital marketing skills on real-world platforms including TikTok and Shopee</li>
                <li>Created and optimized content to drive audience engagement and monetization</li>
                <li>Analyzed audience behavior to improve content performance and reach</li>
                <li>Executed data-driven marketing strategies aligned with platform algorithms</li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/images/foto4.jpeg"
              alt="hero template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="assets/images/tiktok.jpeg"
              alt="feature template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/shope.jpeg"
              alt="bento template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <a href="/assets/images/bnsp.pdf" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg group">
              <div className="relative w-full h-full">
                <img
                  src="/assets/images/bnsp.png"
                  alt="Sertifikat (Klik untuk lihat PDF)"
                  width={500}
                  height={500}
                  className="w-full rounded-lg object-cover object-top aspect-[3/4] group-hover:scale-105 transition-transform duration-300 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <span className="text-white font-medium text-sm md:text-base border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">Lihat PDF</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "Business & Revenue Management 2024",
      content: (
        <div>
          <h4 className="text-lg md:text-xl font-bold text-neutral-800 dark:text-neutral-200 mb-1 pb-1 border-b border-[#C6F10E]/20">
            Entrepreneurship Department Staff — HMP (Himpunan Mahasiswa Program Studi)
          </h4>
          <p className="text-sm md:text-base font-medium text-neutral-600 dark:text-neutral-400 mb-4">
            <span className="inline-block text-xs font-semibold bg-[#C6F10E]/10 text-[#C6F10E]/80 border border-[#C6F10E]/20 px-2 py-0.5 rounded mr-2">Role</span>Entrepreneurship &amp; Finance Management
          </p>
          <p className="mb-6 text-xs md:text-sm font-normal text-neutral-800 dark:text-neutral-200 leading-relaxed text-justify">
            Actively contributed as a member of the Entrepreneurship Department, focusing on revenue generation, financial management, and partnership development. Responsible for managing income streams and supporting organizational sustainability through business initiatives and sponsored events.
          </p>

          <div className="space-y-4 mb-8">
            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Key Responsibilities &amp; Achievements
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Managed and optimized HMP revenue streams through merchandise sales (jerseys, clothing, and stickers)</li>
                <li>Handled financial circulation and reinvestment strategies to sustain organizational income</li>
                <li>Successfully contributed to generating approximately <strong>IDR 8,000,000+</strong> in revenue during the period</li>
                <li>Involved in securing sponsorships and partnerships for organizational events, including sports competitions and student activities</li>
                <li>Participated in organizing paid seminars as an additional income source</li>
                <li>Collaborated with teams to plan and execute business-oriented programs</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Additional Role: Head of Equipment Division (Student Socialization Event)
              </h5>
              <p className="text-xs md:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-2">
                Led the equipment division during a major student socialization event, ensuring all logistical needs were well-prepared and executed efficiently.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Coordinated logistics planning and equipment readiness</li>
                <li>Managed team execution during the event</li>
                <li>Ensured smooth operational flow without technical disruptions</li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/images/foto8.jpeg"
              alt="hero template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto9.jpeg"
              alt="feature template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto10.jpeg"
              alt="bento template"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <a href="/assets/images/sertifhmp.pdf" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg group">
              <div className="relative w-full h-full">
                <img
                  src="/assets/images/sertifhmp.png"
                  alt="Dokumen PDF (Klik untuk lihat PDF)"
                  width={500}
                  height={500}
                  className="w-full rounded-lg object-cover object-top aspect-[3/4] group-hover:scale-105 transition-transform duration-300 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <span className="text-white font-medium text-sm md:text-base border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">Lihat PDF</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <h4 className="text-lg md:text-xl font-bold text-neutral-800 dark:text-neutral-200 mb-1 pb-1 border-b border-[#C6F10E]/20">
            Social Analysis & Religious Moderation Training — PMB
          </h4>
          <p className="text-sm md:text-base font-medium text-neutral-600 dark:text-neutral-400 mb-4">
            Ministry of Religious Affairs of Indonesia · 30-Hour Intensive Training · <span className="inline-block text-xs font-semibold bg-[#C6F10E]/10 text-[#C6F10E]/80 border border-[#C6F10E]/20 px-2 py-0.5 rounded">Selected Participant</span>
          </p>
          <p className="mb-6 text-xs md:text-sm font-normal text-neutral-800 dark:text-neutral-200 leading-relaxed text-justify">
            Selected as a participant in the Moderation of Religion Strengthening Program (PMB) organized by the Ministry of Religious Affairs. This intensive training focused on analyzing social dynamics and developing structured solutions to promote inclusive and harmonious communities.
          </p>

          <div className="space-y-4 mb-8">
            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Objective
              </h5>
              <p className="text-xs md:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                To analyze social and religious dynamics and identify underlying issues that affect harmony within society.
              </p>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Approach & Methods
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Applied Iceberg Analysis to identify root causes behind social issues</li>
                <li>Used scenario thinking to understand current and future conditions</li>
                <li>Analyzed real-world social and religious cases</li>
                <li>Developed structured proposals for strengthening moderation</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Key Insights
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Social issues often stem from hidden patterns, not just visible problems</li>
                <li>Deeper analysis is required to understand root causes</li>
                <li>Structured thinking leads to more effective and sustainable solutions</li>
              </ul>
            </div>

            <div className="pl-3 border-l border-[#C6F10E]/25">
              <h5 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Outcome
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-neutral-700 dark:text-neutral-300">
                <li>Improved analytical thinking in understanding complex systems</li>
                <li>Strengthened problem-solving and structured reasoning skills</li>
                <li>Enhanced ability to communicate ideas clearly and logically</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/images/foto5.jpeg"
              alt="PMB Training 1"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto6.jpeg"
              alt="PMB Training 2"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <img
              src="/assets/images/foto7.jpeg"
              alt="PMB Training 3"
              width={500}
              height={500}
              className="w-full rounded-lg object-cover object-top aspect-[3/4] shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <a href="/assets/images/sertifppmb.pdf" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg group">
              <div className="relative w-full h-full">
                <img
                  src="/assets/images/sertifppmb.png"
                  alt="Sertifikat PMB (Klik untuk lihat PDF)"
                  width={500}
                  height={500}
                  className="w-full rounded-lg object-cover object-top aspect-[3/4] group-hover:scale-105 transition-transform duration-300 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <span className="text-white font-medium text-sm md:text-base border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">Lihat PDF</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#19222D]">

      <div className="absolute top-0 right-0 left-0 bottom-0 w-full h-full">
        <Squares
          speed={0.5}
          squareSize={40}
          direction='diagonal' // up, down, left, right, diagonal
          borderColor='#444A29'
          hoverFillColor='#2a3a1a'
        />
      </div>
      <div className="container mx-auto h-screen relative">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="hidden md:block md:col-span-6 relative">
            <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} />
            <CircularText
              text=" INOMNIAPARATUS"
              onHover="speedUp"
              spinDuration={20}
              className="absolute top-60 right-28"
            />
          </div>
          <div className="col-span-1 md:col-span-6">
            <div className="flex items-center justify-center md:justify-start h-screen md:h-full px-6 md:px-0">
              <div className="flex flex-col gap-4 md:gap-6 w-full">
                <AnimatedContent
                  distance={150}
                  direction="horizontal"
                  reverse={false}
                  config={{ tension: 80, friction: 20 }}
                  initialOpacity={0.2}
                  animateOpacity
                  scale={1.1}
                  threshold={0.2}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-lg md:text-xl text-white font-bold">I&apos;m Ready For Job</h1>
                    <RotatingText
                      texts={['Web Design', 'Web Development', 'Web Programming', 'Bussines Process and Analysys', 'digital marketing']}
                      mainClassName="px-3 sm:px-4 bg-[#C6F10E] text-black overflow-hidden py-1 justify-center rounded-lg text-sm md:text-base font-bold inline-flex transition-all"
                      staggerFrom={"last"}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-120%" }}
                      staggerDuration={0.025}
                      splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                      transition={{ type: "spring", damping: 30, stiffness: 400 }}
                      rotationInterval={2000}
                    />
                  </div>
                </AnimatedContent>
                <div className="flex flex-col items-start gap-1 mb-6">
                  <SplitText
                    text="I'm YUS YUNUS RAMBE"
                    className="text-3xl sm:text-4xl md:text-6xl font-bold text-start text-white tracking-tight"
                    delay={50}
                    animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
                    animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
                    threshold={0.2}
                    rootMargin="-50px"
                  />
                  <SplitText
                    text="Full Stack Developer"
                    className="text-3xl sm:text-4xl md:text-6xl font-bold text-start text-[#C6F10E] tracking-tight"
                    delay={75}
                    animationFrom={{ opacity: 0, transform: 'translate3d(0,50px,0)' }}
                    animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
                    threshold={0.2}
                    rootMargin="-50px"
                  />
                </div>
                <div className="max-h-[160px] md:max-h-[200px] overflow-y-auto pr-2 mb-4">
                  <BlurText
                    text="I am an Information Systems student specializing in business process analysis, system auditing, and data mining. I analyze workflows to identify inefficiencies and risks, and transform data into meaningful insights to support decision-making. With a growing foundation in Python and data mining techniques, I continuously develop my ability to uncover patterns from data. Supported by web development skills, I understand how systems are built and operate end-to-end. I have also led academic projects, managing teams and ensuring structured, goal-oriented execution. I aim to bridge business needs with data-driven solutions through structured analysis and continuous learning."
                    delay={30}
                    animateBy="words"
                    direction="top"
                    className="text-sm md:text-[15px] text-gray-300 max-w-2xl leading-relaxed text-justify"
                  />
                </div>
                <div className="flex items-center">
                  <a href="mailto:2317020038@uinib.ac.id" className="hover:scale-105 transition-transform duration-300">
                    <GradientText
                      colors={["#40ffaa", "#C6F10E", "#40ffaa", "#C6F10E", "#40ffaa"]}
                      animationSpeed={3}
                      showBorder={false}
                      className="px-6 py-2.5 rounded-lg border border-gray-600 text-sm md:text-base font-medium cursor-pointer"
                    >
                      Consultation Now
                    </GradientText>
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Social Media Icons - Bottom Right Corner */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 z-10 flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/yunusrambe"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="group flex items-center justify-center w-10 h-10 rounded-full border border-gray-600/40 bg-[#19222D]/80 backdrop-blur-sm hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/15 hover:scale-110 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-[#0A66C2] transition-colors duration-300">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Yunus-Rambe"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="group flex items-center justify-center w-10 h-10 rounded-full border border-gray-600/40 bg-[#19222D]/80 backdrop-blur-sm hover:border-white/50 hover:bg-white/10 hover:scale-110 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-white transition-colors duration-300">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" fill="currentColor" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/yunus_rayyy"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            className="group flex items-center justify-center w-10 h-10 rounded-full border border-gray-600/40 bg-[#19222D]/80 backdrop-blur-sm hover:border-[#E4405F]/60 hover:bg-[#E4405F]/15 hover:scale-110 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-[#E4405F] transition-colors duration-300">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" fill="currentColor" />
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:2317020038@uinib.ac.id"
            title="Email"
            className="group flex items-center justify-center w-10 h-10 rounded-full border border-gray-600/40 bg-[#19222D]/80 backdrop-blur-sm hover:border-[#C6F10E]/60 hover:bg-[#C6F10E]/15 hover:scale-110 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-[#C6F10E] transition-colors duration-300">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <ScrollVelocity
        texts={['Welcome To My PORTOFOLIO', 'YUS YUNUS RAMBE']}
      />
      <Timeline data={data} />
    </div>
  );
}
