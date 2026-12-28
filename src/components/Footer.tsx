'use client';

import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import LogoMark from './LogoMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line pt-10 pb-24" aria-label="Site Footer">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-6 md:flex-row">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <LogoMark className="h-10 w-auto shrink-0" />
          <span className="font-bold text-ink">Gunasekaran Selvarasu</span>
        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-ink-soft">
          &copy; {currentYear} Gunasekaran Selvarasu. All rights reserved.
        </p>

        {/* Social Icons & Back to top */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/gunasekaran-selvarasu"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn text-ink-soft"
            aria-label="Gunasekaran's GitHub Profile (opens in new tab)"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/gunasekaran-selvarasu"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn text-ink-soft"
            aria-label="Gunasekaran's LinkedIn Profile (opens in new tab)"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:sguna0100@gmail.com"
            className="icon-btn text-ink-soft"
            aria-label="Send email to sguna0100@gmail.com"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/918973221644?text=Hi%20Gunasekaran,%20I'd%20love%20to%20connect!"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn text-ink-soft"
            aria-label="Chat with Gunasekaran on WhatsApp (opens in new tab)"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
