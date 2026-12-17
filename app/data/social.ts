import {
  BiLogoGithub,
  BiLogoLinkedinSquare,
  BiEnvelope,
  BiFile,
} from "react-icons/bi";
import { IconType } from "react-icons";

export interface SocialLinkItem {
  id: number;
  name: string;
  url: string;
  icon: IconType;
  status: "social" | "publication";
  external?: boolean;
}

export const socialLinks: SocialLinkItem[] = [
  {
    id: 1,
    name: "GitHub",
    url: "https://github.com/Nirajd071",
    icon: BiLogoGithub,
    status: "social",
    external: true,
  },
  {
    id: 2,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/nirajd071/",
    icon: BiLogoLinkedinSquare,
    status: "social",
    external: true,
  },
  {
    id: 3,
    name: "Resume PDF",
    url: "/resume/Niraj_Kumar_Das_Resume.pdf",
    icon: BiFile,
    status: "social",
    external: true,
  },
  {
    id: 4,
    name: "Email",
    url: "mailto:nirajd071@gmail.com",
    icon: BiEnvelope,
    status: "social",
    external: false,
  },
];
