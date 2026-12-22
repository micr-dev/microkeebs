import { motion } from 'framer-motion';
import { YoutubeIcon } from '@/components/ui/youtube';
import { InstagramIcon } from '@/components/ui/instagram';

interface SocialIconsProps {
  isDark: boolean;
  className?: string;
}

export function SocialIcons({ isDark, className = '' }: SocialIconsProps) {
  const iconColor = isDark ? 'text-[#a7a495]' : 'text-[#1c1c1c]';

  return (
    <div className={`hidden sm:flex items-center space-x-4 ${className}`}>
      <motion.a
        href="https://www.youtube.com/@microkeebs"
        target="_blank"
        rel="noopener noreferrer"
        className={`${iconColor} transition-opacity hover:opacity-70 interactive`}
        whileTap={{ scale: 0.95 }}
      >
        <YoutubeIcon size={20} />
      </motion.a>
      <motion.a
        href="https://www.instagram.com/microkeebs/"
        target="_blank"
        rel="noopener noreferrer"
        className={`${iconColor} transition-opacity hover:opacity-70 interactive`}
        whileTap={{ scale: 0.95 }}
      >
        <InstagramIcon size={20} />
      </motion.a>
      <motion.a
        href="https://www.tiktok.com/@microkeebs"
        target="_blank"
        rel="noopener noreferrer"
        className={`${iconColor} transition-opacity hover:opacity-70 interactive`}
        whileHover={{ scale: 1.1, rotate: [0, 15, -15, 0] }}
        whileTap={{ scale: 0.95 }}
      >
        {/* mingcute:tiktok-line, inlined so the header does not wait on the Iconify API */}
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="currentColor" d="M15 8.464V16c-.071 2.999-2.508 5.257-5.524 4.971a4.9 4.9 0 0 1-2.203-.781c-3.43-2.274-2.857-7.415.989-8.878c.502-.191 1.412-.401 1.941-.291c.854.177 1.075 1.336.346 1.815c-.367.241-.828.149-1.238.245A3.025 3.025 0 0 0 7.002 16c0 2.495 2.923 3.904 4.873 2.34c.732-.587 1.098-1.444 1.125-2.369V4c.034-.484.334-.902.835-.986c.279-.047.571.029.792.207c.491.395.344 1.039.456 1.586c.078.384.214.756.402 1.1a4.04 4.04 0 0 0 1.964 1.78c.49.206 1.11.195 1.411.703c.386.65-.093 1.501-.849 1.51c-.204.002-.59-.111-.739-.154A5.9 5.9 0 0 1 15 8.464" />
        </svg>
      </motion.a>
    </div>
  );
}