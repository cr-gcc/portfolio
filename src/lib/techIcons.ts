import type { IconType } from "react-icons";
import {
    SiReact,
    SiVuedotjs,
    SiTypescript,
    SiTailwindcss,
    SiLaravel,
    SiPhp,
    SiPython,
    SiFlask,
    SiMysql,
    SiPostgresql,
    SiSupabase,
    SiMariadb,
    SiGit,
    SiGithub,
    SiDocker,
    SiVercel,
    SiPostman,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { RiCodeSSlashLine } from "react-icons/ri";

const techIconMap: Record<string, IconType> = {
    SiReact,
    SiVuedotjs,
    SiTypescript,
    SiTailwindcss,
    SiLaravel,
    SiPhp,
    SiPython,
    SiFlask,
    SiMysql,
    SiPostgresql,
    SiSupabase,
    SiMariadb,
    SiGit,
    SiGithub,
    SiDocker,
    SiVercel,
    SiPostman,
    VscAzure,
};

export function resolveTechIcon(iconKey: string): IconType {
    return techIconMap[iconKey] ?? RiCodeSSlashLine;
}