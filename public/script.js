const UI = {
  SIZES: [ 'sm', 'md', 'lg', 'xl', '2xl', 'full' ],
  el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (html !== undefined) {
      node.innerHTML = html;
    }
    return node;
  },
  icon(name, extra) {
    return `<i class="${name.startsWith('fa') && name.includes(' ') ? name : 'fas ' + name}${extra ? ' ' + extra : ''}"></i>`;
  },
  button(label, { variant = '', size = '', icon = '', block = false, className = '', onClick } = {}) {
    const classes = [ 'ui-btn' ];
    if (variant) {
      classes.push(`ui-btn--${variant}`);
    }
    if (size) {
      classes.push(`ui-btn--${size}`);
    }
    if (block) {
      classes.push('ui-btn--block');
    }
    if (className) {
      classes.push(className);
    }
    const node = this.el('button', classes.join(' '), `${icon ? this.icon(icon) + ' ' : ''}${label}`);
    node.type = 'button';
    if (onClick) {
      node.addEventListener('click', onClick);
    }
    return node;
  },
  modal({ title = '', icon = '', size = 'md', className = '', bodyClassName = '', dismissible = true, onClose } = {}) {
    const overlay = this.el('div', `modal ui-overlay${className ? ' ' + className : ''}`);
    overlay.style.display = 'flex';
    const shell = this.el('div', `modal-content ui-modal ui-modal--${this.SIZES.includes(size) ? size : 'md'}`);
    const header = this.el('div', 'ui-modal__header');
    const heading = this.el('h2', 'ui-modal__title', `${icon ? this.icon(icon) + ' ' : ''}${title}`);
    const closeBtn = this.el('button', 'close-btn ui-modal__close', this.icon('fa-times'));
    closeBtn.type = 'button';
    closeBtn.title = 'Close';
    const body = this.el('div', `ui-modal__body${bodyClassName ? ' ' + bodyClassName : ''}`);
    const footer = this.el('div', 'ui-modal__footer');
    footer.hidden = true;
    header.append(heading, closeBtn);
    shell.append(header, body, footer);
    overlay.append(shell);
    const close = () => {
      overlay.remove();
      if (onClose) {
        onClose();
      }
    };
    closeBtn.addEventListener('click', close);
    if (dismissible) {
      overlay.addEventListener('click', event => {
        if (event.target === overlay) {
          close();
        }
      });
    }
    return {
      overlay,
      shell,
      header,
      heading,
      body,
      footer,
      close,
      addFooter(...nodes) {
        footer.hidden = false;
        footer.append(...nodes);
        return footer;
      },
      open(parent = document.body) {
        parent.appendChild(overlay);
        return overlay;
      }
    };
  }
};
const DISGUISE_FAVICONS = [ {
  id: 'docs',
  name: 'Docs',
  title: 'Untitled document - Google Docs',
  svg: '<svg viewBox="0 0 192 192"><mask id="mask0_37242_8762" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="32" y="8" width="128" height="176"><path d="M130.3 184L61.6 184C52.7 184 48.2 184 44.6 182.6C39.5 180.6 35.4 176.5 33.4 171.4C32 167.8 32 163.3 32 154.4L32 37.6C32 28.7 32 24.2 33.4 20.6C35.4 15.5 39.5 11.4 44.6 9.4C48.2 8 52.7 8 61.6 8L100 8L154.8 62.8L154.8 62.8C156.5 64.5 157.3 65.3 157.9 66.2C158.8 67.6 159.5 69.1 159.8 70.7C160 71.8 160 73 160 75.4C160 124.3 159.9 124.8 159.9 154.4C159.9 163.3 159.9 167.8 158.5 171.4C156.5 176.5 152.4 180.6 147.3 182.6C143.8 184 139.3 184 130.3 184Z" fill="#3186FF"/></mask><g mask="url(#mask0_37242_8762)"><path d="M159.9 184L32 184L32 8L100 8L160 68L159.9 184Z" fill="#3186FF"/><g filter="url(#filter0_f_37242_8762)"><path d="M43 192H149V70.2V20H43V192Z" fill="url(#paint0_linear_37242_8762)"/></g></g><path d="M155 63C152.5 61.1 149.4 60 146 60H112.8C105.7 60 100 54.3 100 47.2V8L155 63Z" fill="#76BBFF"/><rect x="64" y="114" width="64" height="12" rx="6" fill="white"/><rect x="64" y="143" width="48" height="12" rx="6" fill="white"/><defs><filter id="filter0_f_37242_8762" x="31" y="8" width="130" height="196" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="6" result="effect1_foregroundBlur_37242_8762"/></filter><linearGradient id="paint0_linear_37242_8762" x1="96" y1="59.3" x2="54.6" y2="171.3" gradientUnits="userSpaceOnUse"><stop offset="0.3" stop-color="#3186FF"/><stop offset="1" stop-color="#A9A8FF"/></linearGradient></defs></svg>'
}, {
  id: 'slides',
  name: 'Slides',
  title: 'Untitled presentation - Google Slides',
  svg: '<rect x="1" y="5" width="30" height="22" rx="4.5" fill="#FFBE00"/><rect x="7.3" y="10.3" width="17.4" height="11.4" rx="1.2" fill="none" stroke="#fff" stroke-width="2.4"/>'
}, {
  id: 'sheets',
  name: 'Sheets',
  title: 'Untitled spreadsheet - Google Sheets',
  svg: '<rect x="1" y="5" width="30" height="22" rx="4.5" fill="#0EBC5F"/><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" d="M6 11.5h20M11.5 11.5V22"/>'
}, {
  id: 'drive',
  name: 'Drive',
  title: 'My Drive - Google Drive',
  svg: '<svg viewBox="0 0 192 192"><mask id="a" width="168" height="154" x="12" y="18" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#b43333" d="M63.1 37c14.6-25.3 51.2-25.3 65.8 0l45 78c14.6 25.3-3.7 57-32.9 57H51c-29.3 0-47.5-31.7-32.9-57z"/></mask><g mask="url(#a)"><path fill="url(#b)" d="M206.9 172h-91.9l-19-32.9 45.9-79.6z"/><path fill="url(#c)" d="M-14.9 172 50 59.5v0L31 92.4h38L115 172l-129.90z"/><path fill="url(#d)" d="M96-20.1 142 59.5l-19 32.9H31z"/></g><defs><linearGradient id="b" x1="193.6" x2="103.1" y1="165.6" y2="111.2" gradientUnits="userSpaceOnUse"><stop offset="0.1" stop-color="#ffe921"/><stop offset="1" stop-color="#fec700"/></linearGradient><linearGradient id="c" x1="114.4" x2="15.5" y1="181.6" y2="121.8" gradientUnits="userSpaceOnUse"><stop offset="0.1" stop-color="#a9a8ff"/><stop offset="0.3" stop-color="#6d97ff"/><stop offset="0.5" stop-color="#3186ff"/></linearGradient><linearGradient id="d" x1="128.9" x2="28.7" y1="37.9" y2="84.6" gradientUnits="userSpaceOnUse"><stop offset="0.6" stop-color="#0ebc5f"/><stop offset="0.8" stop-color="#78c9ff"/></linearGradient></defs></svg>'
}, {
  id: 'gmail',
  name: 'Gmail',
  title: 'Inbox (78) - Gmail',
  svg: '<svg viewBox="0 0 192 192"><path fill="url(#a)" d="M146 44h38v110c0 6.6-5.4 12-12 12h-20a6 6 0 0 1-6-6z"/><path fill="#fc413d" d="M46 44H8v110c0 6.6 5.4 12 12 12h20a6 6 0 0 0 6-6z"/><path fill="url(#b)" d="M39.2 30.5c-8-6.8-20-5.7-26.8 2.3-6.8 8-5.7 20 2.3 26.8l76.1 63.9a8 8 0 0 0 10.3 0l76.1-64c8-6.8 9.1-18.7 2.3-26.8-6.8-8-18.7-9.1-26.8-2.3L96 78.2z"/><defs><linearGradient id="a" x1="165" x2="165" y1="44" y2="166" gradientUnits="userSpaceOnUse"><stop stop-color="#60d673"/><stop offset="0.2" stop-color="#42c868"/><stop offset="0.4" stop-color="#0ebc5f"/><stop offset="0.6" stop-color="#00a9bb"/><stop offset="0.9" stop-color="#3c90ff"/><stop offset="1" stop-color="#3186ff"/></linearGradient><linearGradient id="b" x1="8" x2="184" y1="46.1" y2="46.1" gradientUnits="userSpaceOnUse"><stop offset="0.1" stop-color="#ff63a0"/><stop offset="0.3" stop-color="#fc413d"/><stop offset="0.5" stop-color="#fc413d"/><stop offset="0.7" stop-color="#fc413d"/><stop offset="0.7" stop-color="#fc5c30"/><stop offset="0.9" stop-color="#feb10c"/><stop offset="0.9" stop-color="#fec700"/><stop offset="1" stop-color="#ffdb0f"/></linearGradient></defs></svg>'
}, {
  id: 'classroom',
  name: 'Classroom',
  title: 'Classes',
  svg: '<rect x="1" y="4" width="30" height="24" rx="2.5" fill="#F9AB00"/><rect x="3.5" y="6.5" width="25" height="19" fill="#1E8E3E"/><circle cx="9.5" cy="13.5" r="2" fill="#57BB8A"/><circle cx="22.5" cy="13.5" r="2" fill="#57BB8A"/><path fill="#57BB8A" d="M5 20c0-1.8 2-3 4.5-3s4.5 1.2 4.5 3zm13 0c0-1.8 2-3 4.5-3s4.5 1.2 4.5 3z"/><circle cx="16" cy="12.5" r="2.6" fill="#fff"/><path fill="#fff" d="M10.5 20.5c0-2.3 2.5-3.8 5.5-3.8s5.5 1.5 5.5 3.8z"/><rect x="18" y="23" width="7" height="2.5" fill="#fff"/>'
}, {
  id: 'google',
  name: 'Google',
  title: 'Google',
  svg: '<defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6B704"/><stop offset=".35" stop-color="#EA4335"/></linearGradient><linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#F6B704"/><stop offset=".8" stop-color="#34A853"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#34A853"/><stop offset=".9" stop-color="#3E8EF7"/></linearGradient></defs><path fill="#4285F4" d="M30.4 16.3c0-1-.1-2-.3-2.9H16v5.5h8.1c-.4 1.9-1.4 3.4-3 4.5v3.7h4.8c2.8-2.6 4.5-6.4 4.5-10.8z"/><path fill="url(#g)" d="M16 31c4 0 7.4-1.3 9.9-3.6l-4.8-3.7c-1.3.9-3 1.4-5.1 1.4-3.9 0-7.2-2.6-8.4-6.2h-5v3.8C5.1 27.6 10.2 31 16 31z"/><path fill="url(#y)" d="M7.6 18.9c-.3-.9-.5-1.9-.5-2.9s.2-2 .5-2.9V9.3h-5C1.6 11.3 1 13.6 1 16s.6 4.7 1.6 6.7z"/><path fill="url(#r)" d="M16 6.9c2.2 0 4.2.8 5.7 2.2L26 4.9C23.4 2.5 20 1 16 1 10.2 1 5.1 4.4 2.6 9.3l5 3.8C8.8 9.5 12.1 6.9 16 6.9z"/>'
}, {
  id: 'sls',
  name: 'SLS',
  title: 'Home',
  svg: '<rect width="32" height="32" rx="5" fill="#13213F"/><rect x="5" y="8" width="22" height="2.4" rx="1" fill="#E5484D"/><text x="16" y="24.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="12" letter-spacing="-.3" fill="#fff">SLS</text>'
}, {
  id: 'desmos',
  name: 'Desmos',
  title: 'Desmos | Graphing Calculator',
  svg: '<rect width="32" height="32" rx="6" fill="#127A3D"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M9 2.5 15.5 21c1 2.6 2.6 2.6 3.6 0L25.5 2.5M2 24c3-4 5-4 7.5 0s4.5 4 7 0 4.5-4 7 0 4.5 4 6.5 1"/>'
}, {
  id: 'wikipedia',
  name: 'Wikipedia',
  title: 'Wikipedia, the free encyclopedia',
  svg: '<rect width="32" height="32" rx="6" fill="#fff"/><text x="16" y="24" text-anchor="middle" font-family="Georgia,Times,serif" font-size="22" fill="#000">W</text>'
}, {
  id: 'khan',
  name: 'Khan',
  title: 'Khan Academy',
  svg: '<path fill="#14BF96" d="M16 1 29 8.5v15L16 31 3 23.5v-15z"/><circle cx="16" cy="11.3" r="3.2" fill="#fff"/><path fill="#fff" d="M8.5 15.5c0 4.7 3.2 8 7.5 8.7 4.3-.7 7.5-4 7.5-8.7-3.2 0-6 1.9-7.5 4.6-1.5-2.7-4.3-4.6-7.5-4.6z"/>'
}, {
  id: 'quizlet',
  name: 'Quizlet',
  title: 'Your Sets | Quizlet',
  svg: '<rect width="32" height="32" rx="7" fill="#4255FF"/><circle cx="15.2" cy="15" r="7.2" fill="none" stroke="#fff" stroke-width="3.4"/><path stroke="#fff" stroke-width="3.6" stroke-linecap="round" d="M19 19.5 24.5 25"/>'
}, {
  id: 'canvas',
  name: 'Canvas',
  title: 'Dashboard',
  svg: '<g fill="#E72429"><circle cx="16" cy="16" r="5.2"/><circle cx="27.5" cy="16" r="2.6"/><circle cx="4.5" cy="16" r="2.6"/><circle cx="16" cy="4.5" r="2.6"/><circle cx="16" cy="27.5" r="2.6"/><circle cx="24.1" cy="7.9" r="2.6"/><circle cx="7.9" cy="7.9" r="2.6"/><circle cx="24.1" cy="24.1" r="2.6"/><circle cx="7.9" cy="24.1" r="2.6"/></g>'
}, {
  id: 'chatgpt',
  name: 'ChatGPT',
  title: 'ChatGPT',
  svg: '<svg viewBox="0 0 180 180"><style> :root { fill: #000; } @media (prefers-color-scheme: dark) { :root { fill: #fff; } } </style><path d="M101.2 164.2C96.3 164.2 91.6 163.3 87.1 161.4C82.7 159.5 78.7 156.9 75.2 153.6C71.5 154.8 67.6 155.5 63.5 155.5C56.9 155.5 50.7 153.9 45.1 150.6C39.5 147.3 34.9 142.9 31.4 137.2C28.1 131.6 26.4 125.3 26.4 118.4C26.4 115.5 26.8 112.4 27.6 109C23.6 105.3 20.5 101.1 18.4 96.4C16.2 91.5 15.1 86.5 15.1 81.2C15.1 75.9 16.2 70.7 18.5 65.8C20.8 60.8 24 56.6 28 53C32.2 49.4 37 46.8 42.4 45.4C43.5 39.8 45.8 34.8 49.3 30.3C52.8 25.7 57.2 22.2 62.3 19.6C67.5 17 73 15.7 78.8 15.7C83.8 15.7 88.5 16.7 92.9 18.6C97.4 20.4 101.3 23.1 104.8 26.4C108.6 25.2 112.5 24.5 116.5 24.5C123.2 24.5 129.3 26.1 134.9 29.4C140.6 32.7 145.1 37.1 148.5 42.8C151.9 48.4 153.6 54.7 153.6 61.6C153.6 64.5 153.3 67.6 152.5 71C156.4 74.7 159.5 78.9 161.7 83.8C163.8 88.5 164.9 93.5 164.9 98.8C164.9 104.1 163.8 109.3 161.5 114.2C159.2 119.2 156 123.5 151.9 127.1C147.8 130.7 143.1 133.2 137.6 134.5C136.5 140.2 134.2 145.2 130.6 149.7C127.2 154.2 122.9 157.8 117.7 160.4C112.6 163 107.1 164.2 101.2 164.2ZM64.5 145.7C69.5 145.7 73.8 144.6 77.5 142.6L105.4 126.5C106.4 125.8 106.9 124.9 106.9 123.7V110.9L70.9 131.6C68.8 132.9 66.6 132.9 64.4 131.6L36.3 115.4C36.3 115.7 36.3 116 36.2 116.4C36.2 116.8 36.2 117.4 36.2 118.2C36.2 123.3 37.4 127.9 39.7 132.2C42.2 136.3 45.6 139.6 50 142C54.4 144.4 59.2 145.7 64.5 145.7ZM66 121.5C66.6 121.8 67.2 121.9 67.7 121.9C68.2 121.9 68.7 121.8 69.2 121.5L80.3 115.1L44.5 94.3C42.3 93 41.2 91.1 41.2 88.5V56.3C36.3 58.5 32.3 61.8 29.4 66.4C26.4 70.8 24.9 75.8 24.9 81.2C24.9 86.1 26.1 90.7 28.6 95.2C31.1 99.6 34.3 103 38.3 105.3L66 121.5ZM101.2 154.4C106.5 154.4 111.2 153.3 115.5 150.9C119.7 148.5 123.1 145.2 125.6 141.1C128.1 136.9 129.3 132.3 129.3 127.1V95C129.3 93.9 128.8 93 127.8 92.4L116.5 85.8V127.3C116.5 129.8 115.4 131.8 113.3 133.1L85.2 149.2C90 152.7 95.4 154.4 101.2 154.4ZM106.9 100.1V79.9L90.1 70.4L73.2 79.9V100.1L90.1 109.6L106.9 100.1ZM63.5 52.7C63.5 50.1 64.6 48.2 66.8 46.9L94.8 30.7C90 27.3 84.6 25.5 78.8 25.5C73.6 25.5 68.8 26.7 64.5 29.1C60.3 31.5 56.9 34.8 54.5 38.9C52.1 43.1 50.9 47.7 50.9 52.9V84.8C50.9 86 51.4 86.9 52.4 87.6L63.5 94.2V52.7ZM138.9 123.7C143.9 121.5 147.8 118.2 150.7 113.6C153.6 109.1 155.1 104.1 155.1 98.8C155.1 93.9 153.9 89.3 151.4 84.8C148.9 80.3 145.7 77 141.8 74.7L114 58.7C113.4 58.3 112.9 58.1 112.4 58.2C111.9 58.2 111.4 58.4 110.9 58.7L99.7 64.9L135.7 85.8C136.8 86.4 137.6 87.2 138.1 88.2C138.7 89.1 138.9 90.2 138.9 91.5V123.7ZM109.1 48.3C111.3 46.9 113.5 46.9 115.6 48.3L143.8 64.8C143.8 64.1 143.8 63.2 143.8 62.1C143.8 57.3 142.7 52.8 140.3 48.6C138 44.2 134.7 40.7 130.3 38.2C126.1 35.6 121.1 34.3 115.5 34.3C110.5 34.3 106.2 35.3 102.6 37.4L74.6 53.5C73.7 54.2 73.2 55.1 73.2 56.3V69.1L109.1 48.3Z" /></svg>'
}, {
  id: 'gemini',
  name: 'Gemini',
  title: 'Google Gemini',
  svg: '<defs><radialGradient id="r" cx=".5" cy="0" r=".6"><stop offset="0" stop-color="#F4483F"/><stop offset="1" stop-color="#F4483F" stop-opacity="0"/></radialGradient><radialGradient id="y" cx="0" cy=".55" r=".55"><stop offset="0" stop-color="#FFC400"/><stop offset="1" stop-color="#FFC400" stop-opacity="0"/></radialGradient><radialGradient id="g" cx=".35" cy="1" r=".55"><stop offset="0" stop-color="#1FB45A"/><stop offset="1" stop-color="#1FB45A" stop-opacity="0"/></radialGradient></defs><path fill="#3186FF" d="M16 1c.9 7.8 7.2 14.1 15 15-7.8.9-14.1 7.2-15 15-.9-7.8-7.2-14.1-15-15C8.8 15.1 15.1 8.8 16 1z"/><path fill="url(#r)" d="M16 1c.9 7.8 7.2 14.1 15 15-7.8.9-14.1 7.2-15 15-.9-7.8-7.2-14.1-15-15C8.8 15.1 15.1 8.8 16 1z"/><path fill="url(#y)" d="M16 1c.9 7.8 7.2 14.1 15 15-7.8.9-14.1 7.2-15 15-.9-7.8-7.2-14.1-15-15C8.8 15.1 15.1 8.8 16 1z"/><path fill="url(#g)" d="M16 1c.9 7.8 7.2 14.1 15 15-7.8.9-14.1 7.2-15 15-.9-7.8-7.2-14.1-15-15C8.8 15.1 15.1 8.8 16 1z"/>'
}, {
  id: 'deepseek',
  name: 'DeepSeek',
  title: 'DeepSeek - Into the Unknown',
  svg: '<path fill="#4D6BFE" d="M30.7 6.6c-.3-.2-.5.1-.8.3l-.3.3c-.6.6-1.3 1-2.2 1-1.3-.1-2.4.3-3.4 1.3-.2-1.2-.9-2-2-2.5-.6-.3-1.1-.5-1.5-1-.3-.4-.3-.8-.4-1.2 0-.3-.1-.5-.4-.6-.3 0-.4.2-.5.4-.4.8-.6 1.6-.5 2.5 0 1.9.8 3.4 2.4 4.4.2.1.2.3.2.5-.1.4-.2.7-.3 1.1-.1.2-.2.3-.4.2-.9-.4-1.7-.9-2.4-1.6-1.2-1.1-2.2-2.4-3.5-3.3-.3-.2-.6-.4-.9-.6-1.3-1.3.2-2.3.5-2.5.4-.1.1-.6-1-.6-1.1 0-2.2.4-3.5.9-.2.1-.4.1-.6.1-1.2-.2-2.4-.3-3.7-.1C3.1 6.2 1 7.4.4 9.4c-.8 2.1-.9 4.3-.4 6.6.6 2.7 2 5 4.2 6.8 2.2 1.9 4.9 2.8 7.9 2.6 1.8-.1 3.9-.4 6.2-2.3.6.3 1.2.4 2.2.5.8.1 1.5 0 2.1-.1.9-.2.8-1 .5-1.2-2.5-1.2-1.9-.7-2.4-1.1 1.2-1.5 3.1-3 3.8-7.9 0-.4 0-.6 0-.9 0-.2 0-.3.3-.3.7-.1 1.3-.3 1.9-.6 1.6-.9 2.3-2.4 2.5-4.2 0-.3 0-.5-.4-.7zM15.2 23.4c-2.5-1.9-3.7-2.6-4.2-2.6-.5 0-.4.6-.3.9.1.4.3.6.4.9.1.2.2.5-.2.7-.8.5-2.3-.2-2.4-.2-1.7-1-3.1-2.3-4.1-4-1-1.7-1.5-3.5-1.6-5.4 0-.5.1-.6.6-.7.6-.1 1.3-.1 1.9 0 2.7.4 5 1.6 6.9 3.5 1.1 1.1 1.9 2.4 2.8 3.7.9 1.4 1.9 2.7 3.2 3.7.4.3.8.6 1.2.8-1.1.1-2.9.1-4.2-.8zm1.4-9.1c0-.2.2-.4.4-.4h.1c.1 0 .2.1.3.1.1.1.1.2.1.3 0 .2-.2.4-.4.4-.3 0-.5-.2-.5-.4zm4.1 2.1c-.3.1-.5.2-.8.2-.4 0-.9-.1-1.1-.3-.4-.3-.7-.5-.8-1.1 0-.2 0-.6.1-.7.1-.3 0-.4-.2-.6-.2-.1-.4-.1-.6-.2-.1 0-.2-.1-.1-.3 0-.1.2-.2.2-.2.3-.2.7-.1 1.1 0 .3.1.6.4.9.8.4.4.4.6.6.9.2.3.3.5.4.8.1.3.1.4-.1.6z"/>'
}, {
  id: 'copilot',
  name: 'Copilot',
  title: 'Home | Microsoft 365 Copilot',
  svg: '<svg viewBox="0 0 16 16"><path d="M11.67 1.99C11.47 1.4 10.91 1 10.29 1L9.39 1C8.69 1 8.08 1.5 7.95 2.19L7.02 7.13L7.49 5.55C7.67 4.93 8.24 4.5 8.89 4.5L11.76 4.5L13.01 6.13L14.12 4.5L13.56 4.5C12.94 4.5 12.38 4.1 12.18 3.51L11.67 1.99Z" fill="url(#paint0_radial_63853_5772)"/><path d="M4.5 14C4.7 14.6 5.26 15 5.89 15H7.35C8.15 15 8.8 14.36 8.81 13.57L8.88 9.13L8.5 10.45C8.32 11.07 7.75 11.5 7.1 11.5L4.21 11.5L2.98 10.41L2.07 11.5H2.62C3.24 11.5 3.8 11.9 4 12.5L4.5 14Z" fill="url(#paint1_radial_63853_5772)"/><path d="M10 1H4.17C2.5 1 1.5 3.2 0.83 5.4C0.04 8.01 -0.99 11.5 2 11.5H4.69C5.34 11.5 5.91 11.07 6.09 10.45C6.52 8.95 7.32 6.15 7.95 4.04C8.25 3.01 8.51 2.12 8.9 1.57C9.12 1.26 9.49 1 10 1Z" fill="url(#paint2_linear_63853_5772)"/><path d="M10 1H4.17C2.5 1 1.5 3.2 0.83 5.4C0.04 8.01 -0.99 11.5 2 11.5H4.69C5.34 11.5 5.91 11.07 6.09 10.45C6.52 8.95 7.32 6.15 7.95 4.04C8.25 3.01 8.51 2.12 8.9 1.57C9.12 1.26 9.49 1 10 1Z" fill="url(#paint3_linear_63853_5772)"/><path d="M6 15H11.83C13.5 15 14.5 12.8 15.17 10.6C15.96 7.99 16.99 4.5 14 4.5H11.31C10.66 4.5 10.09 4.93 9.91 5.55C9.48 7.05 8.68 9.85 8.05 11.96C7.75 12.99 7.49 13.88 7.1 14.43C6.88 14.74 6.51 15 6 15Z" fill="url(#paint4_radial_63853_5772)"/><path d="M6 15H11.83C13.5 15 14.5 12.8 15.17 10.6C15.96 7.99 16.99 4.5 14 4.5H11.31C10.66 4.5 10.09 4.93 9.91 5.55C9.48 7.05 8.68 9.85 8.05 11.96C7.75 12.99 7.49 13.88 7.1 14.43C6.88 14.74 6.51 15 6 15Z" fill="url(#paint5_linear_63853_5772)"/><defs><radialGradient id="paint0_radial_63853_5772" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.08 7.17) rotate(-128.77) scale(6.42 6.01)"><stop offset="0.1" stop-color="#00AEFF"/><stop offset="0.77" stop-color="#2253CE"/><stop offset="1" stop-color="#0736C4"/></radialGradient><radialGradient id="paint1_radial_63853_5772" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3.31 11.07) rotate(51.15) scale(5.68 5.54)"><stop stop-color="#FFB657"/><stop offset="0.63" stop-color="#FF5F3D"/><stop offset="0.92" stop-color="#C02B3C"/></radialGradient><linearGradient id="paint2_linear_63853_5772" x1="3.82" y1="2.27" x2="4.65" y2="11.9" gradientUnits="userSpaceOnUse"><stop offset="0.16" stop-color="#0D91E1"/><stop offset="0.49" stop-color="#52B471"/><stop offset="0.65" stop-color="#98BD42"/><stop offset="0.94" stop-color="#FFC800"/></linearGradient><linearGradient id="paint3_linear_63853_5772" x1="4.55" y1="1" x2="5" y2="11.5" gradientUnits="userSpaceOnUse"><stop stop-color="#3DCBFF"/><stop offset="0.25" stop-color="#0588F7" stop-opacity="0"/></linearGradient><radialGradient id="paint4_radial_63853_5772" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14.3 3.47) rotate(109.28) scale(13.96 16.72)"><stop offset="0.07" stop-color="#8C48FF"/><stop offset="0.5" stop-color="#F2598A"/><stop offset="0.9" stop-color="#FFB152"/></radialGradient><linearGradient id="paint5_linear_63853_5772" x1="14.76" y1="3.86" x2="14.75" y2="6.72" gradientUnits="userSpaceOnUse"><stop offset="0.06" stop-color="#F8ADFA"/><stop offset="0.71" stop-color="#A86EDD" stop-opacity="0"/></linearGradient></defs></svg>'
}, {
  id: 'word',
  name: 'Word',
  title: 'Document1 - Word',
  svg: '<svg viewBox="0 0 16 16"><path d="M2 11.89L8 4L15 9.13V14.44C15 15.3 14.3 16 13.44 16H4.67C3.19 16 2 14.81 2 13.33V11.89Z" fill="url(#paint0_radial_353_14632)"/><path d="M2 7.04C2 5.93 2.9 5.04 4 5.04H13.67L15 4V8.94C15 9.8 14.3 10.5 13.44 10.5H4.5C3.12 10.5 2 11.62 2 13V7.04Z" fill="url(#paint1_linear_353_14632)"/><path d="M2 7.04C2 5.93 2.9 5.04 4 5.04H13.67L15 4V8.94C15 9.8 14.3 10.5 13.44 10.5H4.5C3.12 10.5 2 11.62 2 13V7.04Z" fill="url(#paint2_radial_353_14632)" fill-opacity="0.6"/><path d="M2 7.04C2 5.93 2.9 5.04 4 5.04H13.67L15 4V8.94C15 9.8 14.3 10.5 13.44 10.5H4.5C3.12 10.5 2 11.62 2 13V7.04Z" fill="url(#paint3_radial_353_14632)" fill-opacity="0.1"/><path d="M2 2.67C2 1.19 3.19 0 4.67 0H13.44C14.3 0 15 0.7 15 1.56V3.94C15 4.8 14.3 5.5 13.44 5.5H4.5C3.12 5.5 2 6.62 2 8V2.67Z" fill="url(#paint4_linear_353_14632)"/><path d="M2 2.67C2 1.19 3.19 0 4.67 0H13.44C14.3 0 15 0.7 15 1.56V3.94C15 4.8 14.3 5.5 13.44 5.5H4.5C3.12 5.5 2 6.62 2 8V2.67Z" fill="url(#paint5_radial_353_14632)" fill-opacity="0.8"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint6_radial_353_14632)"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint7_radial_353_14632)" fill-opacity="0.65"/><path d="M7.5 7L6.42 12L5.14 12L4.5 9L3.83 12H2.53L1.5 7H2.56L3.2 10.3L3.83 7H5.14L5.8 10.3L6.42 7L7.5 7Z" fill="white"/><defs><radialGradient id="paint0_radial_353_14632" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14.62 16) scale(20.62 9.3)"><stop offset="0.18" stop-color="#1657F4"/><stop offset="0.57" stop-color="#0036C4"/></radialGradient><linearGradient id="paint1_linear_353_14632" x1="2" y1="8.5" x2="11.96" y2="8.5" gradientUnits="userSpaceOnUse"><stop stop-color="#66C0FF"/><stop offset="0.26" stop-color="#0094F0"/></linearGradient><radialGradient id="paint2_radial_353_14632" cx="0" cy="0" r="1" gradientTransform="matrix(-8.77 8.71 -19.27 -23.8 15 4.29)" gradientUnits="userSpaceOnUse"><stop offset="0.14" stop-color="#D471FF"/><stop offset="0.83" stop-color="#509DF5" stop-opacity="0"/></radialGradient><radialGradient id="paint3_radial_353_14632" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.1 10.23) rotate(90) scale(7.62 44.05)"><stop offset="0.28" stop-color="#4F006F" stop-opacity="0"/><stop offset="1" stop-color="#4F006F"/></radialGradient><linearGradient id="paint4_linear_353_14632" x1="2" y1="4" x2="15" y2="4.21" gradientUnits="userSpaceOnUse"><stop stop-color="#9DEAFF"/><stop offset="0.2" stop-color="#3BD5FF"/></linearGradient><radialGradient id="paint5_radial_353_14632" cx="0" cy="0" r="1" gradientTransform="matrix(-12.45 2.98 -7.8 -30.37 15 0.26)" gradientUnits="userSpaceOnUse"><stop offset="0.06" stop-color="#E4A7FE"/><stop offset="0.54" stop-color="#E4A7FE" stop-opacity="0"/></radialGradient><radialGradient id="paint6_radial_353_14632" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 5) rotate(45) scale(12.73)"><stop offset="0.08" stop-color="#367AF2"/><stop offset="0.87" stop-color="#001A8F"/></radialGradient><radialGradient id="paint7_radial_353_14632" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4.5 10.4) rotate(90) scale(6.3 7.18)"><stop offset="0.59" stop-color="#2763E5" stop-opacity="0"/><stop offset="0.97" stop-color="#58AAFE"/></radialGradient></defs></svg>'
}, {
  id: 'outlook',
  name: 'Outlook',
  title: 'Mail - Outlook',
  svg: '<svg viewBox="0 0 16 16"><g clip-path="url(#clip0_353_14246)"><mask id="mask0_353_14246" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16"><path d="M16 0H0V16H16V0Z" fill="white"/></mask><g mask="url(#mask0_353_14246)"><path d="M11.39 2.39L1.82 8.46L1 7.16V6.04C1 5.63 1.21 5.25 1.55 5.03L7.11 1.42C7.96 0.87 9.05 0.87 9.89 1.42L11.39 2.39Z" fill="url(#paint0_linear_353_14246)"/><path d="M9.81 1.37C9.84 1.39 9.87 1.41 9.89 1.42L14.23 4.24L3.47 11.06L1.82 8.45L9.72 3.44C10.47 2.96 10.5 1.9 9.81 1.37Z" fill="url(#paint1_linear_353_14246)"/><path d="M9.81 1.37C9.84 1.39 9.87 1.41 9.89 1.42L14.23 4.24L3.47 11.06L1.82 8.45L9.72 3.44C10.47 2.96 10.5 1.9 9.81 1.37Z" fill="url(#paint2_linear_353_14246)" fill-opacity="0.2"/><path d="M7.77 12.36L3.47 11.06L12.6 5.27C13.37 4.79 13.37 3.66 12.6 3.18L12.56 3.15L12.67 3.23L15.45 5.03C15.79 5.25 16 5.63 16 6.04V7.12L7.77 12.36Z" fill="url(#paint3_linear_353_14246)"/><path d="M7.77 12.36L3.47 11.06L12.6 5.27C13.37 4.79 13.37 3.66 12.6 3.18L12.56 3.15L12.67 3.23L15.45 5.03C15.79 5.25 16 5.63 16 6.04V7.12L7.77 12.36Z" fill="url(#paint4_linear_353_14246)" fill-opacity="0.2"/><path d="M9.89 1.42C9.05 0.87 7.96 0.87 7.11 1.42L1.55 5.03C1.21 5.25 1 5.63 1 6.04V6.09C1.01 6.5 1.23 6.88 1.58 7.1L8.49 11.46L15.42 7.11C15.78 6.88 16 6.48 16 6.06V7.12L16 6.04C16 5.63 15.79 5.25 15.45 5.03L9.89 1.42Z" fill="url(#paint5_radial_353_14246)"/><path d="M7.27 16H13.48C14.87 16 16 14.87 16 13.49V6.06C16 6.49 15.78 6.88 15.42 7.11L6.31 12.82C5.82 13.13 5.52 13.67 5.52 14.25C5.52 15.22 6.31 16 7.27 16Z" fill="url(#paint6_linear_353_14246)"/><path d="M7.27 16H13.48C14.87 16 16 14.87 16 13.49V6.06C16 6.49 15.78 6.88 15.42 7.11L6.31 12.82C5.82 13.13 5.52 13.67 5.52 14.25C5.52 15.22 6.31 16 7.27 16Z" fill="url(#paint7_radial_353_14246)" fill-opacity="0.4"/><path d="M7.27 16H13.48C14.87 16 16 14.87 16 13.49V6.06C16 6.49 15.78 6.88 15.42 7.11L6.31 12.82C5.82 13.13 5.52 13.67 5.52 14.25C5.52 15.22 6.31 16 7.27 16Z" fill="url(#paint8_radial_353_14246)" fill-opacity="0.5"/><path d="M9.76 16H3.51C2.13 16 1 14.87 1 13.49V6.05C1 6.48 1.22 6.87 1.58 7.1L10.68 12.84C11.17 13.15 11.48 13.7 11.48 14.29C11.48 15.23 10.71 16 9.76 16Z" fill="url(#paint9_radial_353_14246)"/><path d="M9.76 16H3.51C2.13 16 1 14.87 1 13.49V6.05C1 6.48 1.22 6.87 1.58 7.1L10.68 12.84C11.17 13.15 11.48 13.7 11.48 14.29C11.48 15.23 10.71 16 9.76 16Z" fill="url(#paint10_linear_353_14246)"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint11_radial_353_14246)"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint12_radial_353_14246)" fill-opacity="0.5"/><path d="M4.48 12.24C3.69 12.24 3.04 12 2.53 11.5C2.02 11.01 1.77 10.37 1.77 9.57C1.77 8.73 2.03 8.05 2.54 7.53C3.06 7.01 3.73 6.75 4.56 6.75C5.35 6.75 5.99 7 6.48 7.5C6.98 8 7.23 8.65 7.23 9.46C7.23 10.3 6.97 10.97 6.46 11.48C5.95 11.99 5.29 12.24 4.48 12.24ZM4.5 11.2C4.93 11.2 5.28 11.05 5.54 10.76C5.8 10.46 5.93 10.05 5.93 9.53C5.93 8.98 5.8 8.56 5.55 8.26C5.29 7.95 4.95 7.8 4.53 7.8C4.09 7.8 3.74 7.96 3.47 8.27C3.2 8.58 3.07 8.99 3.07 9.51C3.07 10.03 3.2 10.44 3.47 10.74C3.74 11.05 4.08 11.2 4.5 11.2Z" fill="white"/></g></g><defs><linearGradient id="paint0_linear_353_14246" x1="2.66" y1="7.82" x2="11.39" y2="2.41" gradientUnits="userSpaceOnUse"><stop stop-color="#20A7FA"/><stop offset="0.4" stop-color="#3BD5FF"/><stop offset="1" stop-color="#C4B0FF"/></linearGradient><linearGradient id="paint1_linear_353_14246" x1="5.67" y1="9.66" x2="10.52" y2="1.89" gradientUnits="userSpaceOnUse"><stop stop-color="#165AD9"/><stop offset="0.5" stop-color="#1880E5"/><stop offset="1" stop-color="#8587FF"/></linearGradient><linearGradient id="paint2_linear_353_14246" x1="9.21" y1="9.77" x2="3.82" y2="5.38" gradientUnits="userSpaceOnUse"><stop offset="0.24" stop-color="#448AFF" stop-opacity="0"/><stop offset="0.79" stop-color="#0032B1"/></linearGradient><linearGradient id="paint3_linear_353_14246" x1="8.52" y1="11.46" x2="17.04" y2="6.01" gradientUnits="userSpaceOnUse"><stop stop-color="#1A43A6"/><stop offset="0.49" stop-color="#2052CB"/><stop offset="1" stop-color="#5F20CB"/></linearGradient><linearGradient id="paint4_linear_353_14246" x1="10.93" y1="11.14" x2="5.75" y2="6.65" gradientUnits="userSpaceOnUse"><stop stop-color="#0045B9" stop-opacity="0"/><stop offset="0.67" stop-color="#0D1F69"/></linearGradient><radialGradient id="paint5_radial_353_14246" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(8.5 1.34) rotate(-90) scale(11.25 12.18)"><stop offset="0.57" stop-color="#275FF0" stop-opacity="0"/><stop offset="0.99" stop-color="#002177"/></radialGradient><linearGradient id="paint6_linear_353_14246" x1="16" y1="10.98" x2="8.44" y2="10.98" gradientUnits="userSpaceOnUse"><stop stop-color="#4DC4FF"/><stop offset="0.2" stop-color="#0FAFFF"/></linearGradient><radialGradient id="paint7_radial_353_14246" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.21 14.3) rotate(-45) scale(4.82)"><stop offset="0.26" stop-color="#0060D1"/><stop offset="0.91" stop-color="#0383F1" stop-opacity="0"/></radialGradient><radialGradient id="paint8_radial_353_14246" cx="0" cy="0" r="1" gradientTransform="matrix(9.93 -13.01 9.15 12.41 2.93 17.86)" gradientUnits="userSpaceOnUse"><stop offset="0.73" stop-color="#F4A7F7" stop-opacity="0"/><stop offset="1" stop-color="#F4A7F7"/></radialGradient><radialGradient id="paint9_radial_353_14246" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(6.24 9.97) rotate(123.34) scale(8.64 22.41)"><stop stop-color="#49DEFF"/><stop offset="0.72" stop-color="#29C3FF"/></radialGradient><linearGradient id="paint10_linear_353_14246" x1="-0.06" y1="14.28" x2="7.22" y2="14.27" gradientUnits="userSpaceOnUse"><stop offset="0.21" stop-color="#6CE0FF"/><stop offset="0.54" stop-color="#50D5FF" stop-opacity="0"/></linearGradient><radialGradient id="paint11_radial_353_14246" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-0.03 5.35) rotate(46.92) scale(11.85)"><stop offset="0.04" stop-color="#0091FF"/><stop offset="0.92" stop-color="#183DAD"/></radialGradient><radialGradient id="paint12_radial_353_14246" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4.5 10.48) rotate(90) scale(6.3 7.27)"><stop offset="0.56" stop-color="#0FA5F7" stop-opacity="0"/><stop offset="1" stop-color="#74C6FF"/></radialGradient><clipPath id="clip0_353_14246"><rect width="16" height="16" fill="white"/></clipPath></defs></svg>'
}, {
  id: 'teams',
  name: 'Teams',
  title: 'Chat | Microsoft Teams',
  svg: '<svg viewBox="0 0 16 16"><path d="M7 7H12.57C13.91 7 15 8.09 15 9.43V13.5C15 14.88 13.88 16 12.5 16C11.12 16 10 14.88 10 13.5V9.43C10 8.09 8.91 7 7.57 7H7Z" fill="url(#paint0_radial_353_14859)"/><path d="M1 7.43C1 6.09 2.09 5 3.43 5H7.57C8.91 5 10 6.09 10 7.43V13.5C10 14.88 11.12 16 12.5 16H5.17C2.87 16 1 14.13 1 11.83V7.43Z" fill="url(#paint1_radial_353_14859)"/><path d="M1 7.43C1 6.09 2.09 5 3.43 5H7.57C8.91 5 10 6.09 10 7.43V13.5C10 14.88 11.12 16 12.5 16H5.17C2.87 16 1 14.13 1 11.83V7.43Z" fill="url(#paint2_linear_353_14859)" fill-opacity="0.7"/><path d="M1 7.43C1 6.09 2.09 5 3.43 5H7.57C8.91 5 10 6.09 10 7.43V13.5C10 14.88 11.12 16 12.5 16H5.17C2.87 16 1 14.13 1 11.83V7.43Z" fill="url(#paint3_radial_353_14859)" fill-opacity="0.7"/><path d="M12.13 6.26C13.28 6.26 14.22 5.33 14.22 4.17C14.22 3.02 13.28 2.09 12.13 2.09C10.98 2.09 10.04 3.02 10.04 4.17C10.04 5.33 10.98 6.26 12.13 6.26Z" fill="url(#paint4_radial_353_14859)"/><path d="M12.13 6.26C13.28 6.26 14.22 5.33 14.22 4.17C14.22 3.02 13.28 2.09 12.13 2.09C10.98 2.09 10.04 3.02 10.04 4.17C10.04 5.33 10.98 6.26 12.13 6.26Z" fill="url(#paint5_radial_353_14859)" fill-opacity="0.46"/><path d="M12.13 6.26C13.28 6.26 14.22 5.33 14.22 4.17C14.22 3.02 13.28 2.09 12.13 2.09C10.98 2.09 10.04 3.02 10.04 4.17C10.04 5.33 10.98 6.26 12.13 6.26Z" fill="url(#paint6_radial_353_14859)" fill-opacity="0.4"/><path d="M5.5 5C6.88 5 8 3.88 8 2.5C8 1.12 6.88 0 5.5 0C4.12 0 3 1.12 3 2.5C3 3.88 4.12 5 5.5 5Z" fill="url(#paint7_radial_353_14859)"/><path d="M5.5 5C6.88 5 8 3.88 8 2.5C8 1.12 6.88 0 5.5 0C4.12 0 3 1.12 3 2.5C3 3.88 4.12 5 5.5 5Z" fill="url(#paint8_radial_353_14859)" fill-opacity="0.6"/><path d="M5.5 5C6.88 5 8 3.88 8 2.5C8 1.12 6.88 0 5.5 0C4.12 0 3 1.12 3 2.5C3 3.88 4.12 5 5.5 5Z" fill="url(#paint9_radial_353_14859)" fill-opacity="0.5"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint10_radial_353_14859)"/><path d="M7 5H2C0.9 5 0 5.9 0 7V12C0 13.1 0.9 14 2 14H7C8.1 14 9 13.1 9 12V7C9 5.9 8.1 5 7 5Z" fill="url(#paint11_radial_353_14859)" fill-opacity="0.7"/><path d="M6.41 7.92H5.07V12H3.93V7.92H2.59V7H6.41V7.92Z" fill="white"/><defs><radialGradient id="paint0_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14.39 7.65) scale(5.68 14.01)"><stop stop-color="#A98AFF"/><stop offset="0.14" stop-color="#8C75FF"/><stop offset="0.56" stop-color="#5F50E2"/><stop offset="0.9" stop-color="#3C2CB8"/></radialGradient><radialGradient id="paint1_radial_353_14859" cx="0" cy="0" r="1" gradientTransform="matrix(5.39 13.93 -13.66 5.5 1.36 4.27)" gradientUnits="userSpaceOnUse"><stop stop-color="#85C2FF"/><stop offset="0.69" stop-color="#7588FF"/><stop offset="1" stop-color="#6459FE"/></radialGradient><linearGradient id="paint2_linear_353_14859" x1="6.57" y1="5" x2="6.57" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0.8" stop-color="#6864F6" stop-opacity="0"/><stop offset="1" stop-color="#5149DE"/></linearGradient><radialGradient id="paint3_radial_353_14859" cx="0" cy="0" r="1" gradientTransform="matrix(-3.37 8.09 -6.61 -1.98 9.63 4.63)" gradientUnits="userSpaceOnUse"><stop stop-color="#BD96FF"/><stop offset="0.69" stop-color="#BD96FF" stop-opacity="0"/></radialGradient><radialGradient id="paint4_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12.13 3.58) rotate(-90) scale(4.17 5.27)"><stop offset="0.27" stop-color="#6868F7"/><stop offset="1" stop-color="#3923B1"/></radialGradient><radialGradient id="paint5_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.41 3.15) rotate(40.05) scale(2.98 4.31)"><stop offset="0.27" stop-color="#A1D3FF"/><stop offset="0.81" stop-color="#A1D3FF" stop-opacity="0"/></radialGradient><radialGradient id="paint6_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.79 3.08) rotate(-41.66) scale(3.55 8.72)"><stop stop-color="#E3ACFD"/><stop offset="0.82" stop-color="#9FA2FF" stop-opacity="0"/></radialGradient><radialGradient id="paint7_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(5.5 1.79) rotate(-90) scale(5 6.31)"><stop offset="0.27" stop-color="#8282FF"/><stop offset="1" stop-color="#3923B1"/></radialGradient><radialGradient id="paint8_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3.43 1.27) rotate(40.05) scale(3.57 5.17)"><stop offset="0.27" stop-color="#A1D3FF"/><stop offset="0.81" stop-color="#A1D3FF" stop-opacity="0"/></radialGradient><radialGradient id="paint9_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(7.49 1.18) rotate(-41.66) scale(4.26 10.44)"><stop stop-color="#E3ACFD"/><stop offset="0.82" stop-color="#9FA2FF" stop-opacity="0"/></radialGradient><radialGradient id="paint10_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 5) rotate(45) scale(12.73)"><stop offset="0.05" stop-color="#688EFF"/><stop offset="0.95" stop-color="#230F94"/></radialGradient><radialGradient id="paint11_radial_353_14859" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4.5 10.4) rotate(90) scale(6.3 7.35)"><stop offset="0.57" stop-color="#6965F6" stop-opacity="0"/><stop offset="1" stop-color="#8F8FFF"/></radialGradient></defs></svg>'
}, {
  id: 'notion',
  name: 'Notion',
  title: 'Notion',
  svg: '<path fill="#fff" stroke="#000" stroke-width="2.2" stroke-linejoin="round" d="M4.5 6 21.6 3.5l6 4.3V27L10.4 29 4.5 23.6z"/><path fill="none" stroke="#000" stroke-width="1.8" stroke-linejoin="round" d="M4.5 6l5.9 4.4 17.2-2.6M10.4 10.4V29"/><text x="19" y="24.6" text-anchor="middle" font-family="Georgia,Times,serif" font-weight="700" font-size="14" fill="#000">N</text>'
}, {
  id: 'instagram',
  name: 'Instagram',
  title: 'Instagram',
  svg: '<defs><radialGradient id="a" cx=".28" cy="1.05" r="1.3"><stop offset="0" stop-color="#FFD776"/><stop offset=".25" stop-color="#F3A554"/><stop offset=".5" stop-color="#F13D71"/><stop offset=".75" stop-color="#C2338B"/><stop offset="1" stop-color="#4F5BD5"/></radialGradient></defs><rect width="32" height="32" rx="8" fill="url(#a)"/><rect x="6.5" y="6.5" width="19" height="19" rx="5.6" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="16" cy="16" r="4.6" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="21.6" cy="10.4" r="1.5" fill="#fff"/>'
}, {
  id: 'whatsapp',
  name: 'WhatsApp',
  title: 'WhatsApp',
  svg: '<path fill="#fff" d="M16 .5A15.5 15.5 0 0 0 2.6 23.8L.4 31.6l8-2.1A15.5 15.5 0 1 0 16 .5z"/><path fill="#25D366" d="M16 2.3A13.7 13.7 0 0 0 4.3 23.1L2.8 28.9l5.9-1.6A13.7 13.7 0 1 0 16 2.3z"/><path fill="#fff" d="M11.6 8.6c.4 0 .7 0 .9.6l1.3 3.1c.1.3.1.6-.1.9l-.9 1.1c-.2.2-.2.5-.1.8 1 1.7 2.4 3.1 4.2 4.1.3.2.6.1.8-.1l1.1-1.3c.2-.3.6-.4.9-.2l3 1.4c.3.2.5.3.5.7 0 1-.4 2.1-1.3 2.8-1 .7-2.3.9-3.6.5-4.5-1.5-8-5.1-9.4-9.6-.4-1.2 0-2.5.9-3.4.6-.5 1.1-.8 1.8-.8z"/>'
}, {
  id: 'reddit',
  name: 'Reddit',
  title: 'Reddit - Dive into anything',
  svg: '<path fill="#FF4500" d="M16 1a15 15 0 0 1 0 30H3.4c-1.4 0-2-1.6-1.1-2.5l2.9-2.9A15 15 0 0 1 16 1z"/><ellipse cx="16" cy="18.2" rx="8.8" ry="6.4" fill="#fff"/><circle cx="23.6" cy="13.6" r="2.3" fill="#fff"/><circle cx="8.4" cy="13.6" r="2.3" fill="#fff"/><circle cx="22.2" cy="6.6" r="2.1" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" d="M16 12.3l1.3-5.5 4.6.9"/><circle cx="12.6" cy="17.4" r="1.7" fill="#FF4500"/><circle cx="19.4" cy="17.4" r="1.7" fill="#FF4500"/><path fill="none" stroke="#842123" stroke-width="1.2" stroke-linecap="round" d="M12.5 21.2c2.1 1.5 4.9 1.5 7 0"/>'
}, {
  id: 'newtab',
  name: 'New Tab',
  title: 'New Tab',
  svg: '<circle cx="16" cy="16" r="15" fill="#5F6368"/><g stroke="#fff" stroke-width="2.2"><path d="M16 8.8h13.2"/><path d="M16 8.8h13.2" transform="rotate(120 16 16)"/><path d="M16 8.8h13.2" transform="rotate(240 16 16)"/></g><circle cx="16" cy="16" r="7.2" fill="#fff"/><circle cx="16" cy="16" r="5" fill="#5F6368"/>'
} ];
const DISGUISE_SITES = [ {
  name: 'Google',
  url: 'https://www.google.com/webhp?igu=1',
  icon: 'fab fa-google'
}, {
  name: 'Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Special:Random',
  icon: 'fab fa-wikipedia-w'
}, {
  name: 'Desmos Graphing',
  url: 'https://www.desmos.com/calculator',
  icon: 'fa-chart-line'
}, {
  name: 'Desmos Scientific',
  url: 'https://www.desmos.com/scientific',
  icon: 'fa-calculator'
}, {
  name: 'Desmos 3D',
  url: 'https://www.desmos.com/3d',
  icon: 'fa-cube'
}, {
  name: 'GeoGebra',
  url: 'https://www.geogebra.org/calculator',
  icon: 'fa-shapes'
}, {
  name: 'Khan Academy',
  url: 'https://www.khanacademy.org',
  icon: 'fa-graduation-cap'
}, {
  name: 'Math Is Fun',
  url: 'https://www.mathsisfun.com',
  icon: 'fa-square-root-variable'
}, {
  name: 'PhET Simulation',
  url: 'https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_en.html',
  icon: 'fa-flask'
}, {
  name: 'Python Docs',
  url: 'https://docs.python.org/3/',
  icon: 'fab fa-python'
}, {
  name: 'Online Python',
  url: 'https://www.online-python.com/',
  icon: 'fa-code'
}, {
  name: 'Whiteboard',
  url: 'https://excalidraw.com',
  icon: 'fa-pen-ruler'
}, {
  name: 'PDF Reader',
  url: 'https://mozilla.github.io/pdf.js/web/viewer.html',
  icon: 'fa-file-pdf'
} ];
const HTML_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\xa0',
  ensp: '\u2002',
  emsp: '\u2003',
  thinsp: '\u2009',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  lsquo: '‘',
  rsquo: '’',
  sbquo: '‚',
  ldquo: '“',
  rdquo: '”',
  bdquo: '„',
  laquo: '«',
  raquo: '»',
  lsaquo: '‹',
  rsaquo: '›',
  prime: '′',
  Prime: '″',
  bull: '•',
  middot: '·',
  sect: '§',
  para: '¶',
  dagger: '†',
  Dagger: '‡',
  deg: '°',
  plusmn: '±',
  times: '×',
  divide: '÷',
  frac12: '½',
  frac14: '¼',
  frac34: '¾',
  sup2: '²',
  sup3: '³',
  micro: 'µ',
  copy: '©',
  reg: '®',
  trade: '™',
  euro: '€',
  pound: '£',
  yen: '¥',
  cent: '¢',
  iexcl: '¡',
  iquest: '¿',
  szlig: 'ß',
  aring: 'å',
  aelig: 'æ',
  oslash: 'ø',
  ntilde: 'ñ',
  ccedil: 'ç',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  euml: 'ë',
  aacute: 'á',
  agrave: 'à',
  acirc: 'â',
  auml: 'ä',
  atilde: 'ã',
  iacute: 'í',
  igrave: 'ì',
  icirc: 'î',
  iuml: 'ï',
  oacute: 'ó',
  ograve: 'ò',
  ocirc: 'ô',
  ouml: 'ö',
  otilde: 'õ',
  uacute: 'ú',
  ugrave: 'ù',
  ucirc: 'û',
  uuml: 'ü',
  yacute: 'ý',
  yuml: 'ÿ',
  hearts: '♥',
  star: '☆',
  music: '♪'
};
const HTML_ENTITY_PATTERN = /&(#\d{1,7}|#[xX][0-9a-fA-F]{1,6}|[a-zA-Z][a-zA-Z0-9]{1,30});/g;
class AdvancedMusicPlayer {
  static VISUALIZER_STYLES = new Set([ 'bars', 'levels', 'wave', 'ribbon', 'radial', 'glow' ]);
  static BATTERY_LEVELS = [ 'Normal', 'Balanced', 'Strong', 'Extreme' ];
  static BATTERY_FEATURES = [ {
    key: 'background',
    level: 1,
    name: 'Rest in the background',
    hint: 'Freezes the visualizer and moving backgrounds while another window is in front'
  }, {
    key: 'updates',
    level: 1,
    name: 'Slower clock and lyrics',
    hint: 'Moves the progress bar and lyric highlight a few times a second instead of every frame'
  }, {
    key: 'vizLite',
    level: 1,
    name: 'Lighter visualizer',
    hint: 'Draws the visualizer at 12 frames a second instead of 30'
  }, {
    key: 'motion',
    level: 2,
    name: 'Still animations',
    hint: 'Stops looping animations like the drifting album art and pulsing badges'
  }, {
    key: 'glass',
    level: 2,
    name: 'Solid surfaces',
    hint: 'Shows glass panels as solid ones, so nothing has to be blurred'
  }, {
    key: 'visualizer',
    level: 3,
    name: 'Visualizer off',
    hint: 'Hides the visualizer entirely, the biggest single saving'
  }, {
    key: 'artwork',
    level: 3,
    name: 'Plain background',
    hint: 'Hides the background image and album art'
  }, {
    key: 'dim',
    level: 4,
    name: 'Dim the screen',
    hint: 'Darkens everything by a third, which saves the most on OLED screens'
  } ];
  static AUDIO_FILE_PATTERN = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm|weba)$/i;
  static DATA_SAVER_LEVELS = [ 'Light', 'Balanced', 'Strong', 'Offline' ];
  static DATA_SAVER_FEATURES = [ {
    key: 'thumbs',
    level: 1,
    name: 'Smaller artwork',
    hint: 'Loads cover art at 120 pixels wide, and reuses any size already saved on this device',
    saves: '−80% per image'
  }, {
    key: 'updates',
    level: 1,
    name: 'Update on Wi-Fi',
    hint: 'On mobile data, new versions of the app download at most once a week. Phones that report Wi-Fi update straight away',
    saves: '~200 KB each'
  }, {
    key: 'player',
    level: 2,
    name: 'Load YouTube on first play',
    hint: 'Starts the YouTube player the first time you play a YouTube song, instead of every time the page opens',
    saves: '60 KB–1 MB a visit'
  }, {
    key: 'images',
    level: 3,
    name: 'No new images',
    hint: 'Shows only artwork already saved on this device, and a blank tile for the rest',
    saves: 'all artwork'
  }, {
    key: 'offline',
    level: 4,
    name: 'Offline songs only',
    hint: 'Plays songs that have an offline file and skips the rest, so nothing streams',
    saves: 'all streaming'
  } ];
  static YOUTUBE_HOST = 'https://www.youtube-nocookie.com';
  static DISCORD_APP_VERSION = '2.2.1';
  static KEYBIND_GROUPS = [ [ 'playback', 'Playback', 'fa-play' ], [ 'volume', 'Volume and speed', 'fa-volume-up' ], [ 'interface', 'Interface', 'fa-desktop' ] ];
  static KEYBIND_ACTIONS = {
    togglePlayPause: [ 'playback', 'Play or pause', [ 'Space', 'KeyK' ] ],
    previousSong: [ 'playback', 'Previous song', [ 'ArrowLeft', 'KeyA' ] ],
    nextSong: [ 'playback', 'Next song', [ 'ArrowRight', 'KeyD' ] ],
    restartSong: [ 'playback', 'Restart the song', [ 'KeyR' ] ],
    seekBackward: [ 'playback', 'Back 5 seconds', [ 'KeyF' ], true ],
    seekForward: [ 'playback', 'Forward 5 seconds', [ 'KeyG' ], true ],
    toggleLoop: [ 'playback', 'Loop this song', [ 'KeyL' ] ],
    togglePlaylistLoop: [ 'playback', 'Loop the playlist', [] ],
    toggleAutoplay: [ 'playback', 'Autoplay on or off', [] ],
    shuffleQueue: [ 'playback', 'Shuffle the queue', [] ],
    toggleFavorite: [ 'playback', 'Favourite the playing song', [] ],
    volumeUp: [ 'volume', 'Volume up 10%', [ 'ArrowUp' ], true ],
    volumeDown: [ 'volume', 'Volume down 10%', [ 'ArrowDown' ], true ],
    volumeUpFine: [ 'volume', 'Volume up 1%', [ 'Equal' ], true ],
    volumeDownFine: [ 'volume', 'Volume down 1%', [ 'Minus' ], true ],
    toggleMute: [ 'volume', 'Mute or unmute', [] ],
    speedUp: [ 'volume', 'Faster', [], true ],
    speedDown: [ 'volume', 'Slower', [], true ],
    toggleControlBar: [ 'interface', 'Show or hide the control bar', [ 'KeyH' ] ],
    togglePlaylistSidebar: [ 'interface', 'Playlist side panel', [ 'KeyM', 'Tab' ] ],
    cycleTab: [ 'interface', 'Next tab', [ 'KeyQ' ] ],
    showQueue: [ 'interface', 'Queue', [ 'KeyY' ] ],
    toggleVideoFullscreen: [ 'interface', 'Video mode', [ 'KeyU' ] ],
    toggleMiniplayer: [ 'interface', 'Miniplayer', [ 'KeyI' ] ],
    toggleMusicExplorer: [ 'interface', 'Music Explorer', [ 'KeyO' ] ],
    toggleLyricsStage: [ 'interface', 'Fullscreen lyrics', [] ],
    focusSearch: [ 'interface', 'Search the library', [] ],
    toggleTheme: [ 'interface', 'Next theme', [ 'KeyP' ] ],
    openTimer: [ 'interface', 'Sleep timer', [ 'KeyT' ] ],
    openSettings: [ 'interface', 'Settings', [] ],
    openShortcuts: [ 'interface', 'Keyboard shortcuts', [] ],
    closeDialog: [ 'interface', 'Close the window on top and clear notifications', [ 'Escape' ] ]
  };
  static KEYBIND_VALUES = {
    seekBy: {
      group: 'playback',
      add: 'Skip by…',
      label: 'Skip by',
      unit: ' seconds',
      min: -600,
      max: 600,
      step: 1,
      value: 10,
      repeat: true
    },
    seekToPercent: {
      group: 'playback',
      add: 'Jump to…',
      label: 'Jump to',
      unit: '% of the song',
      min: 0,
      max: 99,
      step: 1,
      value: 50
    },
    setVolume: {
      group: 'volume',
      add: 'Set volume to…',
      label: 'Set volume to',
      unit: '%',
      min: 0,
      max: 100,
      step: 1,
      value: 50
    },
    setSpeed: {
      group: 'volume',
      add: 'Set speed to…',
      label: 'Set speed to',
      unit: 'x',
      min: 0.25,
      max: 2,
      step: 0.25,
      value: 1
    },
    goToTab: {
      group: 'interface',
      add: 'Open a tab…',
      label: 'Open the tab',
      options: {
        nowplaying: 'Now Playing',
        library: 'Library',
        playlists: 'Playlists',
        lyrics: 'Lyrics'
      },
      value: 'library'
    }
  };
  static KEYBIND_VALUE_DEFAULTS = [ [ 'setVolume', 100, [ 'Digit0' ] ], [ 'setVolume', 90, [ 'Digit9' ] ], [ 'setVolume', 80, [ 'Digit8' ] ], [ 'setVolume', 70, [ 'Digit7' ] ] ];
  static KEY_NAMES = {
    Escape: 'Esc',
    ArrowLeft: '←',
    ArrowRight: '→',
    ArrowUp: '↑',
    ArrowDown: '↓',
    Equal: '=',
    Minus: '-',
    Backquote: '`',
    BracketLeft: '[',
    BracketRight: ']',
    Backslash: '\\',
    IntlBackslash: '\\',
    Semicolon: ';',
    Quote: "'",
    Comma: ',',
    Period: '.',
    Slash: '/',
    PageUp: 'Page Up',
    PageDown: 'Page Down',
    CapsLock: 'Caps Lock',
    ContextMenu: 'Menu',
    NumpadAdd: 'Num +',
    NumpadSubtract: 'Num -',
    NumpadMultiply: 'Num *',
    NumpadDivide: 'Num /',
    NumpadDecimal: 'Num .',
    NumpadEnter: 'Num Enter'
  };
  static MODIFIER_KEY = /^(Shift|Control|Alt|Meta|OS)(Left|Right)?$/;
  static NON_TEXT_INPUTS = new Set([ 'range', 'checkbox', 'radio', 'button', 'submit', 'reset', 'file', 'color' ]);
  static BACKUP_STORES = [ 'settings', 'recentlyPlayed', 'listeningStats' ];
  static LIBRARY_SECTIONS = {
    recent: {
      name: 'Jump back in',
      icon: 'fa-clock-rotate-left',
      empty: 'Songs and playlists you play show up here.',
      styles: {
        row: 'Row',
        grid: 'Grid',
        list: 'List'
      },
      orders: {}
    },
    favorites: {
      name: 'Favourites',
      icon: 'fa-star',
      styles: {
        row: 'Row',
        grid: 'Grid',
        list: 'List',
        banner: 'Banner'
      },
      orders: {
        shuffle: 'Shuffled',
        recent: 'Newest first',
        name: 'A to Z'
      }
    },
    playlists: {
      name: 'Playlists',
      icon: 'fa-list',
      styles: {
        row: 'Row',
        grid: 'Grid',
        list: 'List'
      },
      orders: {
        shuffle: 'Shuffled',
        custom: 'Your order',
        recent: 'Newest first',
        name: 'A to Z'
      }
    },
    artists: {
      name: 'Artists',
      icon: 'fa-microphone-lines',
      empty: 'Artists show up here once your songs have one.',
      styles: {
        row: 'Row',
        grid: 'Grid',
        list: 'List'
      },
      orders: {
        count: 'Most songs',
        name: 'A to Z',
        shuffle: 'Shuffled'
      }
    },
    songs: {
      name: 'From your library',
      icon: 'fa-music',
      styles: {
        grid: 'Grid',
        row: 'Row',
        list: 'List'
      },
      orders: {
        shuffle: 'Shuffled',
        sorted: 'Library order',
        recent: 'Newest first',
        name: 'A to Z'
      }
    }
  };
  static LIBRARY_STYLE_ALIASES = {
    strip: 'row',
    shelf: 'row',
    tiles: 'grid'
  };
  static LIBRARY_ROWS = {
    1: '1 row',
    2: '2 rows',
    3: '3 rows',
    4: '4 rows',
    fit: 'Fill the page',
    all: 'Everything'
  };
  static LIBRARY_LOOK = {
    size: {
      label: 'Covers',
      fallback: 'm',
      options: {
        s: 'Small',
        m: 'Medium',
        l: 'Large'
      }
    },
    shape: {
      label: 'Shape',
      fallback: 'square',
      options: {
        square: 'Square',
        wide: 'Wide'
      }
    },
    corners: {
      label: 'Corners',
      fallback: 'soft',
      options: {
        sharp: 'Sharp',
        soft: 'Soft',
        round: 'Round'
      }
    },
    frame: {
      label: 'Panels',
      fallback: 'cards',
      options: {
        cards: 'Cards',
        open: 'Open',
        lines: 'Lines'
      }
    },
    headings: {
      label: 'Titles',
      fallback: 'caps',
      options: {
        caps: 'Small caps',
        bold: 'Large'
      }
    },
    captions: {
      label: 'Names',
      fallback: 'below',
      options: {
        below: 'Below',
        hover: 'On hover'
      }
    },
    spacing: {
      label: 'Spacing',
      fallback: 'normal',
      options: {
        tight: 'Tight',
        normal: 'Normal',
        airy: 'Airy'
      }
    }
  };
  static LIBRARY_PRESETS = {
    classic: {
      name: 'Classic',
      hint: 'Favourites, playlists and a wall of songs',
      look: {},
      sections: [ [ 'favorites', 'row', 'shuffle' ], [ 'playlists', 'row', 'shuffle' ], [ 'songs', 'grid', 'shuffle', 'fit' ] ]
    },
    shelves: {
      name: 'Shelves',
      hint: 'Rows of recent plays, playlists and artists',
      look: {
        frame: 'open',
        headings: 'bold'
      },
      sections: [ [ 'recent', 'row', '' ], [ 'playlists', 'row', 'custom' ], [ 'artists', 'row', 'count' ], [ 'favorites', 'row', 'shuffle' ] ]
    },
    gallery: {
      name: 'Gallery',
      hint: 'Big rounded covers, names on hover',
      look: {
        size: 'l',
        corners: 'round',
        frame: 'open',
        headings: 'bold',
        captions: 'hover',
        spacing: 'airy'
      },
      sections: [ [ 'favorites', 'row', 'shuffle' ], [ 'playlists', 'row', 'custom' ], [ 'songs', 'grid', 'shuffle', 'all' ] ]
    },
    mosaic: {
      name: 'Mosaic',
      hint: 'A tight wall of square album art',
      look: {
        size: 's',
        corners: 'sharp',
        frame: 'lines',
        captions: 'hover',
        spacing: 'tight'
      },
      sections: [ [ 'favorites', 'grid', 'shuffle', '1' ], [ 'songs', 'grid', 'shuffle', 'all' ] ]
    },
    videos: {
      name: 'Videos',
      hint: 'Wide thumbnails with names below',
      look: {
        shape: 'wide',
        frame: 'open',
        headings: 'bold'
      },
      sections: [ [ 'recent', 'row', '' ], [ 'favorites', 'row', 'shuffle' ], [ 'songs', 'grid', 'recent', 'all' ] ]
    },
    compact: {
      name: 'Compact',
      hint: 'Small covers and every song in a list',
      look: {
        size: 's',
        frame: 'lines',
        spacing: 'tight'
      },
      sections: [ [ 'favorites', 'banner', 'shuffle' ], [ 'playlists', 'row', 'custom' ], [ 'songs', 'list', 'sorted', 'all' ] ]
    },
    songs: {
      name: 'Just songs',
      hint: 'Every song in one list, nothing else',
      look: {
        frame: 'open',
        headings: 'bold'
      },
      sections: [ [ 'songs', 'list', 'sorted', 'all' ] ]
    }
  };
  static TOOLBAR_ITEMS = [ {
    id: 'themeToggle',
    name: 'Theme',
    section: 'theme'
  }, {
    id: 'disguiseButton',
    name: 'Disguise',
    initial: 'hide'
  }, {
    id: 'statsButton',
    name: 'Listening Statistics',
    when: 'listeningStatsEnabled',
    whenTitle: 'Only while listening statistics are on',
    offHint: 'Hidden: statistics are off'
  }, {
    id: 'timerButton',
    name: 'App Timer'
  }, {
    id: 'batteryButton',
    name: 'Battery Saver',
    section: 'battery'
  }, {
    id: 'discordButton',
    name: 'Discord',
    follows: 'discordEnabled'
  }, {
    id: 'shazamButton',
    name: 'Identify Song'
  }, {
    id: 'downloadButton',
    name: 'Download'
  } ];
  static BACKUP_LOCAL_KEYS = [ 'controlBarVisible', 'controlsLayout', 'disguiseCustomUrl', 'downloadHistory', 'faviconDisguise', 'lyricsStageMode', 'mixLabSeeds', 'musicPlayer_lastPosition', 'musicPlayer_listeningTime', 'musicPlayer_speed', 'musicPlayer_volume', 'playlistSidebarMode', 'playlistSidebarSides' ];
  static MIX_LAB_MAX_SEEDS = 5;
  static MIX_LAB_PAGE_SIZE = 24;
  static MIX_LAB_MOODS = [ 'Rainy day', 'Workout', '90s R&B', 'Lofi study', 'Road trip', 'Feel good' ];
  static LYRICS_STAGE_MODES = [ {
    id: 'verse',
    name: 'Verse',
    hint: 'Music-video lines that roll upward',
    timed: true,
    glyph: '<path d="M4 6h28M4 13h20M4 19h14"/>'
  }, {
    id: 'cards',
    name: 'Cards',
    hint: 'Cards glide in and land on the beat',
    timed: true,
    glyph: '<rect x="11" y="2" width="18" height="5" rx="1.5"/><rect x="7" y="9" width="26" height="6" rx="1.5"/><rect x="3" y="17" width="34" height="6" rx="1.5"/>'
  }, {
    id: 'mirror',
    name: 'Mirror',
    hint: 'Cover in the middle, lines trade sides',
    timed: true,
    glyph: '<rect x="15" y="5" width="10" height="14" rx="1.5"/><path d="M3 9h8M5 14h6M29 10h8M29 15h6"/>'
  }, {
    id: 'stanza',
    name: 'Lyric Video',
    hint: 'Three lines, the oldest swapped for the next',
    timed: true,
    glyph: '<path d="M8 5h24M10 19h20"/><path d="M5 12h30" stroke-width="3.4"/>'
  }, {
    id: 'flow',
    name: 'Flow',
    hint: 'The whole song scrolls along with you',
    timed: false,
    glyph: '<path d="M8 3h24M5 8h30M6 17h28M9 21h22"/><path d="M3 12.5h34" stroke-width="3.4"/>'
  } ];
  constructor() {
    this.playlists = [];
    this.songLibrary = [];
    this.songQueue = [];
    this.db = null;
    this.currentPlaylist = null;
    this.currentSong = null;
    this.currentSongIndex = 0;
    this.isPlaying = false;
    this.isLooping = false;
    this.autoCenterLyrics = true;
    this.isPlaylistLooping = true;
    this.isAutoplayEnabled = true;
    this.listeningStatsEnabled = false;
    this._statCountedForCurrentPlay = false;
    this.currentSpeed = 1;
    this.allowDuplicates = false;
    this._libFilters = {
      favorite: null,
      lyrics: null,
      downloaded: null,
      language: null
    };
    this.ytPlayer = null;
    this.ytPlayerReady = false;
    this.isSidebarVisible = false;
    this.isVideoFullscreen = false;
    this.isWebEmbedVisible = false;
    this.isAdditionalDetailsHidden = false;
    this.currentLayout = 'center';
    this.playlistSidebarMode = 'overlay';
    this.playlistSidebarSides = {
      overlay: 'right',
      expanded: 'left'
    };
    this.currentTabIndex = 0;
    this.progressBar = null;
    this.progressInterval = null;
    this.listeningTime = 0;
    this.listeningTimeInterval = null;
    this.listeningTimeDisplay = document.getElementById('listeningTime');
    this.temporarilySkippedSongs = new Set();
    this.recentlyPlayedSongs = [];
    this.recentlyPlayedPlaylists = [];
    this.recentlyPlayedLimit = 20;
    this.recentlyPlayedDisplayLimit = 4;
    this.suggestedSongsDisplayLimit = 0;
    this.yourPicksDisplayLimit = 0;
    this.recentlyPlayedPlaylistsDisplayLimit = 2;
    this.recentlyAddedDisplayLimit = 0;
    this.explorerFit = true;
    this.longPressTimer = null;
    this.isLongPressing = false;
    this.appTimer = null;
    this.timerEndTime = null;
    this.timerAction = 'stopMusic';
    this.originalFavicon = document.querySelector('link[rel="icon"]')?.href || '/favicon.ico';
    this.originalTitle = document.title;
    this.priorityModeActive = false;
    this.titleObserver = null;
    this.themedFavicon = null;
    this.activeFaviconDisguise = null;
    this.disguiseDialog = null;
    this.webEmbedOverlay = null;
    this.dismissLayers = new Map();
    this.visualizerEnabled = true;
    this.batterySaver = this.getBatterySaverDefaults();
    this.dataSaver = this.getDataSaverDefaults();
    this.confirmLeave = true;
    this.searchHistory = {
      enabled: true,
      terms: []
    };
    this.toolbarLayout = this._defaultToolbarLayout();
    this.offlineFolder = {
      handle: null,
      auto: true,
      options: {
        videoId: true,
        title: true,
        name: true,
        replace: true
      }
    };
    this.batteryIdle = false;
    this.mediaSessionKey = null;
    this.installPrompt = null;
    this.miniplayerWindow = null;
    this._miniplayerEls = null;
    this._miniplayerInterval = null;
    this.isAutofillButtonHovered = false;
    this.autofillUndoValues = null;
    this.ghostPreviewAbortController = null;
    this.currentGhostRequestId = null;
    this.ghostScrollHandler = null;
    this.ghostResizeHandler = null;
    this.ghostInteractionHandler = null;
    this.visualizerStyle = 'bars';
    this.visualizerGain = 1;
    this.visualizer = {
      canvas: null,
      ctx: null,
      animationId: null,
      frameTimer: 0,
      isActive: false,
      style: 'bars',
      scale: 1 / 3,
      headroom: 0.5,
      width: 0,
      height: 0,
      maxRenderWidth: 960,
      frameInterval: 1000 / 30,
      lastFrame: 0,
      paletteDirty: true,
      paletteFrame: 0,
      levels: null,
      targets: null,
      phases: null,
      envelope: null,
      tilt: null,
      cos: null,
      sin: null,
      wavePoints: null,
      ribbonTop: null,
      ribbonBottom: null,
      timeDomain: null,
      bands: null,
      freq: null,
      gradient: null,
      glowSprites: null,
      accent: '',
      hover: '',
      crest: '',
      paletteKey: '',
      energy: 0,
      lowEnergy: 0,
      highEnergy: 0,
      energySlow: 0,
      punch: 0,
      amp: 0,
      wavePeak: 0.3,
      now: 0,
      roundedBars: false,
      reducedMotion: null,
      audioCtx: null,
      analyser: null,
      source: null,
      audioGraphFailed: false
    };
    this.YOUTUBE_API_KEYS_COUNT = 20;
    this.exhaustedYouTubeKeys = new Set();
    this._ytPlaylistCache = new Map();
    this._ytPlaylistDialog = null;
    this._embedChecks = new Map();
    this._embedBlocked = new Set();
    this.topicKeywordEnabled = true;
    this.replaceTargetSongId = null;
    this.supabase = null;
    this.supabaseReadyPromise = null;
    this.supadataApiKey = 'sd_b3095aebbee9e4a7e6333bca9027b4cc';
    this.currentSongForSubtitlesImport = null;
    this.librarySearchTimeout = null;
    this.sidebarSearchDebounceTimer = null;
    this.closeImportModalBtn = null;
    this.importSongsBtn = null;
    this.importSongsTextarea = null;
    this.keybinds = {};
    this.valueKeybinds = [];
    this._keyIndex = new Map();
    this._keyPrefixes = new Set();
    this._keySeq = '';
    this._keySeqTimer = 0;
    this._keyRecording = null;
    this._applyKeybinds();
    this.discordWs = null;
    this.discordConnected = false;
    this.discordEnabled = false;
    this.discordReconnectTimer = null;
    this.discordReconnectAttempts = 0;
    this.maxDiscordReconnectAttempts = 3;
    this._discordConnecting = false;
    this._discordWsOk = false;
    this._discordApiOk = false;
    this._discordAppFound = false;
    this._discordLastError = null;
    this._discordOverrides = {};
    this._discordLastUpdate = null;
    this._discordUpdateTickInterval = null;
    this._discordSendTimer = null;
    this.librarySortAlphabetically = true;
    this.libraryReverseOrder = false;
    this.isTabVisible = !document.hidden;
    this.handleVisibilityChange = null;
    this.dlQueue = [];
    this.debouncedUpdatePlayerUI = this.debounce(this.updatePlayerUI.bind(this), 50);
    this.debouncedFilterLibrary = this.debounce(this.filterLibrarySongs.bind(this), 96);
    this.currentLyricMakerSongId = null;
    this.lyricMakerCleanup = null;
    this.guidePromise = null;
    this.persistRequest = null;
    this.elements = {};
    this.watchInstallPrompt();
    this._initialize();
  }
  async _initialize() {
    try {
      await this.initDatabase();
      await Promise.all([ this.loadSongLibrary(), this.loadPlaylists(), this.loadSettings(), this.loadRecentlyPlayed(), this.loadDiscoverMoreSettingsOnStartup(), this.loadKeybinds(), this.loadBatterySaver(), this.loadDataSaver(), this.loadOfflineFolder(), this.loadLeaveGuard(), this.loadSearchHistory(), this.loadToolbarLayout(), this.loadLibraryLayout(), this.loadDiscordSettings(), this.loadLibrarySortValue(), this.loadLibraryReverseValue(), this.loadVisualizerValue() ]);
      await this.repairEncodedStoredText();
      const shouldShowWelcome = this.songLibrary.length === 0;
      this.initializeElements();
      this._syncInitialUI();
      this._setupComponents();
      if (shouldShowWelcome) {
        this.showWelcomeModal();
      }
      this.checkIncomingPlaylistShare();
      this.checkIncomingLink();
      this._offerRelinkAfterRestore();
      this.requestPersistentStorage();
    } catch (error) {
      console.error('Error initializing music player:', error);
      this._handleInitializationError(error);
    }
  }
  _syncInitialUI() {
    if (this.elements.librarySortToggle) {
      this.elements.librarySortToggle.checked = this.librarySortAlphabetically;
    }
    if (this.elements.libraryReverseToggle) {
      this.elements.libraryReverseToggle.checked = this.libraryReverseOrder;
    }
    if (this.elements.loopBtn) {
      this.elements.loopBtn.classList.toggle('active', this.isLooping);
    }
    if (this.elements.volumeSlider) {
      this.elements.volumeSlider.value = this.savedVolume ?? 100;
    }
    this.syncVisualizerUI();
    if (this.elements.listeningStatsToggle) {
      this.elements.listeningStatsToggle.checked = this.listeningStatsEnabled;
    }
  }
  _setupComponents() {
    this.setupYouTubePlayer();
    this.loadQueue();
    this.setupEventListeners();
    this._setupSearchHistory();
    this._setupToolbarLayout();
    this._setupLibraryLayout();
    this._setupExplorerFit();
    this._setupUpdateCheck();
    this.setupPlaylistSidebarModeListeners();
    this.watchToolbarWidths();
    this.initializeTheme();
    this.initializeAppearance();
    this.setupAppearanceListeners();
    this.initializeAutoplay();
    this.setupKeyboardControls();
    this.setupMediaSession();
    this.elements.installAppBtn?.addEventListener('click', () => this.installApp());
    this.elements.shareSettingsBtn?.addEventListener('click', () => this.openShareLink('settings'));
    this.setupAccessCode();
    this.elements.shareThemeBtn?.addEventListener('click', () => this.openShareLink('theme'));
    this.syncInstallButton();
    this.setupNavigationGuards();
    this.setupGuideHotkey();
    this.renderInitialState();
    this.renderAdditionalDetails();
    this.setupLyricsTabContextMenu();
    if (this.db?.objectStoreNames.contains('settings')) {
      this.db.transaction([ 'settings' ], 'readwrite').objectStore('settings').delete('advertisementEnabled');
    }
    this.initializeVisualizer();
    this.initBatterySaver();
    this.initDataSaver();
    this.initOfflineFolder();
    this.initGlobalLibraryDebouncedSearch();
    this.initMixLab();
    this.setupChangelogModal();
    this.loadVersion();
    this.setupYouTubeLibraryResultsDelegation();
    this.initNowPlayingTab();
    this.initDownloadModal();
    this.initShazamModal();
    this.addQueueStyles();
    this.initLibraryFilter();
    this.setupTransportHoverPreviews();
  }
  _handleInitializationError(error) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:#f44;color:#fff;padding:15px 25px;border-radius:8px;z-index:10000;font-family:sans-serif;';
    errorDiv.textContent = 'Failed to initialize music player. Please refresh the page.';
    document.body.appendChild(errorDiv);
    setTimeout(() => errorDiv.remove(), 5e3);
  }
  initDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('MusicPlayerDB', 3);
      request.onerror = event => {
        console.error('IndexedDB error:', event.target.error);
        if (event.target.error?.name === 'VersionError') {
          this._recoverFromStaleCache();
          return;
        }
        reject('Could not open IndexedDB');
      };
      request.onblocked = () => {
        console.warn('IndexedDB upgrade blocked — another tab has the database open.');
        this.showNotification?.('Please close other tabs running this app, then refresh.', 'error');
      };
      request.onsuccess = event => {
        this.db = event.target.result;
        this.db.onversionchange = () => {
          this.db.close();
          this.showNotification?.('App updated in another tab — please refresh this page.', 'info');
        };
        sessionStorage.removeItem('se_stale_recovery_attempted');
        resolve();
      };
      request.onupgradeneeded = event => {
        const db = event.target.result;
        const stores = [ {
          name: 'songLibrary',
          keyPath: 'id'
        }, {
          name: 'playlists',
          keyPath: 'id'
        }, {
          name: 'settings',
          keyPath: 'name'
        }, {
          name: 'recentlyPlayed',
          keyPath: 'type'
        }, {
          name: 'listeningStats',
          keyPath: 'id'
        } ];
        stores.forEach(({name: name, keyPath: keyPath}) => {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, {
              keyPath: keyPath
            });
          }
        });
        if (db.objectStoreNames.contains('userSettings')) {
          const upgrade = event.target.transaction;
          const legacy = upgrade.objectStore('userSettings').getAll();
          legacy.onsuccess = () => {
            const keybinds = this._keybindsFromRows(legacy.result);
            if (keybinds) {
              upgrade.objectStore('settings').put({
                name: 'keybinds',
                value: keybinds
              });
            }
            db.deleteObjectStore('userSettings');
          };
        }
      };
    });
  }
  async _recoverFromStaleCache() {
    if (sessionStorage.getItem('se_stale_recovery_attempted')) {
      console.error('Stale cache recovery already attempted this session; not looping again.');
      this._handleInitializationError(new Error('VersionError persisted after recovery'));
      return;
    }
    sessionStorage.setItem('se_stale_recovery_attempted', '1');
    try {
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.filter(n => n.startsWith('se-cache-')).map(n => caches.delete(n)));
      }
    } catch (error) {
      console.warn('Cache cleanup during recovery failed:', error);
    }
    location.reload();
  }
  initializeElements() {
    this.elements = {
      songNameInput: document.getElementById('songName'),
      songAuthorInput: document.getElementById('songAuthor'),
      songUrlInput: document.getElementById('songUrl'),
      addSongBtn: document.getElementById('addSongBtn'),
      songLibrary: document.getElementById('songLibrary'),
      librarySearch: document.getElementById('librarySearch'),
      librarySearchProgress: document.getElementById('librarySearchProgress'),
      searchHistoryToggle: document.getElementById('searchHistoryToggle'),
      toolbar: document.querySelector('.app-container > .theme-toggle'),
      toolbarLayoutList: document.getElementById('toolbarLayoutList'),
      toggleControlBarBtn: document.getElementById('toggleControlBarBtn'),
      additionalDetails: document.getElementById('additionalDetails'),
      playlistContainer: document.getElementById('playlistContainer'),
      timeDisplay: document.getElementById('timeDisplay'),
      libTopicBtn: document.getElementById('libTopicBtn'),
      playlistTotalDuration: document.getElementById('playlistTotalDuration'),
      loopPlaylistBtn: document.getElementById('loopPlaylistBtn'),
      autoplayBtn: document.getElementById('autoplayBtn'),
      addSongToPlaylistBtn: document.getElementById('addSongToPlaylistBtn'),
      playlistSelectionForSong: document.getElementById('playlistSelectionForSong'),
      importLibraryBtn: document.getElementById('importLibraryBtn'),
      exportLibraryBtn: document.getElementById('exportLibraryBtn'),
      modifyLibraryBtn: document.getElementById('modifyLibraryBtn'),
      libraryModificationModal: document.getElementById('libraryModificationModal'),
      closeLibraryModalBtn: document.getElementById('closeLibraryModal'),
      libraryModificationTabAddSong: document.getElementById('libraryModificationTabAddSong'),
      libraryModificationTabImportExport: document.getElementById('libraryModificationTabImportExport'),
      libraryModificationAddSongSection: document.querySelector('.add-song-section'),
      libraryModificationImportExportSection: document.querySelector('.import-export-section'),
      progressBar: document.getElementById('musicProgressBar'),
      currentSongName: document.getElementById('currentSongName'),
      nextSongName: document.getElementById('nextSongName'),
      playPauseBtn: document.getElementById('playPauseBtn'),
      prevBtn: document.getElementById('prevBtn'),
      nextBtn: document.getElementById('nextBtn'),
      loopBtn: document.getElementById('loopBtn'),
      showPlaylistBtn: document.getElementById('showPlaylistBtn'),
      volumeSlider: document.getElementById('volumeSlider'),
      currentPlaylistSidebar: document.getElementById('currentPlaylistSidebar'),
      sidebarPlaylistName: document.getElementById('sidebarPlaylistName'),
      sidebarPlaylistSongs: document.getElementById('sidebarPlaylistSongs'),
      closeSidebarBtn: document.getElementById('closeSidebarBtn'),
      sidebarModeToggleBtn: document.getElementById('sidebarModeToggleBtn'),
      sidebarSideToggleBtn: document.getElementById('sidebarSideToggleBtn'),
      sidebarSearchInput: document.getElementById('sidebarSearchInput'),
      youtubeSearchSuggestion: document.getElementById('youtubeSearchSuggestion'),
      listeningTimeDisplay: document.getElementById('listeningTime'),
      speedBtn: document.getElementById('speedBtn'),
      speedOptions: document.getElementById('speedOptions'),
      tabs: document.querySelectorAll('.tab'),
      tabPanes: document.querySelectorAll('.tab-pane'),
      themeToggle: document.getElementById('themeToggle'),
      lyricsPane: document.getElementById('lyrics'),
      autofillBtn: document.getElementById('autofillBtn'),
      autofillUndoBtn: document.getElementById('autofillUndoBtn'),
      settingsButton: document.getElementById('settingsButton'),
      settingsModal: document.getElementById('settingsModal'),
      settingsCloseBtn: document.getElementById('settingsCloseBtn'),
      themeMode: document.getElementById('themeMode'),
      surfaceStyle: document.getElementById('surfaceStyle'),
      glassControls: document.getElementById('glassControls'),
      albumArtControls: document.getElementById('albumArtControls'),
      backgroundAlbumArt: document.getElementById('backgroundAlbumArt'),
      albumArtTuning: document.getElementById('albumArtTuning'),
      albumArtBlur: document.getElementById('albumArtBlur'),
      albumArtBlurValue: document.getElementById('albumArtBlurValue'),
      albumArtSat: document.getElementById('albumArtSat'),
      albumArtSatValue: document.getElementById('albumArtSatValue'),
      visualizerColorModes: document.getElementById('visualizerColorModes'),
      visualizerColorCustomRow: document.getElementById('visualizerColorCustomRow'),
      visualizerColorPicker: document.getElementById('visualizerColorPicker'),
      visualizerColorValue: document.getElementById('visualizerColorValue'),
      visualizerColorCustomSwatch: document.getElementById('visualizerColorCustomSwatch'),
      appearancePresets: document.getElementById('appearancePresets'),
      glassTint: document.getElementById('glassTint'),
      glassTintValue: document.getElementById('glassTintValue'),
      glassBlur: document.getElementById('glassBlur'),
      glassBlurValue: document.getElementById('glassBlurValue'),
      glassSat: document.getElementById('glassSat'),
      glassSatValue: document.getElementById('glassSatValue'),
      backgroundPreview: document.getElementById('backgroundPreview'),
      backgroundChooseBtn: document.getElementById('backgroundChooseBtn'),
      backgroundRemoveBtn: document.getElementById('backgroundRemoveBtn'),
      backgroundFileInput: document.getElementById('backgroundFileInput'),
      backgroundGradients: document.getElementById('backgroundGradients'),
      backgroundFit: document.getElementById('backgroundFit'),
      backgroundDim: document.getElementById('backgroundDim'),
      backgroundDimValue: document.getElementById('backgroundDimValue'),
      backgroundBlur: document.getElementById('backgroundBlur'),
      backgroundBlurValue: document.getElementById('backgroundBlurValue'),
      customThemeSection: document.getElementById('customThemeSection'),
      primaryColorPicker: document.getElementById('primaryColorPicker'),
      backgroundColorPicker: document.getElementById('backgroundColorPicker'),
      saveCustomTheme: document.getElementById('saveCustomTheme'),
      secondaryColorPicker: document.getElementById('secondaryColorPicker'),
      textPrimaryColorPicker: document.getElementById('textPrimaryColorPicker'),
      textSecondaryColorPicker: document.getElementById('textSecondaryColorPicker'),
      hoverColorPicker: document.getElementById('hoverColorPicker'),
      borderColorPicker: document.getElementById('borderColorPicker'),
      accentColorPicker: document.getElementById('accentColorPicker'),
      themeImportText: document.getElementById('themeImportText'),
      buttonTextColorPicker: document.getElementById('buttonTextColorPicker'),
      shadowColorPicker: document.getElementById('shadowColorPicker'),
      shadowOpacity: document.getElementById('shadowOpacity'),
      errorColorPicker: document.getElementById('errorColorPicker'),
      errorHoverColorPicker: document.getElementById('errorHoverColorPicker'),
      youtubeRedColorPicker: document.getElementById('youtubeRedColorPicker'),
      recentlyPlayedStorageLimit: document.getElementById('recentlyPlayedStorageLimit'),
      saveDiscoverMoreSettings: document.getElementById('saveDiscoverMoreSettings'),
      discordButton: document.getElementById('discordButton'),
      visualizerToggle: document.getElementById('visualizerToggle'),
      visualizerStyleGrid: document.getElementById('visualizerStyleGrid'),
      visualizerGain: document.getElementById('visualizerGain'),
      visualizerGainValue: document.getElementById('visualizerGainValue'),
      findSongsBtn: document.getElementById('findSongsBtn'),
      closeFindSongs: document.getElementById('closeFindSongs'),
      findSongsDiv: document.getElementById('findSongsDiv'),
      librarySortToggle: document.getElementById('librarySortToggle'),
      libraryReverseToggle: document.getElementById('libraryReverseToggle'),
      closeImportModalBtn: document.getElementById('closeImportModal'),
      importSongsBtn: document.getElementById('importSongsBtn'),
      importSongsTextarea: document.getElementById('importSongsTextarea'),
      playlistSearch: document.getElementById('playlistSearch'),
      newPlaylistBtn: document.getElementById('newPlaylistBtn'),
      artistPlaylistBtn: document.getElementById('artistPlaylistBtn'),
      youtubePlaylistBtn: document.getElementById('youtubePlaylistBtn'),
      songUrlPlaylistHint: document.getElementById('songUrlPlaylistHint'),
      songUrlEmbedWarning: document.getElementById('songUrlEmbedWarning'),
      switchLangBtn: document.getElementById('switchLangBtn'),
      transcriptLangSelect: document.getElementById('transcriptLangSelect'),
      statsButton: document.getElementById('statsButton'),
      disguiseButton: document.getElementById('disguiseButton'),
      batteryButton: document.getElementById('batteryButton'),
      batteryLevel: document.getElementById('batteryLevel'),
      batteryLevelValue: document.getElementById('batteryLevelValue'),
      batteryFeatures: document.getElementById('batteryFeatures'),
      batteryEstimate: document.getElementById('batteryEstimate'),
      dataSaverToggle: document.getElementById('dataSaverToggle'),
      dataSaverLevel: document.getElementById('dataSaverLevel'),
      dataSaverLevelValue: document.getElementById('dataSaverLevelValue'),
      dataSaverFeatures: document.getElementById('dataSaverFeatures'),
      cacheEverythingBtn: document.getElementById('cacheEverythingBtn'),
      cacheEverythingStatus: document.getElementById('cacheEverythingStatus'),
      offlineFolderName: document.getElementById('offlineFolderName'),
      offlineLinkBtn: document.getElementById('offlineLinkBtn'),
      offlineLinkLabel: document.getElementById('offlineLinkLabel'),
      offlineCheckBtn: document.getElementById('offlineCheckBtn'),
      offlineForgetBtn: document.getElementById('offlineForgetBtn'),
      offlineLinkSummary: document.getElementById('offlineLinkSummary'),
      offlineAutoToggle: document.getElementById('offlineAutoToggle'),
      confirmLeaveToggle: document.getElementById('confirmLeaveToggle'),
      installAppGroup: document.getElementById('installAppGroup'),
      installAppBtn: document.getElementById('installAppBtn'),
      shareSettingsBtn: document.getElementById('shareSettingsBtn'),
      shareThemeBtn: document.getElementById('shareThemeBtn'),
      lsPanel: document.getElementById('lsPanel'),
      lsRangeTabs: document.getElementById('lsRangeTabs'),
      listeningStatsToggle: document.getElementById('listeningStatsToggle')
    };
    this._setupSpeedButton();
    this._setupLibraryModificationModalTabs();
    this._checkControlBarVisibility();
  }
  _setupSpeedButton() {
    if (this.elements.speedBtn) {
      this.elements.speedBtn.textContent = this.currentSpeed + 'x';
    }
  }
  _setupLibraryModificationModalTabs() {
    if (!this.elements.libraryModificationTabAddSong || !this.elements.libraryModificationTabImportExport) {
      return;
    }
    this.switchLibraryModificationTab('addSong');
  }
  switchLibraryModificationTab(tabName) {
    if (tabName === 'addSong') {
      this.elements.libraryModificationTabAddSong?.classList.add('active');
      this.elements.libraryModificationTabImportExport?.classList.remove('active');
      if (this.elements.libraryModificationAddSongSection) {
        this.elements.libraryModificationAddSongSection.style.display = 'block';
      }
      if (this.elements.libraryModificationImportExportSection) {
        this.elements.libraryModificationImportExportSection.style.display = 'none';
      }
    } else if (tabName === 'importExport') {
      this.elements.libraryModificationTabAddSong?.classList.remove('active');
      this.elements.libraryModificationTabImportExport?.classList.add('active');
      if (this.elements.libraryModificationAddSongSection) {
        this.elements.libraryModificationAddSongSection.style.display = 'none';
      }
      if (this.elements.libraryModificationImportExportSection) {
        this.elements.libraryModificationImportExportSection.style.display = 'block';
      }
    }
  }
  _checkControlBarVisibility() {
    const controlBarVisible = localStorage.getItem('controlBarVisible');
    if (controlBarVisible === 'false') {
      const controlBarContainer = document.querySelector('.player-controls')?.closest('.player-container');
      const targetElement = controlBarContainer || document.querySelector('.player-controls')?.parentElement;
      const layoutToggleBtn = document.querySelector('.layout-toggle-button');
      if (targetElement) {
        targetElement.style.cssText = 'visibility:hidden;position:absolute;pointer-events:none;';
      }
      if (layoutToggleBtn && !targetElement?.contains(layoutToggleBtn)) {
        layoutToggleBtn.style.cssText = 'visibility:visible;position:;pointer-events:auto;';
      }
    }
  }
  setupEventListeners() {
    const handlers = {
      addSong: () => this.addSongToLibrary(),
      filterLibrary: this.filterLibrarySongs.bind(this),
      addSongToPlaylist: this.addSongToSelectedPlaylist.bind(this),
      seekMusic: this.seekMusic.bind(this),
      togglePlayPause: this.togglePlayPause.bind(this),
      playPrevious: this.playPreviousSong.bind(this),
      playNext: this.playNextSong.bind(this),
      toggleLoop: this.toggleLoop.bind(this),
      volumeChange: e => this.setVolume(e.target.value),
      toggleSidebar: this.togglePlaylistSidebar.bind(this),
      toggleAutoplay: this.toggleAutoplay.bind(this),
      openLibraryModal: this.openLibraryModal.bind(this),
      closeLibraryModal: this.closeLibraryModal.bind(this),
      libraryModificationTabAddSongClick: () => this.switchLibraryModificationTab('addSong'),
      libraryModificationTabImportExportClick: () => this.switchLibraryModificationTab('importExport'),
      toggleControlBar: this.toggleControlBar.bind(this),
      toggleTheme: this.toggleTheme.bind(this),
      toggleSpeedOptions: this.toggleSpeedOptions.bind(this),
      speedOptionClick: e => this.setPlaybackSpeed(parseFloat(e.target.dataset.speed)),
      importLibrary: this.showImportModal.bind(this),
      exportLibrary: this.exportLibrary.bind(this),
      togglePlaylistLoop: this.togglePlaylistLoop.bind(this),
      songUrlInput: this.validateYouTubeUrl.bind(this),
      songNameRightClick: this.handleSongNameRightClick.bind(this),
      closeImportModal: this.closeImportModal.bind(this),
      importSongs: () => {
        this.importLibrary(this.elements.importSongsTextarea.value);
        this.closeImportModal();
      },
      discordClick: () => this.openDiscordModal(),
      librarySortToggle: this.handleLibrarySortToggle.bind(this),
      libraryReverseToggle: this.handleLibraryReverseToggle.bind(this),
      filterPlaylists: this.debounce(() => this.renderPlaylists(), 96),
      playlistSearchEnter: e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.playTopPlaylistSearchResult();
        }
      },
      newPlaylist: () => this.openNewPlaylistDialog(),
      artistPlaylist: () => this.openArtistPlaylistDialog(),
      youtubePlaylist: () => this.openYouTubePlaylistImport(),
      songUrlPlaylistHint: () => this._importPlaylistFromSongUrl(),
      openSettings: this.handleOpenSettings.bind(this),
      closeSettings: this.handleCloseSettings.bind(this),
      settingsModalClick: this.handleSettingsModalClick.bind(this),
      themeModeChange: this.handleThemeModeChange.bind(this),
      saveCustomTheme: this.handleSaveCustomTheme.bind(this),
      toggleTopicKeyword: this.toggleTopicKeyword.bind(this),
      librarySearchKeydown: e => {
        if (e.key === 'Enter') {
          this.submitLibrarySearch();
        }
      },
      songUrlKeydown: e => {
        if (e.key === 'Enter') {
          this.addSongToLibrary();
        }
      },
      songUrlPaste: () => {
        setTimeout(() => this.handleUrlPaste(), 10);
      },
      urlPasteInput: this.handleUrlPaste.bind(this),
      autofillClick: this.handleAutofill.bind(this),
      autofillMouseenter: this.showGhostPreview.bind(this),
      autofillMouseleave: this.removeGhostPreview.bind(this),
      autofillUndoClick: this.undoAutofill.bind(this),
      findSongsOpen: this.openFindSongs.bind(this),
      findSongsClose: this.closeFindSongs.bind(this),
      librarySearchInput: this.handleLibrarySearchInput.bind(this),
      saveDiscoverMoreSettings: this.handleSaveDiscoverMoreSettings.bind(this),
      refreshRandomRecommendations: () => this.refreshRandomRecommendations(),
      visualizerToggle: e => this.handleVisualizerToggle(e)
    };
    const simpleBindings = [ [ this.elements.addSongBtn, 'click', handlers.addSong ], [ this.elements.addSongToPlaylistBtn, 'click', handlers.addSongToPlaylist ], [ this.elements.playPauseBtn, 'click', handlers.togglePlayPause ], [ this.elements.prevBtn, 'click', handlers.playPrevious ], [ this.elements.nextBtn, 'click', handlers.playNext ], [ this.elements.loopBtn, 'click', handlers.toggleLoop ], [ this.elements.showPlaylistBtn, 'click', handlers.toggleSidebar ], [ this.elements.closeSidebarBtn, 'click', handlers.toggleSidebar ], [ this.elements.themeToggle, 'click', handlers.toggleTheme ], [ this.elements.autoplayBtn, 'click', handlers.toggleAutoplay ], [ this.elements.speedBtn, 'click', handlers.toggleSpeedOptions ], [ this.elements.volumeSlider, 'input', handlers.volumeChange ], [ this.elements.progressBar, 'click', handlers.seekMusic ], [ this.elements.currentSongName, 'contextmenu', handlers.songNameRightClick ], [ this.elements.toggleControlBarBtn, 'click', handlers.toggleControlBar ], [ this.elements.modifyLibraryBtn, 'click', handlers.openLibraryModal ], [ this.elements.closeLibraryModalBtn, 'click', handlers.closeLibraryModal ], [ this.elements.importLibraryBtn, 'click', handlers.importLibrary ], [ this.elements.exportLibraryBtn, 'click', handlers.exportLibrary ], [ this.elements.libraryModificationTabAddSong, 'click', handlers.libraryModificationTabAddSongClick ], [ this.elements.libraryModificationTabImportExport, 'click', handlers.libraryModificationTabImportExportClick ], [ this.elements.loopPlaylistBtn, 'click', handlers.togglePlaylistLoop ], [ this.elements.discordButton, 'click', handlers.discordClick ], [ this.elements.librarySortToggle, 'change', handlers.librarySortToggle ], [ this.elements.libraryReverseToggle, 'change', handlers.libraryReverseToggle ], [ this.elements.closeImportModalBtn, 'click', handlers.closeImportModal ], [ this.elements.importSongsBtn, 'click', handlers.importSongs ], [ this.elements.playlistSearch, 'input', handlers.filterPlaylists ], [ this.elements.playlistSearch, 'keypress', handlers.playlistSearchEnter ], [ this.elements.newPlaylistBtn, 'click', handlers.newPlaylist ], [ this.elements.artistPlaylistBtn, 'click', handlers.artistPlaylist ], [ this.elements.youtubePlaylistBtn, 'click', handlers.youtubePlaylist ], [ this.elements.songUrlPlaylistHint, 'click', handlers.songUrlPlaylistHint ], [ this.elements.settingsButton, 'click', handlers.openSettings ], [ this.elements.settingsCloseBtn, 'click', handlers.closeSettings ], [ this.elements.settingsModal, 'click', handlers.settingsModalClick ], [ this.elements.themeMode, 'change', handlers.themeModeChange ], [ this.elements.saveCustomTheme, 'click', handlers.saveCustomTheme ], [ this.elements.saveDiscoverMoreSettings, 'click', handlers.saveDiscoverMoreSettings ], [ this.elements.visualizerToggle, 'change', handlers.visualizerToggle ], [ this.elements.visualizerStyleGrid, 'click', this.handleVisualizerStyleClick.bind(this) ], [ this.elements.visualizerGain, 'input', this.handleVisualizerGainInput.bind(this) ], [ this.elements.findSongsBtn, 'click', handlers.findSongsOpen ], [ this.elements.closeFindSongs, 'click', handlers.findSongsClose ], [ this.elements.statsButton, 'click', this.openStatsModal.bind(this) ], [ this.elements.disguiseButton, 'click', this.openDisguiseModal.bind(this) ], [ this.elements.lsPanel, 'click', this._handleStatsShowAllClick.bind(this) ], [ this.elements.lsPanel, 'input', this._handleStatsSearchInput.bind(this) ], [ this.elements.lsPanel, 'keydown', this._handleStatsRowKeydown.bind(this) ], [ document.getElementById('lsCloseBtn'), 'click', this.closeStatsModal.bind(this) ], [ this.elements.lsRangeTabs, 'click', this._handleStatsRangeToggle.bind(this) ], [ this.elements.listeningStatsToggle, 'change', this.handleListeningStatsToggle.bind(this) ], [ this.elements.libTopicBtn, 'click', handlers.toggleTopicKeyword ] ];
    simpleBindings.forEach(([element, event, handler]) => {
      if (element) {
        element.addEventListener(event, handler);
      }
    });
    document.addEventListener('paste', this.handleGlobalLinkPaste.bind(this));
    if (this.elements.librarySearch) {
      this.elements.librarySearch.addEventListener('input', handlers.librarySearchInput);
      this.elements.librarySearch.addEventListener('keydown', handlers.librarySearchKeydown);
      this.elements.librarySearch.addEventListener('focus', () => this.resetLibrarySearchTimeout());
      this.elements.librarySearch.addEventListener('blur', () => {
        clearTimeout(this.librarySearchTimeout);
        this.librarySearchTimeout = null;
      });
    }
    if (this.elements.songUrlInput) {
      this.elements.songUrlInput.addEventListener('input', handlers.songUrlInput);
      this.elements.songUrlInput.addEventListener('keydown', handlers.songUrlKeydown);
      this.elements.songUrlInput.addEventListener('paste', handlers.songUrlPaste);
      this.elements.songUrlInput.addEventListener('input', handlers.urlPasteInput);
    }
    if (this.elements.autofillBtn) {
      this.elements.autofillBtn.addEventListener('click', handlers.autofillClick);
      this.elements.autofillBtn.addEventListener('mouseenter', e => {
        this.isAutofillButtonHovered = true;
        handlers.autofillMouseenter(e);
      });
      this.elements.autofillBtn.addEventListener('mouseleave', () => {
        this.isAutofillButtonHovered = false;
        handlers.autofillMouseleave();
      });
    }
    if (this.elements.autofillUndoBtn) {
      this.elements.autofillUndoBtn.addEventListener('click', handlers.autofillUndoClick);
    }
    this.elements.additionalDetails.addEventListener('click', e => {
      if (e.target.closest('#currentSongSection') && !window.getSelection().toString()) {
        this.switchTab('nowplaying');
      }
    });
    const currentSongName = document.getElementById('currentSongName');
    if (currentSongName) {
      currentSongName.style.cursor = 'pointer';
      currentSongName.title = 'Right-click to copy song name';
    }
    document.querySelectorAll('.speed-option').forEach(opt => {
      opt.addEventListener('click', handlers.speedOptionClick);
    });
    if (this.elements.tabs) {
      this.elements.tabs.forEach(tab => {
        tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
      });
    }
    const refreshBtn = document.getElementById('refreshRandomBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', handlers.refreshRandomRecommendations);
    }
    this.elements.switchLangBtn?.addEventListener('click', () => {
      this.elements.transcriptLangSelect.focus();
      this.elements.transcriptLangSelect.click();
    });
    this.elements.transcriptLangSelect?.addEventListener('change', e => {
      if (e.target.value !== 'auto') {
        this.autoFetchTranscript();
      }
    });
    document.getElementById('closeDiscordModal')?.addEventListener('click', () => this.closeDiscordModal());
    document.getElementById('discordCloseBtn2')?.addEventListener('click', () => this.closeDiscordModal());
    document.getElementById('discordDisableBtn')?.addEventListener('click', () => {
      this.discordEnabled = false;
      this.saveDiscordSettings();
      this.closeDiscordConnection();
      this._discordRefreshModal();
    });
    document.getElementById('discordConnectBtn')?.addEventListener('click', () => {
      this.discordEnabled = true;
      this.saveDiscordSettings();
      this.initDiscordConnection();
      this._discordRefreshModal();
    });
    document.getElementById('discordRetryBtn')?.addEventListener('click', () => {
      this.discordEnabled = true;
      this.saveDiscordSettings();
      this.initDiscordConnection();
      this._discordRefreshModal();
    });
    document.getElementById('discordEnabledToggle')?.addEventListener('change', e => {
      this.discordEnabled = e.target.checked;
      this.saveDiscordSettings();
      this.discordEnabled ? this.initDiscordConnection() : this.closeDiscordConnection();
      this._discordRefreshModal();
    });
    document.getElementById('discordResetBtn')?.addEventListener('click', () => this._discordResetFields());
    document.getElementById('discordSendNowBtn')?.addEventListener('click', () => this._discordSendNow());
    document.getElementById('discordLaunchBtn')?.addEventListener('click', () => this._discordLaunchApp());
    document.getElementById('discordRpcModal')?.addEventListener('click', e => {
      if (e.target.id === 'discordRpcModal') {
        this.closeDiscordModal();
      }
    });
    document.getElementById('discordRetryBtn')?.addEventListener('click', () => {
      this._discordRetry();
    });
    document.getElementById('discordConnectBtn')?.addEventListener('click', () => {
      this._discordRetry();
    });
    [ 'discordEditSong', 'discordEditArtist', 'discordEditThumb' ].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this._discordOnFieldEdit());
    });
    this._setupDelegatedListeners();
    this.initializeCurrentSongSection();
    this.addQueueStyles();
    this.setupTimerEventListeners();
    this.setupLayoutEventListeners();
    this.setupExportButtonListeners();
    this.setupSongLibraryDelegation();
  }
  _setupDelegatedListeners() {
    document.addEventListener('click', e => {
      if (e.target.closest('#resetKeybindsBtn')) {
        this.resetKeybindsToDefault();
      }
      const settingsTile = e.target.closest('.settings-tile');
      if (settingsTile) {
        this.showSettingsSection(settingsTile.dataset.tab);
      }
      if (e.target.closest('#settingsBackBtn')) {
        this.showSettingsSection(null);
      }
    });
    document.addEventListener('contextmenu', e => {
      if (e.target.classList.contains('play-btn') || e.target.closest('.play-btn') || e.target.onclick?.toString().includes('playSong') || e.target.onclick?.toString().includes('playPlaylist')) {
        e.preventDefault();
        const songElement = e.target.closest('[data-song-id]') || e.target.closest('[data-playlist-id]');
        if (songElement?.dataset.songId) {
          const song = this.songLibrary.find(s => s.id == songElement.dataset.songId);
          if (song) {
            this.addToQueue(song);
          }
        } else if (songElement?.dataset.playlistId) {
          const playlist = this.playlists.find(p => p.id == songElement.dataset.playlistId);
          if (playlist) {
            playlist.songs.forEach(song => this.addToQueue(song));
          }
        } else {
          const onclickStr = e.target.onclick?.toString() || e.target.closest('button')?.onclick?.toString();
          if (onclickStr) {
            const songIdMatch = onclickStr.match(/playSong\((\d+)\)/);
            const playlistIdMatch = onclickStr.match(/playPlaylist\((\d+)\)/);
            if (songIdMatch) {
              const song = this.songLibrary.find(s => s.id == parseInt(songIdMatch[1]));
              if (song) {
                this.addToQueue(song);
              }
            } else if (playlistIdMatch) {
              const playlist = this.playlists.find(p => p.id == parseInt(playlistIdMatch[1]));
              if (playlist) {
                playlist.songs.forEach(song => this.addToQueue(song));
              }
            }
          }
        }
      }
    });
  }
  setupNavigationGuards() {
    const blockSideButtons = e => {
      if (e.button === 3 || e.button === 4) {
        e.preventDefault();
      }
    };
    window.addEventListener('mousedown', blockSideButtons);
    window.addEventListener('mouseup', blockSideButtons);
    window.addEventListener('keydown', e => {
      const altArrow = e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight');
      const cmdBracket = e.metaKey && !e.altKey && !e.ctrlKey && (e.code === 'BracketLeft' || e.code === 'BracketRight');
      if (altArrow || cmdBracket || e.key === 'BrowserBack' || e.key === 'BrowserForward') {
        e.preventDefault();
      }
    });
    const leaveToggle = this.elements.confirmLeaveToggle;
    if (leaveToggle) {
      leaveToggle.checked = this.confirmLeave;
      leaveToggle.addEventListener('change', () => {
        this.confirmLeave = leaveToggle.checked;
        this.saveSetting('confirmLeave', leaveToggle.checked).catch(error => console.error('Error saving the close warning setting:', error));
      });
    }
    window.addEventListener('beforeunload', e => {
      if (this.isPlaying && this.confirmLeave && !this._reloadingForUpdate) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }
  setupGuideHotkey() {
    window.addEventListener('keydown', e => {
      if (e.code === 'KeyG' && e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && !e.repeat) {
        e.preventDefault();
        this.openGuide();
      }
    });
    const params = new URLSearchParams(location.search);
    if (params.has('guide')) {
      params.delete('guide');
      const query = params.toString();
      history.replaceState(history.state, '', location.pathname + (query ? `?${query}` : '') + location.hash);
      this.openGuide();
    }
  }
  openGuide(mode = 'tour') {
    if (this.guidePromise) {
      return this.guidePromise;
    }
    this.guidePromise = import('/guide/guide.js').then(guide => guide.start(this, {
      mode: mode
    })).catch(error => {
      console.error('Guide mode failed to load:', error);
      this.showNotification('Guide mode could not load. Check your connection and try again.', 'error');
    }).finally(() => {
      this.guidePromise = null;
    });
    return this.guidePromise;
  }
  setupKeyboardControls() {
    document.addEventListener('keydown', e => this._onShortcutKey(e));
  }
  addDismissLayer(el, close) {
    this.dismissLayers.forEach((_, layer) => {
      if (!layer.isConnected) {
        this.dismissLayers.delete(layer);
      }
    });
    this.dismissLayers.set(el, close);
  }
  topLayer() {
    const layers = [];
    document.querySelectorAll('.ui-overlay').forEach(el => {
      const button = [ ...el.querySelectorAll('.ui-modal__close') ].find(node => node.closest('.ui-overlay') === el);
      if (button) {
        layers.push({
          el,
          close: () => button.click()
        });
      }
    });
    this.dismissLayers.forEach((close, el) => {
      if (el.isConnected) {
        layers.push({
          el,
          close
        });
      } else {
        this.dismissLayers.delete(el);
      }
    });
    return layers.filter(({el}) => this._layerShown(el)).reduce((top, layer) => !top || this._layerAbove(layer.el, top.el) ? layer : top, null);
  }
  _layerShown(el) {
    const style = getComputedStyle(el);
    return el.getClientRects().length > 0 && style.visibility !== 'hidden' && style.pointerEvents !== 'none' && Number(style.opacity) > 0;
  }
  _layerAbove(a, b) {
    if (a.contains(b) || b.contains(a)) {
      return b.contains(a);
    }
    const depth = el => Number.parseInt(getComputedStyle(el).zIndex, 10) || 0;
    if (depth(a) !== depth(b)) {
      return depth(a) > depth(b);
    }
    return Boolean(b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING);
  }
  _typingKey(event) {
    return this._isTyping() && !event.ctrlKey && !event.altKey && !event.metaKey && (event.key.length === 1 || /^(Backspace|Delete|Enter|Tab|Arrow|Home|End|Page)/.test(event.key));
  }
  closeTopLayer() {
    const layer = this.topLayer();
    if (!layer) {
      return false;
    }
    layer.close();
    return true;
  }
  renderInitialState() {
    this.renderPlaylists();
    this.renderLibraryView();
    this.updatePlaylistSelection();
    this.updateListeningTimeDisplay();
    this.renderAdditionalDetails();
    document.title = 'Music';
    const savedDisguise = localStorage.getItem('faviconDisguise');
    if (savedDisguise) {
      this.applyFaviconDisguise(savedDisguise);
    }
    this.elements.speedBtn.textContent = this.currentSpeed + 'x';
    const controlBarVisible = localStorage.getItem('controlBarVisible');
    if (controlBarVisible === 'false') {
      requestAnimationFrame(() => {
        const controlBar = document.querySelector('.player-controls').closest('.player-container') || document.querySelector('.player-controls').parentElement;
        if (controlBar) {
          controlBar.style.visibility = 'hidden';
          controlBar.style.position = 'absolute';
          controlBar.style.pointerEvents = 'none';
        }
      });
    }
    this.updateDiscordButtonUI();
    if (this.discordEnabled) {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => this.initDiscordConnection(), {
          timeout: 2e3
        });
      } else {
        setTimeout(() => this.initDiscordConnection(), 1500);
      }
    }
    this.initializeVisibilityTracking();
  }
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func.apply(this, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  loadSettings() {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject('Database not initialized');
        return;
      }
      try {
        const transaction = this.db.transaction([ 'settings' ], 'readonly');
        const store = transaction.objectStore('settings');
        const settingsToLoad = [ {
          key: 'listeningTime',
          default: 0,
          target: 'listeningTime'
        }, {
          key: 'playbackSpeed',
          default: 1,
          target: 'currentSpeed'
        }, {
          key: 'isPlaylistLooping',
          default: true,
          target: 'isPlaylistLooping'
        }, {
          key: 'recentlyPlayedLimit',
          default: 20,
          target: 'recentlyPlayedLimit'
        }, {
          key: 'allowDuplicates',
          default: false,
          target: 'allowDuplicates'
        }, {
          key: 'volume',
          default: 100,
          target: 'savedVolume'
        }, {
          key: 'isLooping',
          default: false,
          target: 'isLooping'
        }, {
          key: 'listeningStatsEnabled',
          default: false,
          target: 'listeningStatsEnabled'
        } ];
        settingsToLoad.forEach(setting => {
          const request = store.get(setting.key);
          request.onsuccess = () => {
            if (request.result) {
              this[setting.target] = request.result.value ?? setting.default;
            } else {
              this[setting.target] = setting.default;
            }
          };
          request.onerror = () => {
            console.warn(`Failed to load setting: ${setting.key}, using default value`);
            this[setting.target] = setting.default;
          };
        });
        transaction.oncomplete = () => resolve();
        transaction.onerror = event => {
          console.error('Error loading settings:', event.target.error);
          reject('Could not load settings');
        };
      } catch (error) {
        console.error('Error in loadSettings:', error);
        reject('Exception in loadSettings');
      }
    });
  }
  async saveSetting(key, value) {
    if (!this.db) {
      return;
    }
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([ 'settings' ], 'readwrite');
      const store = transaction.objectStore('settings');
      const request = store.put({
        name: key,
        value: value
      });
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
  loadSongLibrary() {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject('Database not initialized');
        return;
      }
      const transaction = this.db.transaction([ 'songLibrary' ], 'readonly');
      const store = transaction.objectStore('songLibrary');
      const request = store.getAll();
      request.onsuccess = () => {
        const raw = request.result || [];
        const needsMigration = raw.some(song => song.favorite === undefined || song.lyrics === undefined || song.author === undefined);
        this.songLibrary = raw.map(song => {
          if (song.favorite === undefined) {
            song.favorite = false;
          }
          if (song.lyrics === undefined) {
            song.lyrics = '';
          }
          if (song.author === undefined) {
            song.author = '';
          }
          return song;
        });
        if (needsMigration) {
          this.saveSongLibrary().then(resolve).catch(reject);
        } else {
          resolve();
        }
      };
      request.onerror = event => {
        console.error('Error loading song library:', event.target.error);
        reject('Could not load song library');
      };
    });
  }
  saveSongLibrary(singleSong = null) {
    this._artistIndexCache = null;
    this._queueRecentlyAddedRefresh();
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      try {
        const transaction = this.db.transaction([ 'songLibrary' ], 'readwrite');
        const store = transaction.objectStore('songLibrary');
        if (singleSong) {
          store.put(singleSong);
        } else {
          const clearRequest = store.clear();
          clearRequest.onsuccess = () => {
            this.songLibrary.forEach(song => store.put(song));
          };
        }
        transaction.oncomplete = () => {
          this.requestPersistentStorage();
          resolve();
        };
        transaction.onerror = event => {
          console.error('Error saving song library:', event.target.error);
          reject(new Error('Failed to save song library: ' + event.target.error.message));
        };
      } catch (error) {
        console.error('Exception in saveSongLibrary:', error);
        reject(error);
      }
    });
  }
  saveSingleSong(song) {
    this._artistIndexCache = null;
    this._queueRecentlyAddedRefresh();
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      try {
        const transaction = this.db.transaction([ 'songLibrary' ], 'readwrite');
        transaction.objectStore('songLibrary').put(song);
        transaction.oncomplete = () => {
          this.requestPersistentStorage();
          resolve();
        };
        transaction.onerror = e => reject(new Error('Failed to save song: ' + e.target.error.message));
      } catch (error) {
        reject(error);
      }
    });
  }
  deleteSingleSong(songId) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      try {
        const transaction = this.db.transaction([ 'songLibrary' ], 'readwrite');
        transaction.objectStore('songLibrary').delete(songId);
        transaction.oncomplete = () => resolve();
        transaction.onerror = e => reject(new Error('Failed to delete song: ' + e.target.error.message));
      } catch (error) {
        reject(error);
      }
    });
  }
  loadPlaylists() {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject('Database not initialized');
        return;
      }
      const transaction = this.db.transaction([ 'playlists' ], 'readonly');
      const store = transaction.objectStore('playlists');
      const request = store.getAll();
      request.onsuccess = () => {
        this.playlists = request.result || [];
        this.syncFavoritesOnLoad().then(() => resolve()).catch(error => {
          console.error('Error syncing favorites playlist:', error);
          resolve();
        });
      };
      request.onerror = event => {
        console.error('Error loading playlists:', event.target.error);
        reject('Could not load playlists');
      };
    });
  }
  savePlaylists() {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      const transaction = this.db.transaction([ 'playlists' ], 'readwrite');
      const store = transaction.objectStore('playlists');
      store.clear();
      this.playlists.forEach(playlist => {
        store.put(playlist);
      });
      transaction.oncomplete = () => resolve();
      transaction.onerror = event => {
        console.error('Error saving playlists:', event.target.error);
        reject(new Error('Could not save playlists: ' + event.target.error.message));
      };
    });
  }
  savePlaylist(playlist) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      const transaction = this.db.transaction([ 'playlists' ], 'readwrite');
      transaction.objectStore('playlists').put(playlist);
      transaction.oncomplete = () => resolve();
      transaction.onerror = event => reject(new Error('Could not save playlist: ' + event.target.error.message));
    });
  }
  _getAllStoreRows(storeName) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      const transaction = this.db.transaction([ storeName ], 'readonly');
      const request = transaction.objectStore(storeName).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = event => reject(new Error(`Could not read ${storeName}: ` + event.target.error.message));
    });
  }
  _putAllStoreRows(storeName, rows) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      const transaction = this.db.transaction([ storeName ], 'readwrite');
      const store = transaction.objectStore(storeName);
      store.clear();
      rows.forEach(row => store.put(row));
      transaction.oncomplete = () => resolve();
      transaction.onerror = event => reject(new Error(`Could not write ${storeName}: ` + event.target.error.message));
    });
  }
  async _buildBackupCode() {
    await loadPako();
    const stores = AdvancedMusicPlayer.BACKUP_STORES;
    const rows = await Promise.all(stores.map(name => this._getAllStoreRows(name).catch(() => [])));
    const storage = {};
    AdvancedMusicPlayer.BACKUP_LOCAL_KEYS.forEach(key => {
      const value = localStorage.getItem(key);
      if (value !== null) {
        storage[key] = value;
      }
    });
    const payload = {
      v: 2,
      songLibrary: this.songLibrary,
      playlists: this.playlists,
      localStorage: storage
    };
    stores.forEach((name, i) => {
      payload[name] = rows[i];
    });
    return encodeTransferPayload(JSON.parse(JSON.stringify(payload, (key, value) => key === 'localFileHandle' ? undefined : value)));
  }
  async exportFullBackup() {
    try {
      const code = await this._buildBackupCode();
      this.showExportModal(code, 'Backup Code');
    } catch (error) {
      console.error('Error building backup code:', error);
      alert('Could not create a backup code. Please try again.');
    }
  }
  showImportBackupModal() {
    const dialog = UI.modal({
      title: 'Import Backup',
      icon: 'fa-file-import',
      size: 'md',
      bodyClassName: 'ui-modal__body--stack'
    });
    const instructions = UI.el('p', 'instructions', 'Paste a backup code to restore your library, playlists and settings on this device. This replaces what is currently here.');
    const textarea = UI.el('textarea', 'ui-textarea');
    textarea.placeholder = 'Paste your backup code here';
    dialog.body.append(instructions, textarea);
    dialog.addFooter(UI.button('Import', {
      variant: 'primary',
      icon: 'fa-file-import',
      onClick: () => {
        const code = textarea.value.trim();
        if (!code) {
          return;
        }
        dialog.close();
        this.importFullBackup(code);
      }
    }));
    dialog.open();
  }
  async importFullBackup(code, source = '') {
    let payload;
    try {
      await loadPako();
      payload = decodeTransferPayload(code);
    } catch (error) {
      alert('That backup code is invalid or corrupted.');
      return;
    }
    if (!payload || payload.v !== 1 && payload.v !== 2) {
      alert('This backup code is not recognized by this version of the app.');
      return;
    }
    if (!confirm(`${source ? source + '\n\n' : ''}Importing this backup will replace your current library, playlists and settings on this device. Continue?`)) {
      return;
    }
    const list = value => Array.isArray(value) ? value : [];
    try {
      this.songLibrary = list(payload.songLibrary).map(song => ({
        ...song,
        localFileHandle: null
      }));
      this.playlists = list(payload.playlists);
      await this.saveSongLibrary();
      await this.savePlaylists();
      const stores = payload.v === 2 ? AdvancedMusicPlayer.BACKUP_STORES : [ 'settings' ];
      const rows = Object.fromEntries(stores.map(name => [ name, list(payload[name]) ]));
      const keybinds = this._keybindsFromRows(payload.userSettings);
      if (keybinds && !rows.settings.some(row => row?.name === 'keybinds')) {
        rows.settings.push({
          name: 'keybinds',
          value: keybinds
        });
      }
      await Promise.all(stores.map(name => this._putAllStoreRows(name, rows[name])));
      if (payload.v === 2 && payload.localStorage && typeof payload.localStorage === 'object') {
        AdvancedMusicPlayer.BACKUP_LOCAL_KEYS.forEach(key => {
          const value = payload.localStorage[key];
          if (typeof value === 'string') {
            localStorage.setItem(key, value);
          } else {
            localStorage.removeItem(key);
          }
        });
      }
      if (this.songLibrary.some(song => song.localFileName)) {
        sessionStorage.setItem('se_relink_after_restore', '1');
      }
      this._restoringBackup = true;
      alert('Backup imported. Reloading…');
      location.reload();
    } catch (error) {
      console.error('Error importing backup:', error);
      alert('Something went wrong while importing the backup.');
    }
  }
  _offerRelinkAfterRestore() {
    if (!sessionStorage.getItem('se_relink_after_restore')) {
      return;
    }
    sessionStorage.removeItem('se_relink_after_restore');
    const missing = this.songLibrary.filter(song => song.localFileName && !song.localFileHandle);
    if (!missing.length || !window.showDirectoryPicker) {
      return;
    }
    const dialog = UI.modal({
      title: 'Relink offline songs',
      icon: 'fa-folder-open',
      size: 'sm',
      bodyClassName: 'ui-modal__body--stack'
    });
    const status = UI.el('p', '', `${missing.length} song${missing.length === 1 ? ' was' : 's were'} linked to audio files on this computer. Browsers never store where a file lives, so pick the folder your music is in and SweetEscape will relink every file it finds by name, including in subfolders.`);
    dialog.body.append(status);
    dialog.addFooter(UI.button('Later', {
      variant: 'ghost',
      onClick: () => dialog.close()
    }));
    dialog.addFooter(UI.button('Choose folder', {
      variant: 'primary',
      icon: 'fa-folder-open',
      onClick: async () => {
        try {
          const folder = await window.showDirectoryPicker({
            mode: 'read'
          });
          this.offlineFolder.handle = folder;
          this.saveOfflineFolder();
          this.renderOfflineFolder();
          status.textContent = 'Looking for your files…';
          const linked = await this._relinkFromFolder(folder, missing);
          status.textContent = `Relinked ${linked} of ${missing.length} song${missing.length === 1 ? '' : 's'}.${linked < missing.length ? ' The rest can be linked one by one from each song\'s edit dialog.' : ''}`;
        } catch (error) {
          if (error.name !== 'AbortError') {
            status.textContent = 'Could not read that folder.';
          }
        }
      }
    }));
    dialog.open();
  }
  async _relinkFromFolder(folder, songs) {
    const wanted = new Map();
    songs.forEach(song => {
      const key = song.localFileName.toLowerCase();
      wanted.set(key, [ ...wanted.get(key) || [], song ]);
    });
    let linked = 0;
    const walk = async (dir, depth) => {
      for await (const entry of dir.values()) {
        if (!wanted.size) {
          return;
        }
        if (entry.kind === 'directory' && depth < 6) {
          await walk(entry, depth + 1);
        } else if (entry.kind === 'file' && wanted.has(entry.name.toLowerCase())) {
          wanted.get(entry.name.toLowerCase()).forEach(song => {
            song.localFileHandle = entry;
            linked++;
          });
          wanted.delete(entry.name.toLowerCase());
        }
      }
    };
    await walk(folder, 0);
    if (linked) {
      await this.saveSongLibrary();
      this.renderSongLibrary?.();
    }
    return linked;
  }
  async _discordSendBackup() {
    if (this.discordWs?.readyState !== WebSocket.OPEN || !this.db) {
      return;
    }
    if (!this.songLibrary?.length && !this.playlists?.length) {
      this.discordWs.send(JSON.stringify({
        action: 'backup',
        empty: true
      }));
      return;
    }
    try {
      const code = await this._buildBackupCode();
      this.discordWs?.send(JSON.stringify({
        action: 'backup',
        code: code
      }));
    } catch (error) {
      console.warn('Desktop backup failed:', error);
    }
  }
  _discordOfferRestore(r) {
    if (typeof r.code !== 'string') {
      return;
    }
    const when = r.created ? new Date(r.created).toLocaleString() : 'an earlier date';
    const counts = Number.isFinite(r.songs) ? ` (${r.songs} songs, ${Number(r.playlists) || 0} playlists)` : '';
    this.importFullBackup(r.code, `SweetEscape RPC wants to restore the backup from ${when}${counts}.`);
  }
  async sharePlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist) {
      alert('Playlist not found');
      return;
    }
    try {
      await loadPako();
      const songs = playlist.songs.map(playlistSong => {
        const libraryMatch = this.songLibrary.find(s => s.videoId === playlistSong.videoId);
        return [ playlistSong.videoId, (libraryMatch ? libraryMatch.name : playlistSong.name) || '', (libraryMatch ? libraryMatch.author : playlistSong.author) || '' ];
      });
      const code = encodeTransferPayload({
        v: 1,
        n: playlist.name,
        s: songs
      });
      const url = `${window.location.origin}/playlist/${code}`;
      navigator.clipboard.writeText(url).then(() => this.showQueueNotification(`Copied share link for "${playlist.name}"`)).catch(() => this.showExportModal(url, 'Share Playlist'));
    } catch (error) {
      console.error('Error building playlist share link:', error);
      alert('Could not create a share link. Please try again.');
    }
  }
  async checkIncomingPlaylistShare() {
    const match = window.location.pathname.match(/^\/playlist\/(.+)$/);
    if (!match) {
      return;
    }
    const encoded = match[1];
    history.replaceState(null, '', '/');
    let payload;
    try {
      await loadPako();
      payload = decodeTransferPayload(encoded);
    } catch (error) {
      console.error('Failed to decode shared playlist:', error);
      alert('This playlist link is invalid or corrupted.');
      return;
    }
    if (!payload || payload.v !== 1 || !Array.isArray(payload.s)) {
      alert('This playlist link is invalid or corrupted.');
      return;
    }
    this.showSharedPlaylistPrompt(payload);
  }
  checkIncomingLink() {
    const match = location.pathname.match(/^\/(settings|theme|mix|queue|add|search)(?:\/([^/]*))?\/?$/);
    if (!match) {
      return;
    }
    const [, kind, code = ''] = match;
    const params = new URLSearchParams(location.search);
    const takesQuery = kind === 'add' || kind === 'search';
    document.querySelector('.welcome-modal .ui-modal__close')?.click();
    history.replaceState(null, '', '/' + (takesQuery ? '' : location.search) + location.hash);
    if (kind === 'add') {
      this.openAddLink(params);
    } else if (kind === 'search') {
      this.openSearchLink(params.get('q') || '');
    } else if (kind === 'settings' && !code) {
      this.handleOpenSettings();
    } else {
      this.openShareLink(kind, code);
    }
  }
  openShareLink(kind, code = null) {
    this.sharePromise ??= import(kind === 'settings' || kind === 'theme' ? '/share/settings.js' : '/share/lists.js').then(share => share.start(this, {
      kind,
      code
    })).catch(error => {
      console.error('Share link failed:', error);
      this.showNotification('Sharing did not work. Check your connection and try again.', 'error');
    }).finally(() => {
      this.sharePromise = null;
    });
    return this.sharePromise;
  }
  openAddLink(params) {
    const text = [ params.get('url'), params.get('text'), params.get('title') ].filter(Boolean).join(' ').slice(0, 4096);
    const link = text.match(/https?:\/\/\S+/g)?.find(url => /youtu\.?be/i.test(url)) || text.trim();
    if (this.extractYouTubePlaylistId(link)) {
      this.openYouTubePlaylistImport(link);
      return;
    }
    const videoId = link && this.extractYouTubeId(link);
    if (videoId) {
      this.showPastedLinkCard(videoId);
    } else {
      this.showNotification('That link has no YouTube song or playlist to add.', 'error');
    }
  }
  openSearchLink(query) {
    const field = this.elements.librarySearch;
    if (!field) {
      return;
    }
    this.switchTab('library');
    field.value = query.trim().slice(0, 200);
    field.dispatchEvent(new Event('input', {
      bubbles: true
    }));
    field.focus();
  }
  showSharedPlaylistPrompt(payload) {
    const songCount = payload.s.length;
    const playlistName = payload.n || 'Shared Playlist';
    const dialog = UI.modal({
      title: 'Shared Playlist',
      icon: 'fa-share-nodes',
      size: 'sm',
      bodyClassName: 'ui-modal__body--stack'
    });
    dialog.body.append(UI.el('p', '', `Add "${this.escapeHtml(playlistName)}" (${songCount} song${songCount === 1 ? '' : 's'}) to your library?`));
    const list = UI.el('div', 'qv2-rows');
    list.style.maxHeight = '260px';
    list.style.border = '1px solid var(--border-color)';
    list.style.borderRadius = '8px';
    payload.s.forEach(entry => {
      const [ , name, author ] = Array.isArray(entry) ? entry : [];
      list.appendChild(UI.el('div', 'qv2-result', `<span class="qv2-result-name">${this.escapeHtml(name || 'Unknown title')}</span>${author ? `<span class="qv2-result-author">${this.escapeHtml(author)}</span>` : ''}`));
    });
    dialog.body.appendChild(list);
    dialog.addFooter(UI.button('Cancel', {
      variant: 'ghost',
      onClick: dialog.close
    }), UI.button('Add to Library', {
      variant: 'primary',
      icon: 'fa-plus',
      onClick: () => {
        dialog.close();
        this.importSharedPlaylist(payload);
      }
    }));
    dialog.open();
  }
  importSharedPlaylist(payload) {
    const playlistName = payload.n || 'Shared Playlist';
    const existingIds = new Set(this.songLibrary.map(song => song.id));
    const generateUniqueId = () => {
      let newId;
      do {
        newId = Date.now() + Math.floor(Math.random() * 1e4);
      } while (existingIds.has(newId));
      existingIds.add(newId);
      return newId;
    };
    const importedSongs = [];
    const playlistSongs = [];
    const seenVideoIds = new Set();
    payload.s.forEach(entry => {
      const [ videoId, name, author ] = Array.isArray(entry) ? entry : [];
      if (!videoId || seenVideoIds.has(videoId)) {
        return;
      }
      seenVideoIds.add(videoId);
      const existingSong = this.songLibrary.find(song => song.videoId === videoId);
      if (!existingSong) {
        importedSongs.push({
          id: generateUniqueId(),
          name: name || videoId,
          author: author || '',
          videoId: videoId,
          favorite: false,
          lyrics: '',
          addedOn: (new Date()).toISOString()
        });
      }
      playlistSongs.push({
        videoId: videoId,
        name: existingSong ? existingSong.name : name || videoId,
        author: existingSong ? existingSong.author || '' : author || '',
        entryId: Date.now() + Math.random() * 1e4
      });
    });
    const processPromises = [];
    if (importedSongs.length > 0) {
      processPromises.push(this.addImportedSongsOneByOne(importedSongs));
    }
    processPromises.push(this.createImportedPlaylists([ {
      name: playlistName,
      songs: playlistSongs
    } ]));
    Promise.all(processPromises).then(() => {
      this.renderSongLibrary();
      if (typeof this.updatePlaylistSelection === 'function') {
        this.updatePlaylistSelection();
      }
      this.renderPlaylists();
      this.showQueueNotification(`Added "${playlistName}" to your library`);
    }).catch(error => {
      console.error('Error importing shared playlist:', error);
      alert('An error occurred while importing the shared playlist.');
    });
  }
  loadRecentlyPlayed() {
    return new Promise(resolve => {
      if (!this.db) {
        console.warn('Database not initialized for recently played');
        this.recentlyPlayedSongs = [];
        this.recentlyPlayedPlaylists = [];
        resolve();
        return;
      }
      try {
        const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readonly');
        const store = transaction.objectStore('recentlyPlayed');
        const songsRequest = store.get('songs');
        songsRequest.onsuccess = () => {
          if (songsRequest.result && Array.isArray(songsRequest.result.items)) {
            this.recentlyPlayedSongs = songsRequest.result.items;
          } else {
            this.recentlyPlayedSongs = [];
          }
        };
        const playlistsRequest = store.get('playlists');
        playlistsRequest.onsuccess = () => {
          if (playlistsRequest.result && Array.isArray(playlistsRequest.result.items)) {
            this.recentlyPlayedPlaylists = playlistsRequest.result.items;
          } else {
            this.recentlyPlayedPlaylists = [];
          }
        };
        transaction.oncomplete = () => {
          resolve();
        };
        transaction.onerror = event => {
          console.warn('Error loading recently played items:', event.target.error);
          this.recentlyPlayedSongs = [];
          this.recentlyPlayedPlaylists = [];
          resolve();
        };
      } catch (error) {
        console.warn('Error in loadRecentlyPlayed:', error);
        this.recentlyPlayedSongs = [];
        this.recentlyPlayedPlaylists = [];
        resolve();
      }
    });
  }
  async loadDiscoverMoreSettingsOnStartup() {
    try {
      if (!this.db || !this.db.objectStoreNames.contains('settings')) {
        this.setDefaultDiscoverMoreValuesOnStartup();
        return;
      }
      const transaction = this.db.transaction([ 'settings' ], 'readonly');
      const store = transaction.objectStore('settings');
      const settingKeys = [ 'recentlyPlayedLimit', 'recentlyPlayedDisplayLimit', 'suggestedSongsDisplayLimit', 'yourPicksDisplayLimit', 'recentlyPlayedPlaylistsDisplayLimit', 'recentlyAddedDisplayLimit', 'sectionOrder', 'explorerFit' ];
      const requests = settingKeys.map(key => {
        const request = store.get(key);
        return new Promise(resolve => {
          request.onsuccess = () => resolve({
            key: key,
            value: request.result?.value
          });
          request.onerror = () => resolve({
            key: key,
            value: null
          });
        });
      });
      const results = await Promise.all(requests);
      const defaultOrder = this._getDefaultSectionOrder().map(s => s.key);
      results.forEach(result => {
        switch (result.key) {
         case 'recentlyPlayedLimit':
          this.recentlyPlayedLimit = result.value || 20;
          break;

         case 'recentlyPlayedDisplayLimit':
          this.recentlyPlayedDisplayLimit = result.value ?? 4;
          break;

         case 'suggestedSongsDisplayLimit':
          this.suggestedSongsDisplayLimit = result.value ?? 0;
          break;

         case 'yourPicksDisplayLimit':
          this.yourPicksDisplayLimit = result.value ?? 0;
          break;

         case 'recentlyPlayedPlaylistsDisplayLimit':
          this.recentlyPlayedPlaylistsDisplayLimit = result.value ?? 2;
          break;

         case 'explorerFit':
          this.explorerFit = result.value ?? true;
          break;

         case 'recentlyAddedDisplayLimit':
          this.recentlyAddedDisplayLimit = result.value ?? 0;
          break;

         case 'sectionOrder':
          this.sectionOrder = Array.isArray(result.value) ? [ ...result.value.filter(key => defaultOrder.includes(key)), ...defaultOrder.filter(key => !result.value.includes(key)) ] : defaultOrder;
          break;
        }
      });
    } catch (error) {
      console.error('Error loading discover more settings on startup:', error);
      this.setDefaultDiscoverMoreValuesOnStartup();
    }
  }
  setDefaultDiscoverMoreValuesOnStartup() {
    this.recentlyAddedDisplayLimit = 0;
    this.recentlyPlayedLimit = this.recentlyPlayedLimit || 20;
    this.recentlyPlayedDisplayLimit = 4;
    this.suggestedSongsDisplayLimit = 0;
    this.yourPicksDisplayLimit = 0;
    this.recentlyPlayedPlaylistsDisplayLimit = 2;
    this.sectionOrder = this._getDefaultSectionOrder().map(s => s.key);
  }
  setDefaultDiscoverMoreValues() {
    this.recentlyAddedDisplayLimit = 0;
    this.recentlyPlayedLimit = this.recentlyPlayedLimit || 20;
    this.recentlyPlayedDisplayLimit = 4;
    this.suggestedSongsDisplayLimit = 0;
    this.yourPicksDisplayLimit = 0;
    this.recentlyPlayedPlaylistsDisplayLimit = 2;
    this.sectionOrder = this._getDefaultSectionOrder().map(s => s.key);
  }
  async loadDiscoverMoreSettings() {
    try {
      if (this.elements.recentlyPlayedStorageLimit) {
        this.elements.recentlyPlayedStorageLimit.value = this.recentlyPlayedLimit || 20;
      }
      this._renderSectionOrderUI();
    } catch (error) {
      console.error('Error syncing discover more settings with DOM:', error);
      this.setDefaultDiscoverMoreValues();
    }
  }
  async handleSaveDiscoverMoreSettings() {
    try {
      const recentlyPlayedStorageLimit = parseInt(this.elements.recentlyPlayedStorageLimit?.value) || 20;
      if (recentlyPlayedStorageLimit < 1 || recentlyPlayedStorageLimit > 100) {
        this.showNotification('Recently played storage limit must be between 1 and 100', 'error');
        return;
      }
      const defs = this._getDefaultSectionOrder();
      const newLimits = {};
      for (const def of defs) {
        const input = document.getElementById(`sectionLimit_${def.key}`);
        const val = input ? parseInt(input.value) : null;
        if (val === null || isNaN(val) || val < 0 || val > def.max) {
          this.showNotification(`"${def.label}" limit must be between 0 and ${def.max}`, 'error');
          return;
        }
        newLimits[def.limitKey] = val;
      }
      const oldRecentlyPlayedLimit = this.recentlyPlayedLimit;
      this.recentlyPlayedLimit = recentlyPlayedStorageLimit;
      Object.assign(this, newLimits);
      await Promise.all([ this.saveSetting('recentlyPlayedLimit', recentlyPlayedStorageLimit), ...Object.entries(newLimits).map(([key, value]) => this.saveSetting(key, value)), this.saveSetting('sectionOrder', this.sectionOrder) ]);
      if (oldRecentlyPlayedLimit !== recentlyPlayedStorageLimit && this.recentlyPlayedSongs.length > recentlyPlayedStorageLimit) {
        this.recentlyPlayedSongs = this.recentlyPlayedSongs.slice(0, recentlyPlayedStorageLimit);
        if (this.db) {
          const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
          const store = transaction.objectStore('recentlyPlayed');
          store.put({
            type: 'songs',
            items: this.recentlyPlayedSongs
          });
        }
      }
      this.renderAdditionalDetails();
      this.showNotification('Recommendation settings saved!', 'success');
    } catch (error) {
      console.error('Error saving Discover More settings:', error);
      this.showNotification('Error saving Discover More settings', 'error');
    }
  }
  _getDefaultSectionOrder() {
    return [ {
      key: 'recentlyListened',
      label: 'Recently Listened To',
      limitKey: 'recentlyPlayedDisplayLimit',
      max: 10,
      suffix: 'items'
    }, {
      key: 'recentlyAdded',
      label: 'Recently Added',
      limitKey: 'recentlyAddedDisplayLimit',
      max: 10,
      suffix: 'songs'
    }, {
      key: 'suggested',
      label: 'Suggested',
      limitKey: 'suggestedSongsDisplayLimit',
      max: 10,
      suffix: 'songs'
    }, {
      key: 'yourPicks',
      label: 'Your Picks',
      limitKey: 'yourPicksDisplayLimit',
      max: 10,
      suffix: 'songs'
    }, {
      key: 'recentPlaylists',
      label: 'Recently Played Playlists',
      limitKey: 'recentlyPlayedPlaylistsDisplayLimit',
      max: 5,
      suffix: 'playlists'
    } ];
  }
  _renderSectionOrderUI() {
    const container = document.getElementById('sectionOrderList');
    if (!container) {
      return;
    }
    container.innerHTML = '';
    const defs = this._getDefaultSectionOrder();
    const order = this.sectionOrder || defs.map(s => s.key);
    order.forEach((key, index) => {
      const def = defs.find(d => d.key === key);
      if (!def) {
        return;
      }
      const currentLimit = this[def.limitKey] ?? 0;
      const row = document.createElement('div');
      row.className = 'section-order-row';
      row.dataset.key = key;
      const btns = document.createElement('div');
      btns.className = 'section-order-btns';
      const upBtn = document.createElement('button');
      upBtn.textContent = '▲';
      upBtn.disabled = index === 0;
      upBtn.addEventListener('click', () => {
        this._moveSectionOrderRow(key, -1);
      });
      const downBtn = document.createElement('button');
      downBtn.textContent = '▼';
      downBtn.disabled = index === order.length - 1;
      downBtn.addEventListener('click', () => {
        this._moveSectionOrderRow(key, 1);
      });
      btns.appendChild(upBtn);
      btns.appendChild(downBtn);
      const label = document.createElement('label');
      label.textContent = def.label;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = 0;
      input.max = def.max;
      input.value = currentLimit;
      input.id = `sectionLimit_${key}`;
      input.className = 'section-limit-input';
      const suffix = document.createElement('span');
      suffix.className = 'input-suffix';
      suffix.textContent = def.suffix;
      row.appendChild(btns);
      row.appendChild(label);
      row.appendChild(input);
      row.appendChild(suffix);
      container.appendChild(row);
    });
  }
  _moveSectionOrderRow(key, direction) {
    const order = [ ...this.sectionOrder || this._getDefaultSectionOrder().map(s => s.key) ];
    const index = order.indexOf(key);
    if (index === -1) {
      return;
    }
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= order.length) {
      return;
    }
    [order[index], order[newIndex]] = [ order[newIndex], order[index] ];
    this.sectionOrder = order;
    this._renderSectionOrderUI();
  }
  loadLibrarySortValue() {
    return new Promise(resolve => {
      if (!this.db) {
        resolve();
        return;
      }
      const transaction = this.db.transaction([ 'settings' ], 'readonly');
      const store = transaction.objectStore('settings');
      const request = store.get('librarySortAlphabetically');
      request.onsuccess = () => {
        this.librarySortAlphabetically = request.result ? request.result.value : true;
        resolve();
      };
      request.onerror = () => {
        this.librarySortAlphabetically = true;
        resolve();
      };
    });
  }
  loadLibraryReverseValue() {
    return new Promise(resolve => {
      if (!this.db) {
        resolve();
        return;
      }
      const transaction = this.db.transaction([ 'settings' ], 'readonly');
      const store = transaction.objectStore('settings');
      const request = store.get('libraryReverseOrder');
      request.onsuccess = () => {
        this.libraryReverseOrder = request.result ? request.result.value : false;
        resolve();
      };
      request.onerror = () => {
        this.libraryReverseOrder = false;
        resolve();
      };
    });
  }
  loadVisualizerValue() {
    return new Promise(resolve => {
      if (!this.db) {
        resolve();
        return;
      }
      const transaction = this.db.transaction([ 'settings' ], 'readonly');
      const store = transaction.objectStore('settings');
      const request = store.get('visualizerEnabled');
      const styleRequest = store.get('visualizerStyle');
      const gainRequest = store.get('visualizerGain');
      request.onsuccess = () => {
        this.visualizerEnabled = request.result ? request.result.value : true;
      };
      request.onerror = () => {
        this.visualizerEnabled = true;
      };
      styleRequest.onsuccess = () => {
        const saved = styleRequest.result ? styleRequest.result.value : null;
        this.visualizerStyle = AdvancedMusicPlayer.VISUALIZER_STYLES.has(saved) ? saved : 'bars';
      };
      styleRequest.onerror = () => {
        this.visualizerStyle = 'bars';
      };
      gainRequest.onsuccess = () => {
        this.visualizerGain = this.clampVisualizerGain(gainRequest.result ? gainRequest.result.value : 1);
        resolve();
      };
      gainRequest.onerror = () => {
        this.visualizerGain = 1;
        resolve();
      };
    });
  }
  loadLibrarySortSetting() {
    if (!this.db) {
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const request = store.get('librarySortAlphabetically');
    request.onsuccess = () => {
      this.librarySortAlphabetically = request.result ? request.result.value : true;
      if (this.elements.librarySortToggle) {
        this.elements.librarySortToggle.checked = this.librarySortAlphabetically;
      }
      if (this.elements.songLibrary) {
        this.renderLibraryView();
      }
    };
    request.onerror = () => {
      this.librarySortAlphabetically = true;
      if (this.elements.librarySortToggle) {
        this.elements.librarySortToggle.checked = true;
      }
    };
  }
  loadLibraryReverseSetting() {
    if (!this.db) {
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const request = store.get('libraryReverseOrder');
    request.onsuccess = () => {
      this.libraryReverseOrder = request.result ? request.result.value : false;
      if (this.elements.libraryReverseToggle) {
        this.elements.libraryReverseToggle.checked = this.libraryReverseOrder;
      }
      if (this.elements.songLibrary) {
        this.renderLibraryView();
      }
    };
    request.onerror = () => {
      this.libraryReverseOrder = false;
      if (this.elements.libraryReverseToggle) {
        this.elements.libraryReverseToggle.checked = false;
      }
    };
  }
  handleLibrarySortToggle(event) {
    this.librarySortAlphabetically = event.target.checked;
    this.renderLibraryView();
    this.saveSetting('librarySortAlphabetically', this.librarySortAlphabetically);
  }
  handleLibraryReverseToggle(event) {
    this.libraryReverseOrder = event.target.checked;
    this.renderLibraryView();
    this.saveSetting('libraryReverseOrder', this.libraryReverseOrder);
  }
  addSongToLibrary(allowBlocked = false) {
    const songName = this.elements.songNameInput.value.trim();
    const songAuthor = this.elements.songAuthorInput.value.trim();
    const songUrl = this.elements.songUrlInput.value.trim();
    if (songUrl && !this.extractYouTubeId(songUrl) && this.extractYouTubePlaylistId(songUrl)) {
      this._importPlaylistFromSongUrl();
      return;
    }
    if (!songName || !songUrl) {
      alert('Please enter both song name and URL');
      return;
    }
    const videoId = this.extractYouTubeId(songUrl);
    if (!videoId) {
      alert('Invalid YouTube URL');
      return;
    }
    if (this.songLibrary.some(song => song.videoId === videoId)) {
      alert('This song is already in your library');
      return;
    }
    if (!allowBlocked && this._embedBlocked.has(videoId)) {
      this._confirmBlockedAdd(() => this.addSongToLibrary(true));
      return;
    }
    const newSong = {
      id: Date.now(),
      name: songName,
      author: songAuthor,
      videoId: videoId,
      favorite: false
    };
    this.songLibrary.push(newSong);
    this.saveSingleSong(newSong).then(() => {
      const searchTerm = this.elements.librarySearch ? this.elements.librarySearch.value.toLowerCase().trim() : '';
      searchTerm === '' ? this.renderLibraryView() : this.renderSongLibrary(searchTerm);
      this.updatePlaylistSelection();
      this.elements.songNameInput.value = '';
      this.elements.songAuthorInput.value = '';
      this.elements.songUrlInput.value = '';
      this.removeYouTubeThumbnailPreview();
      this._syncEmbedWarning(null);
      this.closeLibraryModal();
    }).catch(error => {
      console.error('Error adding song to library:', error);
      alert('Failed to save song. Please try again.');
    });
  }
  removeSong(songId) {
    const song = this.songLibrary.find(song => song.id === songId);
    if (!song) {
      return Promise.resolve();
    }
    const videoId = song.videoId;
    if (this.currentSong && this.currentSong.id === songId) {
      if (this.isLocalPlayback && this.localAudio) {
        this.localAudio.pause();
      } else if (this.ytPlayer) {
        this.ytPlayer.stopVideo();
      }
      this.isPlaying = false;
      this.isLocalPlayback = false;
      this.currentSong = null;
      this.updatePlayerUI();
    }
    this.recentlyPlayedSongs = this.recentlyPlayedSongs.filter(s => s.id !== songId);
    if (this.db) {
      const tx = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
      tx.objectStore('recentlyPlayed').put({
        type: 'songs',
        items: this.recentlyPlayedSongs
      });
    }
    this.songLibrary = this.songLibrary.filter(song => song.id !== songId);
    return this.deleteSingleSong(songId).then(() => {
      let favoritesPlaylist = this.playlists.find(p => p.name.toLowerCase() === 'favorites' || p.name.toLowerCase() === 'favourite' || p.name.toLowerCase() === 'favourite songs' || p.name.toLowerCase() === 'favorite songs');
      if (favoritesPlaylist) {
        const originalLength = favoritesPlaylist.songs.length;
        favoritesPlaylist.songs = favoritesPlaylist.songs.filter(s => s.videoId !== videoId);
        if (originalLength !== favoritesPlaylist.songs.length) {
          return this.savePlaylists();
        }
      }
      return Promise.resolve();
    }).then(() => {
      const st = this.elements.librarySearch ? this.elements.librarySearch.value.trim() : '';
      st === '' ? this.renderLibraryView() : this.renderSongLibrary(st);
      this.renderPlaylists();
      this.updatePlaylistSelection();
      this.renderAdditionalDetails();
    }).catch(error => {
      console.error('Error removing song:', error);
      alert('Failed to remove song. Please try again.');
    });
  }
  renderSongLibrary(searchTerm = null) {
    try {
      if (!this.elements.songLibrary) {
        return;
      }
      this.elements.songLibrary.classList.remove('is-compact-view');
      if (searchTerm === null && this.elements.librarySearch) {
        searchTerm = this.elements.librarySearch.value.toLowerCase().trim();
      }
      let filteredLibrary = this.songLibrary;
      if (searchTerm && searchTerm !== '') {
        const matches = this._searchMatcher(searchTerm);
        filteredLibrary = this.songLibrary.filter(song => matches(song.name) || matches(song.author));
      }
      if (this._libFilters && Object.values(this._libFilters).some(v => v !== null)) {
        filteredLibrary = this._applyFilters(filteredLibrary);
      }
      const sortedLibrary = this._sortLibrarySongs([ ...filteredLibrary ]);
      const container = this.elements.songLibrary;
      if (this.songLibrary.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.classList.add('empty-library-message');
        emptyMessage.textContent = 'Your library is empty.';
        const addSongsButton = document.createElement('button');
        addSongsButton.classList.add('add-songs-button');
        addSongsButton.textContent = 'Add Songs';
        addSongsButton.addEventListener('click', () => this.openFindSongs());
        emptyMessage.appendChild(document.createElement('br'));
        emptyMessage.appendChild(addSongsButton);
        container.innerHTML = '';
        container.appendChild(emptyMessage);
        this._destroyVirtualScroll();
        return;
      }
      if (sortedLibrary.length === 0) {
        const noResultsMessage = document.createElement('div');
        noResultsMessage.classList.add('empty-library-message');
        noResultsMessage.textContent = searchTerm ? `No songs found matching "${searchTerm}"` : 'No songs found';
        if (this._hasActiveLibraryFilter()) {
          noResultsMessage.appendChild(this._buildFilterHint());
        }
        container.innerHTML = '';
        container.appendChild(noResultsMessage);
        this._destroyVirtualScroll();
        return;
      }
      let art = null;
      if (searchTerm) {
        const fitsCovers = Math.min(4, Math.floor((container.clientHeight || 480) / 136));
        art = sortedLibrary.length <= fitsCovers ? 'cover' : sortedLibrary.length <= 12 ? 'thumb' : null;
      }
      this._mountVirtualScroll(container, sortedLibrary, art);
    } catch (error) {
      console.error('Error rendering song library:', error);
      this.elements.songLibrary.innerHTML = '<div class="error-message">Failed to display song library</div>';
    }
  }
  _searchMatcher(term) {
    const query = String(term || '').toLowerCase().trim();
    const folded = this._searchFold(query);
    return text => {
      const value = String(text || '').toLowerCase();
      return value.includes(query) || folded !== '' && this._searchFold(value).includes(folded);
    };
  }
  _rankSongs(songs, term) {
    const query = String(term || '').toLowerCase().trim();
    const matches = this._searchMatcher(query);
    const tiers = [ [], [], [], [] ];
    songs.forEach(song => {
      const name = (song.name || '').toLowerCase();
      if (name.startsWith(query)) {
        tiers[0].push(song);
      } else if (name.includes(query)) {
        tiers[1].push(song);
      } else if ((song.author || '').toLowerCase().includes(query)) {
        tiers[2].push(song);
      } else if (matches(song.name) || matches(song.author)) {
        tiers[3].push(song);
      }
    });
    return tiers.flatMap(tier => tier.sort((a, b) => this._compareText(a.name, b.name)));
  }
  _compareText(a, b) {
    const collator = this._textCollator || (this._textCollator = new Intl.Collator(undefined, {
      sensitivity: 'base',
      numeric: true
    }));
    return collator.compare(a || '', b || '');
  }
  _searchFold(text) {
    const cache = this._searchFoldCache || (this._searchFoldCache = new Map());
    let key = cache.get(text);
    if (key !== undefined) {
      return key;
    }
    let s = String(text).toLowerCase();
    if (/[^\x00-\x7f]/.test(s)) {
      const T = this._searchFoldTables || (this._searchFoldTables = this._buildSearchFoldTables());
      s = s.replace(/[가-힣]/g, c => {
        const i = c.charCodeAt(0) - 0xac00;
        return T.ko0[Math.floor(i / 588)] + T.ko1[Math.floor(i % 588 / 28)] + T.ko2[i % 28];
      });
      if (/[ぁ-ー]/.test(s)) {
        const K = T.kana;
        s = s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/([ぁ-ゖ])([ぁぃぅぇぉゃゅょ])/g, (m, a, b) => {
          const r = K[a];
          if (r.length < 2 || !/[aiueo]$/.test(r)) {
            return r + K[b];
          }
          const base = r.slice(0, -1);
          return /(sh|ch|j)$/.test(base) ? base + K[b].slice(-1) : base + K[b];
        }).replace(/[ぁ-ゖー]/g, c => K[c] || '').replace(/・/g, ' ');
      }
      s = s.replace(/ο[υύ]/g, 'ou').replace(/[а-яёіїєґά-ώΐΰ]/g, c => T.map[c] ?? c);
    }
    key = s.replace(/['`’ʼ]/g, '').replace(/shch|sch/g, 'sh').replace(/tch/g, 'ch').replace(/kh|x/g, 'h').replace(/tz|ts/g, 'c').replace(/ph/g, 'f').replace(/w/g, 'v').replace(/q/g, 'k').replace(/[yj]/g, 'i').replace(/i([eo])/g, 'e').replace(/ou/g, 'o').replace(/\s+/g, '').replace(/(.)\1+/g, '$1');
    if (cache.size > 20000) {
      cache.clear();
    }
    cache.set(text, key);
    return key;
  }
  _buildSearchFoldTables() {
    const map = {
      а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p',
      р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'iu', я: 'ia',
      і: 'i', ї: 'i', є: 'e', ґ: 'g',
      α: 'a', ά: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', έ: 'e', ζ: 'z', η: 'i', ή: 'i', θ: 'th', ι: 'i', ί: 'i', ϊ: 'i', ΐ: 'i', κ: 'k', λ: 'l',
      μ: 'm', ν: 'n', ξ: 'x', ο: 'o', ό: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', ύ: 'i', ϋ: 'i', ΰ: 'i', φ: 'f', χ: 'h', ψ: 'ps',
      ω: 'o', ώ: 'o'
    };
    const kana = {};
    'a a i i u u e e o o ka ga ki gi ku gu ke ge ko go sa za shi ji su zu se ze so zo ta da chi ji _ tsu zu te de to do na ni nu ne no ha ba pa hi bi pi fu bu pu he be pe ho bo po ma mi mu me mo ya ya yu yu yo yo ra ri ru re ro wa wa i e o n vu ka ke'.split(' ').forEach((r, i) => {
      kana[String.fromCharCode(0x3041 + i)] = r === '_' ? '' : r;
    });
    return {
      map,
      kana,
      ko0: 'g kk n d tt r m b pp s ss _ j jj ch k t p h'.split(' ').map(r => r === '_' ? '' : r),
      ko1: 'a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' '),
      ko2: [ '', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', '' ]
    };
  }
  renderLibraryView() {
    if (!this.elements.songLibrary) {
      return;
    }
    const searchTerm = this.elements.librarySearch ? this.elements.librarySearch.value.toLowerCase().trim() : '';
    if (searchTerm !== '') {
      this.libraryEditing = false;
      this._closeLibraryPanel();
      this.renderSongLibrary(searchTerm);
      return;
    }
    this._libraryCleanup?.();
    this._destroyVirtualScroll();
    const editing = this.libraryEditing === true;
    const view = document.createElement('div');
    view.className = `compact-library-view ${this._libraryLookClasses(this.libraryLayout)}`;
    const pass = this._startLibraryRender(view);
    if (!editing && !this.libraryLayoutChosen && this.songLibrary.length > 0) {
      view.appendChild(this._buildLibraryLayoutTip());
    }
    const sections = this.libraryLayout.sections.filter(section => section.show);
    sections.forEach(section => view.appendChild(this._buildLibrarySection(section)));
    if (sections.length === 0) {
      const empty = UI.el('div', 'compact-empty-state', '<i class="fas fa-eye-slash"></i><span>Every part of this page is hidden.</span>');
      if (!editing) {
        empty.appendChild(UI.button('Customize this page', {
          size: 'sm',
          icon: 'fa-pen',
          onClick: () => this.customizeLibrary()
        }));
      }
      view.appendChild(empty);
    } else if (!editing) {
      const bar = UI.el('div', 'library-customize');
      bar.appendChild(UI.button('Customize this page', {
        variant: 'ghost',
        size: 'sm',
        icon: 'fa-pen',
        className: 'library-customize-btn',
        onClick: () => this.customizeLibrary()
      }));
      view.appendChild(bar);
    }
    this._bindLibraryTiles(view);
    if (!editing) {
      this._closeLibraryPanel();
    }
    const scrollTop = this.elements.songLibrary.scrollTop;
    this.elements.songLibrary.innerHTML = '';
    this.elements.songLibrary.classList.add('is-compact-view');
    this.elements.songLibrary.appendChild(view);
    pass();
    if (editing) {
      this.elements.songLibrary.scrollTop = scrollTop;
    }
  }
  _libraryLookClasses(layout) {
    return Object.keys(AdvancedMusicPlayer.LIBRARY_LOOK).map(key => `look-${key}-${layout[key]}`).join(' ');
  }
  _startLibraryRender(view) {
    const render = {
      view,
      cols: 0,
      chipCols: 0,
      fills: new Set(),
      observers: []
    };
    let frame = 0;
    let width = -1;
    let height = -1;
    const pass = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!view.isConnected) {
        return;
      }
      width = view.clientWidth;
      height = view.clientHeight;
      this._measureLibraryColumns(render);
      const fills = [];
      render.fills.forEach(fill => fill.node.isConnected ? fills.push(fill) : render.fills.delete(fill));
      fills.filter(fill => !fill.fit).forEach(fill => fill.run());
      fills.filter(fill => fill.fit).forEach(fill => fill.run());
    };
    const observer = new ResizeObserver(() => {
      if (view.clientWidth === width && view.clientHeight === height) {
        return;
      }
      if (!frame) {
        frame = requestAnimationFrame(pass);
      }
    });
    observer.observe(view);
    render.observers.push(observer);
    render.pass = pass;
    this._libraryRender = render;
    this._libraryCleanup = () => {
      cancelAnimationFrame(frame);
      render.observers.forEach(item => item.disconnect());
      render.fills.clear();
      this._libraryCleanup = null;
    };
    return pass;
  }
  _measureLibraryColumns(render) {
    const body = [ ...render.view.querySelectorAll('.lib-sec__body') ].find(item => item.clientWidth > 0);
    if (!body) {
      return;
    }
    const style = getComputedStyle(render.view);
    const size = name => parseFloat(style.getPropertyValue(name)) || 0;
    const gap = size('--lib-gap');
    const width = body.clientWidth;
    render.cols = Math.max(2, Math.round((width + gap) / (size('--lib-tile') + gap)));
    render.chipCols = Math.max(1, Math.round((width + gap) / (size('--lib-chip') + gap)));
    render.view.style.setProperty('--lib-col-min', '0px');
    render.view.style.setProperty('--lib-cols', render.cols);
    render.view.style.setProperty('--lib-chip-cols', render.chipCols);
  }
  _buildLibrarySection(section) {
    const build = {
      recent: '_buildRecentSection',
      favorites: '_buildFavoritesSection',
      playlists: '_buildPlaylistsSection',
      artists: '_buildArtistsSection',
      songs: '_buildSongsSection'
    }[section.id];
    return this[build](section);
  }
  _refreshLibrarySection(...ids) {
    ids.forEach(id => {
      const current = this.elements.songLibrary?.querySelector(`.compact-library-view > [data-library-section="${id}"]`);
      const section = this.libraryLayout.sections.find(item => item.id === id);
      if (current && section?.show) {
        current.replaceWith(this._buildLibrarySection(section));
      }
    });
    this._libraryRender?.pass();
  }
  _buildLibraryShell(section, { count = null, actions = [], cover = null, sub = '' } = {}) {
    const spec = AdvancedMusicPlayer.LIBRARY_SECTIONS[section.id];
    const shell = UI.el('section', `lib-sec lib-sec--${section.style}`, `<div class="lib-sec__head"><h3 class="lib-sec__title"><i class="fas ${spec.icon}" aria-hidden="true"></i><span class="lib-sec__name"></span></h3><div class="lib-sec__actions"></div></div>`);
    shell.dataset.librarySection = section.id;
    const head = shell.firstChild;
    const title = head.firstChild;
    title.querySelector('.lib-sec__name').textContent = this._librarySectionTitle(section);
    if (count) {
      const badge = UI.el('span', 'lib-sec__count');
      badge.textContent = count;
      title.appendChild(badge);
    }
    head.lastChild.append(...actions);
    if (section.style === 'banner') {
      const text = UI.el('div', 'lib-banner__text');
      const small = UI.el('small', 'lib-banner__sub');
      small.textContent = sub;
      title.replaceWith(text);
      text.append(title, small);
      cover.classList.add('lib-banner__cover');
      head.prepend(cover);
      return {
        shell,
        body: null
      };
    }
    const body = UI.el('div', 'lib-sec__body');
    shell.appendChild(body);
    return {
      shell,
      body
    };
  }
  _libraryHeadButton(label, icon, onClick, { primary = false, trailing = false } = {}) {
    const button = UI.el('button', `ui-btn ui-btn--sm ${primary ? 'ui-btn--primary' : 'ui-btn--ghost'} lib-sec__btn`, trailing ? `<span></span>${UI.icon(icon)}` : `${UI.icon(icon)}<span></span>`);
    button.type = 'button';
    button.title = label;
    button.querySelector('span').textContent = label;
    button.addEventListener('click', onClick);
    return button;
  }
  _buildLibraryEmpty(icon, text) {
    const empty = UI.el('div', 'lib-empty', `<i class="fas ${icon}" aria-hidden="true"></i><span></span>`);
    empty.lastChild.textContent = text;
    return empty;
  }
  _fillLibraryBody(section, body, items, { tile, chip, extra = null, empty = '' }) {
    const render = this._libraryRender;
    const form = section.style;
    if (items.length === 0 && !extra) {
      body.appendChild(this._buildLibraryEmpty(AdvancedMusicPlayer.LIBRARY_SECTIONS[section.id].icon, empty));
      return;
    }
    if (form === 'row') {
      const row = UI.el('div', 'lib-row');
      let shown = 0;
      let tail = extra;
      const more = () => {
        const next = Math.min(items.length, shown + 40);
        row.append(...items.slice(shown, next).map(tile));
        shown = next;
        if (shown === items.length && tail) {
          row.appendChild(tail(form));
          tail = null;
        }
      };
      more();
      row.addEventListener('scroll', () => {
        if (shown < items.length && row.scrollLeft + row.clientWidth > row.scrollWidth - 600) {
          more();
        }
      }, {
        passive: true
      });
      body.appendChild(this._buildHorizontalScroller(row));
      return;
    }
    const list = UI.el('div', form === 'list' ? 'lib-list' : 'lib-grid');
    const make = form === 'list' ? chip : tile;
    const nodes = [];
    const end = extra ? extra(form) : null;
    const show = count => {
      const room = !!end && items.length < count;
      const real = Math.min(items.length, count);
      end?.remove();
      while (list.childElementCount > real) {
        list.lastElementChild.remove();
      }
      for (let index = list.childElementCount; index < real; index++) {
        list.appendChild(nodes[index] ||= make(items[index]));
      }
      if (room) {
        list.appendChild(end);
      }
      return real;
    };
    body.appendChild(list);
    const perRow = () => (form === 'list' ? render?.chipCols : render?.cols) || (form === 'list' ? 2 : 5);
    const rows = section.rows;
    if (rows === 'all') {
      const sentinel = UI.el('div', 'lib-sentinel');
      body.appendChild(sentinel);
      let shown = 0;
      const step = () => {
        shown = show(Math.min(items.length, shown + 60) + (end ? 1 : 0));
        if (shown >= items.length) {
          observer.disconnect();
          sentinel.remove();
        } else {
          observer.unobserve(sentinel);
          observer.observe(sentinel);
        }
      };
      const observer = new IntersectionObserver(entries => entries.some(entry => entry.isIntersecting) && step(), {
        root: this.elements.songLibrary,
        rootMargin: '0px 0px 800px 0px'
      });
      render?.observers.push(observer);
      step();
      return;
    }
    if (rows === 'fit') {
      const shell = body.parentElement;
      shell.classList.add('is-fit');
      show(perRow() * 2);
      render?.fills.add({
        node: list,
        fit: true,
        run: () => {
          shell.style.minHeight = '';
          const cols = perRow();
          show(cols);
          const first = list.firstElementChild;
          if (!first) {
            return;
          }
          const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
          const rowHeight = first.offsetHeight;
          const space = body.clientHeight;
          shell.style.minHeight = `${shell.offsetHeight - space + rowHeight}px`;
          show(cols * Math.max(1, Math.floor((space + gap) / (rowHeight + gap))));
        }
      });
      return;
    }
    const run = () => show(perRow() * (Number(rows) || 2));
    run();
    render?.fills.add({
      node: list,
      fit: false,
      run
    });
  }
  _toggleLibraryExpanded(shell, button, songs, art = null) {
    if (shell.classList.contains('is-expanded')) {
      this._refreshLibrarySection(shell.dataset.librarySection);
      this.elements.songLibrary.scrollTop = 0;
      return;
    }
    shell.classList.add('is-expanded');
    shell.classList.remove('is-fit');
    shell.style.minHeight = '';
    button.querySelector('i').className = 'fas fa-chevron-up';
    button.querySelector('span').textContent = 'Show less';
    button.title = 'Show less';
    const expanded = UI.el('div', 'lib-expanded');
    expanded.append(...songs().map(song => this.createSongElement(song, art)));
    let body = shell.querySelector('.lib-sec__body');
    if (!body) {
      body = UI.el('div', 'lib-sec__body');
      shell.appendChild(body);
    }
    body.classList.remove('is-clipped');
    body.replaceChildren(expanded);
    this.elements.songLibrary.scrollTop = 0;
  }
  _buildLibraryLayoutTip() {
    const tip = UI.el('div', 'library-layout-tip', '<i class="fas fa-pen"></i><span>New: give this page your own style. Pick a look, change covers, corners and panels, or move and restyle each part.</span>');
    tip.append(UI.button('Customize', {
      variant: 'primary',
      size: 'sm',
      onClick: () => this.customizeLibrary()
    }), UI.button('Keep this one', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => this._setLibraryLayout(this.libraryLayout)
    }));
    return tip;
  }
  customizeLibrary() {
    if (this.elements.settingsModal?.style.display === 'flex') {
      this.handleCloseSettings();
    }
    const search = this.elements.librarySearch;
    if (search?.value) {
      search.value = '';
      search.dispatchEvent(new Event('input'));
    }
    this.switchTab('library');
    this.libraryEditing = true;
    this.renderLibraryView();
    this._openLibraryPanel();
  }
  finishLibraryEditing() {
    if (!this.libraryEditing) {
      return;
    }
    this.libraryEditing = false;
    this._closeLibraryPanel();
    this._setLibraryLayout(this.libraryLayout);
  }
  _libraryTabsHtml(edit, options, value, label) {
    return `<div class="ui-tabs library-edit-tabs" role="radiogroup" aria-label="${label}">${Object.entries(options).map(([ key, text ]) => `<button type="button" class="ui-tab${key === value ? ' active' : ''}" role="radio" aria-checked="${key === value}" data-edit="${edit}" data-value="${key}">${text}</button>`).join('')}</div>`;
  }
  _librarySelectHtml(edit, options, value, label) {
    return `<select class="ui-select library-edit-select" data-edit="${edit}" aria-label="${label}">${Object.entries(options).map(([ key, text ]) => `<option value="${key}"${key === value ? ' selected' : ''}>${text}</option>`).join('')}</select>`;
  }
  _openLibraryPanel() {
    let panel = document.querySelector('.library-panel');
    if (!panel) {
      panel = UI.el('section', 'library-panel');
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Customize your Library');
      this._bindLibraryPanel(panel);
      document.body.appendChild(panel);
      this.addDismissLayer(panel, () => this.finishLibraryEditing());
      this._renderLibraryPanel(panel);
      this._placeLibraryPanel(panel);
      const onResize = () => {
        if (!panel.isConnected) {
          window.removeEventListener('resize', onResize);
          return;
        }
        const box = panel.getBoundingClientRect();
        this._placeLibraryPanel(panel, this._libraryPanelSpot?.left ?? box.left, this._libraryPanelSpot?.top ?? box.top);
      };
      window.addEventListener('resize', onResize);
    } else {
      this._renderLibraryPanel(panel);
    }
    panel.querySelector('.library-panel__foot [data-edit="done"]')?.focus({
      preventScroll: true
    });
  }
  _closeLibraryPanel() {
    document.querySelector('.library-panel')?.remove();
    this._spotlightLibrarySection(null);
  }
  _placeLibraryPanel(panel, left = null, top = null) {
    if (window.matchMedia('(max-width: 700px)').matches) {
      panel.style.left = '';
      panel.style.top = '';
      panel.style.maxHeight = '';
      return;
    }
    if (left === null) {
      const saved = this._libraryPanelSpot;
      const explorer = document.getElementById('additionalDetails');
      const spot = explorer?.offsetParent ? explorer.getBoundingClientRect() : null;
      left = saved ? saved.left : spot ? spot.right - panel.offsetWidth : window.innerWidth - panel.offsetWidth - 16;
      top = saved ? saved.top : spot ? spot.top : 72;
    }
    const maxLeft = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - 360);
    const x = Math.round(Math.min(Math.max(8, left), maxLeft));
    const y = Math.round(Math.min(Math.max(8, top), maxTop));
    panel.style.left = `${x}px`;
    panel.style.top = `${y}px`;
    panel.style.maxHeight = `${window.innerHeight - y - 12}px`;
    return {
      left: x,
      top: y
    };
  }
  _dragLibraryPanel(e, panel) {
    if (e.button !== 0 || e.target.closest('button, input, select') || window.matchMedia('(max-width: 700px)').matches) {
      return;
    }
    e.preventDefault();
    const handle = e.currentTarget;
    const start = panel.getBoundingClientRect();
    const dx = e.clientX - start.left;
    const dy = e.clientY - start.top;
    handle.setPointerCapture(e.pointerId);
    panel.classList.add('is-dragging');
    const move = event => {
      this._libraryPanelSpot = this._placeLibraryPanel(panel, event.clientX - dx, event.clientY - dy);
    };
    const end = () => {
      panel.classList.remove('is-dragging');
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }
  _renderLibraryPanel(panel = document.querySelector('.library-panel')) {
    if (!panel) {
      return;
    }
    const layout = this.libraryLayout;
    const scroll = panel.querySelector('.library-panel__body')?.scrollTop || 0;
    const shelf = panel.querySelector('.library-presets')?.scrollLeft || 0;
    const head = UI.el('div', 'library-panel__head', `<i class="fas fa-grip-lines library-panel__grip" aria-hidden="true"></i><div class="library-panel__title"><strong>Customize your Library</strong><small>The page behind updates as you go.</small></div><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm library-panel__icon" data-edit="done" title="Done (Esc)" aria-label="Done"><i class="fas fa-times"></i></button>`);
    head.title = 'Drag to move';
    head.addEventListener('pointerdown', e => this._dragLibraryPanel(e, panel));
    const label = text => {
      const node = UI.el('h3', 'library-panel__label');
      node.textContent = text;
      return node;
    };
    const presets = UI.el('div', 'library-presets is-compact');
    presets.setAttribute('role', 'group');
    presets.setAttribute('aria-label', 'Library layouts');
    presets.append(...this._buildLibraryPresetCards());
    const fields = Object.entries(AdvancedMusicPlayer.LIBRARY_LOOK).map(([ key, spec ]) => `<div class="library-panel__field"><span>${spec.label}</span>${this._libraryTabsHtml(key, spec.options, layout[key], spec.label)}</div>`).join('');
    const sections = UI.el('div', 'library-panel__sections');
    layout.sections.forEach((section, index) => sections.appendChild(this._buildLibraryPanelSection(section, index)));
    const body = UI.el('div', 'library-panel__body');
    body.append(label('Start from'), this._buildHorizontalScroller(presets), label('Page style'), UI.el('div', 'library-panel__fields', fields), label('Sections'), sections);
    const foot = UI.el('div', 'library-panel__foot');
    const action = (text, edit, icon, variant) => {
      const button = UI.button(text, {
        variant,
        size: 'sm',
        icon
      });
      button.dataset.edit = edit;
      return button;
    };
    foot.append(action('Surprise me', 'surprise', 'fa-dice', 'ghost'), action('Reset', 'reset', 'fa-rotate-left', 'ghost'), action('Done', 'done', 'fa-check', 'primary'));
    panel.replaceChildren(head, body, foot);
    body.scrollTop = scroll;
    presets.scrollLeft = shelf;
  }
  _buildLibraryPanelSection(section, index) {
    const spec = AdvancedMusicPlayer.LIBRARY_SECTIONS[section.id];
    const card = UI.el('div', section.show ? 'library-panel__section' : 'library-panel__section is-hidden');
    card.dataset.id = section.id;
    const name = this.escapeHtml(this._librarySectionTitle(section));
    const last = this.libraryLayout.sections.length - 1;
    const icon = (edit, glyph, text, disabled) => `<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm library-panel__icon" data-edit="${edit}" title="${text}" aria-label="${text}: ${name}"${disabled ? ' disabled' : ''}><i class="fas ${glyph}"></i></button>`;
    card.innerHTML = `<div class="library-panel__row"><i class="fas ${spec.icon} library-panel__glyph" aria-hidden="true"></i><input type="text" class="ui-input library-panel__name" data-edit="name" maxlength="40" autocomplete="off" spellcheck="false" title="Type to rename" aria-label="Name for ${spec.name}">${icon('up', 'fa-arrow-up', 'Move up', index === 0)}${icon('down', 'fa-arrow-down', 'Move down', index === last)}${icon('toggle', section.show ? 'fa-eye' : 'fa-eye-slash', section.show ? 'Hide' : 'Show', false)}</div>`;
    const input = card.querySelector('input');
    input.value = section.title;
    input.placeholder = spec.name;
    if (section.show) {
      const looks = Object.keys(spec.styles).length > 1 ? this._libraryTabsHtml('style', spec.styles, section.style, `${spec.name} look`) : '';
      const orders = Object.keys(spec.orders).length > 1 ? this._librarySelectHtml('order', spec.orders, section.order, `${spec.name} order`) : '';
      const rows = section.style === 'grid' || section.style === 'list' ? this._librarySelectHtml('rows', AdvancedMusicPlayer.LIBRARY_ROWS, section.rows, `How much of ${spec.name} to show`) : '';
      card.insertAdjacentHTML('beforeend', `${looks}${orders || rows ? `<div class="library-panel__selects">${orders}${rows}</div>` : ''}`);
    }
    return card;
  }
  _spotlightLibrarySection(id, reveal = false) {
    const view = this.elements.songLibrary;
    view?.querySelectorAll('.lib-sec.is-spotlit').forEach(node => node.classList.remove('is-spotlit'));
    const target = id ? view?.querySelector(`.compact-library-view > [data-library-section="${id}"]`) : null;
    target?.classList.add('is-spotlit');
    if (reveal) {
      target?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }
  _bindLibraryPanel(panel) {
    const sectionOf = element => this.libraryLayout.sections.find(section => section.id === element.closest('.library-panel__section')?.dataset.id);
    panel.addEventListener('click', e => {
      const preset = e.target.closest('[data-preset]');
      if (preset) {
        this.applyLibraryPreset(preset.dataset.preset);
        this._renderLibraryPanel(panel);
        this._focusLibraryEdit(null, 'preset', preset.dataset.preset);
        return;
      }
      const control = e.target.closest('button[data-edit]');
      if (!control) {
        return;
      }
      const { edit, value } = control.dataset;
      const section = sectionOf(control);
      if (edit === 'done') {
        this.finishLibraryEditing();
        return;
      }
      if (edit === 'reset') {
        this.libraryLayout = this._libraryPresetLayout('classic');
      } else if (edit === 'surprise') {
        this._surpriseLibraryLayout();
      } else if (Object.hasOwn(AdvancedMusicPlayer.LIBRARY_LOOK, edit)) {
        this.libraryLayout[edit] = value;
      } else if (!section) {
        return;
      } else if (edit === 'up' || edit === 'down') {
        const sections = this.libraryLayout.sections;
        const from = sections.indexOf(section);
        sections.splice(from, 1);
        sections.splice(from + (edit === 'up' ? -1 : 1), 0, section);
      } else if (edit === 'toggle') {
        section.show = !section.show;
      } else if (edit === 'style') {
        section.style = value;
      }
      this._commitLibraryEdit(section?.id, edit, value);
    });
    panel.addEventListener('change', e => {
      const edit = e.target.dataset.edit;
      if (edit === 'order' || edit === 'rows') {
        const section = sectionOf(e.target);
        section[edit] = e.target.value;
        this._commitLibraryEdit(section.id, edit);
      }
    });
    panel.addEventListener('input', e => {
      if (e.target.dataset.edit !== 'name') {
        return;
      }
      const section = sectionOf(e.target);
      section.title = this._cleanLibraryTitle(e.target.value);
      const shown = this.elements.songLibrary?.querySelector(`[data-library-section="${section.id}"] .lib-sec__name`);
      if (shown) {
        shown.textContent = this._librarySectionTitle(section);
      }
      this._storeLibraryLayout();
    });
    panel.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.dataset.edit === 'name') {
        e.preventDefault();
        e.target.blur();
      }
    });
    panel.addEventListener('pointerover', e => this._spotlightLibrarySection(e.target.closest('.library-panel__section')?.dataset.id));
    panel.addEventListener('pointerleave', () => this._spotlightLibrarySection(null));
    panel.addEventListener('focusin', e => this._spotlightLibrarySection(e.target.closest('.library-panel__section')?.dataset.id, true));
  }
  _commitLibraryEdit(id, edit, value) {
    this._setLibraryLayout(this.libraryLayout);
    this._renderLibraryPanel();
    this._focusLibraryEdit(id, edit, value);
    if (id) {
      this._spotlightLibrarySection(id, true);
    }
  }
  _focusLibraryEdit(id, edit, value) {
    const root = document.querySelector('.library-panel');
    if (!root) {
      return;
    }
    if (edit === 'preset') {
      const card = root.querySelector(`[data-preset="${value}"]`);
      card?.focus({
        preventScroll: true
      });
      card?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
      });
      return;
    }
    const scope = id ? root.querySelector(`.library-panel__section[data-id="${id}"]`) : root;
    const find = name => scope?.querySelector(`[data-edit="${name}"]${value && name === edit ? `[data-value="${value}"]` : ''}:not(:disabled)`);
    (find(edit) || find(edit === 'up' ? 'down' : 'up'))?.focus({
      preventScroll: true
    });
    if (edit === 'up' || edit === 'down') {
      scope?.scrollIntoView({
        block: 'nearest'
      });
    }
  }
  _surpriseLibraryLayout() {
    const any = options => {
      const keys = Object.keys(options);
      return keys[Math.floor(Math.random() * keys.length)];
    };
    const layout = this.libraryLayout;
    Object.entries(AdvancedMusicPlayer.LIBRARY_LOOK).forEach(([ key, spec ]) => {
      layout[key] = any(spec.options);
    });
    const rank = new Map(layout.sections.map(section => [ section.id, Math.random() ]));
    layout.sections.sort((a, b) => rank.get(a.id) - rank.get(b.id));
    const count = 2 + Math.floor(Math.random() * 3);
    layout.sections.forEach((section, index) => {
      section.show = index < count;
    });
    const shown = layout.sections.filter(section => section.show);
    shown.forEach((section, index) => {
      const spec = AdvancedMusicPlayer.LIBRARY_SECTIONS[section.id];
      const last = index === shown.length - 1;
      section.style = any(last ? {
        grid: 1,
        list: 1
      } : spec.styles);
      section.order = any(spec.orders) || '';
      section.rows = last ? 'all' : any({
        1: 1,
        2: 1,
        3: 1
      });
    });
  }
  _librarySectionTitle(section) {
    return section.title || AdvancedMusicPlayer.LIBRARY_SECTIONS[section.id].name;
  }
  _cleanLibraryTitle(text) {
    return String(text).replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, 40);
  }
  _libraryPresetLayout(key) {
    const preset = AdvancedMusicPlayer.LIBRARY_PRESETS[key];
    return this._normalizeLibraryLayout({
      ...preset.look,
      sections: preset.sections.map(([ id, style, order, rows ]) => ({
        id,
        style,
        order,
        rows,
        show: true
      }))
    });
  }
  _libraryLayoutSection(id, item = {}, show = true) {
    const spec = AdvancedMusicPlayer.LIBRARY_SECTIONS[id];
    const aliases = AdvancedMusicPlayer.LIBRARY_STYLE_ALIASES;
    const pick = (value, options) => typeof value === 'string' && Object.hasOwn(options, value) ? value : Object.keys(options)[0] || '';
    const style = pick(typeof item.style === 'string' && Object.hasOwn(aliases, item.style) ? aliases[item.style] : item.style, spec.styles);
    const rows = String(item.rows ?? '');
    return {
      id,
      show: typeof item.show === 'boolean' ? item.show : show,
      style,
      order: pick(item.order, spec.orders),
      rows: Object.hasOwn(AdvancedMusicPlayer.LIBRARY_ROWS, rows) ? rows : item.style === 'tiles' ? 'fit' : style === 'list' ? 'all' : '2',
      title: typeof item.title === 'string' ? this._cleanLibraryTitle(item.title) : ''
    };
  }
  _normalizeLibraryLayout(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.sections)) {
      return null;
    }
    const specs = AdvancedMusicPlayer.LIBRARY_SECTIONS;
    const sections = [];
    raw.sections.slice(0, 20).forEach(item => {
      if (item && typeof item === 'object' && typeof item.id === 'string' && Object.hasOwn(specs, item.id) && !sections.some(section => section.id === item.id)) {
        sections.push(this._libraryLayoutSection(item.id, item));
      }
    });
    Object.keys(specs).forEach(id => {
      if (!sections.some(section => section.id === id)) {
        sections.push(this._libraryLayoutSection(id, {}, false));
      }
    });
    const layout = {};
    Object.entries(AdvancedMusicPlayer.LIBRARY_LOOK).forEach(([ key, spec ]) => {
      const valid = value => typeof value === 'string' && Object.hasOwn(spec.options, value);
      const legacy = key === 'size' ? raw.sections.find(item => item?.show !== false && valid(item?.size))?.size : undefined;
      layout[key] = valid(raw[key]) ? raw[key] : legacy || spec.fallback;
    });
    layout.sections = sections;
    return layout;
  }
  async loadLibraryLayout() {
    const saved = await this.getSetting('libraryLayout');
    this.libraryLayout = this._normalizeLibraryLayout(saved) || this._libraryPresetLayout('classic');
    this.libraryLayoutChosen = saved !== undefined;
  }
  _storeLibraryLayout() {
    this.libraryLayoutChosen = true;
    this.saveSetting('libraryLayout', JSON.parse(JSON.stringify(this.libraryLayout))).catch(error => console.warn('Could not save the library layout:', error));
  }
  _setLibraryLayout(layout) {
    this.libraryLayout = layout;
    this._storeLibraryLayout();
    this.renderLibraryView();
  }
  _libraryPresetKey(layout = this.libraryLayout) {
    const keys = Object.keys(AdvancedMusicPlayer.LIBRARY_LOOK);
    const shape = item => keys.map(key => item[key]).join(' ') + '|' + item.sections.filter(section => section.show).map(({id, style, order, rows}) => `${id} ${style} ${order} ${style === 'grid' || style === 'list' ? rows : ''}`).join('|');
    const current = shape(layout);
    return Object.keys(AdvancedMusicPlayer.LIBRARY_PRESETS).find(key => shape(this._libraryPresetLayout(key)) === current) || null;
  }
  applyLibraryPreset(key) {
    const titles = new Map(this.libraryLayout.sections.map(section => [ section.id, section.title ]));
    const layout = this._libraryPresetLayout(key);
    layout.sections.forEach(section => {
      section.title = titles.get(section.id) || '';
    });
    this._setLibraryLayout(layout);
    this.renderLibraryLayoutPanel();
  }
  _buildLibraryPresetCards(onPick = null) {
    const current = this._libraryPresetKey();
    const cards = Object.entries(AdvancedMusicPlayer.LIBRARY_PRESETS).map(([ key, preset ]) => {
      const card = this._buildLibraryPresetCard(preset.name, preset.hint, this._libraryPresetLayout(key), key === current);
      card.dataset.preset = key;
      if (onPick) {
        card.addEventListener('click', () => onPick(key));
      }
      return card;
    });
    if (!current) {
      cards.push(this._buildLibraryPresetCard('Custom', 'Your own arrangement', this.libraryLayout, true));
    }
    return cards;
  }
  _buildLibraryPresetCard(name, hint, layout, active) {
    const card = UI.el('button', 'library-preset', '<span class="library-preset__text"><span class="library-preset__name"></span><span class="library-preset__hint"></span></span>');
    card.type = 'button';
    card.title = hint;
    card.setAttribute('aria-pressed', String(active));
    card.classList.toggle('is-active', active);
    card.querySelector('.library-preset__name').textContent = name;
    card.querySelector('.library-preset__hint').textContent = hint;
    card.prepend(this._buildLibrarySketch(layout));
    return card;
  }
  _buildLibrarySketch(layout) {
    const sketch = UI.el('span', `library-sketch ${this._libraryLookClasses(layout)}`);
    sketch.setAttribute('aria-hidden', 'true');
    const cols = ({
      s: 8,
      m: 5,
      l: 4
    }[layout.size] || 5) - (layout.shape === 'wide' ? 2 : 0);
    layout.sections.filter(section => section.show).forEach(section => {
      const part = UI.el('span', `library-sketch__part library-sketch__part--${section.style} library-sketch__part--${section.id}`);
      const fill = section.rows === 'fit' || section.rows === 'all';
      const rows = fill ? 6 : Number(section.rows) || 1;
      const count = {
        row: cols + 2,
        banner: 2,
        grid: cols * rows,
        list: 2 * rows
      }[section.style];
      part.style.setProperty('--sketch-cols', cols);
      part.classList.toggle('is-fill', fill && section.style !== 'row');
      for (let i = 0; i < count; i++) {
        part.appendChild(UI.el('span'));
      }
      sketch.appendChild(part);
    });
    return sketch;
  }
  renderLibraryLayoutPanel() {
    const presets = document.getElementById('libraryPresetList');
    if (!presets) {
      return;
    }
    presets.replaceChildren(...this._buildLibraryPresetCards(key => {
      const index = [ ...presets.children ].indexOf(document.activeElement);
      this.applyLibraryPreset(key);
      presets.children[index]?.focus({
        preventScroll: true
      });
    }));
  }
  _setupLibraryLayout() {
    document.getElementById('libraryCustomizeBtn')?.addEventListener('click', () => this.customizeLibrary());
  }
  _stableShuffle(list, store, key) {
    const rank = this[store] ||= new Map();
    list.forEach(item => rank.has(key(item)) || rank.set(key(item), Math.random()));
    return list.sort((a, b) => rank.get(key(a)) - rank.get(key(b)));
  }
  _orderSongs(songs, order, store = '_songRank') {
    const list = [ ...songs ];
    if (order === 'shuffle') {
      return this._stableShuffle(list, store, song => song.id);
    }
    if (order === 'recent') {
      return list.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
    }
    if (order === 'name') {
      return list.sort((a, b) => this._compareText(a.name, b.name));
    }
    return this._sortLibrarySongs(list);
  }
  _sortLibrarySongs(songs) {
    const alphabetical = this.librarySortAlphabetically !== false;
    const direction = this.libraryReverseOrder ? -1 : 1;
    if (!alphabetical && this.libraryReverseOrder) {
      songs.reverse();
    }
    return songs.sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0) || (alphabetical ? direction * a.name.localeCompare(b.name) : 0));
  }
  _orderPlaylists(playlists, order) {
    if (order === 'shuffle') {
      return this._stableShuffle(playlists, '_shelfRank', playlist => playlist.id);
    }
    if (order === 'recent') {
      return playlists.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
    }
    if (order === 'name') {
      return playlists.sort((a, b) => this._compareText(a.name, b.name));
    }
    return playlists;
  }
  _libraryEmptyText() {
    return this._hasActiveLibraryFilter() && this.songLibrary.length > 0 ? 'Nothing here matches your filter settings.' : 'Your library is empty. Add some songs to get started.';
  }
  _buildRecentSection(section) {
    const library = this._libraryByVideoId();
    const allowed = new Set(this._applyFilters([ ...this.songLibrary ]));
    const favorites = this.getFavoritesPlaylist();
    const songs = this.recentlyPlayedSongs.map(item => ({
      time: item.timestamp || 0,
      song: library.get(item.videoId)
    })).filter(entry => allowed.has(entry.song));
    const playlists = this.recentlyPlayedPlaylists.map(item => ({
      time: item.timestamp || 0,
      playlist: this.playlists.find(playlist => playlist.id === item.id)
    })).filter(entry => entry.playlist);
    const entries = [ ...songs, ...playlists ].sort((a, b) => b.time - a.time).slice(0, 48);
    const { shell, body } = this._buildLibraryShell(section);
    this._fillLibraryBody(section, body, entries, {
      tile: entry => entry.song ? this._buildSongShelfTile(entry.song) : this._buildPlaylistTile(entry.playlist, library, entry.playlist === favorites),
      chip: entry => entry.song ? this._buildSongChip(entry.song) : this._buildPlaylistChip(entry.playlist, library),
      empty: AdvancedMusicPlayer.LIBRARY_SECTIONS.recent.empty
    });
    return shell;
  }
  _buildFavoritesSection(section) {
    const starred = this.songLibrary.filter(song => song.favorite);
    const filtered = this._libFilters?.favorite === false ? [] : this._applyFilters(starred);
    const songs = this._orderSongs(filtered, section.order, '_favoriteRank');
    const favPlaylist = this.getFavoritesPlaylist();
    const empty = this._hasActiveLibraryFilter() && starred.length ? 'No favourites match your filter settings.' : 'Star a song and it shows up here.';
    const play = this._libraryHeadButton('Play', 'fa-play', () => favPlaylist ? this.playPlaylist(favPlaylist.id) : this.playSong(songs[0].id), {
      primary: true
    });
    play.disabled = songs.length === 0;
    const actions = [ play ];
    let shell = null;
    if (songs.length) {
      const all = this._libraryHeadButton('Show all', 'fa-chevron-down', () => this._toggleLibraryExpanded(shell, all, () => this._sortLibrarySongs([ ...filtered ]), 'thumb'));
      actions.push(all);
    }
    if (section.style === 'banner') {
      ({shell} = this._buildLibraryShell(section, {
        actions,
        cover: this._buildPlaylistCover({
          songs
        }, this._libraryByVideoId()),
        sub: songs.length ? this._songCountText(songs.length) : empty
      }));
      return shell;
    }
    const built = this._buildLibraryShell(section, {
      count: songs.length,
      actions
    });
    shell = built.shell;
    this._fillLibraryBody(section, built.body, songs, {
      tile: song => this._buildSongShelfTile(song),
      chip: song => this._buildSongChip(song),
      empty
    });
    return shell;
  }
  _buildPlaylistsSection(section) {
    const favPlaylist = this.getFavoritesPlaylist();
    const playlists = this._orderPlaylists(this._sortedPlaylists().filter(playlist => playlist !== favPlaylist), section.order);
    if (favPlaylist && !this.libraryLayout.sections.find(item => item.id === 'favorites')?.show) {
      playlists.unshift(favPlaylist);
    }
    const library = this._libraryByVideoId();
    const actions = playlists.length ? [ this._libraryHeadButton('View all', 'fa-chevron-right', () => this.switchTab('playlists'), {
      trailing: true
    }) ] : [];
    const { shell, body } = this._buildLibraryShell(section, {
      count: playlists.length,
      actions
    });
    this._fillLibraryBody(section, body, playlists, {
      tile: playlist => this._buildPlaylistTile(playlist, library, playlist === favPlaylist),
      chip: playlist => this._buildPlaylistChip(playlist, library),
      extra: form => form === 'list' ? this._buildCreatePlaylistChip() : this._buildCreatePlaylistShelfTile()
    });
    return shell;
  }
  _buildSongsSection(section) {
    const filtered = this._applyFilters([ ...this.songLibrary ]);
    const songs = this._orderSongs(filtered, section.order);
    const actions = [];
    let shell = null;
    if (section.order === 'shuffle' && songs.length > 1) {
      actions.push(this._libraryHeadButton('Shuffle', 'fa-shuffle', () => {
        this._songRank = null;
        this._refreshLibrarySection('songs');
      }));
    }
    if (songs.length && (section.style === 'row' || section.rows !== 'all')) {
      const all = this._libraryHeadButton('Show all', 'fa-chevron-down', () => this._toggleLibraryExpanded(shell, all, () => section.order === 'shuffle' ? this._sortLibrarySongs([ ...filtered ]) : songs));
      actions.push(all);
    }
    const built = this._buildLibraryShell(section, {
      count: songs.length,
      actions
    });
    shell = built.shell;
    this._fillLibraryBody(section, built.body, songs, {
      tile: song => this._buildSongShelfTile(song),
      chip: song => this._buildSongChip(song),
      empty: this._libraryEmptyText()
    });
    return shell;
  }
  _buildTileMeta(name, sub) {
    const meta = UI.el('div', 'playlist-shelf-meta', '<div class="playlist-shelf-name"></div><div class="playlist-shelf-count"></div>');
    meta.firstChild.textContent = name;
    meta.lastChild.textContent = sub;
    return meta;
  }
  _buildSongShelfTile(song) {
    const tile = UI.el('div', 'playlist-shelf-tile is-song');
    tile.dataset.songId = song.id;
    tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.title = song.author ? `${song.name} · ${song.author}` : song.name;
    tile.classList.toggle('is-playing', !!this.currentSong && this.currentSong.videoId === song.videoId);
    const cover = UI.el('div', 'playlist-shelf-thumb has-1', '<div class="playlist-shelf-play-overlay"><i class="fas fa-play"></i></div>');
    cover.prepend(this._buildCoverImage(song));
    tile.append(cover, this._buildTileMeta(song.name, song.author || ''));
    return tile;
  }
  _buildLibraryChip(cover, name, sub) {
    const chip = UI.el('div', 'lib-chip', '<div class="lib-chip__text"><span class="lib-chip__name"></span><span class="lib-chip__sub"></span></div>');
    chip.tabIndex = 0;
    chip.setAttribute('role', 'button');
    chip.title = sub ? `${name} · ${sub}` : name;
    chip.querySelector('.lib-chip__name').textContent = name;
    chip.querySelector('.lib-chip__sub').textContent = sub;
    chip.prepend(cover);
    return chip;
  }
  _buildSongChip(song) {
    const cover = UI.el('div', 'lib-chip__cover', '<span class="lib-chip__play"><i class="fas fa-play"></i></span>');
    cover.prepend(this._buildCoverImage(song));
    const chip = this._buildLibraryChip(cover, song.name, song.author || '');
    chip.dataset.songId = song.id;
    chip.classList.toggle('is-playing', !!this.currentSong && this.currentSong.videoId === song.videoId);
    return chip;
  }
  _buildPlaylistChip(playlist, library) {
    const cover = this._buildPlaylistCover(playlist, library);
    cover.classList.add('lib-chip__cover');
    const chip = this._buildLibraryChip(cover, playlist.name, this._songCountText(playlist.songs.length));
    chip.dataset.playlistId = playlist.id;
    chip.classList.toggle('is-playing', this.currentPlaylist?.id === playlist.id);
    this._bindPlaylistItem(chip, playlist);
    return chip;
  }
  _buildArtistChip(artist) {
    const cover = UI.el('div', 'lib-chip__cover is-round');
    cover.appendChild(this._buildCoverImage(artist.songs[0]));
    const chip = this._buildLibraryChip(cover, artist.name, this._songCountText(artist.songs.length));
    chip.dataset.artist = artist.name;
    chip.title = `Show songs by ${artist.name}`;
    return chip;
  }
  _buildCreatePlaylistChip() {
    const chip = this._buildLibraryChip(UI.el('div', 'lib-chip__cover is-create', UI.icon('fa-plus')), 'New playlist', '');
    chip.classList.add('is-create');
    chip.addEventListener('click', () => this.openNewPlaylistDialog());
    chip.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === chip) {
        e.preventDefault();
        this.openNewPlaylistDialog();
      }
    });
    return chip;
  }
  _libraryArtists(order) {
    const groups = new Map();
    this._applyFilters([ ...this.songLibrary ]).forEach(song => {
      const name = String(song.author || '').split(/\s+(?:ft|feat|featuring)\.?\s+/i)[0].trim();
      if (!name) {
        return;
      }
      const key = name.toLowerCase();
      if (!groups.has(key)) {
        groups.set(key, {
          name,
          songs: []
        });
      }
      groups.get(key).songs.push(song);
    });
    const artists = [ ...groups.values() ];
    if (order === 'shuffle') {
      return this._stableShuffle(artists, '_artistRank', artist => artist.name.toLowerCase());
    }
    return artists.sort((a, b) => (order === 'name' ? 0 : b.songs.length - a.songs.length) || this._compareText(a.name, b.name));
  }
  _buildArtistTile(artist) {
    const tile = UI.el('div', 'playlist-shelf-tile is-artist');
    tile.dataset.artist = artist.name;
    tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.title = `Show songs by ${artist.name}`;
    const cover = UI.el('div', 'playlist-shelf-thumb has-1 is-round');
    cover.appendChild(this._buildCoverImage(artist.songs[0]));
    tile.append(cover, this._buildTileMeta(artist.name, this._songCountText(artist.songs.length)));
    return tile;
  }
  _buildArtistsSection(section) {
    const artists = this._libraryArtists(section.order);
    const { shell, body } = this._buildLibraryShell(section, {
      count: artists.length
    });
    this._fillLibraryBody(section, body, artists, {
      tile: artist => this._buildArtistTile(artist),
      chip: artist => this._buildArtistChip(artist),
      empty: AdvancedMusicPlayer.LIBRARY_SECTIONS.artists.empty
    });
    return shell;
  }
  showArtistSongs(name) {
    const search = this.elements.librarySearch;
    if (search) {
      search.value = name;
      search.dispatchEvent(new Event('input'));
    }
  }
  _bindLibraryTiles(view) {
    const selector = ':is(.playlist-shelf-tile, .lib-chip):is([data-song-id], [data-artist])';
    const activate = tile => {
      if (tile.dataset.artist) {
        this.showArtistSongs(tile.dataset.artist);
      } else {
        this.playSong(Number(tile.dataset.songId));
      }
    };
    view.addEventListener('click', e => {
      const tile = e.target.closest(selector);
      if (tile) {
        activate(tile);
      }
    });
    view.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches(selector)) {
        e.preventDefault();
        e.stopPropagation();
        activate(e.target);
      }
    });
    view.addEventListener('contextmenu', e => {
      const id = e.target.closest(selector)?.dataset.songId;
      const song = id && this.songLibrary.find(item => String(item.id) === id);
      if (song) {
        e.preventDefault();
        this.addToQueue(song);
      }
    });
  }
  _buildHorizontalScroller(row) {
    const wrap = UI.el('div', 'h-scroller');
    const buttons = [ -1, 1 ].map(direction => {
      const btn = UI.el('button', `h-scroller__btn h-scroller__btn--${direction < 0 ? 'back' : 'next'}`, UI.icon(direction < 0 ? 'fa-chevron-left' : 'fa-chevron-right'));
      btn.type = 'button';
      btn.tabIndex = -1;
      btn.setAttribute('aria-label', direction < 0 ? 'Scroll left' : 'Scroll right');
      btn.addEventListener('pointerdown', e => e.preventDefault());
      btn.addEventListener('click', () => row.scrollBy({
        left: direction * Math.max(row.clientWidth * 0.8, 120),
        behavior: 'smooth'
      }));
      return btn;
    });
    let frame = 0;
    const sync = () => {
      frame = 0;
      const end = row.scrollWidth - row.clientWidth;
      wrap.classList.toggle('can-back', row.scrollLeft > 1);
      wrap.classList.toggle('can-next', row.scrollLeft < end - 1);
    };
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(sync);
      }
    };
    row.addEventListener('scroll', schedule, {
      passive: true
    });
    wrap.addEventListener('wheel', e => {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) {
        return;
      }
      const end = row.scrollWidth - row.clientWidth;
      if (end <= 0 || e.deltaY < 0 && row.scrollLeft <= 0 || e.deltaY > 0 && row.scrollLeft >= end - 1) {
        return;
      }
      e.preventDefault();
      row.scrollLeft += e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * row.clientWidth : e.deltaY;
    }, {
      passive: false
    });
    new ResizeObserver(schedule).observe(row);
    wrap.append(row, ...buttons);
    return wrap;
  }
  _buildPlaylistTile(playlist, library, isFavorites = false) {
    const tile = document.createElement('div');
    tile.className = 'playlist-shelf-tile';
    tile.dataset.playlistId = playlist.id;
    tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.classList.toggle('is-playing', this.currentPlaylist?.id === playlist.id);
    const cover = this._buildPlaylistCover(playlist, library);
    const badge = isFavorites ? '<span class="playlist-tile-badge" title="Favourites"><i class="fas fa-star"></i></span>' : '';
    const deleteBtn = isFavorites ? '' : '<button type="button" class="playlist-tile-btn delete-btn" title="Delete"><i class="fas fa-trash"></i></button>';
    cover.insertAdjacentHTML('beforeend', `<div class="playlist-shelf-play-overlay play-btn"><i class="fas ${playlist.songs.length ? 'fa-play' : 'fa-plus'}"></i></div>${badge}<div class="playlist-tile-actions"><button type="button" class="playlist-tile-btn edit-btn" title="Edit"><i class="fas fa-pen"></i></button>${deleteBtn}</div>`);
    const meta = this._buildTileMeta(playlist.name, this._songCountText(playlist.songs.length));
    meta.firstChild.title = playlist.name;
    tile.append(cover, meta);
    this._bindPlaylistItem(tile, playlist);
    return tile;
  }
  _buildPlaylistCover(playlist, library) {
    const cover = document.createElement('div');
    cover.className = 'playlist-shelf-thumb';
    const picks = [];
    const seen = new Set();
    for (const song of playlist.songs) {
      if (picks.length === 4) {
        break;
      }
      if (!seen.has(song.videoId)) {
        seen.add(song.videoId);
        picks.push(library.get(song.videoId) || song);
      }
    }
    if (picks.length === 0) {
      cover.classList.add('is-empty');
      cover.innerHTML = `<i class="fas fa-music"></i>`;
      return cover;
    }
    cover.classList.add(`has-${picks.length}`);
    picks.forEach(song => cover.appendChild(this._buildCoverImage(song)));
    return cover;
  }
  _buildCoverImage(song, className) {
    const img = document.createElement('img');
    if (className) {
      img.className = className;
    }
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.src = song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`;
    img.onerror = () => {
      img.onerror = null;
      img.src = `https://i.ytimg.com/vi/${song.videoId}/default.jpg`;
    };
    return img;
  }
  _buildCreatePlaylistShelfTile() {
    const tile = UI.el('div', 'playlist-shelf-tile playlist-shelf-create-tile', '<div class="playlist-shelf-thumb is-empty is-create"><i class="fas fa-plus"></i></div>');
    tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.appendChild(this._buildTileMeta('New playlist', ''));
    tile.addEventListener('click', () => this.openNewPlaylistDialog());
    tile.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === tile) {
        e.preventDefault();
        this.openNewPlaylistDialog();
      }
    });
    return tile;
  }
  _libraryByVideoId() {
    return new Map(this.songLibrary.map(song => [ song.videoId, song ]));
  }
  _songCountText(count) {
    return `${count} song${count === 1 ? '' : 's'}`;
  }
  _mountVirtualScroll(container, songs, art = null, fill = false) {
    const BUFFER = 5;
    const probe = this.createSongElement(songs[0], art);
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;';
    container.appendChild(probe);
    const ITEM_H = probe.getBoundingClientRect().height || 44;
    probe.remove();
    const CONTAINER_H = container.clientHeight || 480;
    this._destroyVirtualScroll();
    container.innerHTML = '';
    if (!fill) {
      container.style.overflowY = 'auto';
      container.style.position = 'relative';
      container.style.height = CONTAINER_H + 'px';
      this._vsContainer = container;
    }
    const spacer = document.createElement('div');
    spacer.style.cssText = `height:${songs.length * ITEM_H}px;width:100%;pointer-events:none;`;
    container.appendChild(spacer);
    const window_ = document.createElement('div');
    window_.style.cssText = 'position:absolute;top:0;left:0;right:0;';
    container.appendChild(window_);
    let lastStart = -1;
    const render = () => {
      const scrollTop = container.scrollTop;
      const start = Math.max(0, Math.floor(scrollTop / ITEM_H) - BUFFER);
      const visible = Math.ceil((fill && container.clientHeight || CONTAINER_H) / ITEM_H) + BUFFER * 2;
      const end = Math.min(songs.length, start + visible);
      if (start === lastStart && window_.childElementCount === end - start) {
        return;
      }
      lastStart = start;
      window_.style.transform = `translateY(${start * ITEM_H}px)`;
      window_.innerHTML = '';
      const frag = document.createDocumentFragment();
      for (let i = start; i < end; i++) {
        const el = this.createSongElement(songs[i], art);
        el.style.height = ITEM_H + 'px';
        el.style.boxSizing = 'border-box';
        frag.appendChild(el);
      }
      window_.appendChild(frag);
    };
    const onScroll = () => render();
    container.addEventListener('scroll', onScroll, {
      passive: true
    });
    const resizeObserver = new ResizeObserver(() => {
      lastStart = -1;
      render();
    });
    resizeObserver.observe(container);
    this._vsCleanup = () => {
      container.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
    };
    render();
  }
  _destroyVirtualScroll() {
    if (this._vsCleanup) {
      this._vsCleanup();
      this._vsCleanup = null;
    }
    if (this._vsContainer) {
      this._vsContainer.style.height = '';
      this._vsContainer.style.position = '';
      this._vsContainer.style.overflowY = '';
      this._vsContainer = null;
    }
  }
  createSongElement(song, art = null) {
    const songElement = document.createElement('div');
    songElement.classList.add('song-item');
    if (art) {
      songElement.classList.add(`song-item--${art}`);
    }
    const isFav = song.favorite;
    const indicatorsHtml = this._songIndicatorsHtml(song);
    songElement.innerHTML = `\n\t        <span class="song-name" data-song-id="${this.escapeHtml(song.id)}">\n\t            ${art ? `<span class="song-item-title">${this.escapeHtml(song.name)}</span>` : this.escapeHtml(song.name)}\n\t            ${song.author ? `<small class="song-author">by ${this.escapeHtml(song.author)}</small>` : ''}\n\t        </span>\n\t        <div class="song-item-right">\n\t            ${indicatorsHtml}\n\t            <div class="song-actions">\n\t                <button class="song-card-btn favorite-btn" data-song-id="${this.escapeHtml(song.id)}" title="${isFav ? 'Unfavourite' : 'Favourite'}">\n\t                    <i class="${isFav ? 'fas fa-star' : 'far fa-star'}"></i>\n\t                </button>\n\t                <button class="song-card-btn play-btn" data-song-id="${this.escapeHtml(song.id)}" title="Play">\n\t                    <i class="fas fa-play"></i>\n\t                </button>\n\t                <button class="song-card-btn playlist-add-btn" data-song-id="${this.escapeHtml(song.id)}" title="Add to playlist">\n\t                    <i class="fas fa-plus"></i>\n\t                </button>${this._songDownloadBtnHtml(song)}\n\t                <button class="song-card-btn delete-btn" data-song-id="${this.escapeHtml(song.id)}" title="Delete">\n\t                    <i class="fas fa-trash"></i>\n\t                </button>\n\t                <button class="song-card-btn edit-btn" data-song-id="${this.escapeHtml(song.id)}" title="Edit">\n\t                    <i class="fas fa-pen"></i>\n\t                </button>\n\t            </div>\n\t        </div>\n\t    `;
    if (art) {
      const img = document.createElement('img');
      img.className = 'song-item-art';
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      img.dataset.songId = song.id;
      img.src = song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`;
      img.onerror = () => {
        img.onerror = null;
        img.src = `https://i.ytimg.com/vi/${song.videoId}/default.jpg`;
      };
      songElement.prepend(img);
    }
    return songElement;
  }
  _songIndicatorsHtml(song) {
    const badges = (song.lyrics?.trim() ? '<span class="song-lyrics-indicator" title="Has lyrics"><i class="fas fa-closed-captioning"></i></span>' : '') + (song.localFileHandle ? '<span class="song-dl-indicator" title="Downloaded"><i class="fas fa-download"></i></span>' : '') + (song.favorite ? '<span class="song-fav-indicator" title="Favourited"><i class="fas fa-star"></i></span>' : '');
    return badges && `<div class="song-status-indicators">${badges}</div>`;
  }
  _songDownloadBtnHtml(song) {
    return song.videoId && !song.localFileHandle ? `<button class="song-card-btn download-btn" data-song-id="${this.escapeHtml(song.id)}" title="Download"><i class="fas fa-download"></i></button>` : '';
  }
  _syncSongRow(song) {
    document.querySelectorAll(`.song-item .favorite-btn[data-song-id="${song.id}"]`).forEach(favoriteBtn => {
      const actions = favoriteBtn.parentElement;
      favoriteBtn.title = song.favorite ? 'Unfavourite' : 'Favourite';
      favoriteBtn.firstElementChild.className = song.favorite ? 'fas fa-star' : 'far fa-star';
      actions.parentElement.querySelector('.song-status-indicators')?.remove();
      actions.insertAdjacentHTML('beforebegin', this._songIndicatorsHtml(song));
      const downloadBtn = actions.querySelector('.download-btn');
      const wanted = this._songDownloadBtnHtml(song);
      if (!wanted) {
        downloadBtn?.remove();
      } else if (!downloadBtn) {
        actions.querySelector('.playlist-add-btn').insertAdjacentHTML('afterend', wanted);
      }
    });
  }
  setupSongLibraryDelegation() {
    this.elements.songLibrary.addEventListener('click', e => {
      const target = e.target.closest('button, .song-name, .song-item-art');
      if (!target) {
        return;
      }
      const songId = target.dataset.songId;
      if (!songId) {
        return;
      }
      const songIdNum = parseInt(songId, 10);
      if (target.classList.contains('favorite-btn')) {
        this.toggleFavorite(songIdNum);
      } else if (target.classList.contains('playlist-add-btn')) {
        this.openAddToPlaylistMenu(this.songLibrary.find(song => song.id === songIdNum), target);
      } else if (target.classList.contains('play-btn')) {
        this.playSong(songIdNum);
      } else if (target.classList.contains('download-btn')) {
        this.downloadSong(this.songLibrary.find(song => song.id === songIdNum), {
          background: true
        });
      } else if (target.classList.contains('delete-btn')) {
        this.removeSong(songIdNum);
      } else if (target.classList.contains('edit-btn')) {
        this.openSongEditModal(songIdNum);
      } else if (target.classList.contains('song-name') || target.classList.contains('song-item-art')) {
        this.playSong(songIdNum);
      }
    });
    this._setupSongItemDragDrop();
  }
  apiFetch(url, init = {}) {
    const code = localStorage.getItem('accessCode');
    return fetch(url, code ? { ...init, headers: { ...init.headers, 'X-SweetEscape-Access': code } } : init);
  }
  setupAccessCode() {
    const input = document.getElementById('accessCodeInput');
    const button = document.getElementById('saveAccessCodeBtn');
    const status = document.getElementById('accessCodeStatus');
    if (!input || !button || !status) {
      return;
    }
    const show = text => {
      status.textContent = text;
    };
    input.value = localStorage.getItem('accessCode') || '';
    show(input.value ? 'Active on this device: download, search and lyrics limits are lifted.' : 'No code set.');
    button.addEventListener('click', async () => {
      const code = input.value.trim();
      if (!code) {
        localStorage.removeItem('accessCode');
        show('No code set.');
        return;
      }
      button.disabled = true;
      show('Checking…');
      try {
        const response = await fetch('/api/access', { headers: { 'X-SweetEscape-Access': code } });
        const data = await response.json();
        if (data.valid) {
          localStorage.setItem('accessCode', code);
          show('Active on this device: download, search and lyrics limits are lifted.');
        } else {
          show(response.status === 429 ? data.message : 'That code isn’t valid.');
        }
      } catch {
        show('Could not check the code. Try again when you are online.');
      } finally {
        button.disabled = false;
      }
    });
  }
  callArgs(...values) {
    return this.escapeHtml(JSON.stringify(values.map(value => value === null || value === undefined ? '' : String(value))));
  }
  safeUrl(url) {
    const text = url === null || url === undefined ? '' : String(url).trim();
    return /^(javascript|data|vbscript|file|blob):/i.test(text.replace(/[\u0000-\u0020\u007f]/g, '')) ? '#' : this.escapeHtml(text);
  }
  escapeHtml(text) {
    return (text === null || text === undefined ? '' : String(text)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }
  decodeHtmlEntities(text) {
    if (typeof text !== 'string' || text.indexOf('&') === -1) {
      return text;
    }
    let decoded = text;
    for (let pass = 0; pass < 4; pass++) {
      const next = decoded.replace(HTML_ENTITY_PATTERN, (match, entity) => {
        if (entity.charAt(0) === '#') {
          const isHex = entity.charAt(1) === 'x' || entity.charAt(1) === 'X';
          const code = parseInt(isHex ? entity.slice(2) : entity.slice(1), isHex ? 16 : 10);
          if (!Number.isFinite(code) || code <= 0 || code > 1114111 || code >= 55296 && code <= 57343) {
            return match;
          }
          return String.fromCodePoint(code);
        }
        const named = HTML_ENTITIES[entity] !== undefined ? HTML_ENTITIES[entity] : HTML_ENTITIES[entity.toLowerCase()];
        return named === undefined ? match : named;
      });
      if (next === decoded) {
        break;
      }
      decoded = next;
    }
    return decoded;
  }
  repairEncodedFields(target, fields) {
    let changed = false;
    if (!target) {
      return changed;
    }
    fields.forEach(field => {
      const value = target[field];
      if (typeof value !== 'string') {
        return;
      }
      const repaired = this.decodeHtmlEntities(value);
      if (repaired !== value) {
        target[field] = repaired;
        changed = true;
      }
    });
    return changed;
  }
  async repairEncodedStoredText() {
    const songFields = [ 'name', 'author', 'lyrics' ];
    let libraryChanged = false;
    this.songLibrary.forEach(song => {
      if (this.repairEncodedFields(song, songFields)) {
        libraryChanged = true;
      }
    });
    let playlistsChanged = false;
    this.playlists.forEach(playlist => {
      if (this.repairEncodedFields(playlist, [ 'name' ])) {
        playlistsChanged = true;
      }
      if (Array.isArray(playlist.songs)) {
        playlist.songs.forEach(song => {
          if (this.repairEncodedFields(song, songFields)) {
            playlistsChanged = true;
          }
        });
      }
    });
    let recentChanged = false;
    this.recentlyPlayedSongs.forEach(song => {
      if (this.repairEncodedFields(song, songFields)) {
        recentChanged = true;
      }
    });
    this.recentlyPlayedPlaylists.forEach(playlist => {
      if (this.repairEncodedFields(playlist, [ 'name' ])) {
        recentChanged = true;
      }
      if (Array.isArray(playlist.songs)) {
        playlist.songs.forEach(song => {
          if (this.repairEncodedFields(song, songFields)) {
            recentChanged = true;
          }
        });
      }
    });
    try {
      if (libraryChanged) {
        await this.saveSongLibrary();
      }
      if (playlistsChanged) {
        await this.savePlaylists();
      }
      if (recentChanged && this.db) {
        const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
        const store = transaction.objectStore('recentlyPlayed');
        store.put({
          type: 'songs',
          items: this.recentlyPlayedSongs
        });
        store.put({
          type: 'playlists',
          items: this.recentlyPlayedPlaylists
        });
      }
    } catch (error) {
      console.warn('Could not persist decoded text repairs:', error);
    }
  }
  _hasActiveLibraryFilter() {
    return !!this._libFilters && Object.values(this._libFilters).some(v => v !== null);
  }
  _buildFilterHint() {
    const hint = document.createElement('small');
    hint.style.cssText = 'color: var(--text-secondary); margin-top: 8px; display: block;';
    hint.textContent = 'A filter is on. If you are not seeing what you are looking for, please check your filter settings.';
    return hint;
  }
  filterLibrarySongs() {
    const searchTerm = this.elements.librarySearch.value.toLowerCase().trim();
    if (searchTerm === '') {
      this.renderLibraryView();
      this.hideYouTubeSearchSuggestion();
      return;
    }
    const videoId = this.extractYouTubeId(searchTerm);
    if (videoId) {
      this.showAddToLibrarySuggestion(searchTerm);
      this.renderSongLibrary(searchTerm);
      return;
    }
    this.renderSongLibrary(searchTerm);
    const songItems = this.elements.songLibrary.querySelectorAll('.song-item');
    const resultsFound = songItems.length > 0;
    if (!resultsFound && searchTerm !== '') {
      const instructionMessage = document.createElement('div');
      instructionMessage.classList.add('empty-library-message');
      instructionMessage.innerHTML = `\n\t            No songs found in your library matching "<strong>${this.escapeHtml(searchTerm)}</strong>"<br>\n\t            <small style="color: var(--text-secondary); margin-top: 8px; display: block;">Press Enter to search YouTube</small>\n\t        `;
      if (this._hasActiveLibraryFilter()) {
        instructionMessage.appendChild(this._buildFilterHint());
      }
      this.elements.songLibrary.innerHTML = '';
      this.elements.songLibrary.appendChild(instructionMessage);
      this.showYouTubeSearchSuggestion(searchTerm);
    } else {
      this.hideYouTubeSearchSuggestion();
    }
  }
  handleLibrarySearchInput() {
    this.replaceTargetSongId = null;
    this.resetLibrarySearchTimeout();
    const searchTerm = this.elements.librarySearch.value.trim();
    if (this.extractYouTubePlaylistId(searchTerm)) {
      this.showYouTubePlaylistSuggestion(searchTerm);
      this.elements.songLibrary.innerHTML = '<div class="empty-library-message">YouTube playlist link detected - press Enter to import it</div>';
      return;
    }
    const videoId = this.extractYouTubeId(searchTerm);
    if (videoId) {
      this.showAddToLibrarySuggestion(searchTerm);
      this.elements.songLibrary.innerHTML = '<div class="empty-library-message">YouTube URL detected - press Enter to add</div>';
      return;
    }
    this.debouncedFilterLibrary();
  }
  showAddToLibrarySuggestion(youtubeUrl) {
    const querySpan = this.elements.youtubeSearchSuggestion.querySelector('.search-query');
    querySpan.textContent = `Add this song to library`;
    this.elements.youtubeSearchSuggestion.style.display = 'block';
    this.elements.youtubeSearchSuggestion.onclick = null;
    this.elements.youtubeSearchSuggestion.onclick = () => {
      this.autofillFromUrl(youtubeUrl);
    };
  }
  autofillFromUrl(youtubeUrl) {
    this.openLibraryModal();
    this.elements.songUrlInput.value = youtubeUrl;
    this.handleUrlPaste();
    this.elements.librarySearch.value = '';
    this.hideYouTubeSearchSuggestion();
  }
  showYouTubeSearchSuggestion(searchTerm) {
    const querySpan = this.elements.youtubeSearchSuggestion.querySelector('.search-query');
    querySpan.textContent = `Search for "${searchTerm}" on YouTube`;
    this.elements.youtubeSearchSuggestion.style.display = 'block';
    this.elements.youtubeSearchSuggestion.onclick = null;
    this.elements.youtubeSearchSuggestion.onclick = () => {
      this.searchYouTube(searchTerm);
    };
  }
  hideYouTubeSearchSuggestion() {
    this.elements.youtubeSearchSuggestion.style.display = 'none';
  }
  searchYouTube(searchTerm) {
    this.elements.songNameInput.value = searchTerm;
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchTerm)}`;
    window.open(searchUrl, '_blank');
    this.openLibraryModal();
  }
  playFirstVisibleSong() {
    const visibleSongItems = Array.from(this.elements.songLibrary.querySelectorAll('.song-item')).filter(item => item.style.display !== 'none');
    if (visibleSongItems.length > 0) {
      const firstSongElement = visibleSongItems[0].querySelector('.song-name');
      const songId = firstSongElement.dataset.songId;
      if (songId) {
        this.playSong(parseInt(songId));
        this.elements.librarySearch?.blur();
      }
    }
  }
  _syncLibraryPlayingState() {
    const videoId = this.currentSong?.videoId;
    const playing = videoId ? this.songLibrary.find(s => s.videoId === videoId) : null;
    document.querySelectorAll('.playlist-shelf-tile.is-song, .lib-chip[data-song-id]').forEach(el => {
      el.classList.toggle('is-playing', !!playing && el.dataset.songId === String(playing.id));
    });
    const playlistId = this.currentPlaylist ? String(this.currentPlaylist.id) : '';
    document.querySelectorAll('.playlist-shelf-tile[data-playlist-id], .playlist-card[data-playlist-id], .lib-chip[data-playlist-id]').forEach(el => {
      el.classList.toggle('is-playing', el.dataset.playlistId === playlistId);
    });
  }
  _shuffleArray(arr) {
    let i = arr.length;
    while (i--) {
      const j = Math.random() * (i + 1) | 0;
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }
  toggleFavorite(songId) {
    const songIndex = this.songLibrary.findIndex(song => song.id === songId);
    if (songIndex === -1) {
      return;
    }
    const song = this.songLibrary[songIndex];
    const newFavoriteStatus = !song.favorite;
    song.favorite = newFavoriteStatus;
    this._syncSongRow(song);
    this.batchFavoriteUpdate(song, newFavoriteStatus);
  }
  syncFavoritesOnLoad() {
    return new Promise(resolve => {
      try {
        const favoriteSongs = this.songLibrary.filter(song => song.favorite);
        if (favoriteSongs.length === 0) {
          resolve();
          return;
        }
        let favoritesPlaylist = this.getFavoritesPlaylist();
        if (!favoritesPlaylist) {
          favoritesPlaylist = this.createFavoritesPlaylist();
        }
        const currentFavorites = favoriteSongs.map(song => ({
          name: song.name,
          videoId: song.videoId,
          entryId: Date.now() + Math.random()
        }));
        const needsUpdate = favoritesPlaylist.songs.length !== currentFavorites.length || !currentFavorites.every(fav => favoritesPlaylist.songs.some(existing => existing.videoId === fav.videoId));
        if (needsUpdate) {
          favoritesPlaylist.songs = currentFavorites;
          this.savePlaylists().then(resolve).catch(resolve);
        } else {
          resolve();
        }
      } catch (error) {
        console.error('Error in syncFavoritesOnLoad:', error);
        resolve();
      }
    });
  }
  batchFavoriteUpdate(song, isFavorited) {
    clearTimeout(this.favoriteUpdateTimeout);
    this.favoriteUpdateTimeout = setTimeout(() => {
      Promise.all([ this.saveSingleSong(song), this.updateFavoritesPlaylist(song, isFavorited) ]).catch(error => {
        console.error('Error updating favorite:', error);
        song.favorite = !isFavorited;
        this._syncSongRow(song);
      });
    }, 300);
  }
  updateFavoritesPlaylist(song, isFavorited) {
    return new Promise(resolve => {
      let favoritesPlaylist = this.getFavoritesPlaylist();
      if (!favoritesPlaylist && isFavorited) {
        favoritesPlaylist = this.createFavoritesPlaylist();
      }
      if (!favoritesPlaylist) {
        resolve();
        return;
      }
      const songExists = favoritesPlaylist.songs.some(s => s.videoId === song.videoId);
      let playlistChanged = false;
      if (isFavorited && !songExists) {
        favoritesPlaylist.songs.push({
          name: song.name,
          videoId: song.videoId,
          entryId: Date.now() + Math.random()
        });
        playlistChanged = true;
      } else if (!isFavorited && songExists) {
        const originalLength = favoritesPlaylist.songs.length;
        favoritesPlaylist.songs = favoritesPlaylist.songs.filter(s => s.videoId !== song.videoId);
        playlistChanged = originalLength !== favoritesPlaylist.songs.length;
      }
      if (playlistChanged) {
        this.savePlaylists().then(() => {
          if (this.currentPlaylist && this.currentPlaylist.id === favoritesPlaylist.id) {
            this.renderPlaylistSidebar();
          }
          this.renderPlaylists();
          resolve();
        }).catch(resolve);
      } else {
        resolve();
      }
    });
  }
  getFavoritesPlaylist() {
    return this.playlists.find(p => [ 'favorites', 'favourite', 'favourite songs', 'favorite songs' ].includes(p.name.toLowerCase()));
  }
  createFavoritesPlaylist() {
    const favoritesPlaylist = {
      id: Date.now(),
      name: 'Favorites',
      songs: []
    };
    this.playlists.push(favoritesPlaylist);
    return favoritesPlaylist;
  }
  validateYouTubeUrl() {
    const url = this.elements.songUrlInput.value.trim();
    const videoId = url ? this.extractYouTubeId(url) : null;
    this.removeYouTubeThumbnailPreview();
    this._syncEmbedWarning(videoId);
    if (videoId) {
      this.showYouTubeThumbnailPreview(videoId);
    }
  }
  _syncEmbedWarning(videoId) {
    const note = this.elements.songUrlEmbedWarning;
    if (!note || note.dataset.videoId === (videoId || '')) {
      return;
    }
    note.dataset.videoId = videoId || '';
    note.hidden = true;
    if (!videoId) {
      return;
    }
    this.checkVideoRestrictions(videoId).then(blocked => {
      if (note.dataset.videoId === videoId) {
        note.hidden = !blocked;
      }
    });
  }
  _confirmBlockedAdd(onConfirm) {
    const dialog = UI.modal({
      title: 'This song won’t play here',
      icon: 'fa-ban',
      size: 'sm',
      bodyClassName: 'ui-modal__body--stack'
    });
    dialog.body.append(UI.el('p', 'playlist-dialog-text', 'Its uploader only allows it to be played on YouTube itself, so the player here will skip straight past it. Look for another upload of the same song, like a lyric or audio video, or add it anyway.'));
    const addAnyway = UI.button('Add anyway', {
      onClick: () => {
        dialog.close();
        onConfirm();
      }
    });
    const cancel = UI.button('Find another upload', {
      variant: 'primary',
      onClick: dialog.close
    });
    dialog.addFooter(addAnyway, cancel);
    dialog.open();
    cancel.focus();
  }
  showYouTubeThumbnailPreview(videoId) {
    this.removeYouTubeThumbnailPreview();
    const previewContainer = document.createElement('div');
    previewContainer.id = 'thumbnailPreview';
    previewContainer.classList.add('thumbnail-preview');
    const thumbnail = document.createElement('img');
    thumbnail.src = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
    thumbnail.alt = 'Video thumbnail';
    const videoTitle = document.createElement('div');
    videoTitle.classList.add('video-title');
    videoTitle.textContent = 'Loading video title...';
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '&times;';
    closeButton.classList.add('thumbnail-close-btn');
    closeButton.onclick = this.removeYouTubeThumbnailPreview.bind(this);
    previewContainer.appendChild(thumbnail);
    previewContainer.appendChild(videoTitle);
    previewContainer.appendChild(closeButton);
    document.querySelector('.add-song-section').appendChild(previewContainer);
    this.fetchYouTubeTitle(videoId).then(title => {
      if (title) {
        videoTitle.textContent = title;
      }
    }).catch(error => {
      console.warn('Could not fetch YouTube title:', error);
      videoTitle.textContent = 'Could not load video title';
    });
  }
  removeYouTubeThumbnailPreview() {
    const existingPreview = document.getElementById('thumbnailPreview');
    if (existingPreview) {
      existingPreview.remove();
    }
  }
  checkVideoRestrictions(videoId) {
    let check = this._embedChecks.get(videoId);
    if (check) {
      return check;
    }
    check = fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`).then(response => response.status === 401 || response.status === 403, () => false).then(blocked => blocked || this._probeEmbed(videoId)).then(blocked => {
      if (blocked) {
        this._embedBlocked.add(videoId);
      }
      return blocked;
    });
    this._embedChecks.set(videoId, check);
    return check;
  }
  _probeEmbed(videoId) {
    if (typeof YT === 'undefined' || !YT.Player || this.dataSaverActive('offline')) {
      return Promise.resolve(false);
    }
    return new Promise(resolve => {
      const holder = document.createElement('div');
      const mount = document.createElement('div');
      holder.style.display = 'none';
      holder.appendChild(mount);
      document.body.appendChild(holder);
      let player = null;
      let settled = false;
      let timer = 0;
      const done = blocked => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timer);
        try {
          player?.destroy();
        } catch (error) {
          console.warn('Could not close the playback check player:', error);
        }
        holder.remove();
        resolve(blocked);
      };
      timer = setTimeout(() => done(false), 8e3);
      player = new YT.Player(mount, {
        host: AdvancedMusicPlayer.YOUTUBE_HOST,
        videoId: videoId,
        events: {
          onError: event => done(event.data === 101 || event.data === 150),
          onReady: () => {
            clearTimeout(timer);
            timer = setTimeout(() => done(false), 1e3);
          }
        }
      });
    });
  }
  parseVideoTitle(title) {
    if (!title) {
      return {
        author: '',
        songName: ''
      };
    }
    let cleanTitle = title.trim();
    const quotedPattern = /^(.+?)\s*[""](.+?)[""](.*)$/;
    const quotedMatch = cleanTitle.match(quotedPattern);
    if (quotedMatch) {
      const author = quotedMatch[1].trim();
      const songName = quotedMatch[2].trim();
      return {
        author: author,
        songName: songName
      };
    }
    const colonPattern = /^(.+?):\s*(.+)$/;
    const colonMatch = cleanTitle.match(colonPattern);
    if (colonMatch) {
      const author = colonMatch[1].trim();
      const songName = this.removeNoisePatterns(colonMatch[2].trim());
      return {
        author: author,
        songName: songName
      };
    }
    cleanTitle = this.removeNoisePatterns(cleanTitle);
    const hyphenMatch = cleanTitle.match(/^(.+?)\s*-\s*(.+)$/);
    if (hyphenMatch) {
      let author = hyphenMatch[1].trim();
      let songName = hyphenMatch[2].trim();
      const ftResult = this.extractFeaturedArtists(songName);
      if (ftResult.featured) {
        songName = ftResult.cleanName;
        author = `${author} ${ftResult.featured}`;
      }
      return {
        author: author,
        songName: songName
      };
    }
    const byMatch = cleanTitle.match(/^(.+?)\s+by\s+(.+)$/i);
    if (byMatch) {
      let songName = byMatch[1].trim();
      let author = byMatch[2].trim();
      const ftResult = this.extractFeaturedArtists(author);
      if (ftResult.featured) {
        author = `${ftResult.cleanName} ${ftResult.featured}`;
      }
      return {
        author: author,
        songName: songName
      };
    }
    const allCapsMatch = cleanTitle.match(/^([A-Z][A-Z\s&]+[A-Z])\s+(.+)$/);
    if (allCapsMatch && allCapsMatch[1].length < 50) {
      let author = allCapsMatch[1].trim();
      let songName = allCapsMatch[2].trim();
      const ftResult = this.extractFeaturedArtists(songName);
      if (ftResult.featured) {
        songName = ftResult.cleanName;
        author = `${author} ${ftResult.featured}`;
      }
      return {
        author: author,
        songName: songName
      };
    }
    return {
      author: '',
      songName: cleanTitle
    };
  }
  removeNoisePatterns(text) {
    const patterns = [ /\(official\s+music\s+video\)/gi, /\[official\s+music\s+video\]/gi, /\(official\s+video\)/gi, /\[official\s+video\]/gi, /\(official\s+audio\)/gi, /\[official\s+audio\]/gi, /\(official\s+lyric\s+video\)/gi, /\[official\s+lyric\s+video\]/gi, /\(official\s+lyrics\s+video\)/gi, /\[official\s+lyrics\s+video\]/gi, /\(official\s+visualizer\)/gi, /\[official\s+visualizer\]/gi, /\(official\s+mv\)/gi, /\[official\s+mv\]/gi, /\(music\s+video\)/gi, /\[music\s+video\]/gi, /\(lyric\s+video\)/gi, /\[lyric\s+video\]/gi, /\(lyrics\s+video\)/gi, /\[lyrics\s+video\]/gi, /\(official\)/gi, /\[official\]/gi, /\(lyrics\)/gi, /\[lyrics\]/gi, /\(video\)/gi, /\[video\]/gi, /\(audio\)/gi, /\[audio\]/gi, /\(mv\)/gi, /\[mv\]/gi, /\s+official\s+music\s+video$/gi, /\s+official\s+video$/gi, /\s+official\s+audio$/gi, /\s+music\s+video$/gi, /\s+lyric\s+video$/gi, /\s+lyrics\s+video$/gi, /\s+official\s+visualizer$/gi, /\s+visualizer$/gi, /\s+official\s+mv$/gi, /\s+official$/gi, /\s+video$/gi, /\s+audio$/gi, /\s+lyrics$/gi, /\(4k\)/gi, /\[4k\]/gi, /\(8k\)/gi, /\[8k\]/gi, /\(hd\)/gi, /\[hd\]/gi, /\(uhd\)/gi, /\[uhd\]/gi, /\s+4k$/gi, /\s+8k$/gi, /\s+hd$/gi, /\(remastered\)/gi, /\[remastered\]/gi, /\(remaster\)/gi, /\[remaster\]/gi, /\(remix\)/gi, /\[remix\]/gi, /\s+remastered$/gi, /\(live\s+performance\)/gi, /\[live\s+performance\]/gi, /\(live\)/gi, /\[live\]/gi, /\s+live$/gi, /\(explicit\)/gi, /\[explicit\]/gi, /\(\s*\)/g, /\[\s*\]/g ];
    let cleaned = text;
    patterns.forEach(pattern => {
      cleaned = cleaned.replace(pattern, '');
    });
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    return cleaned;
  }
  extractFeaturedArtists(text) {
    const patterns = [ {
      regex: /\s+(ft\.?|feat\.?|featuring)\s+(.+)$/i,
      captureGroup: 2
    }, {
      regex: /\s+with\s+(.+)$/i,
      captureGroup: 1
    }, {
      regex: /\s+(&|x)\s+([A-Z].+)$/i,
      captureGroup: 2
    } ];
    for (const pattern of patterns) {
      const match = text.match(pattern.regex);
      if (match) {
        const cleanName = text.replace(pattern.regex, '').trim();
        const featuredArtists = match[pattern.captureGroup].trim();
        return {
          cleanName: cleanName,
          featured: `ft. ${featuredArtists}`
        };
      }
    }
    return {
      cleanName: text,
      featured: null
    };
  }
  handleAutofill() {
    const songUrl = this.elements.songUrlInput.value.trim();
    if (!songUrl) {
      return;
    }
    const videoId = this.extractYouTubeId(songUrl);
    if (!videoId) {
      return;
    }
    Promise.all([ this.fetchYouTubeTitle(videoId), this.fetchYouTubeChannel(videoId) ]).then(([title, channelName]) => {
      if (title) {
        const previousName = this.elements.songNameInput.value;
        const previousAuthor = this.elements.songAuthorInput.value;
        const {author: author, songName: songName} = this.parseVideoTitle(title);
        this.elements.songNameInput.value = songName;
        this.elements.songAuthorInput.value = author || channelName;
        this.autofillUndoValues = {
          name: previousName,
          author: previousAuthor
        };
        if (this.elements.autofillUndoBtn) {
          this.elements.autofillUndoBtn.style.display = 'inline-flex';
        }
      }
    }).catch(error => {
      console.error('Error fetching video title for autofill:', error);
      alert('Could not fetch video information for autofill');
    });
  }
  undoAutofill() {
    if (!this.autofillUndoValues) {
      return;
    }
    this.elements.songNameInput.value = this.autofillUndoValues.name;
    this.elements.songAuthorInput.value = this.autofillUndoValues.author;
    this.autofillUndoValues = null;
    if (this.elements.autofillUndoBtn) {
      this.elements.autofillUndoBtn.style.display = 'none';
    }
  }
  showGhostPreview(event) {
    const songUrl = this.elements.songUrlInput.value.trim();
    if (!songUrl) {
      this.removeGhostPreview();
      return;
    }
    const videoId = this.extractYouTubeId(songUrl);
    if (!videoId) {
      this.removeGhostPreview();
      return;
    }
    if (this.ghostPreviewAbortController) {
      this.ghostPreviewAbortController.abort();
    }
    this.ghostPreviewAbortController = new AbortController();
    const requestId = Date.now();
    this.currentGhostRequestId = requestId;
    Promise.all([ this.fetchYouTubeTitle(videoId), this.fetchYouTubeChannel(videoId) ]).then(([title, channelName]) => {
      if (this.currentGhostRequestId !== requestId) {
        return;
      }
      if (!this.isAutofillButtonHovered) {
        return;
      }
      if (title) {
        const {author: author, songName: songName} = this.parseVideoTitle(title);
        const finalAuthor = author || channelName;
        this.createGhostPreview(songName, finalAuthor);
      }
    }).catch(error => {
      if (error.name === 'AbortError') {
        return;
      }
      console.warn('Could not fetch title for ghost preview:', error);
    });
  }
  createGhostPreview(songName, author) {
    this.removeGhostPreview();
    const nameInput = this.elements.songNameInput;
    const authorInput = this.elements.songAuthorInput;
    const container = document.createElement('div');
    container.id = 'ghost-preview-container';
    if (songName && songName !== nameInput.value) {
      const nameGhost = this.createGhostElement(songName, nameInput, 'nameGhost');
      container.appendChild(nameGhost);
    }
    if (author && author !== authorInput.value) {
      const authorGhost = this.createGhostElement(author, authorInput, 'authorGhost');
      container.appendChild(authorGhost);
    }
    if (container.children.length > 0) {
      document.body.appendChild(container);
      this.setupGhostEventListeners();
      requestAnimationFrame(() => {
        container.classList.add('visible');
      });
    }
  }
  createGhostElement(text, inputEl, id) {
    const ghost = document.createElement('div');
    ghost.classList.add('ghost-preview');
    ghost.textContent = text;
    ghost.id = id;
    this.positionGhost(ghost, inputEl);
    return ghost;
  }
  positionGhost(ghost, inputEl) {
    const rect = inputEl.getBoundingClientRect();
    ghost.style.left = rect.left + window.scrollX + 'px';
    ghost.style.top = rect.top + window.scrollY + 'px';
    ghost.style.width = rect.width + 'px';
    ghost.style.height = rect.height + 'px';
  }
  setupGhostEventListeners() {
    this.cleanupGhostEventListeners();
    let ticking = false;
    this.ghostScrollHandler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.updateGhostPositions();
          ticking = false;
        });
        ticking = true;
      }
    };
    this.ghostResizeHandler = () => {
      this.updateGhostPositions();
    };
    window.addEventListener('scroll', this.ghostScrollHandler, {
      passive: true
    });
    window.addEventListener('resize', this.ghostResizeHandler, {
      passive: true
    });
    this.ghostInteractionHandler = () => {
      this.removeGhostPreview();
    };
    document.addEventListener('click', this.ghostInteractionHandler, {
      once: true
    });
    document.addEventListener('keydown', this.ghostInteractionHandler, {
      once: true
    });
  }
  cleanupGhostEventListeners() {
    if (this.ghostScrollHandler) {
      window.removeEventListener('scroll', this.ghostScrollHandler);
    }
    if (this.ghostResizeHandler) {
      window.removeEventListener('resize', this.ghostResizeHandler);
    }
    if (this.ghostInteractionHandler) {
      document.removeEventListener('click', this.ghostInteractionHandler);
      document.removeEventListener('keydown', this.ghostInteractionHandler);
    }
  }
  updateGhostPositions() {
    const container = document.getElementById('ghost-preview-container');
    if (!container) {
      return;
    }
    const nameGhost = document.getElementById('nameGhost');
    const authorGhost = document.getElementById('authorGhost');
    if (nameGhost) {
      this.positionGhost(nameGhost, this.elements.songNameInput);
    }
    if (authorGhost) {
      this.positionGhost(authorGhost, this.elements.songAuthorInput);
    }
  }
  removeGhostPreview() {
    const container = document.getElementById('ghost-preview-container');
    if (container) {
      container.classList.remove('visible');
      setTimeout(() => {
        if (container.parentNode) {
          container.remove();
        }
      }, 200);
    }
    this.cleanupGhostEventListeners();
    if (this.ghostPreviewAbortController) {
      this.ghostPreviewAbortController.abort();
      this.ghostPreviewAbortController = null;
    }
    this.currentGhostRequestId = null;
  }
  openSongEditModal(songId) {
    const song = this.songLibrary.find(s => s.id === songId);
    if (!song) {
      return;
    }
    let pendingLocalHandle = null;
    let pendingClearHandle = false;
    const modal = document.createElement('div');
    modal.className = 'modal ui-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `\n\t        <div class="modal-content song-edit-modal-content ui-modal ui-modal--md">\n\t            <div class="song-edit-modal-header ui-modal__header">\n\t                <h3 class="ui-modal__title"><i class="fas fa-pen"></i> Edit Song Details</h3>\n\t                <span class="close-btn song-edit-close-btn ui-modal__close" role="button" title="Close"><i class="fas fa-times"></i></span>\n\t            </div>\n\t            <form class="song-edit-form ui-modal__body ui-modal__body--stack">\n\t                <div class="song-edit-form-grid">\n\t                    <label class="song-edit-form-label">Song Name:</label>\n\t                    <input class="song-edit-form-input" data-field="name" type="text" required>\n\t\n\t                    <label class="song-edit-form-label">Author:</label>\n\t                    <input class="song-edit-form-input" data-field="author" type="text" placeholder="Author name (optional)">\n\t\n\t                    <label class="song-edit-form-label">YouTube URL:</label>\n\t                    <div class="song-edit-url-wrapper">\n\t                        <input class="song-edit-form-input" data-field="url" type="text" required>\n\t                        <button type="button" class="song-edit-regenerate-btn" data-field="regenerateBtn" title="Find a different video for this song"><i class="fas fa-arrows-rotate"></i></button>\n\t                        <button type="button" class="song-edit-share-btn" data-field="shareBtn" title="Copy share link"><i class="fas fa-share-nodes"></i></button>\n\t                    </div>\n\t\n\t                    <label class="song-edit-form-label">Local file:</label>\n\t                    <div class="song-edit-local-file-wrapper">\n\t                        <button type="button" class="song-edit-local-file-btn" data-field="localFileBtn"></button>\n\t                        <button type="button" class="song-edit-unlink-btn" data-field="unlinkBtn" title="Remove local file">&#x2715;</button>\n\t                    </div>\n\t                </div>\n\t\n\t                <div class="song-edit-thumbnail-container">\n\t                    <img class="song-edit-thumbnail" data-field="thumbnail" alt="Video thumbnail">\n\t                </div>\n\t\n\t                <div class="song-edit-lyrics-container">\n\t                    <label class="song-edit-lyrics-label">Lyrics (Format: "Lyric line [MM:SS]" - one per line):</label>\n\t                    <textarea class="song-edit-lyrics-input" data-field="lyrics"\n\t                        placeholder="Enter lyrics with timestamps like:&#10;This is the end [0:33]&#10;Hold your breath and count to ten [0:38]"></textarea>\n\t                </div>\n\t\n\t                <button type="submit" class="song-edit-save-btn ui-btn ui-btn--primary ui-btn--block"><i class="fas fa-floppy-disk"></i> Save Changes</button>\n\t            </form>\n\t        </div>\n\t    `;
    const nameInput = modal.querySelector('[data-field="name"]');
    const authorInput = modal.querySelector('[data-field="author"]');
    const urlInput = modal.querySelector('[data-field="url"]');
    const localFileBtn = modal.querySelector('[data-field="localFileBtn"]');
    const unlinkBtn = modal.querySelector('[data-field="unlinkBtn"]');
    const thumbnail = modal.querySelector('[data-field="thumbnail"]');
    const lyricsInput = modal.querySelector('[data-field="lyrics"]');
    const form = modal.querySelector('.song-edit-form');
    const closeBtn = modal.querySelector('.song-edit-close-btn');
    const regenerateBtn = modal.querySelector('[data-field="regenerateBtn"]');
    const shareBtn = modal.querySelector('[data-field="shareBtn"]');
    nameInput.value = song.name;
    authorInput.value = song.author || '';
    urlInput.value = `https://www.youtube.com/watch?v=${song.videoId}`;
    lyricsInput.value = song.lyrics || '';
    thumbnail.src = `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`;
    localFileBtn.textContent = song.localFileName ? `📁 ${song.localFileName}` : 'Link local file';
    if (song.localFileName) {
      unlinkBtn.classList.add('active');
    }
    closeBtn.onclick = () => modal.remove();
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    urlInput.addEventListener('input', () => {
      const videoId = this.extractYouTubeId(urlInput.value);
      thumbnail.style.display = videoId ? '' : 'none';
      if (videoId) {
        thumbnail.src = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
      }
    });
    localFileBtn.addEventListener('click', async () => {
      if (!window.showOpenFilePicker) {
        this.showNotification('Local file linking requires Chrome or Edge.', 'error');
        return;
      }
      try {
        const [handle] = await window.showOpenFilePicker({
          types: [ {
            description: 'Audio files',
            accept: {
              'audio/*': [ '.mp3', '.flac', '.wav', '.m4a', '.ogg', '.aac' ]
            }
          } ]
        });
        pendingLocalHandle = handle;
        pendingClearHandle = false;
        localFileBtn.textContent = `📁 ${handle.name}`;
        unlinkBtn.classList.add('active');
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.warn('File picker error:', error);
        }
      }
    });
    shareBtn.addEventListener('click', async () => {
      const videoId = this.extractYouTubeId(urlInput.value) || song.videoId;
      if (!videoId) {
        this.showNotification('No video linked to this song yet.', 'error');
        return;
      }
      try {
        await navigator.clipboard.writeText(`${location.origin}/song/${videoId}`);
        this.showNotification('Share link copied to clipboard!', 'success');
      } catch {
        this.showNotification('Could not copy the share link.', 'error');
      }
    });
    regenerateBtn.addEventListener('click', () => {
      const searchName = nameInput.value.trim();
      if (!searchName) {
        this.showNotification('Enter a song name before searching for a replacement.', 'error');
        return;
      }
      modal.remove();
      this.startSongVideoReplacement(song.id, searchName, authorInput.value.trim());
    });
    unlinkBtn.addEventListener('click', () => {
      pendingLocalHandle = null;
      pendingClearHandle = true;
      localFileBtn.textContent = 'Link local file';
      unlinkBtn.classList.remove('active');
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const newName = nameInput.value.trim();
      const newAuthor = authorInput.value.trim();
      const newUrl = urlInput.value.trim();
      const newVideoId = this.extractYouTubeId(newUrl);
      const newLyrics = lyricsInput.value.trim();
      if (!newName) {
        this.showNotification('Please enter a song name.', 'error');
        return;
      }
      if (!newVideoId) {
        this.showNotification('Please enter a valid YouTube URL.', 'error');
        return;
      }
      let handleArg = undefined, handleNameArg = undefined;
      if (pendingClearHandle) {
        handleArg = null;
        handleNameArg = null;
      } else if (pendingLocalHandle) {
        handleArg = pendingLocalHandle;
        handleNameArg = pendingLocalHandle.name;
      }
      this.updateSongDetails(song.id, newName, newAuthor, newVideoId, newLyrics, handleArg, handleNameArg).then(() => {
        modal.remove();
        const songItem = document.querySelector(`.song-name[data-song-id="${song.id}"]`)?.closest('.song-item');
        if (songItem) {
          const nameSpan = songItem.querySelector('.song-name');
          if (nameSpan) {
            nameSpan.childNodes[0].textContent = newName;
            let authorEl = nameSpan.querySelector('.song-author');
            if (newAuthor) {
              if (!authorEl) {
                authorEl = document.createElement('small');
                authorEl.className = 'song-author';
                nameSpan.appendChild(authorEl);
              }
              authorEl.textContent = `by ${newAuthor}`;
            } else {
              authorEl?.remove();
            }
          }
          this._syncSongRow(this.songLibrary.find(s => s.id === song.id) || song);
          if (newVideoId !== song.videoId) {
            document.querySelectorAll(`:is(.playlist-shelf-tile, .lib-chip)[data-song-id="${song.id}"] img`).forEach(img => {
              img.src = `https://i.ytimg.com/vi/${newVideoId}/mqdefault.jpg`;
            });
          }
        }
        this.showNotification('Song updated.', 'success');
      }).catch(err => {
        console.error('Error updating song details:', err);
        this.showNotification('Failed to update song details.', 'error');
      });
    });
    document.body.appendChild(modal);
  }
  updateSongDetails(songId, newName, newAuthor, newVideoId, newLyrics = '', localFileHandle = undefined, localFileName = undefined) {
    return new Promise((resolve, reject) => {
      try {
        const songIndex = this.songLibrary.findIndex(song => song.id === songId);
        if (songIndex === -1) {
          reject(new Error('Song not found'));
          return;
        }
        this.songLibrary[songIndex].name = newName;
        this.songLibrary[songIndex].author = newAuthor;
        this.songLibrary[songIndex].videoId = newVideoId;
        this.songLibrary[songIndex].lyrics = newLyrics;
        if (localFileHandle !== undefined) {
          this.songLibrary[songIndex].localFileHandle = localFileHandle;
          this.songLibrary[songIndex].localFileName = localFileName ?? null;
        }
        this.playlists.forEach(playlist => {
          const idx = playlist.songs.findIndex(s => s.id === songId);
          if (idx !== -1) {
            playlist.songs[idx].name = newName;
            playlist.songs[idx].author = newAuthor;
            playlist.songs[idx].videoId = newVideoId;
            playlist.songs[idx].lyrics = newLyrics;
          }
        });
        this.saveSingleSong(this.songLibrary[songIndex]).then(() => this.savePlaylists()).then(() => {
          if (this.currentPlaylist && this.currentPlaylist.songs[this.currentSongIndex]?.id === songId) {
            if (this.elements.currentSongName) {
              this.elements.currentSongName.textContent = newName;
            }
            if (document.getElementById('lyrics').classList.contains('active')) {
              this.renderLyricsTab();
            }
          }
          if (this.isSidebarVisible && this.currentPlaylist) {
            this.renderCurrentPlaylistInSidebar();
          }
          resolve();
        }).catch(error => {
          console.error('Error saving updated song details:', error);
          reject(error);
        });
      } catch (error) {
        console.error('Exception in updateSongDetails:', error);
        reject(error);
      }
    });
  }
  extractYouTubeId(url) {
    if (!url) {
      return null;
    }
    const urlPattern = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const urlMatch = url.match(urlPattern);
    if (urlMatch) {
      return urlMatch[1];
    }
    if (/^[a-zA-Z0-9_-]{11}$/.test(url) && /[0-9_-]/.test(url)) {
      return url;
    }
    return null;
  }
  fetchYouTubeTitle(videoId) {
    return new Promise((resolve, reject) => {
      const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
      fetch(url).then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch video info');
        }
        return response.json();
      }).then(data => {
        resolve(this.decodeHtmlEntities(data.title));
      }).catch(error => {
        console.error('Error fetching YouTube title:', error);
        reject(error);
      });
    });
  }
  stripYouTubeTopicSuffix(channelName) {
    if (!channelName) {
      return channelName;
    }
    return channelName.replace(/\s*-\s*Topic\s*$/i, '').replace(/^Topic\s*-\s*/i, '').replace(/^\[Topic\]\s*/i, '').replace(/\s*\[Topic\]$/i, '').replace(/^\(Topic\)\s*/i, '').replace(/\s*\(Topic\)$/i, '').replace(/^Topic\s+/i, '').replace(/\s+Topic$/i, '').replace(/\s*\|\s*Topic\s*$/i, '').replace(/^Topic\s*\|\s*/i, '').replace(/\s*\.\s*Topic\s*$/i, '').replace(/^Topic\s*\.\s*/i, '').replace(/\s*:\s*Topic\s*$/i, '').replace(/^Topic\s*:\s*/i, '').trim();
  }
  fetchYouTubeChannel(videoId) {
    return new Promise((resolve, reject) => {
      const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
      fetch(url).then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch video info');
        }
        return response.json();
      }).then(data => {
        resolve(this.stripYouTubeTopicSuffix(this.decodeHtmlEntities(data.author_name)));
      }).catch(error => {
        console.error('Error fetching YouTube channel:', error);
        reject(error);
      });
    });
  }
  handleUrlPaste() {
    const songUrl = this.elements.songUrlInput.value.trim();
    this._syncPlaylistLinkHint(songUrl);
    const songName = this.elements.songNameInput.value.trim();
    if (songUrl) {
      const videoId = this.extractYouTubeId(songUrl);
      if (videoId) {
        this.showYouTubeThumbnailPreview(videoId);
        this.elements.autofillBtn.disabled = false;
        if (!songName) {
          this.fetchYouTubeTitle(videoId).then(title => {
            if (title && !this.elements.songNameInput.value.trim()) {
              this.elements.songNameInput.value = title;
            }
          }).catch(error => {
            console.warn('Could not fetch YouTube title:', error);
          });
        }
      } else {
        this.removeYouTubeThumbnailPreview();
        this.elements.autofillBtn.disabled = true;
      }
    } else {
      this.removeYouTubeThumbnailPreview();
      this.elements.autofillBtn.disabled = true;
    }
  }
  openLibraryModal() {
    this.elements.libraryModificationModal.style.display = 'flex';
  }
  closeLibraryModal() {
    this.elements.libraryModificationModal.style.display = 'none';
    this.removeGhostPreview();
    this.autofillUndoValues = null;
    if (this.elements.autofillUndoBtn) {
      this.elements.autofillUndoBtn.style.display = 'none';
    }
    if (typeof this.onLibraryModalCloseCallback === 'function') {
      const callback = this.onLibraryModalCloseCallback;
      this.onLibraryModalCloseCallback = null;
      callback();
    }
  }
  initLibraryFilter() {
    this._libFilters = {
      favorite: null,
      lyrics: null,
      downloaded: null,
      language: null
    };
    const btn = document.getElementById('libFilterBtn');
    const panel = document.getElementById('libFilterPanel');
    if (!btn || !panel) {
      return;
    }
    let _hideTimer = null;
    const showPanel = () => {
      clearTimeout(_hideTimer);
      panel.classList.add('open');
    };
    const hidePanel = () => {
      clearTimeout(_hideTimer);
      _hideTimer = setTimeout(() => panel.classList.remove('open'), 300);
    };
    btn.addEventListener('mouseenter', showPanel);
    btn.addEventListener('mouseleave', hidePanel);
    panel.addEventListener('mouseenter', showPanel);
    panel.addEventListener('mouseleave', hidePanel);
    const langBtn = document.getElementById('libFilterLangBtn');
    const langList = document.getElementById('libFilterLangList');
    panel.addEventListener('click', e => {
      if (langBtn && e.target.closest('#libFilterLangBtn')) {
        const opening = langList.hidden;
        if (opening) {
          this._renderLanguageFilterList(langList);
        }
        langList.hidden = !opening;
        langBtn.setAttribute('aria-expanded', String(opening));
        return;
      }
      const langChip = e.target.closest('.lib-filter-lang-list button');
      if (langChip) {
        const code = langChip.dataset.lang || null;
        this._libFilters.language = code;
        langBtn.firstElementChild.textContent = code ? langChip.firstChild.textContent : 'Any';
        langBtn.classList.toggle('active', !!code);
        langList.hidden = true;
        langBtn.setAttribute('aria-expanded', 'false');
        btn.classList.toggle('is-active', Object.values(this._libFilters).some(v => v !== null));
        this._applyLibraryFiltersAndRender();
        return;
      }
      const toggleBtn = e.target.closest('.lib-filter-toggle button');
      if (!toggleBtn) {
        return;
      }
      const group = toggleBtn.closest('.lib-filter-toggle');
      const filter = group.dataset.filter;
      const raw = toggleBtn.dataset.val;
      const val = raw === 'null' ? null : raw === 'true';
      group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      toggleBtn.classList.add('active');
      this._libFilters[filter] = val;
      const anyActive = Object.values(this._libFilters).some(v => v !== null);
      btn.classList.toggle('is-active', anyActive);
      this._applyLibraryFiltersAndRender();
    });
  }
  _applyFilters(songs) {
    const f = this._libFilters;
    return songs.filter(song => {
      if (f.favorite !== null && !!song.favorite !== f.favorite) {
        return false;
      }
      if (f.lyrics !== null && !!song.lyrics?.trim() !== f.lyrics) {
        return false;
      }
      if (f.downloaded !== null && !!song.localFileHandle !== f.downloaded) {
        return false;
      }
      if (f.language && this._detectSongLanguage(song) !== f.language) {
        return false;
      }
      return true;
    });
  }
  _renderLanguageFilterList(list) {
    const counts = new Map();
    this.songLibrary.forEach(song => {
      const code = this._detectSongLanguage(song);
      counts.set(code, (counts.get(code) || 0) + 1);
    });
    let names = null;
    try {
      names = new Intl.DisplayNames([ 'en' ], {
        type: 'language'
      });
    } catch (e) {}
    const current = this._libFilters.language || '';
    const chip = (code, label, title, count) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = code;
      b.title = title;
      b.setAttribute('aria-label', title);
      b.classList.toggle('active', code === current);
      b.textContent = label;
      if (count !== undefined) {
        const small = document.createElement('small');
        small.textContent = count;
        b.appendChild(small);
      }
      return b;
    };
    const frag = document.createDocumentFragment();
    frag.appendChild(chip('', 'Any', 'Any language'));
    [ ...counts ].sort((a, b) => b[1] - a[1]).forEach(([code, count]) => {
      let name = code === 'xx' ? 'Unknown' : code.toUpperCase();
      try {
        name = code === 'xx' ? name : names?.of(code) || name;
      } catch (e) {}
      frag.appendChild(chip(code, code === 'xx' ? '?' : code.toUpperCase(), `${name} · ${count} song${count === 1 ? '' : 's'}`, count));
    });
    list.replaceChildren(frag);
  }
  _detectSongLanguage(song) {
    const cache = this._songLangCache || (this._songLangCache = new Map());
    const id = `${song.name}\n${song.author || ''}`;
    let code = cache.get(id);
    if (code === undefined) {
      code = this._detectTextLanguage(song.name);
      if (code === 'xx' || code === 'en') {
        const byAuthor = this._detectTextLanguage(song.author || '');
        if (code === 'xx' || /^(ru|uk|be|kk|sr|ko|ja|zh|ar|he|th|hi|el)$/.test(byAuthor)) {
          code = byAuthor;
        }
      }
      if (cache.size > 20000) {
        cache.clear();
      }
      cache.set(id, code);
    }
    return code;
  }
  _detectTextLanguage(text) {
    const lower = String(text).toLowerCase();
    const stripped = lower.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ');
    const s = /\p{L}/u.test(stripped) ? stripped : lower;
    const n = re => (s.match(re) || []).length;
    const han = n(/[\u4e00-\u9fff]/g);
    const kana = n(/[\u3040-\u30ff]/g);
    const scores = {
      ko: n(/[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/g),
      ja: kana ? kana + han : 0,
      zh: kana ? 0 : han,
      cyr: n(/[\u0400-\u04ff]/g),
      ar: n(/[\u0600-\u06ff]/g),
      he: n(/[\u0590-\u05ff]/g),
      th: n(/[\u0e00-\u0e7f]/g),
      hi: n(/[\u0900-\u097f]/g),
      el: n(/[\u0370-\u03ff]/g)
    };
    const latin = n(/[a-z\u00c0-\u024f\u1e00-\u1eff]/g);
    let best = 'xx';
    let top = 0;
    for (const k in scores) {
      if (scores[k] > top) {
        top = scores[k];
        best = k;
      }
    }
    if (top < 2 && top < latin) {
      best = 'latin';
    }
    if (best === 'cyr') {
      return /ў/.test(s) ? 'be' : /[әғқңөұүһ]/.test(s) ? 'kk' : /[ђћџљњ]/.test(s) ? 'sr' : /[іїєґ]/.test(s) ? 'uk' : 'ru';
    }
    if (best !== 'latin') {
      return best;
    }
    const marks = [ [ 'vi', /[ơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/ ], [ 'ro', /[ășț]/ ], [ 'tr', /[ğış]/ ], [ 'pl', /[ąęłśźżń]/ ], [ 'cs', /[ěřů]/ ], [ 'hu', /[őű]/ ], [ 'de', /[ßäöü]/ ], [ 'sv', /å/ ], [ 'es', /[ñ¿¡]/ ], [ 'pt', /[ãõ]/ ], [ 'it', /[ìò]/ ], [ 'fr', /[œçèêëàâîïûù]/ ], [ 'es', /[áéíóú]/ ] ];
    const marked = marks.find(([, re]) => re.test(s));
    if (marked) {
      return marked[0];
    }
    if (!this._langStopwords) {
      const lists = {
        en: 'the you your my me i love and of in on to it is we baby don know never just what this all',
        es: 'el los las corazon quiero eres pero cuando noche soy muy hasta donde contigo amigo',
        fr: 'le les je et est une mon moi toi avec dans pour qui ne suis tout sur des au oui',
        de: 'der das und ich nicht du ist mein dein liebe ein eine mit auf nur wir dich mich dir nacht',
        it: 'che sono mio mia della nel cuore sei questo ancora amore',
        pt: 'eu voce meu minha com nao sem uma saudade coracao vai',
        id: 'aku kamu dan yang cinta tak ini itu dia untuk dari'
      };
      this._langStopwords = Object.entries(lists).map(([code, words]) => [ code, new Set(words.split(' ')) ]);
    }
    const words = s.match(/[a-z]+/g) || [];
    let lang = 'en';
    let hits = 0;
    this._langStopwords.forEach(([code, set]) => {
      const count = words.reduce((sum, w) => sum + (set.has(w) ? 1 : 0), 0);
      if (count > hits) {
        hits = count;
        lang = code;
      }
    });
    return lang;
  }
  _applyLibraryFiltersAndRender() {
    const searchTerm = this.elements.librarySearch?.value.toLowerCase().trim() || '';
    if (searchTerm === '') {
      this.renderLibraryView();
    } else {
      this.renderSongLibrary(searchTerm);
    }
  }
  resetLibrarySearchTimeout() {
    clearTimeout(this.librarySearchTimeout);
    this.librarySearchTimeout = setTimeout(() => {
      if (this.elements.librarySearch) {
        this.elements.librarySearch.blur();
      }
    }, 6e4);
  }
  _setupSongItemDragDrop() {
    const AUDIO_EXTS = new Set([ '.mp3', '.flac', '.wav', '.m4a', '.ogg', '.aac', '.opus', '.weba' ]);
    const container = this.elements.songLibrary;
    let activeItem = null;
    const getAudioFile = dt => {
      const files = [ ...dt.files || [] ];
      return files.find(f => {
        const ext = '.' + f.name.split('.').pop().toLowerCase();
        return AUDIO_EXTS.has(ext);
      }) || null;
    };
    const getSongItem = el => el?.closest?.('.song-item') || null;
    const highlight = (item, on) => {
      if (!item) {
        return;
      }
      item.classList.toggle('drag-audio-over', on);
    };
    container.addEventListener('dragenter', e => {
      const file = [ ...e.dataTransfer?.items || [] ].find(i => i.kind === 'file');
      if (!file) {
        return;
      }
      const item = getSongItem(e.target);
      if (!item) {
        return;
      }
      e.preventDefault();
      if (activeItem && activeItem !== item) {
        highlight(activeItem, false);
      }
      activeItem = item;
      highlight(item, true);
    }, false);
    container.addEventListener('dragover', e => {
      const item = getSongItem(e.target);
      if (!item) {
        return;
      }
      e.preventDefault();
      e.dataTransfer.dropEffect = 'link';
    }, false);
    container.addEventListener('dragleave', e => {
      const item = getSongItem(e.target);
      if (!item || item.contains(e.relatedTarget)) {
        return;
      }
      highlight(item, false);
      if (activeItem === item) {
        activeItem = null;
      }
    }, false);
    container.addEventListener('drop', async e => {
      const item = getSongItem(e.target);
      if (!item) {
        return;
      }
      e.preventDefault();
      highlight(item, false);
      activeItem = null;
      const audioFile = getAudioFile(e.dataTransfer);
      if (!audioFile) {
        this.showNotification('Drop an audio file (.mp3, .flac, .wav…)', 'error');
        return;
      }
      if (!window.showOpenFilePicker) {
        this.showNotification('File linked for this session only (Chrome/Edge needed for persistent link).', 'info');
      }
      const songId = parseInt(item.querySelector('[data-song-id]')?.dataset.songId);
      const song = this.songLibrary.find(s => s.id === songId);
      if (!song) {
        return;
      }
      item.classList.add('drag-audio-linking');
      const right = item.querySelector('.song-item-right');
      let toast = right?.querySelector('.drag-link-toast');
      if (!toast && right) {
        toast = document.createElement('span');
        toast.className = 'drag-link-toast';
        toast.textContent = '⏳ Linking…';
        right.prepend(toast);
      }
      try {
        let handle = null;
        const dtItem = [ ...e.dataTransfer.items ].find(i => i.kind === 'file');
        if (dtItem?.getAsFileSystemHandle) {
          handle = await dtItem.getAsFileSystemHandle();
        }
        const songIndex = this.songLibrary.findIndex(s => s.id === songId);
        if (songIndex !== -1) {
          this.songLibrary[songIndex].localFileHandle = handle;
          this.songLibrary[songIndex].localFileName = audioFile.name;
          await this.saveSingleSong(this.songLibrary[songIndex]);
        }
        if (toast) {
          toast.textContent = `✓ ${audioFile.name}`;
          toast.classList.add('drag-link-success');
        }
        item.classList.add('drag-audio-done');
        this._syncSongRow(song);
        setTimeout(() => {
          toast?.remove();
          item.classList.remove('drag-audio-done', 'drag-audio-linking');
        }, 2500);
        this.showNotification(`Linked: ${audioFile.name}`, 'success');
      } catch (error) {
        console.error('Drag-link error:', error);
        if (toast) {
          toast.textContent = '✗ Failed';
          toast.classList.add('drag-link-error');
        }
        setTimeout(() => {
          toast?.remove();
          item.classList.remove('drag-audio-linking');
        }, 2e3);
        this.showNotification('Failed to link file.', 'error');
      }
    }, false);
  }
  showWelcomeModal() {
    if (this.songLibrary.length > 0) {
      return;
    }
    const dialog = UI.modal({
      title: 'Welcome to Music Player!',
      icon: 'fa-music',
      size: 'md',
      className: 'welcome-modal',
      onClose: () => this.libraryLayoutChosen || this._setLibraryLayout(this.libraryLayout)
    });
    const instructions = UI.el('div', 'welcome-instructions');
    this.loadInstructions(instructions);
    const heading = UI.el('h3', 'welcome-layout-title');
    heading.textContent = 'Pick a look for your Library';
    const note = UI.el('p', 'welcome-layout-note');
    note.textContent = 'Change it whenever you like: Customize this page, at the bottom of the Library tab, lets you move, hide and restyle every part.';
    const presets = UI.el('div', 'library-presets');
    presets.setAttribute('role', 'group');
    presets.setAttribute('aria-label', 'Library layouts');
    const pick = key => {
      const index = [ ...presets.children ].indexOf(document.activeElement);
      this.applyLibraryPreset(key);
      presets.replaceChildren(...this._buildLibraryPresetCards(pick));
      presets.children[index]?.focus();
    };
    presets.append(...this._buildLibraryPresetCards(pick));
    dialog.body.append(instructions, heading, note, presets);
    dialog.addFooter(UI.button('Get Started', {
      className: 'welcome-skip-btn',
      onClick: dialog.close
    }), UI.button('Add Songs to Get Started', {
      variant: 'primary',
      icon: 'fa-plus',
      className: 'welcome-add-songs-btn',
      onClick: () => {
        this.openFindSongs();
        dialog.close();
      }
    }));
    dialog.open();
  }
  loadInstructions(instructionsElement) {
    fetch('instructions.txt').then(response => {
      if (!response.ok) {
        throw new Error('Failed to load instructions');
      }
      return response.text();
    }).then(text => {
      instructionsElement.innerHTML = `<p>${text.replace(/\n\n/g, '</p><p>')}</p>`;
    }).catch(error => {
      console.error('Error loading instructions:', error);
      instructionsElement.innerHTML = `\n                    <p>Welcome to your music player! Add songs from YouTube, create playlists, and enjoy your music.</p>\n                    <p>Get started by importing a playlist below or add songs manually.</p>\n                `;
    });
  }
  async createPlaylist(name, songs = [], extra = {}) {
    let id = Date.now();
    while (this.playlists.some(p => p.id === id)) {
      id += 1;
    }
    const playlist = {
      id: id,
      name: name,
      songs: songs,
      position: this.playlists.reduce((max, p) => Math.max(max, p.position ?? -1), -1) + 1,
      ...extra
    };
    this.playlists.push(playlist);
    try {
      await this.savePlaylist(playlist);
    } catch (error) {
      this.playlists = this.playlists.filter(p => p !== playlist);
      throw error;
    }
    this.renderPlaylists();
    this.updatePlaylistSelection();
    return playlist;
  }
  openNewPlaylistDialog({ songs = [] } = {}) {
    const dialog = UI.modal({
      title: 'New playlist',
      icon: 'fa-list',
      size: 'sm'
    });
    const input = UI.el('input', 'ui-input');
    input.type = 'text';
    input.placeholder = 'Playlist name';
    input.maxLength = 100;
    input.autocomplete = 'off';
    input.setAttribute('aria-label', 'Playlist name');
    const note = UI.el('p', 'playlist-dialog-note');
    note.hidden = true;
    const showNote = text => {
      note.textContent = text;
      note.hidden = !text;
    };
    const create = UI.button('Create', {
      variant: 'primary'
    });
    create.disabled = true;
    const validate = () => {
      const name = input.value.trim();
      const taken = name === '' ? null : this.playlists.find(p => p.name.toLowerCase() === name.toLowerCase());
      showNote(taken ? `You already have a playlist called "${taken.name}".` : '');
      create.disabled = name === '' || !!taken;
      return !create.disabled;
    };
    const submit = async () => {
      if (!validate()) {
        return;
      }
      create.disabled = true;
      try {
        const playlist = await this.createPlaylist(input.value.trim(), songs);
        dialog.close();
        if (songs.length) {
          this.showQueueNotification(`Added to "${playlist.name}"`);
        } else {
          this.openPlaylistEditModal(playlist.id);
        }
      } catch (error) {
        console.error('Error creating playlist:', error);
        showNote('Couldn’t save the playlist. Please try again.');
        create.disabled = false;
      }
    };
    create.addEventListener('click', submit);
    input.addEventListener('input', validate);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    });
    dialog.body.append(input, note);
    if (songs.length) {
      const start = UI.el('p', 'playlist-dialog-text ple-starts');
      start.textContent = songs.length === 1 ? `It starts with ${songs[0].name}.` : `It starts with ${this._songCountText(songs.length)}.`;
      dialog.body.appendChild(start);
    }
    dialog.addFooter(UI.button('Cancel', {
      variant: 'ghost',
      onClick: dialog.close
    }), create);
    dialog.open();
    input.focus();
  }
  renderPlaylists() {
    this._refreshLibrarySection('playlists', 'recent');
    const container = this.elements.playlistContainer;
    if (!container) {
      return;
    }
    const term = this.elements.playlistSearch ? this.elements.playlistSearch.value.trim() : '';
    const library = this._libraryByVideoId();
    container.replaceChildren(term ? this._buildPlaylistResults(term, library) : this._buildPlaylistsHome(library));
  }
  _sortedPlaylists() {
    return this.playlists.map((playlist, index) => [ playlist, playlist.position ?? this.playlists.length + index ]).sort((a, b) => a[1] - b[1]).map(([playlist]) => playlist);
  }
  _buildPlaylistsHome(library) {
    const card = document.createElement('div');
    card.className = 'playlists-shelf';
    const favorites = this.getFavoritesPlaylist();
    const playlists = this._sortedPlaylists().filter(p => p !== favorites);
    if (favorites) {
      playlists.unshift(favorites);
    }
    card.innerHTML = `<div class="shelf-header"><div class="discovery-header-left"><span class="shelf-title"><i class="fas fa-list"></i> Playlists</span><span class="discovery-count">${playlists.length}</span></div></div>`;
    if (playlists.length === 0) {
      const empty = UI.el('div', 'ui-empty playlists-empty', `<i class="fas fa-list"></i><strong>No playlists yet</strong><span>Start one from scratch, gather every song by one artist, or bring one in from YouTube.</span>`);
      const actions = UI.el('div', 'playlists-empty-actions');
      actions.append(UI.button('New playlist', {
        variant: 'primary',
        size: 'sm',
        icon: 'fa-plus',
        onClick: () => this.openNewPlaylistDialog()
      }), UI.button('From artist', {
        size: 'sm',
        icon: 'fa-microphone-lines',
        onClick: () => this.openArtistPlaylistDialog()
      }), UI.button('From YouTube', {
        size: 'sm',
        icon: 'fab fa-youtube',
        onClick: () => this.openYouTubePlaylistImport()
      }));
      empty.appendChild(actions);
      card.appendChild(empty);
      return card;
    }
    const grid = document.createElement('div');
    grid.className = 'playlist-grid';
    playlists.forEach(playlist => {
      const tile = this._buildPlaylistTile(playlist, library, playlist === favorites);
      tile.draggable = playlist !== favorites;
      grid.appendChild(tile);
    });
    this._bindPlaylistGridDrag(grid);
    card.appendChild(grid);
    return card;
  }
  _bindPlaylistGridDrag(grid) {
    let dragged = null;
    let before = '';
    const order = () => [ ...grid.children ].map(tile => tile.dataset.playlistId).join();
    grid.addEventListener('dragstart', e => {
      dragged = e.target.closest('.playlist-shelf-tile[draggable="true"]');
      if (!dragged) {
        return;
      }
      before = order();
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragged.dataset.playlistId);
      requestAnimationFrame(() => dragged?.classList.add('dragging'));
    });
    grid.addEventListener('dragover', e => {
      if (!dragged) {
        return;
      }
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const over = e.target.closest('.playlist-shelf-tile[draggable="true"]');
      if (!over || over === dragged) {
        return;
      }
      const box = over.getBoundingClientRect();
      const next = e.clientX > box.left + box.width / 2 ? over.nextElementSibling : over;
      if (next !== dragged && next !== dragged.nextElementSibling) {
        grid.insertBefore(dragged, next);
      }
    });
    grid.addEventListener('drop', e => {
      if (dragged) {
        e.preventDefault();
      }
    });
    grid.addEventListener('dragend', () => {
      if (!dragged) {
        return;
      }
      dragged.classList.remove('dragging');
      dragged = null;
      if (order() === before) {
        return;
      }
      [ ...grid.children ].forEach((tile, index) => {
        const playlist = this.playlists.find(p => String(p.id) === tile.dataset.playlistId);
        if (playlist) {
          playlist.position = index;
        }
      });
      this.savePlaylists().then(() => this._refreshLibrarySection('playlists', 'recent')).catch(error => {
        console.error('Error saving playlist positions:', error);
        alert('Failed to save playlist order. Please try again.');
      });
    });
  }
  _searchPlaylists(term, library) {
    const matches = this._searchMatcher(term);
    const query = term.toLowerCase();
    const named = [];
    const bySong = [];
    this._sortedPlaylists().forEach(playlist => {
      if (matches(playlist.name)) {
        named.push(playlist);
        return;
      }
      const seen = new Set();
      const songs = playlist.songs.filter(entry => {
        if (seen.has(entry.videoId)) {
          return false;
        }
        seen.add(entry.videoId);
        const song = library.get(entry.videoId) || entry;
        return matches(song.name) || matches(song.author);
      });
      if (songs.length) {
        bySong.push({
          playlist: playlist,
          songs: songs
        });
      }
    });
    const leading = playlist => playlist.name.toLowerCase().startsWith(query) ? 0 : 1;
    named.sort((a, b) => leading(a) - leading(b));
    return {
      named: named,
      bySong: bySong,
      matches: matches
    };
  }
  _buildPlaylistResults(term, library) {
    const { named, bySong, matches } = this._searchPlaylists(term, library);
    const artists = this._artistIndex().filter(artist => matches(artist.name)).slice(0, 6);
    const results = document.createElement('div');
    results.className = 'playlist-results';
    const section = (label, rows) => {
      if (rows.length === 0) {
        return;
      }
      results.append(UI.el('div', 'ui-section-label playlist-results-label', label), ...rows);
    };
    section('Playlists', named.map(playlist => this._buildPlaylistRow(playlist, library)));
    section('Playlists with matching songs', bySong.map(({ playlist, songs }) => {
      const names = songs.slice(0, 2).map(entry => (library.get(entry.videoId) || entry).name).join(', ');
      return this._buildPlaylistRow(playlist, library, `includes ${names}${songs.length > 2 ? ` and ${songs.length - 2} more` : ''}`);
    }));
    section('Artists', artists.map(artist => this._buildArtistRow(artist)));
    if (results.childElementCount === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-library-message';
      empty.textContent = `No playlists, songs or artists match "${term}"`;
      results.appendChild(empty);
    }
    return results;
  }
  _buildPlaylistRow(playlist, library, hint = '') {
    const isFavorites = playlist === this.getFavoritesPlaylist();
    const row = document.createElement('div');
    row.className = 'playlist-card';
    row.dataset.playlistId = playlist.id;
    row.tabIndex = 0;
    row.setAttribute('role', 'button');
    row.classList.toggle('is-playing', this.currentPlaylist?.id === playlist.id);
    const summary = hint || this._playlistArtistSummary(playlist, library);
    const info = UI.el('div', 'playlist-card-info', `<span class="playlist-card-name"></span><small class="playlist-card-meta"></small>`);
    info.firstChild.textContent = playlist.name;
    info.lastChild.textContent = [ this._songCountText(playlist.songs.length), summary ].filter(Boolean).join(' · ');
    const indicators = isFavorites ? `<div class="song-status-indicators"><span class="song-fav-indicator" title="Favourites"><i class="fas fa-star"></i></span></div>` : '';
    const deleteBtn = isFavorites ? '' : `<button type="button" class="song-card-btn delete-btn" title="Delete"><i class="fas fa-trash"></i></button>`;
    const right = UI.el('div', 'song-item-right', `${indicators}<div class="song-actions"><button type="button" class="song-card-btn play-btn" title="Play"><i class="fas fa-play"></i></button>${deleteBtn}<button type="button" class="song-card-btn edit-btn" title="Edit"><i class="fas fa-pen"></i></button></div>`);
    row.append(this._buildPlaylistCover(playlist, library), info, right);
    this._bindPlaylistItem(row, playlist);
    return row;
  }
  _bindPlaylistItem(element, playlist) {
    element.addEventListener('click', e => {
      const action = e.target.closest('.edit-btn, .delete-btn');
      if (!action) {
        this._activatePlaylist(playlist.id);
      } else if (action.classList.contains('edit-btn')) {
        this.openPlaylistEditModal(playlist.id);
      } else {
        this.deletePlaylist(playlist.id);
      }
    });
    element.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target === element) {
        e.preventDefault();
        this._activatePlaylist(playlist.id);
      }
    });
  }
  _activatePlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist) {
      return;
    }
    if (playlist.songs.length) {
      this.playPlaylist(playlistId);
    } else {
      this.openPlaylistEditModal(playlistId);
    }
  }
  playTopPlaylistSearchResult() {
    const term = this.elements.playlistSearch.value.trim();
    let top;
    if (term) {
      const { named, bySong } = this._searchPlaylists(term, this._libraryByVideoId());
      top = named[0] || bySong[0]?.playlist;
    } else {
      top = this.getFavoritesPlaylist() || this._sortedPlaylists()[0];
    }
    if (top) {
      this._activatePlaylist(top.id);
    }
  }
  _artistCredits(author) {
    return this.stripYouTubeTopicSuffix(String(author || '')).replace(/\s*VEVO\s*$/i, '').replace(/\s*[(\[](?:feat\.?|ft\.?|featuring)\s+([^)\]]+)[)\]]/gi, ' feat. $1').split(/\s+(?:feat\.?|ft\.?|featuring|vs\.?)\s+/i).flatMap(part => part.split(/\s+[x×]\s+/)).map(part => part.trim()).filter(Boolean);
  }
  _artistKey(name) {
    return name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, '');
  }
  _artistIndex() {
    const cached = this._artistIndexCache;
    if (cached && cached.library === this.songLibrary && cached.length === this.songLibrary.length) {
      return cached.index;
    }
    const credits = this.songLibrary.map(song => [ song, this._artistCredits(song.author) ]);
    const known = new Set(credits.flatMap(([, names]) => names.map(name => this._artistKey(name))));
    const artists = new Map();
    credits.forEach(([song, names]) => {
      names.flatMap(name => {
        const parts = name.split(/\s*,\s*|\s+&\s+|\s+and\s+|\s*\+\s*/i).filter(Boolean);
        const solo = parts.length > 1 ? parts.filter(part => known.has(this._artistKey(part))) : [];
        return solo.length ? solo : [ name ];
      }).forEach(name => {
        const key = this._artistKey(name);
        if (!key) {
          return;
        }
        let artist = artists.get(key);
        if (!artist) {
          artist = {
            key: key,
            spellings: new Map(),
            songs: new Set()
          };
          artists.set(key, artist);
        }
        artist.songs.add(song);
        artist.spellings.set(name, (artist.spellings.get(name) || 0) + 1);
      });
    });
    const words = text => text.split(' ').length;
    const index = [ ...artists.values() ].map(artist => ({
      key: artist.key,
      name: [ ...artist.spellings ].sort((a, b) => b[1] - a[1] || words(b[0]) - words(a[0]))[0][0],
      songs: [ ...artist.songs ].sort((a, b) => this._compareText(a.name, b.name))
    })).sort((a, b) => b.songs.length - a.songs.length || this._compareText(a.name, b.name));
    this._artistIndexCache = {
      library: this.songLibrary,
      length: this.songLibrary.length,
      index: index
    };
    return index;
  }
  _artistPlaylistState(artist) {
    const playlist = this.playlists.find(p => p.artistKey === artist.key) || null;
    const have = new Set(playlist ? playlist.songs.map(entry => entry.videoId) : []);
    return {
      playlist: playlist,
      missing: artist.songs.filter(song => !have.has(song.videoId))
    };
  }
  async saveArtistPlaylist(artist) {
    const { playlist, missing } = this._artistPlaylistState(artist);
    if (missing.length === 0) {
      return playlist;
    }
    const entries = missing.map(song => this._newPlaylistEntry(song));
    if (playlist) {
      const saved = await this._editPlaylistSongs(playlist, [ ...playlist.songs, ...entries ]);
      if (saved) {
        this.showNotification(`Added ${this._songCountText(entries.length)} to "${playlist.name}"`, 'success');
      }
      return saved ? playlist : null;
    }
    try {
      const created = await this.createPlaylist(this.uniquePlaylistName(artist.name), entries, {
        artistKey: artist.key
      });
      this.showNotification(`Created "${created.name}" with ${this._songCountText(entries.length)}`, 'success');
      return created;
    } catch (error) {
      console.error('Error saving artist playlist:', error);
      this.showNotification('Couldn’t save the playlist. Please try again.', 'error');
      return null;
    }
  }
  _buildArtistRow(artist, onPlay) {
    const { playlist, missing } = this._artistPlaylistState(artist);
    const row = document.createElement('div');
    row.className = 'playlist-card artist-row';
    row.tabIndex = 0;
    row.setAttribute('role', 'button');
    const info = UI.el('div', 'playlist-card-info', `<span class="playlist-card-name"></span><small class="playlist-card-meta"></small>`);
    info.firstChild.textContent = artist.name;
    const count = this._songCountText(artist.songs.length);
    let meta = `${count} in your library`;
    let button;
    if (!playlist) {
      button = UI.button('Create playlist', {
        size: 'sm',
        icon: 'fa-plus'
      });
    } else if (missing.length) {
      meta = `${count} · ${missing.length} not in "${playlist.name}" yet`;
      button = UI.button(`Add ${missing.length}`, {
        size: 'sm',
        icon: 'fa-plus'
      });
    } else {
      meta = `${count} · saved as "${playlist.name}"`;
      button = UI.button('Play', {
        variant: 'ghost',
        size: 'sm',
        icon: 'fa-play'
      });
    }
    info.lastChild.textContent = meta;
    const action = UI.el('div', 'artist-row-action');
    action.appendChild(button);
    row.append(this._buildCoverImage(artist.songs[0], 'artist-row-avatar'), info, action);
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target === row) {
        e.preventDefault();
        row.click();
      }
    });
    row.addEventListener('click', async () => {
      if (playlist && missing.length === 0) {
        onPlay?.();
        this._activatePlaylist(playlist.id);
        return;
      }
      if (button.disabled) {
        return;
      }
      button.disabled = true;
      await this.saveArtistPlaylist(artist);
      if (row.isConnected) {
        row.replaceWith(this._buildArtistRow(artist, onPlay));
      }
    });
    return row;
  }
  openArtistPlaylistDialog() {
    const dialog = UI.modal({
      title: 'Playlist from an artist',
      icon: 'fa-microphone-lines',
      size: 'md',
      bodyClassName: 'ui-modal__body--stack'
    });
    const artists = this._artistIndex();
    const search = UI.el('input', 'ui-input');
    search.type = 'text';
    search.placeholder = 'Search artists';
    search.autocomplete = 'off';
    search.setAttribute('aria-label', 'Search artists');
    const list = UI.el('div', 'artist-pick-list');
    const render = () => {
      const term = search.value.trim();
      const matches = term ? this._searchMatcher(term) : null;
      const shown = matches ? artists.filter(artist => matches(artist.name)) : artists;
      list.replaceChildren(...shown.map(artist => this._buildArtistRow(artist, dialog.close)));
      if (shown.length === 0) {
        const empty = UI.el('div', 'ui-empty', `<i class="fas fa-microphone-lines"></i><span></span>`);
        empty.lastChild.textContent = artists.length ? `No artist matches "${term}"` : 'Songs in your library have no artist yet.';
        list.appendChild(empty);
      }
    };
    search.addEventListener('input', render);
    dialog.body.append(UI.el('p', 'playlist-dialog-text', 'Collects every song by an artist in your library into one playlist named after them. Come back later to add songs you have saved since.'), search, list);
    render();
    dialog.open();
    search.focus();
  }
  openPlaylistEditModal(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist) {
      return;
    }
    this.closePlaylistModal();
    const isFavorites = playlist === this.getFavoritesPlaylist();
    const RESULT_LIMIT = 80;
    const dialog = UI.modal({
      title: 'Edit playlist',
      icon: 'fa-pen',
      size: 'xl',
      bodyClassName: 'ple-body',
      onClose: () => {
        commitName();
        if (this._playlistEditor?.dialog !== dialog) {
          return;
        }
        const { dirty, starsChanged } = this._playlistEditor;
        this._playlistEditor = null;
        if (dirty) {
          this.renderPlaylists();
          if (this.currentPlaylist?.id === playlist.id) {
            this.renderPlaylistSidebar();
          }
        }
        if (starsChanged) {
          this._refreshLibraryAfterStars();
        }
      }
    });
    const libraryState = {
      ref: null,
      length: -1,
      byId: null,
      sorted: null
    };
    const libraryNow = () => {
      if (libraryState.ref !== this.songLibrary || libraryState.length !== this.songLibrary.length) {
        libraryState.ref = this.songLibrary;
        libraryState.length = this.songLibrary.length;
        libraryState.byId = this._libraryByVideoId();
        libraryState.sorted = null;
      }
      return libraryState;
    };
    const sortedLibrary = () => {
      const state = libraryNow();
      if (!state.sorted) {
        state.sorted = [ ...this.songLibrary ].sort((a, b) => this._compareText(a.name, b.name));
      }
      return state.sorted;
    };
    const hero = UI.el('div', 'ple-hero');
    const coverSlot = UI.el('div', 'ple-cover');
    const nameField = UI.el('div', 'ple-name-field');
    const nameLabel = UI.el('label', 'ple-label', 'Name');
    nameLabel.htmlFor = 'pleNameInput';
    const nameInput = UI.el('input', 'ui-input ple-name');
    nameInput.id = 'pleNameInput';
    nameInput.type = 'text';
    nameInput.maxLength = 100;
    nameInput.autocomplete = 'off';
    nameInput.value = playlist.name;
    const note = UI.el('p', 'playlist-dialog-note');
    note.hidden = true;
    const meta = UI.el('p', 'ple-meta');
    nameField.append(nameLabel, nameInput, note, meta);
    hero.append(coverSlot, nameField);
    const showNote = text => {
      note.textContent = text;
      note.hidden = !text;
    };
    const nameError = name => {
      if (!name) {
        return 'A playlist needs a name.';
      }
      const taken = this.playlists.find(p => p !== playlist && p.name.toLowerCase() === name.toLowerCase());
      return taken ? `You already have a playlist called "${taken.name}".` : '';
    };
    const commitName = () => {
      const name = nameInput.value.trim();
      if (name === playlist.name) {
        showNote('');
        return;
      }
      if (nameError(name)) {
        nameInput.value = playlist.name;
        showNote('');
        return;
      }
      const previous = playlist.name;
      playlist.name = name;
      this.savePlaylist(playlist).then(() => {
        this.renderPlaylists();
        this.updatePlaylistSelection();
        if (this.currentPlaylist?.id === playlist.id) {
          this.renderPlaylistSidebar();
        }
      }).catch(error => {
        console.error('Error renaming playlist:', error);
        playlist.name = previous;
        nameInput.value = previous;
        this.showNotification('Couldn’t rename the playlist. Please try again.', 'error');
      });
    };
    if (isFavorites) {
      nameInput.disabled = true;
      nameField.insertBefore(UI.el('p', 'ple-hint', 'Favorites keeps its name so it stays in step with your starred songs. Adding or removing a song here stars or unstars it.'), meta);
    }
    nameInput.addEventListener('input', () => showNote(nameError(nameInput.value.trim())));
    nameInput.addEventListener('change', commitName);
    nameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        nameInput.blur();
      } else if (e.key === 'Escape' && nameInput.value !== playlist.name) {
        e.stopPropagation();
        nameInput.value = playlist.name;
        showNote('');
      }
    });
    const columns = UI.el('div', 'ple-columns');
    const songsPanel = UI.el('section', 'ple-panel');
    const songsHead = UI.el('div', 'ple-panel-head');
    const songsTitle = UI.el('div', 'discovery-header-left', `<span class="ui-section-label ple-panel-title">In this playlist</span><span class="discovery-count"></span>`);
    const tools = UI.el('div', 'ple-tools');
    const shuffleBtn = UI.button('Shuffle', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-shuffle',
      onClick: () => this._editPlaylistSongs(playlist, this._shuffleArray([ ...playlist.songs ]))
    });
    shuffleBtn.title = 'Put the songs in a random order';
    const reverseBtn = UI.button('Reverse', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-arrows-up-down',
      onClick: () => this._editPlaylistSongs(playlist, [ ...playlist.songs ].reverse())
    });
    reverseBtn.title = 'Flip the order, last song first';
    const sortSelect = UI.el('select', 'ui-select ple-sort', `<option value="" selected disabled hidden>Sort</option><option value="name">By title</option><option value="author">By artist</option>`);
    sortSelect.title = 'Sort the songs';
    sortSelect.setAttribute('aria-label', 'Sort the songs');
    sortSelect.addEventListener('change', () => {
      const key = sortSelect.value;
      sortSelect.selectedIndex = 0;
      const byId = libraryNow().byId;
      const field = (entry, name) => (byId.get(entry.videoId) || entry)[name] || '';
      this._editPlaylistSongs(playlist, [ ...playlist.songs ].sort((a, b) => this._compareText(field(a, key), field(b, key)) || this._compareText(field(a, 'name'), field(b, 'name'))));
    });
    const dedupeBtn = UI.button('Remove duplicates', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-clone',
      onClick: () => {
        const seen = new Set();
        this._editPlaylistSongs(playlist, playlist.songs.filter(entry => {
          if (seen.has(entry.videoId)) {
            return false;
          }
          seen.add(entry.videoId);
          return true;
        }));
      }
    });
    dedupeBtn.title = 'Keep the first copy of every song';
    tools.append(shuffleBtn, reverseBtn, sortSelect);
    songsHead.append(songsTitle, tools);
    const list = UI.el('div', 'ple-list');
    const dupeText = UI.el('p', 'ple-hint');
    const dupeBar = UI.el('div', 'ple-dup ple-dupes');
    dupeBar.append(dupeText, dedupeBtn);
    const artistText = UI.el('p', 'ple-hint');
    const artistBtn = UI.button('Add them', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-plus',
      onClick: () => {
        const { missing } = artistGap();
        if (missing.length) {
          renderLimit = Math.max(renderLimit, playlist.songs.length + missing.length);
          this._editPlaylistSongs(playlist, [ ...playlist.songs, ...missing.map(song => this._newPlaylistEntry(song)) ]);
          list.lastElementChild?.scrollIntoView({
            block: 'nearest'
          });
        }
      }
    });
    const artistBar = UI.el('div', 'ple-dup ple-dupes');
    artistBar.append(artistText, artistBtn);
    songsPanel.append(songsHead, list, dupeBar, artistBar);
    const addPanel = UI.el('section', 'ple-panel');
    const addHead = UI.el('div', 'ple-panel-head', `<span class="ui-section-label ple-panel-title">Add from your library</span>`);
    const search = UI.el('input', 'ui-input ple-search');
    search.type = 'text';
    search.placeholder = 'Search songs or artists';
    search.autocomplete = 'off';
    search.setAttribute('aria-label', 'Search your library');
    const results = UI.el('div', 'ple-list ple-results');
    const dupRow = UI.el('div', 'ple-dup', `<div class="toggle-switch"><input type="checkbox" id="pleDupToggle" class="toggle-input"><label for="pleDupToggle" class="toggle-label"><span class="toggle-slider"></span></label></div><label for="pleDupToggle" class="ple-dup-text">Let a song be added more than once</label>`);
    const dupToggle = dupRow.querySelector('input');
    dupToggle.checked = !!this.allowDuplicates && !isFavorites;
    dupToggle.addEventListener('change', () => {
      this.allowDuplicates = dupToggle.checked;
      this.saveSetting('allowDuplicates', this.allowDuplicates);
      updateResultRows();
    });
    addPanel.append(addHead, search, results);
    if (!isFavorites) {
      addPanel.appendChild(dupRow);
    }
    columns.append(songsPanel, addPanel);
    dialog.body.append(hero, columns);
    const playBtn = UI.button('Play', {
      icon: 'fa-play',
      onClick: () => {
        dialog.close();
        this.playPlaylist(playlist.id);
      }
    });
    const footerStart = UI.el('div', 'ple-footer-start');
    footerStart.append(UI.button('Duplicate', {
      variant: 'ghost',
      icon: 'fa-copy',
      onClick: () => this.duplicatePlaylist(playlist.id)
    }), UI.button('Copy as text', {
      variant: 'ghost',
      icon: 'fa-file-lines',
      onClick: () => this.exportPlaylist(playlist.id)
    }), UI.button('Share Link', {
      variant: 'ghost',
      icon: 'fa-share-nodes',
      onClick: () => this.sharePlaylist(playlist.id)
    }), UI.button('Download', {
      variant: 'ghost',
      icon: 'fa-download',
      onClick: () => {
        dialog.close();
        this.downloadPlaylist(playlist.id);
      }
    }));
    footerStart.children[1].title = 'Copy the playlist in the Import Songs format, to share or keep';
    footerStart.children[2].title = 'Copy a link that adds this playlist to anyone\'s library';
    footerStart.lastChild.title = 'Download every song in this playlist that isn\'t saved yet, two at a time';
    dialog.addFooter(footerStart, playBtn, UI.button('Done', {
      variant: 'primary',
      onClick: dialog.close
    }));
    const counts = new Map();
    const artistGap = () => {
      const artist = playlist.artistKey ? this._artistIndex().find(a => a.key === playlist.artistKey) : null;
      return {
        artist: artist,
        missing: artist ? artist.songs.filter(song => !counts.has(song.videoId)) : []
      };
    };
    const rowTemplate = UI.el('div', 'ple-row', `<span class="ple-grip" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span><span class="ple-index"></span><span class="ple-info"><span class="ple-title"></span><span class="ple-artist"></span></span><span class="ple-actions"><button type="button" class="ple-btn ple-play" title="Play from this song"><i class="fas fa-play"></i></button><button type="button" class="ple-btn ple-remove" title="Remove from playlist"><i class="fas fa-xmark"></i></button></span>`);
    rowTemplate.draggable = true;
    const rows = new WeakMap();
    const buildRow = entry => {
      const song = libraryNow().byId.get(entry.videoId) || entry;
      const row = rowTemplate.cloneNode(true);
      const info = row.children[2];
      info.firstChild.textContent = song.name;
      info.lastChild.textContent = song.author || '';
      info.before(this._buildCoverImage(song, 'ple-art'));
      return row;
    };
    const emptyList = UI.el('div', 'ui-empty ple-empty', `<i class="fas fa-music"></i><span>No songs yet. Add some from your library.</span>`);
    let coverKey = null;
    let renderLimit = 150;
    let growTimer = null;
    const syncMeta = () => {
      const songs = playlist.songs;
      const byId = libraryNow().byId;
      counts.clear();
      songs.forEach(entry => counts.set(entry.videoId, (counts.get(entry.videoId) || 0) + 1));
      const count = songs.length;
      const key = [ ...counts.keys() ].slice(0, 4).join();
      if (key !== coverKey) {
        coverKey = key;
        coverSlot.replaceChildren(this._buildPlaylistCover(playlist, byId));
      }
      meta.textContent = [ this._songCountText(count), this._playlistArtistSummary(playlist, byId) ].filter(Boolean).join(' · ');
      songsTitle.lastChild.textContent = count;
      shuffleBtn.disabled = count < 2;
      reverseBtn.disabled = count < 2;
      sortSelect.disabled = count < 2;
      playBtn.disabled = count === 0;
      const repeated = [ ...counts.values() ].filter(n => n > 1).length;
      dupeBar.style.display = repeated ? '' : 'none';
      dupeText.textContent = repeated === 1 ? 'One song is listed more than once.' : `${repeated} songs are listed more than once.`;
      const gap = artistGap();
      artistBar.style.display = gap.missing.length ? '' : 'none';
      if (gap.missing.length) {
        artistText.textContent = gap.missing.length === 1 ? `1 more song in your library is by ${gap.artist.name}.` : `${gap.missing.length} more songs in your library are by ${gap.artist.name}.`;
      }
    };
    const syncRows = () => {
      const songs = playlist.songs;
      if (songs.length === 0) {
        list.replaceChildren(emptyList);
        return;
      }
      emptyList.remove();
      const shown = songs.length > renderLimit ? songs.slice(0, renderLimit) : songs;
      const used = new Set();
      const wanted = shown.map(entry => {
        let row = rows.get(entry);
        if (!row || used.has(row)) {
          row = buildRow(entry);
          rows.set(entry, row);
        }
        used.add(row);
        return row;
      });
      [ ...list.children ].forEach(child => {
        if (!used.has(child)) {
          child.remove();
        }
      });
      const playing = this.currentPlaylist?.id === playlist.id ? songs[this.currentSongIndex] : null;
      wanted.forEach((row, index) => {
        if (list.children[index] !== row) {
          list.insertBefore(row, list.children[index] || null);
        }
        if (row.dataset.index !== String(index)) {
          row.dataset.index = index;
          row.children[1].textContent = index + 1;
        }
        row.classList.toggle('is-playing', songs[index] === playing);
      });
      if (songs.length > renderLimit && !growTimer) {
        growTimer = setTimeout(() => {
          growTimer = null;
          renderLimit += 400;
          if (this._playlistEditor?.dialog === dialog) {
            syncRows();
          }
        }, 16);
      }
    };
    const resultRow = song => {
      const copies = counts.get(song.videoId) || 0;
      const blocked = copies > 0 && !dupToggle.checked;
      const row = UI.el('div', `ple-row ple-result${blocked ? ' is-added' : ''}`, `<span class="ple-info"><span class="ple-title"></span><span class="ple-artist"></span></span>${blocked ? `<span class="ple-added" title="Already in this playlist"><i class="fas fa-check"></i></span>` : `<span class="ple-actions"><button type="button" class="ple-btn ple-add" title="Add to playlist"><i class="fas fa-plus"></i></button></span>`}`);
      row.dataset.videoId = song.videoId;
      row.dataset.state = `${copies}:${blocked}`;
      row.querySelector('.ple-title').textContent = song.name;
      row.querySelector('.ple-artist').textContent = [ song.author, copies ? copies > 1 ? `in playlist ${copies} times` : 'in playlist' : '' ].filter(Boolean).join(' · ');
      row.prepend(this._buildCoverImage(song, 'ple-art'));
      return row;
    };
    const renderResults = () => {
      const term = search.value.trim();
      if (this.songLibrary.length === 0) {
        results.replaceChildren(UI.el('div', 'ui-empty ple-empty', `<i class="fas fa-music"></i><span>Your library is empty.</span>`));
        return;
      }
      const found = term ? this._rankSongs(this.songLibrary, term) : sortedLibrary();
      if (found.length === 0) {
        const empty = UI.el('div', 'ui-empty ple-empty', `<i class="fas fa-magnifying-glass"></i><span></span>`);
        empty.lastChild.textContent = `Nothing in your library matches "${term}"`;
        results.replaceChildren(empty);
        return;
      }
      results.replaceChildren(...found.slice(0, RESULT_LIMIT).map(resultRow));
      results.scrollTop = 0;
      if (found.length > RESULT_LIMIT) {
        results.appendChild(UI.el('p', 'ple-more', `${found.length - RESULT_LIMIT} more. Keep typing to narrow it down.`));
      }
    };
    const updateResultRows = () => {
      const byId = libraryNow().byId;
      results.querySelectorAll('.ple-result').forEach(row => {
        const song = byId.get(row.dataset.videoId);
        const copies = counts.get(row.dataset.videoId) || 0;
        if (song && row.dataset.state !== `${copies}:${copies > 0 && !dupToggle.checked}`) {
          row.replaceWith(resultRow(song));
        }
      });
    };
    list.addEventListener('click', e => {
      const button = e.target.closest('.ple-btn');
      const row = e.target.closest('.ple-row');
      if (!button || !row) {
        return;
      }
      const index = Number(row.dataset.index);
      if (button.classList.contains('ple-remove')) {
        this._editPlaylistSongs(playlist, playlist.songs.filter((_, i) => i !== index));
      } else {
        dialog.close();
        this.playPlaylist(playlist.id, index);
      }
    });
    results.addEventListener('click', e => {
      const row = e.target.closest('.ple-result');
      if (!row || row.classList.contains('is-added')) {
        return;
      }
      const song = libraryNow().byId.get(row.dataset.videoId);
      if (!song) {
        return;
      }
      renderLimit = Math.max(renderLimit, playlist.songs.length + 1);
      this._editPlaylistSongs(playlist, [ ...playlist.songs, this._newPlaylistEntry(song) ]);
      list.lastElementChild?.scrollIntoView({
        block: 'nearest'
      });
    });
    let dragged = null;
    let before = '';
    list.addEventListener('dragstart', e => {
      dragged = e.target.closest('.ple-row');
      if (!dragged) {
        return;
      }
      before = [ ...list.children ].map(row => row.dataset.index).join();
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragged.dataset.index);
      requestAnimationFrame(() => dragged?.classList.add('dragging'));
    });
    list.addEventListener('dragover', e => {
      if (!dragged) {
        return;
      }
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const over = e.target.closest('.ple-row');
      if (!over || over === dragged) {
        return;
      }
      const box = over.getBoundingClientRect();
      const next = e.clientY > box.top + box.height / 2 ? over.nextElementSibling : over;
      if (next !== dragged && next !== dragged.nextElementSibling) {
        list.insertBefore(dragged, next);
      }
    });
    list.addEventListener('drop', e => {
      if (dragged) {
        e.preventDefault();
      }
    });
    list.addEventListener('dragend', () => {
      if (!dragged) {
        return;
      }
      dragged.classList.remove('dragging');
      dragged = null;
      const order = [ ...list.children ].map(row => Number(row.dataset.index));
      if (order.join() !== before) {
        const rest = playlist.songs.slice(order.length);
        this._editPlaylistSongs(playlist, order.map(index => playlist.songs[index]).concat(rest));
      }
    });
    search.addEventListener('input', this.debounce(renderResults, 96));
    search.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        results.querySelector('.ple-result:not(.is-added)')?.click();
      } else if (e.key === 'Escape' && search.value) {
        e.stopPropagation();
        search.value = '';
        renderResults();
      }
    });
    this._playlistEditor = {
      dialog: dialog,
      playlistId: playlist.id,
      dirty: false,
      starsChanged: false,
      refresh: () => {
        syncMeta();
        syncRows();
        updateResultRows();
      }
    };
    syncMeta();
    syncRows();
    renderResults();
    dialog.open();
    search.focus();
  }
  _editPlaylistSongs(playlist, songs) {
    const previous = playlist.songs;
    const previousIndex = this.currentSongIndex;
    const starred = [];
    if (this.currentPlaylist?.id === playlist.id) {
      const index = songs.indexOf(previous[previousIndex]);
      if (index !== -1) {
        this.currentSongIndex = index;
      }
    }
    playlist.songs = songs;
    if (playlist === this.getFavoritesPlaylist()) {
      const kept = new Set(songs.map(entry => entry.videoId));
      this.songLibrary.forEach(song => {
        if (!!song.favorite !== kept.has(song.videoId)) {
          song.favorite = kept.has(song.videoId);
          starred.push(song);
        }
      });
    }
    const editor = this._playlistEditor?.playlistId === playlist.id ? this._playlistEditor : null;
    if (editor) {
      editor.dirty = true;
      if (starred.length) {
        editor.starsChanged = true;
      }
      editor.refresh();
    }
    return Promise.all([ this.savePlaylist(playlist), ...starred.map(song => this.saveSingleSong(song)) ]).then(() => {
      if (!editor) {
        this.renderPlaylists();
        if (this.currentPlaylist?.id === playlist.id) {
          this.renderPlaylistSidebar();
        }
        if (starred.length) {
          this._refreshLibraryAfterStars();
        }
      }
      return true;
    }).catch(error => {
      console.error('Error saving playlist:', error);
      playlist.songs = previous;
      this.currentSongIndex = previousIndex;
      starred.forEach(song => {
        song.favorite = !song.favorite;
      });
      this._playlistEditor?.refresh();
      this.showNotification('Couldn’t save the playlist. Please try again.', 'error');
      return false;
    });
  }
  _refreshLibraryAfterStars() {
    const term = this.elements.librarySearch ? this.elements.librarySearch.value.trim() : '';
    term === '' ? this.renderLibraryView() : this.renderSongLibrary(term.toLowerCase());
  }
  _playlistArtistSummary(playlist, library) {
    const artists = [ ...new Set(playlist.songs.map(entry => this._artistCredits((library.get(entry.videoId) || entry).author)[0]).filter(Boolean)) ];
    return artists.slice(0, 3).join(', ') + (artists.length > 3 ? ` and ${artists.length - 3} more` : '');
  }
  _newPlaylistEntry(song) {
    return {
      name: song.name,
      videoId: song.videoId,
      author: song.author || '',
      entryId: Date.now() + Math.random()
    };
  }
  downloadPlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist?.songs.length) {
      this.showNotification('This playlist has no songs to download.', 'error');
      return;
    }
    const library = this._libraryByVideoId();
    const songs = [ ...new Map(playlist.songs.map(entry => [ entry.videoId, library.get(entry.videoId) || entry ])).values() ].filter(song => song.videoId && !song.localFileHandle);
    if (!songs.length) {
      this.showNotification(`Every song in "${playlist.name}" is already saved in your music folder.`, 'success');
      return;
    }
    this.downloadSongs(songs);
  }
  async duplicatePlaylist(playlistId) {
    const source = this.playlists.find(p => p.id === playlistId);
    if (!source) {
      return;
    }
    try {
      const copy = await this.createPlaylist(this.uniquePlaylistName(`${source.name} copy`), source.songs.map(entry => ({
        ...entry,
        entryId: Date.now() + Math.random()
      })));
      this.showQueueNotification(`Made a copy called "${copy.name}"`);
      this.openPlaylistEditModal(copy.id);
    } catch (error) {
      console.error('Error duplicating playlist:', error);
      this.showNotification('Couldn’t copy the playlist. Please try again.', 'error');
    }
  }
  openAddToPlaylistMenu(song, anchor) {
    if (this._addMenu) {
      const sameAnchor = this._addMenu.anchor === anchor;
      this._addMenu.close();
      if (sameAnchor) {
        return;
      }
    }
    if (!song?.videoId || !anchor) {
      return;
    }
    const librarySong = this.songLibrary.find(s => s.videoId === song.videoId) || null;
    const source = librarySong || song;
    const favorites = this.getFavoritesPlaylist();
    const playlists = this._sortedPlaylists().filter(p => p !== favorites);
    if (favorites) {
      playlists.unshift(favorites);
    }
    const library = this._libraryByVideoId();
    const menu = UI.el('div', 'atp-menu', `<div class="atp-head"><span class="ui-section-label atp-title">Add to playlist</span><span class="atp-song"></span></div>`);
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-label', 'Add to playlist');
    menu.querySelector('.atp-song').textContent = source.name;
    const contains = playlist => playlist === favorites && librarySong ? !!librarySong.favorite : playlist.songs.some(entry => entry.videoId === song.videoId);
    const list = UI.el('div', 'atp-list');
    const createRow = UI.el('button', 'atp-row atp-new', `<span class="atp-new-icon"><i class="fas fa-plus"></i></span><span class="atp-name">New playlist</span>`);
    createRow.type = 'button';
    createRow.addEventListener('click', () => {
      close();
      this.openNewPlaylistDialog({
        songs: [ this._newPlaylistEntry(source) ]
      });
    });
    list.appendChild(createRow);
    const rowsByPlaylist = playlists.map(playlist => {
      const row = UI.el('button', 'atp-row', `<span class="atp-text"><span class="atp-name"></span><span class="atp-count"></span></span><i class="fas atp-state"></i>`);
      row.type = 'button';
      row.prepend(this._buildPlaylistCover(playlist, library));
      row.querySelector('.atp-name').textContent = playlist.name;
      const paint = () => {
        const inIt = contains(playlist);
        row.classList.toggle('is-in', inIt);
        row.querySelector('.atp-state').className = `fas atp-state ${inIt ? 'fa-circle-check' : 'fa-plus'}`;
        row.querySelector('.atp-count').textContent = this._songCountText(playlist.songs.length);
        row.title = inIt ? `Remove from ${playlist.name}` : `Add to ${playlist.name}`;
      };
      row.addEventListener('click', async () => {
        if (playlist === favorites && librarySong) {
          this.toggleFavorite(librarySong.id);
          this.showQueueNotification(librarySong.favorite ? 'Added to Favorites' : 'Removed from Favorites');
          paint();
          return;
        }
        const inIt = playlist.songs.some(entry => entry.videoId === song.videoId);
        const songs = inIt ? playlist.songs.filter(entry => entry.videoId !== song.videoId) : [ ...playlist.songs, this._newPlaylistEntry(source) ];
        row.disabled = true;
        const saved = await this._editPlaylistSongs(playlist, songs);
        row.disabled = false;
        paint();
        if (saved) {
          this.showQueueNotification(inIt ? `Removed from "${playlist.name}"` : `Added to "${playlist.name}"`);
        }
      });
      paint();
      list.appendChild(row);
      return [ playlist, row ];
    });
    let search = null;
    if (playlists.length > 6) {
      search = UI.el('input', 'ui-input atp-search');
      search.type = 'text';
      search.placeholder = 'Find a playlist';
      search.autocomplete = 'off';
      search.setAttribute('aria-label', 'Find a playlist');
      search.addEventListener('input', () => {
        const term = search.value.trim();
        const matches = term ? this._searchMatcher(term) : null;
        rowsByPlaylist.forEach(([playlist, row]) => {
          row.hidden = !!matches && !matches(playlist.name);
        });
      });
      search.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          rowsByPlaylist.find(([, row]) => !row.hidden)?.[1].click();
        }
      });
      menu.appendChild(search);
    }
    menu.appendChild(list);
    document.body.appendChild(menu);
    const box = anchor.getBoundingClientRect();
    const left = Math.min(Math.max(8, box.right - menu.offsetWidth), innerWidth - menu.offsetWidth - 8);
    let top = box.bottom + 6;
    if (top + menu.offsetHeight > innerHeight - 8) {
      top = Math.max(8, box.top - menu.offsetHeight - 6);
    }
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    const onPointer = e => {
      if (!menu.contains(e.target) && !anchor.contains(e.target)) {
        close();
      }
    };
    const onScroll = e => {
      if (!menu.contains(e.target)) {
        close();
      }
    };
    const close = () => {
      menu.remove();
      document.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', close);
      if (this._addMenu?.menu === menu) {
        this._addMenu = null;
      }
    };
    document.addEventListener('pointerdown', onPointer, true);
    this.addDismissLayer(menu, close);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', close);
    this._addMenu = {
      menu: menu,
      anchor: anchor,
      close: close
    };
    (search || createRow).focus();
  }
  showUndoToast(message, onUndo) {
    document.querySelector('.undo-toast')?.remove();
    clearTimeout(this._undoToastTimer);
    const toast = UI.el('div', 'undo-toast', `<span class="undo-toast-text"></span><button type="button" class="undo-toast-btn">Undo</button>`);
    toast.setAttribute('role', 'status');
    toast.firstChild.textContent = message;
    const hide = () => {
      clearTimeout(this._undoToastTimer);
      toast.classList.remove('undo-toast--in');
      setTimeout(() => toast.remove(), 250);
    };
    toast.lastChild.addEventListener('click', () => {
      hide();
      onUndo();
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('undo-toast--in'));
    this._undoToastTimer = setTimeout(hide, 8000);
  }
  addSongToSelectedPlaylist() {
    const selectedPlaylistId = parseInt(this.elements.playlistSelectionForSong.value);
    const selectedSongName = this.elements.songNameInput.value.trim();
    const selectedSongUrl = this.elements.songUrlInput.value.trim();
    if (!selectedSongName || !selectedSongUrl) {
      alert('Please enter song name and URL');
      return;
    }
    const videoId = this.extractYouTubeId(selectedSongUrl);
    if (!videoId) {
      alert('Invalid YouTube URL');
      return;
    }
    const newSong = {
      name: selectedSongName,
      videoId: videoId,
      entryId: Date.now()
    };
    const playlist = this.playlists.find(p => p.id === selectedPlaylistId);
    if (playlist) {
      playlist.songs.push(newSong);
      this.savePlaylists().then(() => {
        this.renderPlaylists();
        this.elements.songNameInput.value = '';
        this.elements.songUrlInput.value = '';
      }).catch(error => {
        console.error('Error adding song to playlist:', error);
        alert('Failed to add song to playlist. Please try again.');
      });
    }
  }
  updatePlaylistSelection() {
    if (this.elements.playlistSelectionForSong) {
      this.elements.playlistSelectionForSong.innerHTML = '';
      this.playlists.forEach(playlist => {
        const option = document.createElement('option');
        option.value = playlist.id;
        option.textContent = playlist.name;
        this.elements.playlistSelectionForSong.appendChild(option);
      });
    }
  }
  closePlaylistModal() {
    this._playlistEditor?.dialog.close();
  }
  deletePlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist) {
      return;
    }
    const dialog = UI.modal({
      title: 'Delete playlist',
      icon: 'fa-trash',
      size: 'sm',
      className: 'playlist-delete-dialog'
    });
    const count = playlist.songs.length;
    const name = document.createElement('strong');
    name.textContent = playlist.name;
    const text = UI.el('p', 'playlist-dialog-text');
    text.append(name, ' will be deleted.');
    if (count) {
      text.append(count === 1 ? ' Its song stays in your library.' : ` Its ${count} songs stay in your library.`);
    }
    if (this.currentPlaylist?.id === playlistId) {
      text.append(' It is playing now, so playback will stop.');
    }
    const cancel = UI.button('Cancel', {
      variant: 'ghost',
      onClick: dialog.close
    });
    dialog.body.appendChild(text);
    dialog.addFooter(cancel, UI.button('Delete playlist', {
      variant: 'danger',
      icon: 'fa-trash',
      onClick: () => {
        dialog.close();
        this._removePlaylist(playlistId);
      }
    }));
    dialog.open();
    cancel.focus();
  }
  _removePlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (this.currentPlaylist && this.currentPlaylist.id === playlistId) {
      if (this.isLocalPlayback && this.localAudio) {
        this.localAudio.pause();
      } else if (this.ytPlayer) {
        this.ytPlayer.stopVideo();
      }
      this.currentPlaylist = null;
      this.isPlaying = false;
      this.isLocalPlayback = false;
      this.updatePlayerUI();
      this.hideSidebar();
    }
    this.playlists = this.playlists.filter(p => p.id !== playlistId);
    this.savePlaylists().then(() => {
      this.renderPlaylists();
      this.updatePlaylistSelection();
      if (playlist) {
        this.showUndoToast(`Deleted "${playlist.name}"`, () => this._restorePlaylist(playlist));
      }
    }).catch(error => {
      console.error('Error deleting playlist:', error);
      alert('Failed to delete playlist. Please try again.');
    });
  }
  _restorePlaylist(playlist) {
    if (this.playlists.some(p => p.id === playlist.id)) {
      return;
    }
    this.playlists.push(playlist);
    this.savePlaylist(playlist).then(() => {
      this.renderPlaylists();
      this.updatePlaylistSelection();
      this.showQueueNotification(`Restored "${playlist.name}"`);
    }).catch(error => {
      console.error('Error restoring playlist:', error);
      this.playlists = this.playlists.filter(p => p !== playlist);
      this.showNotification('Couldn’t restore the playlist. Please try again.', 'error');
    });
  }
  playPlaylist(playlistId, startIndex = 0) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist || !playlist.songs.length) {
      alert('Playlist is empty');
      return;
    }
    this.currentPlaylist = playlist;
    this.currentSongIndex = Math.min(Math.max(startIndex, 0), playlist.songs.length - 1);
    if (this.temporarilySkippedSongs.size > 0) {
      let foundNonSkipped = false;
      for (let i = this.currentSongIndex; i < playlist.songs.length; i++) {
        const entryId = playlist.songs[i].entryId || 'id_' + playlist.songs[i].videoId;
        if (!this.temporarilySkippedSongs.has(entryId)) {
          this.currentSongIndex = i;
          foundNonSkipped = true;
          break;
        }
      }
      if (!foundNonSkipped) {
        alert('All songs in this playlist are temporarily skipped');
        return;
      }
    }
    if (this.isLooping) {
      this.toggleLoop();
    }
    const currentSong = playlist.songs[this.currentSongIndex];
    this.currentSong = currentSong;
    this.saveRecentlyPlayedSong(currentSong);
    this.playSongById(currentSong.videoId);
    this.showSidebar();
    this.renderPlaylistSidebar();
    this.saveRecentlyPlayedPlaylist(playlist);
    this.updateCurrentSongDisplay();
  }
  getPlaylistDurationText() {
    if (!this.currentPlaylist || !this.currentPlaylist.songs.length) {
      return '0 songs';
    }
    return `${this.currentPlaylist.songs.length} songs`;
  }
  playSong(songId) {
    const song = this.songLibrary.find(s => s.id === songId);
    if (!song) {
      return;
    }
    this.currentPlaylist = null;
    this.currentSongIndex = this.songLibrary.findIndex(s => s.id === songId);
    this.currentSong = song;
    this.playSongById(song.videoId);
    this.hideSidebar();
    this.saveRecentlyPlayedSong(song);
    this.updateCurrentSongDisplay();
    this._discordScheduleSend();
  }
  handleSongNameRightClick(event) {
    event.preventDefault();
    const songName = this.elements.currentSongName?.textContent || document.getElementById('currentSongName')?.textContent;
    if (songName && songName !== 'No Song Playing' && songName !== 'Unknown Title') {
      navigator.clipboard.writeText(songName).then(() => {
        const targetElement = this.elements.currentSongName || document.getElementById('currentSongName');
        if (targetElement) {
          const originalText = targetElement.textContent;
          targetElement.textContent = 'Copied!';
          setTimeout(() => {
            targetElement.textContent = originalText;
          }, 1e3);
        }
      }).catch(() => {
        console.warn('Failed to copy to clipboard');
      });
    }
  }
  async playSongById(videoId) {
    if (this.currentSong && this.currentSong.mixKey && this.currentPlaylist && this.currentPlaylist.mixLab) {
      if (!videoId) {
        this.playMixLabSong(this.currentSong);
        return;
      }
      this.prepareMixLabAhead();
    }
    if (!videoId) {
      console.error('No video ID provided');
      return;
    }
    this._statCountedForCurrentPlay = false;
    this.filePermissionSong = null;
    const currentId = this.currentSong?.id;
    const masterSong = currentId && this.songLibrary.find(s => s.id === currentId) || this.songLibrary.find(s => s.videoId === videoId);
    if (masterSong?.localFileHandle || masterSong?.localFileName && this.offlineFolder.handle) {
      const offlineOnly = this.dataSaverActive('offline');
      let needsClick = false;
      let failure = null;
      if (masterSong.localFileHandle) {
        try {
          const handle = masterSong.localFileHandle;
          let perm = await handle.queryPermission?.({
            mode: 'read'
          });
          if (perm !== 'granted') {
            perm = await handle.requestPermission({
              mode: 'read'
            });
          }
          if (perm === 'granted') {
            const file = await handle.getFile();
            const url = URL.createObjectURL(file);
            this.offlineSkips = 0;
            this.playLocalAudio(url);
            return;
          }
          needsClick = true;
        } catch (error) {
          failure = error;
          needsClick = error.name === 'SecurityError' || error.name === 'NotAllowedError';
        }
      }
      const healed = await this.healOfflineLink(masterSong);
      if (healed) {
        this.offlineSkips = 0;
        this.playLocalAudio(URL.createObjectURL(healed));
        return;
      }
      if (failure) {
        if (!offlineOnly || !needsClick) {
          const errorMessages = {
            NotFoundError: 'Local file not found — was it renamed or moved?',
            NotAllowedError: 'Local file access was denied.',
            SecurityError: 'Security error reading local file.'
          };
          const msg = errorMessages[failure.name] || `Local file error (${failure.name}).`;
          this.showNotification(offlineOnly ? msg : `${msg} Falling back to YouTube.`, 'error');
        }
        if (failure.name === 'NotFoundError') {
          const idx = this.songLibrary.findIndex(s => s.id === masterSong.id);
          if (idx !== -1) {
            this.songLibrary[idx].localFileHandle = null;
            this.songLibrary[idx].localFileName = null;
            this.saveSongLibrary();
            this._syncSongRow(this.songLibrary[idx]);
          }
        }
      } else if (needsClick && !offlineOnly) {
        this.showNotification('Local file permission denied. Falling back to YouTube.', 'error');
      }
      if (offlineOnly && needsClick && masterSong.localFileHandle) {
        this.waitForFilePermission(masterSong);
        return;
      }
    }
    if (this.localAudio) {
      this.localAudio.pause();
      if (this.localAudio.src?.startsWith('blob:')) {
        URL.revokeObjectURL(this.localAudio.src);
        this.localAudio.removeAttribute('src');
        this.localAudio.load();
      }
    }
    this.isLocalPlayback = false;
    if (this.dataSaverActive('offline')) {
      this.skipStreamedSong();
      return;
    }
    if (!this.ytPlayer && this.ytPlayerDeferred) {
      this.setupYouTubePlayer(true);
    }
    if (!this.ytPlayer) {
      console.error('YouTube player not initialized');
      this.showNotification?.('No internet connection or YouTube unavailable.', 'error');
      return;
    }
    if (!this.ytPlayerReady) {
      this.pendingYouTubeVideo = videoId;
      return;
    }
    try {
      this.ytPlayer.loadVideoById(videoId);
      this.isPlaying = true;
      this.updatePlayerUI();
      if (this.elements.progressBar) {
        this.elements.progressBar.value = 0;
      }
      if (this.currentPlaylist && this.isSidebarVisible) {
        this.renderPlaylistSidebar();
      }
      if (this.currentSpeed !== 1) {
        setTimeout(() => {
          try {
            this.ytPlayer.setPlaybackRate(this.currentSpeed);
          } catch (error) {
            console.warn('Failed to set playback speed:', error);
          }
        }, 500);
      }
      this.updateProgressBar();
      this.updatePageTitle();
      this._discordScheduleSend();
    } catch (error) {
      console.error('Error playing song with ID ' + videoId + ':', error);
      alert('Failed to play the video. Please try again.');
      if (this.isAutoplayEnabled) {
        setTimeout(() => this.playNextSong(), 1e3);
      }
    }
  }
  togglePlayPause() {
    const waiting = this.filePermissionSong;
    if (waiting && this.currentSong?.id === waiting.id) {
      this.playSongById(waiting.videoId);
      return;
    }
    if (this.isLocalPlayback && this.localAudio) {
      try {
        if (!this.localAudio.paused) {
          this.localAudio.pause();
        } else {
          this.localAudio.play();
        }
      } catch (error) {
        console.error('Error toggling local audio:', error);
      }
      return;
    }
    if (!this.ytPlayer) {
      console.warn('YouTube player not initialized');
      return;
    }
    try {
      const playerState = this.ytPlayer.getPlayerState();
      if (playerState === YT.PlayerState.PLAYING) {
        this.ytPlayer.pauseVideo();
        this.isPlaying = false;
      } else if (this.dataSaverActive('offline')) {
        this.showStreamingBlocked();
        return;
      } else {
        this.ytPlayer.playVideo();
        this.isPlaying = true;
        this.updatePageTitle();
      }
      this.debouncedUpdatePlayerUI();
    } catch (error) {
      console.error('Error toggling play/pause:', error);
    }
  }
  playNextSong() {
    if (this._consumeQueueHead()) {
      return;
    }
    const source = this._getPreviewSource();
    if (!source.length) {
      return;
    }
    const index = this._playableIndex(1);
    if (index === null) {
      this._noPlayableSong();
      return;
    }
    if (index === -1) {
      this._haltPlayback();
      return;
    }
    this.currentSongIndex = index;
    const currentSong = source[this.currentSongIndex];
    this.currentSong = currentSong;
    this.saveRecentlyPlayedSong(currentSong);
    if (this.currentPlaylist) {
      this.playSongById(currentSong.videoId);
    } else {
      this.playCurrentSong();
    }
    this.updateCurrentSongDisplay();
    this._discordScheduleSend();
  }
  playPreviousSong() {
    const source = this._getPreviewSource();
    if (!source.length) {
      return;
    }
    const index = this._playableIndex(-1);
    if (index === null) {
      this._noPlayableSong();
      return;
    }
    this.currentSongIndex = index;
    const song = source[this.currentSongIndex];
    this.currentSong = this.currentPlaylist ? this.songLibrary.find(s => s.id === song.id) ?? song : song;
    this.saveRecentlyPlayedSong(song);
    if (this.currentPlaylist) {
      this.playSongById(song.videoId);
    } else {
      this.playCurrentSong();
    }
    this.updateCurrentSongDisplay();
    this._discordScheduleSend();
  }
  playCurrentSong() {
    if (!this.songLibrary.length) {
      return;
    }
    const currentSong = this.songLibrary[this.currentSongIndex];
    this.currentSong = currentSong;
    this.playSongById(currentSong.videoId);
    this.updateCurrentSongDisplay();
    this._discordScheduleSend();
  }
  playSongFromPlaylist(index) {
    if (!this.currentPlaylist || index >= this.currentPlaylist.songs.length) {
      return;
    }
    const song = this.currentPlaylist.songs[index];
    const entryId = song.entryId || 'id_' + song.videoId;
    if (this.temporarilySkippedSongs.has(entryId)) {
      return;
    }
    this.currentSongIndex = index;
    this.currentSong = song;
    this.saveRecentlyPlayedSong(song);
    this.playSongById(song.videoId);
    this.updateCurrentSongDisplay();
    this._discordScheduleSend();
  }
  _syncTransportDisplays(currentTime, duration) {
    const pct = duration > 0 ? currentTime / duration * 100 : 0;
    const timeText = `${this.formatTime(currentTime)}/${this.formatTime(duration)}`;
    if (this.elements.progressBar) {
      this.elements.progressBar.value = pct;
    }
    if (this.elements.timeDisplay) {
      this.elements.timeDisplay.textContent = timeText;
    }
    const npBar = document.getElementById('npProgressBar');
    const npTime = document.getElementById('npTimeDisplay');
    if (npBar) {
      npBar.value = pct;
    }
    if (npTime) {
      npTime.textContent = timeText;
    }
  }
  _getPreviewSource() {
    return this.currentPlaylist ? this.currentPlaylist.songs : this.songLibrary;
  }
  _offlineSongKeys() {
    const keys = new Set();
    const folder = !!this.offlineFolder?.handle;
    for (const song of this.songLibrary) {
      if (song.localFileHandle || folder && song.localFileName) {
        keys.add(song.id);
        keys.add(song.videoId);
      }
    }
    keys.delete(undefined);
    return keys;
  }
  _navSkipFilter() {
    const skipped = !!this.currentPlaylist && this.temporarilySkippedSongs?.size > 0;
    const offline = this.dataSaverActive('offline') ? this._offlineSongKeys() : null;
    if (!skipped && !offline) {
      return null;
    }
    return song => !song || skipped && this.isSongTemporarilySkipped(song) || !!offline && !offline.has(song.id) && !offline.has(song.videoId);
  }
  _playableIndex(step) {
    const source = this._getPreviewSource();
    const total = source.length;
    const skip = this._navSkipFilter();
    let idx = this.currentSongIndex;
    for (let steps = 0; steps < total; steps++) {
      if (step > 0 && idx >= total - 1 && !this.isPlaylistLooping) {
        return -1;
      }
      idx = ((idx + step) % total + total) % total;
      if (!skip?.(source[idx])) {
        return idx;
      }
    }
    return null;
  }
  _haltPlayback() {
    if (this.isLocalPlayback && this.localAudio) {
      this.localAudio.pause();
    } else if (this.ytPlayer) {
      this.ytPlayer.stopVideo();
    }
    this.isPlaying = false;
    this.isLocalPlayback = false;
    this.updatePlayerUI();
  }
  _noPlayableSong() {
    if (this.dataSaverActive('offline')) {
      this.offlineSkips = 0;
      this._haltPlayback();
      this.showStreamingBlocked();
    }
  }
  _songToPreviewItem(song) {
    if (!song) {
      return null;
    }
    return {
      name: song.name || 'Unknown',
      author: song.author || '',
      videoId: song.videoId,
      thumbnailUrl: song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`
    };
  }
  getUpcomingSongsPreview(count = 3) {
    const items = [];
    for (const block of this.songQueue) {
      if (items.length >= count) break;
      if (block.type === 'stop') {
        items.push({
          isMarker: true,
          name: 'Stop Autoplay'
        });
        break;
      }
      if (block.type === 'loop') {
        items.push({
          isMarker: true,
          name: 'Loop Previous Song Forever'
        });
        break;
      }
      if (block.type === 'song') {
        items.push(this._songToPreviewItem(block));
      }
    }
    if (items.length < count && !items.some(i => i.isMarker)) {
      const source = this._getPreviewSource();
      const skip = this._navSkipFilter();
      if (source.length && this.isLooping) {
        const current = source[this.currentSongIndex];
        if (current) {
          items.push(this._songToPreviewItem(current));
        }
      } else if (source.length) {
        const total = source.length;
        let idx = this.currentSongIndex;
        let steps = 0;
        while (items.length < count && steps < total) {
          idx = (idx + 1) % total;
          steps++;
          const candidate = source[idx];
          if (!candidate) continue;
          if (idx <= this.currentSongIndex && !this.isPlaylistLooping) break;
          if (skip?.(candidate)) continue;
          items.push(this._songToPreviewItem(candidate));
          if (idx === this.currentSongIndex) break;
        }
      }
    }
    return items.slice(0, count);
  }
  getPreviousSongsPreview(count = 3) {
    const source = this._getPreviewSource();
    const items = [];
    if (!source.length) {
      return items;
    }
    const total = source.length;
    const skip = this._navSkipFilter();
    let idx = this.currentSongIndex;
    let steps = 0;
    while (items.length < count && steps < total) {
      idx = (idx - 1 + total) % total;
      steps++;
      const candidate = source[idx];
      if (!candidate) continue;
      if (skip?.(candidate)) continue;
      items.push(this._songToPreviewItem(candidate));
      if (idx === this.currentSongIndex) break;
    }
    return items.slice(0, count);
  }
  _buildTransportPreviewPopup(items, label) {
    const popup = document.createElement('div');
    popup.className = 'transport-preview-popup';
    const title = document.createElement('div');
    title.className = 'transport-preview-title';
    title.textContent = label;
    popup.appendChild(title);
    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'transport-preview-empty';
      empty.textContent = 'Nothing queued.';
      popup.appendChild(empty);
      return popup;
    }
    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'transport-preview-item';
      if (item.isMarker) {
        row.classList.add('transport-preview-marker');
        row.innerHTML = `<i class="fas fa-info-circle"></i><span>${this.escapeHtml(item.name)}</span>`;
      } else {
        row.innerHTML = `\n          <img class="transport-preview-thumb" src="${this.escapeHtml(item.thumbnailUrl)}" alt="" loading="lazy">\n          <div class="transport-preview-info">\n            <div class="transport-preview-name">${this.escapeHtml(item.name)}</div>\n            ${item.author ? `<div class="transport-preview-author">${this.escapeHtml(item.author)}</div>` : ''}\n          </div>\n        `;
      }
      popup.appendChild(row);
    });
    return popup;
  }
  showTransportPreview(anchorEl, direction) {
    this.hideTransportPreview();
    const items = direction === 'next' ? this.getUpcomingSongsPreview(3) : this.getPreviousSongsPreview(3);
    const label = direction === 'next' ? 'Next Up' : 'Previously Played';
    const popup = this._buildTransportPreviewPopup(items, label);
    document.body.appendChild(popup);
    const rect = anchorEl.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    let top = rect.top - popupRect.height - 10;
    if (top < 8) {
      top = rect.bottom + 10;
    }
    let left = rect.left + rect.width / 2 - popupRect.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - popupRect.width - 8));
    popup.style.top = `${top + window.scrollY}px`;
    popup.style.left = `${left + window.scrollX}px`;
    requestAnimationFrame(() => popup.classList.add('visible'));
    this._transportPreviewEl = popup;
  }
  hideTransportPreview() {
    if (this._transportPreviewEl) {
      this._transportPreviewEl.remove();
      this._transportPreviewEl = null;
    }
  }
  setupTransportHoverPreviews() {
    const bind = (id, direction) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      let hoverTimer = null;
      btn.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => this.showTransportPreview(btn, direction), 500);
      });
      btn.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimer);
        this.hideTransportPreview();
      });
      btn.addEventListener('click', () => {
        clearTimeout(hoverTimer);
        this.hideTransportPreview();
      });
    };
    bind('prevBtn', 'prev');
    bind('nextBtn', 'next');
    bind('npPrevBtn', 'prev');
    bind('npNextBtn', 'next');
  }
  seekMusic(e) {
    const isLocal = this.isLocalPlayback && this.localAudio;
    const duration = isLocal ? this.localAudio.duration || 0 : this.ytPlayer ? this.ytPlayer.getDuration() : 0;
    if (!duration) {
      return;
    }
    let clickPosition;
    if (e.type === 'touchstart' || e.type === 'touchmove') {
      const touch = e.touches[0] || e.changedTouches[0];
      const rect = this.elements.progressBar.getBoundingClientRect();
      clickPosition = (touch.clientX - rect.left) / rect.width;
    } else {
      clickPosition = e.offsetX / this.elements.progressBar.offsetWidth;
    }
    clickPosition = Math.max(0, Math.min(1, clickPosition));
    const seekTime = duration * clickPosition;
    if (isLocal) {
      this.localAudio.currentTime = seekTime;
    } else {
      if (!this.ytPlayer) {
        return;
      }
      this.ytPlayer.seekTo(seekTime, true);
    }
    this._syncTransportDisplays(seekTime, duration);
    this.updateHighlightedLyric(seekTime, this.currentLyrics ?? [], this.currentTimings ?? []);
  }
  seekBy(seconds) {
    if (this.isLocalPlayback && this.localAudio) {
      const duration = this.localAudio.duration || 0;
      if (!duration) {
        return;
      }
      this.localAudio.currentTime = Math.max(0, Math.min(duration, this.localAudio.currentTime + seconds));
      const current = this.localAudio.currentTime;
      this._syncTransportDisplays(current, duration);
      this.updateHighlightedLyric(current, this.currentLyrics ?? [], this.currentTimings ?? []);
      return;
    }
    if (!this.ytPlayer || !this.ytPlayerReady) {
      return;
    }
    try {
      const duration = this.ytPlayer.getDuration();
      if (!duration) {
        return;
      }
      const current = this.ytPlayer.getCurrentTime();
      const target = Math.max(0, Math.min(duration, current + seconds));
      this.ytPlayer.seekTo(target, true);
      this._syncTransportDisplays(target, duration);
      this.updateHighlightedLyric(target, this.currentLyrics ?? [], this.currentTimings ?? []);
    } catch (error) {
      console.warn('seekBy failed:', error);
    }
  }
  setVolume(volume) {
    if (this.ytPlayer) {
      this.ytPlayer.setVolume(volume);
    }
    if (this.isLocalPlayback && this.localAudio) {
      this.localAudio.volume = volume / 100;
    }
    this.savedVolume = volume;
    this.saveSetting('volume', volume);
    if (this.elements.volumeSlider && this.elements.volumeSlider.value != volume) {
      this.elements.volumeSlider.value = volume;
    }
    const npVolumeSlider = document.getElementById('npVolumeSlider');
    if (npVolumeSlider && npVolumeSlider.value != volume) {
      npVolumeSlider.value = volume;
    }
  }
  adjustVolume(change) {
    if (!this.elements.volumeSlider) {
      return;
    }
    const currentVolume = parseFloat(this.elements.volumeSlider.value);
    let newVolume = Math.min(100, Math.max(0, currentVolume + change * 100));
    this.elements.volumeSlider.value = newVolume;
    this.setVolume(newVolume);
    this.showVolumeIndicator(newVolume);
  }
  showVolumeIndicator(volumeLevel, text = `Volume: ${Math.round(volumeLevel)}%`) {
    let volumeIndicator = document.getElementById('volumeIndicator');
    if (!volumeIndicator) {
      volumeIndicator = document.createElement('div');
      volumeIndicator.id = 'volumeIndicator';
      volumeIndicator.style.position = 'fixed';
      volumeIndicator.style.bottom = '20px';
      volumeIndicator.style.left = '50%';
      volumeIndicator.style.transform = 'translateX(-50%)';
      volumeIndicator.style.background = 'rgba(0, 0, 0, 0.7)';
      volumeIndicator.style.color = 'white';
      volumeIndicator.style.padding = '10px 20px';
      volumeIndicator.style.borderRadius = '5px';
      volumeIndicator.style.zIndex = '1000';
      volumeIndicator.style.opacity = '0';
      volumeIndicator.style.transition = 'opacity 0.3s';
      document.body.appendChild(volumeIndicator);
    }
    volumeIndicator.textContent = text;
    volumeIndicator.style.opacity = '1';
    clearTimeout(this.volumeIndicatorTimeout);
    this.volumeIndicatorTimeout = setTimeout(() => {
      volumeIndicator.style.opacity = '0';
    }, 1500);
  }
  toggleLoop() {
    this.isLooping = !this.isLooping;
    this.elements.loopBtn.classList.toggle('active', this.isLooping);
    this.updatePlayerUI();
    this.saveSetting('isLooping', this.isLooping);
  }
  togglePlaylistLoop() {
    this.isPlaylistLooping = !this.isPlaylistLooping;
    this.updatePlaylistLoopButton();
    this.saveSetting('isPlaylistLooping', this.isPlaylistLooping);
  }
  updatePlaylistLoopButton() {
    if (this.elements.loopPlaylistBtn) {
      if (this.isPlaylistLooping) {
        this.elements.loopPlaylistBtn.classList.add('active');
      } else {
        this.elements.loopPlaylistBtn.classList.remove('active');
      }
    }
  }
  toggleAutoplay() {
    this.isAutoplayEnabled = !this.isAutoplayEnabled;
    if (this.elements.autoplayBtn) {
      this.elements.autoplayBtn.classList.toggle('active', this.isAutoplayEnabled);
    }
    this.updatePlayerUI();
    if (this.db) {
      this.saveSetting('autoplay', this.isAutoplayEnabled).catch(error => {
        console.error('Error saving autoplay setting:', error);
      });
    }
  }
  initializeAutoplay() {
    if (!this.db) {
      this.isAutoplayEnabled = true;
      if (this.elements.autoplayBtn) {
        this.elements.autoplayBtn.classList.toggle('active', this.isAutoplayEnabled);
      }
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const request = store.get('autoplay');
    request.onsuccess = () => {
      const savedAutoplay = request.result ? request.result.value : true;
      this.isAutoplayEnabled = savedAutoplay;
      if (this.elements.autoplayBtn) {
        this.elements.autoplayBtn.classList.toggle('active', this.isAutoplayEnabled);
      }
    };
    request.onerror = event => {
      console.error('Error loading autoplay setting:', event.target.error);
      this.isAutoplayEnabled = true;
      if (this.elements.autoplayBtn) {
        this.elements.autoplayBtn.classList.toggle('active', this.isAutoplayEnabled);
      }
    };
  }
  setPlaybackSpeed(speed) {
    this.currentSpeed = speed;
    this.elements.speedBtn.textContent = speed + 'x';
    const npSpeedBtn = document.getElementById('npSpeedBtn');
    if (npSpeedBtn) {
      npSpeedBtn.textContent = speed + 'x';
    }
    this.elements.speedOptions.classList.remove('show');
    if (this.ytPlayer) {
      this.ytPlayer.setPlaybackRate(speed);
    }
    if (this.isLocalPlayback && this.localAudio) {
      this.localAudio.playbackRate = speed;
    }
    this.saveSetting('playbackSpeed', speed).catch(err => {
      console.error('Error saving playback speed:', err);
    });
  }
  toggleSpeedOptions() {
    this.elements.speedOptions.classList.toggle('show');
    if (this.elements.speedOptions.classList.contains('show')) {
      setTimeout(() => {
        const closeSpeedMenu = e => {
          if (!this.elements.speedBtn.contains(e.target) && !this.elements.speedOptions.contains(e.target)) {
            this.elements.speedOptions.classList.remove('show');
            document.removeEventListener('click', closeSpeedMenu);
          }
        };
        document.addEventListener('click', closeSpeedMenu);
      }, 0);
    }
  }
  restartCurrentSong() {
    if (this.isLocalPlayback && this.localAudio) {
      this.localAudio.currentTime = 0;
      this._syncTransportDisplays(0, this.localAudio.duration || 0);
      this.updateHighlightedLyric(0, this.currentLyrics ?? [], this.currentTimings ?? []);
      return;
    }
    if (this.ytPlayer) {
      this.ytPlayer.seekTo(0, true);
      this._syncTransportDisplays(0, this.ytPlayer.getDuration());
      this.updateHighlightedLyric(0, this.currentLyrics ?? [], this.currentTimings ?? []);
    }
  }
  temporarilySkipSong(entryId) {
    if (this.temporarilySkippedSongs.has(entryId)) {
      this.temporarilySkippedSongs.delete(entryId);
    } else {
      this.temporarilySkippedSongs.add(entryId);
    }
    this.renderPlaylistSidebar();
    if (this.currentPlaylist && this.isPlaying) {
      const currentSongEntryId = this.currentPlaylist.songs[this.currentSongIndex].entryId || 'id_' + this.currentPlaylist.songs[this.currentSongIndex].videoId;
      if (entryId === currentSongEntryId) {
        this.playNextNonSkippedSong();
      } else {
        this.updatePlayerUI();
      }
    } else {
      this.updatePlayerUI();
    }
  }
  playNextNonSkippedSong() {
    if (!this.currentPlaylist || !this.currentPlaylist.songs.length) {
      return;
    }
    const nextIndex = this._playableIndex(1);
    if (nextIndex === null) {
      this._noPlayableSong();
      return;
    }
    if (nextIndex === -1) {
      this._haltPlayback();
      return;
    }
    this.currentSongIndex = nextIndex;
    this.currentSong = this.currentPlaylist.songs[this.currentSongIndex];
    this.saveRecentlyPlayedSong(this.currentPlaylist.songs[this.currentSongIndex]);
    this.playSongById(this.currentPlaylist.songs[nextIndex].videoId);
    this.updateCurrentSongDisplay();
  }
  isSongTemporarilySkipped(song) {
    const entryId = song.entryId || 'id_' + song.videoId;
    return this.temporarilySkippedSongs.has(entryId);
  }
  playLocalAudio(url) {
    if (this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch (error) {}
    }
    if (!this.localAudio) {
      this.localAudio = new Audio();
      let _lastUpdate = 0;
      this.localAudio.addEventListener('timeupdate', () => {
        if (!this.isLocalPlayback) {
          return;
        }
        const now = Date.now();
        if (now - _lastUpdate < 500) {
          return;
        }
        _lastUpdate = now;
        const current = this.localAudio.currentTime;
        const duration = this.localAudio.duration || 0;
        if (duration > 0 && !this.isTabVisible) {
          this._trackPlayStat(current, duration);
        } else if (duration > 0) {
          const pct = current / duration * 100;
          if (this.elements.progressBar) {
            this.elements.progressBar.value = pct;
          }
          const npBar = document.getElementById('npProgressBar');
          const npTime = document.getElementById('npTimeDisplay');
          if (npBar) {
            npBar.value = pct;
          }
          if (npTime) {
            npTime.textContent = `${this.formatTime(current)}/${this.formatTime(duration)}`;
          }
          if (this.elements.timeDisplay) {
            this.elements.timeDisplay.textContent = `${this.formatTime(current)}/${this.formatTime(duration)}`;
          }
          this.updateHighlightedLyric(current, this.currentLyrics ?? [], this.currentTimings ?? []);
          this._trackPlayStat(current, duration);
        }
      });
      this.localAudio.addEventListener('ended', () => {
        if (!this.isLocalPlayback) {
          return;
        }
        this.isPlaying = false;
        if (this.elements.progressBar) {
          this.elements.progressBar.value = 0;
        }
        if (this.elements.timeDisplay) {
          this.elements.timeDisplay.textContent = '0:00/0:00';
        }
        if (this.isLooping) {
          this.localAudio.currentTime = 0;
          this.localAudio.play().catch(e => console.warn('Loop replay failed:', e));
          this.isPlaying = true;
        } else if (this.isAutoplayEnabled) {
          this.isLocalPlayback = false;
          this.playNextSong();
        }
        this.updatePlayerUI();
      });
      this.localAudio.addEventListener('pause', () => {
        if (!this.isLocalPlayback) {
          return;
        }
        this.isPlaying = false;
        this.updatePlayerUI();
        this.stopListeningTimeTracking();
        this.idleVisualizerAudio();
        this.updatePageTitle();
        this._discordScheduleSend();
      });
      this.localAudio.addEventListener('play', () => {
        if (!this.isLocalPlayback) {
          return;
        }
        this.isPlaying = true;
        this.updatePlayerUI();
        this.startListeningTimeTracking();
        this.resumeVisualizerAudio();
        this.startVisualizer();
        this._discordScheduleSend();
      });
      this.localAudio.addEventListener('seeked', () => {
        if (this.isLocalPlayback) {
          this._discordScheduleSend();
        }
      });
    }
    if (this.localAudio.src?.startsWith('blob:')) {
      URL.revokeObjectURL(this.localAudio.src);
    }
    this.localAudio.src = url;
    this.localAudio.volume = (this.savedVolume ?? 100) / 100;
    this.localAudio.playbackRate = this.currentSpeed || 1;
    this.isLocalPlayback = true;
    this.isPlaying = true;
    if (this.elements.progressBar) {
      this.elements.progressBar.value = 0;
    }
    if (this.elements.timeDisplay) {
      this.elements.timeDisplay.textContent = '0:00/0:00';
    }
    if (this.isVisualizerShown()) {
      this.attachVisualizerAnalyser();
      this.resumeVisualizerAudio();
    }
    this.localAudio.play().catch(e => console.error('Local audio play failed:', e));
    this.updatePlayerUI();
    this.updatePageTitle();
    this._discordScheduleSend();
  }
  updateProgressBar() {
    if (!this.elements.progressBar) {
      return;
    }
    if (!this.isTabVisible) {
      return;
    }
    if (this.isLocalPlayback) {
      return;
    }
    if (!this.ytPlayer) {
      return;
    }
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
    this.progressInterval = setInterval(() => {
      if (!this.isTabVisible || !this.ytPlayer || this.isLocalPlayback) {
        return;
      }
      try {
        const playerState = this.ytPlayer.getPlayerState();
        if (playerState !== YT.PlayerState.PLAYING) {
          return;
        }
        const currentTime = this.ytPlayer.getCurrentTime() || 0;
        const duration = this.ytPlayer.getDuration() || 0;
        if (duration > 0) {
          const progressPercent = currentTime / duration * 100;
          this.elements.progressBar.value = progressPercent;
          const npBar = document.getElementById('npProgressBar');
          const npTime = document.getElementById('npTimeDisplay');
          if (npBar) {
            npBar.value = progressPercent;
          }
          if (npTime) {
            npTime.textContent = `${this.formatTime(currentTime)}/${this.formatTime(duration)}`;
          }
          if (this.elements.timeDisplay) {
            this.elements.timeDisplay.textContent = `${this.formatTime(currentTime)}/${this.formatTime(duration)}`;
          }
          this.updateHighlightedLyric(currentTime, this.currentLyrics ?? [], this.currentTimings ?? []);
        }
      } catch (error) {
        console.error('Error updating progress bar:', error);
      }
    }, this.batteryActive('updates') ? 3000 : 1200);
  }
  updatePlayerUI() {
    this.syncAlbumArtBackdrop();
    this.syncMixLabPlayback();
    let currentSong;
    if (this.currentPlaylist && this.currentPlaylist.songs[this.currentSongIndex]) {
      currentSong = this.currentPlaylist.songs[this.currentSongIndex];
    } else if (this.songLibrary[this.currentSongIndex]) {
      currentSong = this.songLibrary[this.currentSongIndex];
    } else {
      if (this.ytPlayer && this.ytPlayer.getVideoData) {
        try {
          const videoData = this.ytPlayer.getVideoData();
          const currentVideoId = videoData.video_id;
          currentSong = this.songLibrary.find(s => s.videoId === currentVideoId) || this.currentPlaylist && this.currentPlaylist.songs.find(s => s.videoId === currentVideoId);
        } catch (error) {
          console.warn('Could not get current video data:', error);
        }
      }
    }
    if (!currentSong) {
      this.elements.currentSongName.textContent = 'No Song Playing';
      this.elements.nextSongName.textContent = '-';
      const playPauseIcon = this.elements.playPauseBtn.querySelector('i');
      if (playPauseIcon) {
        playPauseIcon.classList.remove('fa-play', 'fa-pause');
        playPauseIcon.classList.add('fa-play');
      }
      this.updatePageTitle();
      this.syncMediaSession(null);
      return;
    }
    this.elements.currentSongName.textContent = currentSong.name;
    if (!this.isAutoplayEnabled) {
      this.elements.nextSongName.textContent = 'Autoplay disabled';
    } else if (this.isLooping) {
      this.elements.nextSongName.textContent = currentSong.name;
    } else if (this.songQueue.length > 0) {
      const next = this.songQueue[0];
      if (next.type === 'stop') {
        this.elements.nextSongName.textContent = 'Stop Autoplay';
      } else if (next.type === 'loop') {
        this.elements.nextSongName.textContent = 'Loop Previous Song Forever';
      } else {
        this.elements.nextSongName.textContent = `Queue: ${next.name}`;
      }
    } else {
      const source = this.currentPlaylist ? this.currentPlaylist.songs : this.songLibrary;
      if (this.currentSongIndex === source.length - 1 && !this.isPlaylistLooping) {
        this.elements.nextSongName.textContent = 'End of playlist';
      } else {
        const nextSongIndex = (this.currentSongIndex + 1) % source.length;
        this.elements.nextSongName.textContent = source[nextSongIndex].name;
      }
    }
    const playPauseIcon = this.elements.playPauseBtn.querySelector('i');
    if (playPauseIcon) {
      playPauseIcon.classList.remove('fa-play', 'fa-pause');
      playPauseIcon.classList.add(this.isPlaying ? 'fa-pause' : 'fa-play');
    }
    if (this.elements.autoplayBtn) {
      this.elements.autoplayBtn.classList.toggle('active', this.isAutoplayEnabled);
    }
    if (this.currentPlaylist && this.isSidebarVisible) {
      this.renderPlaylistSidebar();
    }
    this.updatePageTitle();
    this.syncMediaSession(currentSong);
    this.updateNowPlayingView();
  }
  watchInstallPrompt() {
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      this.installPrompt = event;
      this.syncInstallButton();
    });
    window.addEventListener('appinstalled', () => {
      this.installPrompt = null;
      this.syncInstallButton();
      this.requestPersistentStorage(true);
      this.showNotification('SweetEscape is installed', 'success');
    });
  }
  syncInstallButton() {
    if (this.elements.installAppGroup) {
      this.elements.installAppGroup.style.display = this.installPrompt ? '' : 'none';
    }
  }
  async installApp() {
    const prompt = this.installPrompt;
    if (!prompt) {
      return;
    }
    this.installPrompt = null;
    this.syncInstallButton();
    await prompt.prompt();
  }
  requestPersistentStorage(retry = false) {
    if ((this.persistRequest && !retry) || !navigator.storage?.persist || !this.songLibrary.length) {
      return this.persistRequest;
    }
    this.persistRequest = navigator.storage.persisted().then(persisted => persisted || navigator.storage.persist()).catch(() => false);
    return this.persistRequest;
  }
  setupMediaSession() {
    if (!('mediaSession' in navigator)) {
      return;
    }
    const actions = {
      play: () => {
        if (!this.isPlaying) {
          this.togglePlayPause();
        }
      },
      pause: () => {
        if (this.isPlaying) {
          this.togglePlayPause();
        }
      },
      previoustrack: () => this.playPreviousSong(),
      nexttrack: () => this.playNextSong(),
      seekbackward: details => this.seekBy(-(details.seekOffset || 10)),
      seekforward: details => this.seekBy(details.seekOffset || 10)
    };
    Object.entries(actions).forEach(([ action, handler ]) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {}
    });
  }
  syncMediaSession(song) {
    if (!('mediaSession' in navigator)) {
      return;
    }
    const session = navigator.mediaSession;
    session.playbackState = !song ? 'none' : this.isPlaying ? 'playing' : 'paused';
    const disguised = this.priorityModeActive ? document.title : '';
    const album = this.currentPlaylist?.name || 'SweetEscape';
    const key = song ? [ song.id, song.name, song.author, song.thumbnailUrl, album, disguised ].join('|') : '';
    if (key === this.mediaSessionKey) {
      return;
    }
    this.mediaSessionKey = key;
    if (!song) {
      session.metadata = null;
    } else if (disguised) {
      session.metadata = new MediaMetadata({
        title: disguised
      });
    } else {
      session.metadata = new MediaMetadata({
        title: song.name,
        artist: song.author || '',
        album,
        artwork: [ {
          src: song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`
        } ]
      });
    }
  }
  formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
      return '0:00';
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
  formatDuration(seconds) {
    if (!seconds || seconds <= 0) {
      return '0:00';
    }
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    } else {
      return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }
  }
  setupYouTubePlayer(force = false) {
    if (this.ytPlayer) {
      return;
    }
    this.ytPlayerDeferred = !force && this.dataSaverActive('player');
    if (this.ytPlayerDeferred) {
      return;
    }
    if (window.YT && window.YT.Player) {
      this.initializeYouTubePlayer();
    } else {
      window.onYouTubeIframeAPIReady = () => this.initializeYouTubePlayer();
    }
  }
  initializeYouTubePlayer() {
    this.ytPlayer = new YT.Player('ytPlayer', {
      host: AdvancedMusicPlayer.YOUTUBE_HOST,
      height: '1',
      width: '1',
      playerVars: {
        rel: 0,
        showinfo: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        autoplay: 0,
        iv_load_policy: 3,
        cc_load_policy: 0,
        cc_lang_pref: 'en',
        hl: 'en',
        enablejsapi: 1,
        origin: window.location.origin,
        widget_referrer: window.location.href
      },
      events: {
        onReady: () => {
          this.onPlayerReady();
          this.ytPlayerReady = true;
          if (this.pendingYouTubeVideo) {
            const videoId = this.pendingYouTubeVideo;
            this.pendingYouTubeVideo = null;
            this.playSongById(videoId);
          }
        },
        onStateChange: this.onPlayerStateChange.bind(this),
        onError: this.onPlayerError.bind(this)
      }
    });
  }
  onPlayerReady() {
    this.ytPlayer.setVolume(this.savedVolume ?? 100);
    this.initializeAutoplay();
  }
  onPlayerError(event) {
    console.error('YouTube player error:', event.data);
    switch (event.data) {
     case 2:
      console.error('Invalid video ID');
      break;

     case 5:
      console.error('Video not available in HTML5 player');
      break;

     case 100:
      console.error('Video not found or private');
      break;

     case 101:
     case 150:
      console.error('Video not allowed to be played in embedded players');
      break;
    }
    if (this.isAutoplayEnabled) {
      setTimeout(() => {
        this.playNextSong();
      }, 1e3);
    }
  }
  onPlayerStateChange(event) {
    if (this.isLocalPlayback) {
      return;
    }
    if (event.data === YT.PlayerState.ENDED) {
      setTimeout(() => {
        if (this.isLooping) {
          if (this.ytPlayer) {
            this.ytPlayer.seekTo(0, true);
            this.ytPlayer.playVideo();
          }
        } else if (this.isAutoplayEnabled) {
          this.playNextSong();
        } else {
          this.isPlaying = false;
          this.updatePlayerUI();
        }
      }, 0);
      if (this.elements.progressBar) {
        this.elements.progressBar.value = 0;
      }
      if (this.elements.timeDisplay) {
        this.elements.timeDisplay.textContent = '0:00/0:00';
      }
    } else if (event.data === YT.PlayerState.PAUSED) {
      this.isPlaying = false;
      this.updatePlayerUI();
      this._discordScheduleSend();
      this.stopListeningTimeTracking();
      this.updatePageTitle();
      clearInterval(this.progressInterval);
      this.progressInterval = null;
      clearInterval(this.lyricsInterval);
      this.lyricsInterval = null;
    } else if (event.data === YT.PlayerState.PLAYING) {
      this.isPlaying = true;
      this.updatePlayerUI();
      this._discordScheduleSend();
      if (this.currentSpeed !== 1) {
        this.ytPlayer.setPlaybackRate(this.currentSpeed);
      }
      if (this.isTabVisible) {
        this.updateProgressBar();
      }
      this.startListeningTimeTracking();
      if (document.getElementById('lyrics') && document.getElementById('lyrics').classList.contains('active')) {
        if (!this.currentLyrics?.length || this._lyricsPaneVideoId !== this.currentSong?.videoId) {
          this.renderLyricsTab();
        } else {
          const currentTime = this.ytPlayer.getCurrentTime();
          this.updateHighlightedLyric(currentTime, this.currentLyrics, this.currentTimings);
          this._startLyricsInterval();
        }
      }
    }
    if (event.data === YT.PlayerState.PLAYING) {
      this.startVisualizer();
    }
  }
  togglePlaylistSidebar() {
    if (this.isSidebarVisible) {
      this.hideSidebar();
    } else {
      this.showSidebar();
    }
  }
  showSidebar() {
    if (!this.currentPlaylist) {
      return;
    }
    this.elements.currentPlaylistSidebar.classList.add('visible');
    this.isSidebarVisible = true;
    this.applyPlaylistSidebarMode();
    this.renderPlaylistSidebar();
  }
  hideSidebar() {
    this.elements.currentPlaylistSidebar.classList.remove('visible');
    this.isSidebarVisible = false;
    document.body.classList.remove('playlist-expanded-active');
    delete document.body.dataset.playlistPanel;
    if (this.elements.sidebarSearchInput) {
      this.elements.sidebarSearchInput.value = '';
    }
  }
  renderPlaylistSidebar() {
    if (!this.currentPlaylist) {
      return;
    }
    this.elements.sidebarPlaylistName.textContent = this.currentPlaylist.name;
    if (this.elements.playlistTotalDuration) {
      this.elements.playlistTotalDuration.textContent = this.getPlaylistDurationText();
    }
    this.updatePlaylistLoopButton();
    this.elements.sidebarPlaylistSongs.innerHTML = '';
    if (this.playlistSidebarMode === 'expanded') {
      this.renderPlaylistSidebarExpandedMode();
    } else {
      this.renderPlaylistSidebarOverlayMode();
    }
    if (this.currentPlaylist.songs.length > 0) {
      const activeElement = this.elements.sidebarPlaylistSongs.querySelector('.sidebar-song-item.active, .sidebar-song-card.active');
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }
    const term = this.elements.sidebarSearchInput ? this.elements.sidebarSearchInput.value.trim() : '';
    if (term) {
      this.filterPlaylistSidebarSongs(term);
    }
  }
  renderPlaylistSidebarExpandedMode() {
    const fragment = document.createDocumentFragment();
    const library = this._libraryByVideoId();
    this.currentPlaylist.songs.forEach((song, index) => {
      const source = library.get(song.videoId) || song;
      const songCard = document.createElement('div');
      songCard.classList.add('sidebar-song-card');
      const entryId = song.entryId || 'id_' + song.videoId;
      const skipped = this.temporarilySkippedSongs.has(entryId);
      songCard.dataset.entryId = entryId;
      songCard.classList.toggle('active', index === this.currentSongIndex);
      songCard.classList.toggle('temporarily-skipped', skipped);
      songCard.innerHTML = `<div class="song-card-info"><div class="song-card-title"></div><div class="song-card-meta"></div></div><div class="song-card-actions"><button type="button" class="song-card-btn play-btn" title="Play this song"><i class="fas fa-play"></i></button><button type="button" class="song-card-btn skip-btn${skipped ? ' active' : ''}" title="${skipped ? 'Stop skipping' : 'Skip for now'}"><i class="fas fa-ban"></i></button></div>`;
      songCard.prepend(this._buildCoverImage(source, 'song-card-thumbnail'));
      songCard.querySelector('.song-card-title').textContent = source.name;
      songCard.querySelector('.song-card-meta').textContent = [ `#${index + 1}`, source.author ].filter(Boolean).join(' · ');
      songCard.querySelector('.play-btn').addEventListener('click', e => {
        e.stopPropagation();
        if (!this.temporarilySkippedSongs.has(entryId)) {
          this.playSongFromPlaylist(index);
        }
      });
      songCard.querySelector('.skip-btn').addEventListener('click', e => {
        e.stopPropagation();
        this.temporarilySkipSong(entryId);
      });
      songCard.addEventListener('click', e => {
        if (!e.target.closest('.song-card-btn') && !this.temporarilySkippedSongs.has(entryId)) {
          this.playSongFromPlaylist(index);
        }
      });
      fragment.appendChild(songCard);
    });
    this.elements.sidebarPlaylistSongs.appendChild(fragment);
  }
  renderPlaylistSidebarOverlayMode() {
    const fragment = document.createDocumentFragment();
    const library = this._libraryByVideoId();
    this.currentPlaylist.songs.forEach((song, index) => {
      const source = library.get(song.videoId) || song;
      const songElement = document.createElement('div');
      songElement.classList.add('sidebar-song-item');
      const entryId = song.entryId || 'id_' + song.videoId;
      songElement.dataset.entryId = entryId;
      songElement.classList.toggle('active', index === this.currentSongIndex);
      songElement.classList.toggle('temporarily-skipped', this.temporarilySkippedSongs.has(entryId));
      songElement.innerHTML = `<span class="sidebar-song-index">${index + 1}</span><span class="sidebar-song-text"><span class="sidebar-song-title"></span><span class="sidebar-song-artist"></span></span>`;
      songElement.querySelector('.sidebar-song-title').textContent = source.name;
      songElement.querySelector('.sidebar-song-artist').textContent = source.author || '';
      songElement.addEventListener('click', () => {
        if (!this.isLongPressing) {
          this.playSongFromPlaylist(index);
        }
      });
      songElement.addEventListener('mousedown', () => {
        clearTimeout(this.longPressTimer);
        this.isLongPressing = false;
        this.longPressTimer = setTimeout(() => {
          this.isLongPressing = true;
          this.temporarilySkipSong(entryId);
          setTimeout(() => {
            this.isLongPressing = false;
          }, 300);
        }, 400);
      });
      const cancelLongPress = () => {
        clearTimeout(this.longPressTimer);
      };
      songElement.addEventListener('mouseup', cancelLongPress);
      songElement.addEventListener('mouseleave', cancelLongPress);
      songElement.addEventListener('touchstart', e => {
        clearTimeout(this.longPressTimer);
        this.isLongPressing = false;
        this.longPressTimer = setTimeout(() => {
          this.isLongPressing = true;
          this.temporarilySkipSong(entryId);
          setTimeout(() => {
            this.isLongPressing = false;
          }, 300);
          e.preventDefault();
        }, 400);
      });
      songElement.addEventListener('touchend', cancelLongPress);
      songElement.addEventListener('touchcancel', cancelLongPress);
      fragment.appendChild(songElement);
    });
    this.elements.sidebarPlaylistSongs.appendChild(fragment);
  }
  applyPlaylistSidebarMode() {
    const sidebar = this.elements.currentPlaylistSidebar;
    const expanded = this.playlistSidebarMode === 'expanded';
    const side = this.playlistSidebarSides[this.playlistSidebarMode];
    sidebar.classList.toggle('expanded-mode', expanded);
    sidebar.dataset.side = side;
    document.body.classList.toggle('playlist-expanded-active', expanded && this.isSidebarVisible);
    if (this.isSidebarVisible) {
      document.body.dataset.playlistPanel = side;
    } else {
      delete document.body.dataset.playlistPanel;
    }
    const modeBtn = this.elements.sidebarModeToggleBtn;
    if (modeBtn) {
      modeBtn.querySelector('i').className = `fas ${expanded ? 'fa-compress' : 'fa-expand'}`;
      modeBtn.title = expanded ? 'Switch to the overlay panel' : 'Switch to the expanded panel';
    }
    if (this.elements.sidebarSideToggleBtn) {
      this.elements.sidebarSideToggleBtn.title = side === 'left' ? 'Move to the right' : 'Move to the left';
    }
    if (this.elements.sidebarSearchInput) {
      this.elements.sidebarSearchInput.value = '';
    }
  }
  togglePlaylistSidebarMode() {
    this.playlistSidebarMode = this.playlistSidebarMode === 'overlay' ? 'expanded' : 'overlay';
    localStorage.setItem('playlistSidebarMode', this.playlistSidebarMode);
    this.applyPlaylistSidebarMode();
    if (this.isSidebarVisible) {
      this.renderPlaylistSidebar();
    }
  }
  togglePlaylistSidebarSide() {
    const mode = this.playlistSidebarMode;
    this.playlistSidebarSides[mode] = this.playlistSidebarSides[mode] === 'left' ? 'right' : 'left';
    localStorage.setItem('playlistSidebarSides', JSON.stringify(this.playlistSidebarSides));
    this.applyPlaylistSidebarMode();
  }
  setupPlaylistSidebarModeListeners() {
    this.elements.sidebarModeToggleBtn?.addEventListener('click', () => this.togglePlaylistSidebarMode());
    this.elements.sidebarSideToggleBtn?.addEventListener('click', () => this.togglePlaylistSidebarSide());
    this.elements.sidebarSearchInput?.addEventListener('input', e => this.filterPlaylistSidebarSongs(e.target.value));
    const savedMode = localStorage.getItem('playlistSidebarMode');
    if (savedMode === 'expanded' || savedMode === 'overlay') {
      this.playlistSidebarMode = savedMode;
    }
    try {
      const savedSides = JSON.parse(localStorage.getItem('playlistSidebarSides') || '{}');
      [ 'overlay', 'expanded' ].forEach(mode => {
        if (savedSides[mode] === 'left' || savedSides[mode] === 'right') {
          this.playlistSidebarSides[mode] = savedSides[mode];
        }
      });
    } catch (error) {
      console.warn('Ignoring unreadable playlist panel sides:', error);
    }
    this.applyPlaylistSidebarMode();
    this.watchControlBarInset();
  }
  watchToolbarWidths() {
    const observer = new ResizeObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('is-compact', entry.contentRect.width > 0 && entry.contentRect.width < 540);
    }));
    document.querySelectorAll('.search-section').forEach(section => observer.observe(section));
  }
  watchControlBarInset() {
    const sync = () => document.documentElement.style.setProperty('--control-bar-inset', this.getControlBarInset() + 'px');
    const bar = document.querySelector('.now-playing');
    if (bar) {
      new ResizeObserver(sync).observe(bar);
    }
    new MutationObserver(sync).observe(document.body, {
      attributes: true,
      attributeFilter: [ 'class' ]
    });
    sync();
  }
  filterPlaylistSidebarSongs(searchTerm) {
    clearTimeout(this.sidebarSearchDebounceTimer);
    this.sidebarSearchDebounceTimer = setTimeout(() => {
      const term = searchTerm.trim();
      const matches = term ? this._searchMatcher(term) : null;
      const library = this._libraryByVideoId();
      const songs = this.currentPlaylist ? this.currentPlaylist.songs : [];
      this.elements.sidebarPlaylistSongs.querySelectorAll('.sidebar-song-card, .sidebar-song-item').forEach((row, index) => {
        const entry = songs[index];
        const song = entry ? library.get(entry.videoId) || entry : null;
        row.style.display = !matches || song && (matches(song.name) || matches(song.author)) ? '' : 'none';
      });
    }, 50);
  }
  switchTab(tabName) {
    if (tabName !== 'library' && this.libraryEditing) {
      this.finishLibraryEditing();
    }
    this.elements.tabs.forEach(tab => tab.classList.remove('active'));
    this.elements.tabPanes.forEach(pane => pane.classList.remove('active'));
    document.querySelector(`.tab[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
    if (tabName === 'lyrics') {
      this.renderLyricsTab();
    } else {
      clearInterval(this.lyricsInterval);
      this.lyricsInterval = null;
    }
    const nowPlaying = document.querySelector('.now-playing');
    if (tabName === 'nowplaying') {
      if (nowPlaying) {
        nowPlaying.style.display = 'none';
      }
      this.isOnNowPlayingTab = true;
      this.hideCurrentSongSection();
    } else {
      if (nowPlaying) {
        nowPlaying.style.display = '';
      }
      this.isOnNowPlayingTab = false;
      if (this.currentSong) {
        this.showCurrentSongSection();
      }
    }
  }
  cycleToNextTab() {
    if (!this.elements.tabs || this.elements.tabs.length === 0) {
      return;
    }
    const tabElements = Array.from(this.elements.tabs);
    this.currentTabIndex = (this.currentTabIndex + 1) % tabElements.length;
    const nextTabName = tabElements[this.currentTabIndex].dataset.tab;
    this.switchTab(nextTabName);
  }
  initNowPlayingTab() {
    document.getElementById('npPlayPauseBtn')?.addEventListener('click', () => this.togglePlayPause());
    document.getElementById('npPrevBtn')?.addEventListener('click', () => this.playPreviousSong());
    document.getElementById('npNextBtn')?.addEventListener('click', () => this.playNextSong());
    document.getElementById('npLoopBtn')?.addEventListener('click', () => this.toggleLoop());
    document.getElementById('npAutoplayBtn')?.addEventListener('click', () => this.toggleAutoplay());
    document.getElementById('npShowPlaylistBtn')?.addEventListener('click', () => this.togglePlaylistSidebar());
    document.getElementById('npAddToPlaylistBtn')?.addEventListener('click', e => this.openAddToPlaylistMenu(this.currentSong, e.currentTarget));
    document.getElementById('npProgressBar')?.addEventListener('change', e => {
      if (this.isLocalPlayback && this.localAudio) {
        const duration = this.localAudio.duration || 0;
        if (!duration) {
          return;
        }
        const seekTime = e.target.value / 100 * duration;
        this.localAudio.currentTime = seekTime;
        this._syncTransportDisplays(seekTime, duration);
        this.updateHighlightedLyric(seekTime, this.currentLyrics ?? [], this.currentTimings ?? []);
        return;
      }
      if (!this.ytPlayer) {
        return;
      }
      const duration = this.ytPlayer.getDuration();
      const seekTime = e.target.value / 100 * duration;
      this.ytPlayer.seekTo(seekTime, true);
      this._syncTransportDisplays(seekTime, duration);
      this.updateHighlightedLyric(seekTime, this.currentLyrics ?? [], this.currentTimings ?? []);
    });
    document.getElementById('npVolumeSlider')?.addEventListener('input', e => {
      this.setVolume(e.target.value);
      if (this.elements.volumeSlider) {
        this.elements.volumeSlider.value = e.target.value;
      }
    });
    const npSpeedBtn = document.getElementById('npSpeedBtn');
    const npSpeedOptions = document.getElementById('npSpeedOptions');
    npSpeedBtn?.addEventListener('click', e => {
      e.stopPropagation();
      npSpeedOptions?.classList.toggle('show');
    });
    document.querySelectorAll('#npSpeedOptions .speed-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const speed = parseFloat(opt.dataset.speed);
        this.setPlaybackSpeed(speed);
        npSpeedOptions?.classList.remove('show');
      });
    });
    document.addEventListener('click', () => {
      npSpeedOptions?.classList.remove('show');
    });
  }
  showNowPlayingTab() {
    const tab = document.querySelector('.tab[data-tab="nowplaying"]');
    if (tab) {
      tab.classList.add('visible');
    }
    this.elements.tabs = document.querySelectorAll('.tab');
    this.elements.tabPanes = document.querySelectorAll('.tab-pane');
  }
  hideNowPlayingTab() {
    const tab = document.querySelector('.tab[data-tab="nowplaying"]');
    if (tab) {
      tab.classList.remove('visible');
    }
    this.elements.tabs = document.querySelectorAll('.tab');
    this.elements.tabPanes = document.querySelectorAll('.tab-pane');
  }
  updateNowPlayingView() {
    if (!this.currentSong) {
      return;
    }
    const song = this.currentPlaylist ? this.songLibrary.find(s => s.videoId === this.currentSong.videoId) || this.currentSong : this.currentSong;
    const thumb = document.getElementById('npThumbnail');
    const name = document.getElementById('npSongName');
    const author = document.getElementById('npSongAuthor');
    const vol = document.getElementById('npVolumeSlider');
    const ppBtn = document.getElementById('npPlayPauseBtn');
    const loopBtn = document.getElementById('npLoopBtn');
    const autoBtn = document.getElementById('npAutoplayBtn');
    const speedBtn = document.getElementById('npSpeedBtn');
    if (thumb) {
      thumb.src = `https://i.ytimg.com/vi/${song.videoId}/maxresdefault.jpg`;
      thumb.onload = function() {
        if (thumb.naturalHeight <= 90) {
          thumb.onload = null;
          thumb.src = `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`;
        }
      };
      thumb.onerror = () => {
        thumb.onerror = null;
        thumb.onload = null;
        thumb.src = `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`;
      };
    }
    if (name) {
      name.textContent = song.name || '';
    }
    if (author) {
      author.textContent = song.author || '';
    }
    if (vol && this.elements.volumeSlider) {
      vol.value = this.elements.volumeSlider.value;
    }
    if (ppBtn) {
      ppBtn.innerHTML = this.isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    }
    if (loopBtn) {
      loopBtn.classList.toggle('active', this.isLooping);
    }
    if (autoBtn) {
      autoBtn.classList.toggle('active', this.isAutoplayEnabled);
    }
    if (speedBtn) {
      speedBtn.textContent = this.currentSpeed + 'x';
    }
  }
  initializeCurrentSongSection() {
    this.updateCurrentSongDisplay();
  }
  updateCurrentSongDisplay() {
    this.syncAlbumArtBackdrop();
    this._syncLibraryPlayingState();
    if (!this.currentSong) {
      this.hideCurrentSongSection();
      this.hideNowPlayingTab();
      return;
    }
    this.showNowPlayingTab();
    this.updateNowPlayingView();
    if (this._lyricsPaneVideoId !== this.currentSong.videoId && document.getElementById('lyrics')?.classList.contains('active')) {
      this.renderLyricsTab();
    }
    let displaySong = this.currentSong;
    if (this.currentPlaylist) {
      const libMatch = this.songLibrary.find(s => s.videoId === this.currentSong.videoId);
      if (libMatch) {
        displaySong = libMatch;
      }
    }
    this.showCurrentSongSection();
    const thumbnailElement = document.getElementById('currentSongThumbnail');
    const nameElement = document.getElementById('currentSongName');
    const authorElement = document.getElementById('currentSongAuthor');
    if (thumbnailElement) {
      thumbnailElement.src = displaySong.thumbnailUrl || `https://i.ytimg.com/vi/${displaySong.videoId}/default.jpg`;
      thumbnailElement.alt = displaySong.name || 'Current Song';
    }
    if (nameElement) {
      nameElement.textContent = displaySong.name || '';
    }
    if (authorElement) {
      authorElement.textContent = displaySong.author || '';
    }
  }
  showCurrentSongSection() {
    if (this.isOnNowPlayingTab) {
      return;
    }
    const currentSongSection = document.getElementById('currentSongSection');
    if (currentSongSection && currentSongSection.style.display !== 'block') {
      currentSongSection.style.display = 'block';
      this._scheduleExplorerFit();
    }
  }
  hideCurrentSongSection() {
    const currentSongSection = document.getElementById('currentSongSection');
    if (currentSongSection && currentSongSection.style.display !== 'none') {
      currentSongSection.style.display = 'none';
      this._scheduleExplorerFit();
    }
  }
  renderAdditionalDetails() {
    if (!this.elements.additionalDetails) {
      return;
    }
    if (this.isAdditionalDetailsHidden) {
      return;
    }
    this.elements.additionalDetails.innerHTML = '';
    const headerContainer = document.createElement('div');
    headerContainer.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;padding-bottom:6px;border-bottom:1px solid var(--border-color);flex-shrink:0;';
    const headerText = document.createElement('h3');
    headerText.className = 'additional-details-header';
    headerText.textContent = 'Music Explorer';
    headerText.style.cssText = 'margin:0;border:none;padding-bottom:0;';
    const hideBtn = document.createElement('button');
    hideBtn.className = 'hide-details-btn';
    hideBtn.innerHTML = '−';
    const explorerKey = this.keybinds.toggleMusicExplorer[0];
    hideBtn.title = explorerKey ? `[${this.formatKeybind(explorerKey)}] Hide Music Explorer` : 'Hide Music Explorer';
    hideBtn.style.cssText = `background:transparent;border:none;color:var(--bg-primary);font-size:1.2rem;cursor:pointer;padding:4px 8px;border-radius:4px;transition:all 0.2s ease;line-height:1;font-weight:bold;flex-shrink:0;`;
    hideBtn.addEventListener('mouseenter', () => {
      hideBtn.style.color = 'var(--hover-color)';
      hideBtn.style.background = 'var(--bg-secondary)';
    });
    hideBtn.addEventListener('mouseleave', () => {
      hideBtn.style.color = 'var(--bg-primary)';
      hideBtn.style.background = 'transparent';
    });
    hideBtn.addEventListener('click', () => {
      this.toggleAdditionalDetails();
    });
    headerContainer.appendChild(headerText);
    headerContainer.appendChild(hideBtn);
    this.elements.additionalDetails.appendChild(headerContainer);
    const currentSongDiv = document.createElement('div');
    currentSongDiv.id = 'currentSongSection';
    currentSongDiv.className = 'current-song-section';
    currentSongDiv.style.display = 'none';
    currentSongDiv.innerHTML = `\n\t        <h4 class="current-song-title">Now Playing</h4>\n\t        <div class="current-song-container">\n\t            <div class="current-song-thumbnail"><img id="currentSongThumbnail" src="" alt="Current Song" /></div>\n\t            <div class="current-song-info">\n\t                <div class="current-song-name" id="currentSongName"></div>\n\t                <div class="current-song-author" id="currentSongAuthor"></div>\n\t            </div>\n\t        </div>`;
    this.elements.additionalDetails.appendChild(currentSongDiv);
    this.updateCurrentSongDisplay();
    const defs = this._getDefaultSectionOrder();
    const order = this.sectionOrder || defs.map(s => s.key);
    order.forEach(key => {
      switch (key) {
       case 'recentlyListened':
        {
          const limit = this.recentlyPlayedDisplayLimit;
          if (!limit || limit <= 0) {
            return;
          }
          const items = this.getCombinedRecentlyPlayed();
          if (items.length > 0) {
            this.createDetailsSection('Recently Listened To', items.slice(0, limit), 'mixed');
          }
          break;
        }

       case 'recentlyAdded':
        {
          const songs = this._newestSongs(this.recentlyAddedDisplayLimit);
          this._recentlyAddedKey = songs.map(song => song.id).join();
          this.createDetailsSection('Recently Added', songs, 'song');
          break;
        }

       case 'suggested':
        {
          const limit = this.suggestedSongsDisplayLimit;
          if (!limit || limit <= 0) {
            return;
          }
          if (this.songLibrary.length > 0) {
            this.createDetailsSection('Suggested', this.getRandomItems(this.songLibrary, limit), 'song');
          }
          break;
        }

       case 'yourPicks':
        {
          const limit = this.yourPicksDisplayLimit;
          if (!limit || limit <= 0) {
            return;
          }
          const favoriteSongs = this.songLibrary.filter(s => s.favorite);
          if (favoriteSongs.length > 0) {
            this.createDetailsSection('Your Picks', this.getRandomItems(favoriteSongs, limit), 'song');
          }
          break;
        }

       case 'recentPlaylists':
        {
          const limit = this.recentlyPlayedPlaylistsDisplayLimit;
          if (!limit || limit <= 0) {
            return;
          }
          if (this.recentlyPlayedPlaylists.length > 0) {
            this.createDetailsSection('Recently Played Playlists', this.recentlyPlayedPlaylists.slice(0, limit), 'playlist');
          }
          break;
        }
      }
    });
    this._scheduleExplorerFit();
  }
  _scheduleExplorerFit() {
    this._explorerFitFrame ||= requestAnimationFrame(() => {
      this._explorerFitFrame = 0;
      this._fitExplorer();
    });
  }
  _fitExplorer() {
    const box = this.elements.additionalDetails;
    if (!box) {
      return;
    }
    for (const el of box.querySelectorAll('[hidden]')) {
      el.hidden = false;
    }
    box.classList.toggle('is-fitted', this.explorerFit);
    if (!this.explorerFit || !box.getClientRects().length) {
      box.style.height = '';
      return;
    }
    const bar = document.querySelector('.now-playing.controls-center');
    box.style.height = `${Math.max(240, Math.round(innerHeight - box.getBoundingClientRect().top - scrollY - (bar?.offsetHeight || 0) - 24))}px`;
    let over = box.scrollHeight - box.clientHeight;
    if (over <= 0) {
      return;
    }
    const sections = [ ...box.querySelectorAll('.additional-details-section') ].map(section => {
      const items = [ ...section.querySelectorAll('.details-item') ];
      const step = items.length > 1 ? items[1].offsetTop - items[0].offsetTop : items[0]?.offsetHeight || 0;
      return {
        section: section,
        items: items,
        shown: items.length,
        step: step,
        rest: Math.max(0, section.offsetHeight - items.length * step)
      };
    });
    const hideOne = () => {
      const fullest = sections.reduce((a, b) => b.shown >= a.shown ? b : a, {
        shown: 0
      });
      if (!fullest.shown) {
        return 0;
      }
      fullest.items[--fullest.shown].hidden = true;
      if (fullest.shown) {
        return fullest.step;
      }
      fullest.section.hidden = true;
      return fullest.step + fullest.rest;
    };
    while (over > 0) {
      const freed = hideOne();
      if (!freed) {
        break;
      }
      over -= freed;
    }
    while (box.scrollHeight > box.clientHeight) {
      if (!hideOne()) {
        break;
      }
    }
  }
  _setupExplorerFit() {
    const toggle = document.getElementById('explorerFitToggle');
    if (toggle) {
      toggle.checked = this.explorerFit;
      toggle.addEventListener('change', () => {
        this.explorerFit = toggle.checked;
        this.saveSetting('explorerFit', this.explorerFit);
        this._scheduleExplorerFit();
      });
    }
    window.addEventListener('resize', () => this._scheduleExplorerFit(), {
      passive: true
    });
    const box = this.elements.additionalDetails;
    if (box && 'ResizeObserver' in window) {
      let shown = null;
      new ResizeObserver(() => {
        const now = box.getClientRects().length > 0;
        if (now !== shown) {
          shown = now;
          this._scheduleExplorerFit();
        }
      }).observe(box);
    }
  }
  _newestSongs(limit) {
    const top = [];
    if (!(limit > 0)) {
      return top;
    }
    for (const song of this.songLibrary) {
      if (top.length === limit && !(song.id > top[limit - 1].id)) {
        continue;
      }
      let i = Math.min(top.length, limit - 1);
      while (i > 0 && top[i - 1].id < song.id) {
        top[i] = top[i - 1];
        i--;
      }
      top[i] = song;
    }
    return top;
  }
  _queueRecentlyAddedRefresh() {
    if (this.recentlyAddedDisplayLimit > 0 && !this._recentlyAddedTimer) {
      this._recentlyAddedTimer = setTimeout(() => {
        this._recentlyAddedTimer = 0;
        this._refreshRecentlyAdded();
      }, 300);
    }
  }
  _refreshRecentlyAdded() {
    const box = this.elements.additionalDetails;
    if (!box || this.isAdditionalDetailsHidden) {
      return;
    }
    const songs = this._newestSongs(this.recentlyAddedDisplayLimit);
    const key = songs.map(song => song.id).join();
    if (key === this._recentlyAddedKey) {
      return;
    }
    const old = box.querySelector('[data-section-title="Recently Added"]');
    if (!old && !songs.length) {
      this._recentlyAddedKey = key;
      return;
    }
    if (!old || !songs.length) {
      this.renderAdditionalDetails();
      return;
    }
    this._recentlyAddedKey = key;
    this.createDetailsSection('Recently Added', songs, 'song');
    old.replaceWith(box.lastElementChild);
    this._scheduleExplorerFit();
  }
  getCombinedRecentlyPlayed() {
    const combined = [];
    this.recentlyPlayedSongs.forEach(song => {
      combined.push({
        ...song,
        itemType: 'song'
      });
    });
    this.recentlyPlayedPlaylists.forEach(playlist => {
      combined.push({
        ...playlist,
        itemType: 'playlist'
      });
    });
    combined.sort((a, b) => b.timestamp - a.timestamp);
    return combined;
  }
  createDetailsSection(title, items, type) {
    if (!items || items.length === 0) {
      return;
    }
    const section = document.createElement('div');
    section.classList.add('additional-details-section');
    section.setAttribute('data-section-title', title);
    const sectionTitle = document.createElement('h3');
    sectionTitle.textContent = title;
    sectionTitle.classList.add('section-title');
    if (title === 'Recently Listened To') {
      sectionTitle.style.cursor = 'pointer';
      sectionTitle.addEventListener('click', () => {
        this.showRecentlyPlayedModal();
      });
    } else if (title === 'Suggested') {
      sectionTitle.style.cursor = 'pointer';
      sectionTitle.addEventListener('click', () => {
        this.refreshSpecificSection('Suggested');
      });
    } else if (title === 'Your Picks') {
      sectionTitle.style.cursor = 'pointer';
      sectionTitle.addEventListener('click', () => {
        this.refreshSpecificSection('Your Picks');
      });
    }
    section.appendChild(sectionTitle);
    const itemsList = document.createElement('div');
    itemsList.classList.add('details-items-list');
    items.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.classList.add('details-item');
      const actualType = type === 'mixed' ? item.itemType : type;
      if (actualType === 'song') {
        itemElement.setAttribute('data-video-id', item.videoId);
        itemElement.setAttribute('data-song-id', item.id);
      }
      const thumbnail = document.createElement('div');
      thumbnail.classList.add('details-item-thumbnail');
      if (actualType === 'song') {
        const thumbnailImg = document.createElement('img');
        thumbnailImg.src = item.thumbnailUrl || `https://i.ytimg.com/vi/${item.videoId}/default.jpg`;
        thumbnailImg.alt = item.name;
        thumbnailImg.loading = 'lazy';
        thumbnailImg.decoding = 'async';
        thumbnailImg.onerror = function() {
          this.onerror = null;
          this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Crect width='120' height='90' fill='%23333'/%3E%3Ctext x='60' y='50' text-anchor='middle' font-size='11' fill='%23fff' font-family='sans-serif'%3ENo Image%3C/text%3E%3C/svg%3E";
        };
        thumbnail.appendChild(thumbnailImg);
      } else {
        if (item.thumbnailUrl) {
          const thumbnailImg = document.createElement('img');
          thumbnailImg.src = item.thumbnailUrl;
          thumbnailImg.alt = item.name;
          thumbnailImg.onerror = function() {
            this.onerror = null;
            this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Crect width='120' height='90' fill='%23333'/%3E%3Ctext x='60' y='50' text-anchor='middle' font-size='11' fill='%23fff' font-family='sans-serif'%3EPlaylist%3C/text%3E%3C/svg%3E";
          };
          thumbnail.appendChild(thumbnailImg);
        } else {
          const playlistIcon = document.createElement('i');
          playlistIcon.classList.add('fa', 'fa-list');
          thumbnail.appendChild(playlistIcon);
        }
      }
      const itemInfo = document.createElement('div');
      itemInfo.classList.add('details-item-info');
      const itemName = document.createElement('div');
      itemName.classList.add('details-item-name');
      itemName.textContent = item.name;
      itemInfo.appendChild(itemName);
      if (actualType === 'playlist' && item.currentSongName) {
        const currentSongDiv = document.createElement('div');
        currentSongDiv.classList.add('details-item-subtitle');
        currentSongDiv.textContent = item.currentSongName;
        currentSongDiv.style.fontSize = '0.85em';
        currentSongDiv.style.color = 'var(--text-secondary, #888)';
        currentSongDiv.style.marginTop = '4px';
        itemInfo.appendChild(currentSongDiv);
      }
      itemElement.addEventListener('click', e => {
        e.preventDefault();
        if (actualType === 'song') {
          this.playSong(item.id);
        } else {
          this.playPlaylist(item.id);
        }
      });
      if (actualType === 'song') {
        itemElement.addEventListener('contextmenu', e => {
          e.preventDefault();
          this.addToQueue(item);
        });
        itemElement.style.cursor = 'pointer';
        itemElement.title = 'Left click to play, right click to add to queue';
      }
      itemElement.appendChild(thumbnail);
      itemElement.appendChild(itemInfo);
      itemsList.appendChild(itemElement);
    });
    section.appendChild(itemsList);
    this.elements.additionalDetails.appendChild(section);
  }
  refreshSpecificSection(sectionTitle) {
    if (!this.elements.additionalDetails) {
      return;
    }
    const sectionToRefresh = this.elements.additionalDetails.querySelector(`[data-section-title="${sectionTitle}"]`);
    if (!sectionToRefresh) {
      return;
    }
    let newItems = [];
    let type = 'song';
    if (sectionTitle === 'Suggested') {
      if (this.songLibrary.length > 0) {
        newItems = this.getRandomItems(this.songLibrary, this.suggestedSongsDisplayLimit || 2);
      }
    } else if (sectionTitle === 'Your Picks') {
      const favoriteSongs = this.songLibrary.filter(song => song.favorite);
      if (favoriteSongs.length > 0) {
        newItems = this.getRandomItems(favoriteSongs, this.yourPicksDisplayLimit || 2);
      }
    }
    if (newItems.length === 0) {
      return;
    }
    const itemsList = sectionToRefresh.querySelector('.details-items-list');
    if (!itemsList) {
      return;
    }
    itemsList.innerHTML = '';
    newItems.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.classList.add('details-item');
      if (type === 'song') {
        itemElement.setAttribute('data-video-id', item.videoId);
        itemElement.setAttribute('data-song-id', item.id);
      }
      const thumbnail = document.createElement('div');
      thumbnail.classList.add('details-item-thumbnail');
      if (type === 'song') {
        const thumbnailImg = document.createElement('img');
        thumbnailImg.src = item.thumbnailUrl || `https://i.ytimg.com/vi/${item.videoId}/default.jpg`;
        thumbnailImg.alt = item.name;
        thumbnailImg.loading = 'lazy';
        thumbnailImg.decoding = 'async';
        thumbnailImg.onerror = function() {
          this.onerror = null;
          this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Crect width='120' height='90' fill='%23333'/%3E%3Ctext x='60' y='50' text-anchor='middle' font-size='11' fill='%23fff' font-family='sans-serif'%3ENo Image%3C/text%3E%3C/svg%3E";
        };
        thumbnail.appendChild(thumbnailImg);
      } else {
        const playlistIcon = document.createElement('i');
        playlistIcon.classList.add('fa', 'fa-list');
        thumbnail.appendChild(playlistIcon);
      }
      const itemInfo = document.createElement('div');
      itemInfo.classList.add('details-item-info');
      const itemName = document.createElement('div');
      itemName.classList.add('details-item-name');
      itemName.textContent = item.name;
      itemInfo.appendChild(itemName);
      itemElement.addEventListener('click', e => {
        e.preventDefault();
        if (type === 'song') {
          this.playSong(item.id);
        } else {
          this.playPlaylist(item.id);
        }
      });
      if (type === 'song') {
        itemElement.addEventListener('contextmenu', e => {
          e.preventDefault();
          this.addToQueue(item);
        });
        itemElement.style.cursor = 'pointer';
        itemElement.title = 'Left click to play, right click to add to queue';
      }
      itemElement.appendChild(thumbnail);
      itemElement.appendChild(itemInfo);
      itemsList.appendChild(itemElement);
    });
    this._scheduleExplorerFit();
  }
  toggleAdditionalDetails() {
    const additionalDetails = this.elements.additionalDetails;
    if (!additionalDetails) {
      return;
    }
    this.isAdditionalDetailsHidden = !this.isAdditionalDetailsHidden;
    additionalDetails.classList.toggle('is-hidden', this.isAdditionalDetailsHidden);
    if (!this.isAdditionalDetailsHidden) {
      this.renderAdditionalDetails();
    }
  }
  getRandomItems(array, count) {
    if (array.length <= count) {
      return [ ...array ];
    }
    const result = [];
    const copyArray = [ ...array ];
    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * copyArray.length);
      result.push(copyArray[randomIndex]);
      copyArray.splice(randomIndex, 1);
    }
    return result;
  }
  showRecentlyPlayedModal() {
    const modal = document.getElementById('recentlyPlayedModal');
    const limitInput = document.getElementById('recentlyPlayedLimitInput');
    limitInput.value = this.recentlyPlayedLimit || 20;
    modal.style.display = 'flex';
    this.renderRecentlyPlayedContent();
    this.setupRecentlyPlayedModalListeners();
  }
  setupRecentlyPlayedModalListeners() {
    if (this.recentlyPlayedListenersSetup) {
      return;
    }
    this.recentlyPlayedListenersSetup = true;
    const modal = document.getElementById('recentlyPlayedModal');
    const closeBtn = document.getElementById('closeRecentlyPlayedModal');
    const limitInput = document.getElementById('recentlyPlayedLimitInput');
    closeBtn.addEventListener('click', () => {
      this.hideRecentlyPlayedModal();
    });
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        this.hideRecentlyPlayedModal();
      }
    });
    limitInput.addEventListener('change', () => {
      const newLimit = parseInt(limitInput.value) || 20;
      if (newLimit >= 1 && newLimit <= 100) {
        this.updateRecentlyPlayedLimit(newLimit);
      } else {
        limitInput.value = this.recentlyPlayedLimit || 20;
      }
    });
  }
  renderRecentlyPlayedContent() {
    const content = document.getElementById('recentlyPlayedContent');
    content.innerHTML = '';
    if (this.recentlyPlayedSongs.length === 0) {
      content.appendChild(UI.el('div', 'ui-empty', `${UI.icon('fa-clock')}<span>No recently played songs</span>`));
      return;
    }
    this.recentlyPlayedSongs.forEach((song, index) => {
      const songItem = UI.el('div', 'ui-card recently-played-item');
      const thumbnail = document.createElement('img');
      thumbnail.src = song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/default.jpg`;
      thumbnail.alt = song.name;
      thumbnail.loading = 'lazy';
      thumbnail.decoding = 'async';
      thumbnail.classList.add('recently-played-thumbnail');
      thumbnail.onerror = function() {
        this.onerror = null;
        this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Crect width='120' height='90' fill='%23333'/%3E%3Ctext x='60' y='50' text-anchor='middle' font-size='11' fill='%23fff' font-family='sans-serif'%3ENo Image%3C/text%3E%3C/svg%3E";
      };
      const info = document.createElement('div');
      info.classList.add('recently-played-info');
      const name = document.createElement('div');
      name.classList.add('recently-played-name');
      name.textContent = song.name;
      const time = document.createElement('div');
      time.classList.add('recently-played-time');
      const timeAgo = this.getTimeAgorecentlyplayedmodel(song.timestamp);
      time.textContent = timeAgo;
      const removeBtn = UI.el('button', 'ui-icon-btn', UI.icon('fa-times'));
      removeBtn.type = 'button';
      removeBtn.title = 'Remove from recently played';
      removeBtn.addEventListener('click', e => {
        e.stopPropagation();
        this.removeFromRecentlyPlayed(song.id, index);
      });
      info.appendChild(name);
      info.appendChild(time);
      songItem.appendChild(thumbnail);
      songItem.appendChild(info);
      songItem.appendChild(removeBtn);
      songItem.addEventListener('click', () => {
        this.playSong(song.id);
        this.hideRecentlyPlayedModal();
      });
      content.appendChild(songItem);
    });
  }
  hideRecentlyPlayedModal() {
    const modal = document.getElementById('recentlyPlayedModal');
    modal.style.display = 'none';
  }
  removeFromRecentlyPlayed(songId, index) {
    this.recentlyPlayedSongs.splice(index, 1);
    this.renderRecentlyPlayedContent();
    this.renderAdditionalDetails();
    if (this.db) {
      try {
        const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
        const store = transaction.objectStore('recentlyPlayed');
        store.put({
          type: 'songs',
          items: this.recentlyPlayedSongs
        });
        transaction.onerror = event => {
          console.error('Error removing from recently played:', event.target.error);
        };
      } catch (error) {
        console.error('Error updating recently played in database:', error);
      }
    }
  }
  getTimeAgorecentlyplayedmodel(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1e3 * 60));
    const hours = Math.floor(diff / (1e3 * 60 * 60));
    const days = Math.floor(diff / (1e3 * 60 * 60 * 24));
    if (minutes < 1) {
      return 'Just now';
    }
    if (minutes < 60) {
      return `${minutes}m ago`;
    }
    if (hours < 24) {
      return `${hours}h ago`;
    }
    return `${days}d ago`;
  }
  updateRecentlyPlayedLimit(newLimit) {
    this.recentlyPlayedLimit = newLimit;
    this.saveSetting('recentlyPlayedLimit', newLimit).then(() => {
      if (this.recentlyPlayedSongs.length > newLimit) {
        this.recentlyPlayedSongs = this.recentlyPlayedSongs.slice(0, newLimit);
        if (this.db) {
          const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
          const store = transaction.objectStore('recentlyPlayed');
          store.put({
            type: 'songs',
            items: this.recentlyPlayedSongs
          });
          this.renderRecentlyPlayedContent();
          this.renderAdditionalDetails();
        }
      }
    }).catch(error => {
      console.error('Error saving recently played limit:', error);
      this.recentlyPlayedLimit = this.recentlyPlayedLimit || 20;
    });
  }
  saveRecentlyPlayedSong(song) {
    if (!this.db || !song) {
      return;
    }
    if (this.currentPlaylist) {
      this.saveRecentlyPlayedPlaylist(this.currentPlaylist);
      return;
    }
    const songData = {
      id: song.id,
      name: song.name,
      videoId: song.videoId,
      thumbnailUrl: song.thumbnailUrl || `https://i.ytimg.com/vi/${song.videoId}/default.jpg`,
      timestamp: Date.now()
    };
    const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
    const store = transaction.objectStore('recentlyPlayed');
    const request = store.get('songs');
    request.onsuccess = () => {
      let recentlyPlayedSongs = [];
      if (request.result && Array.isArray(request.result.items)) {
        recentlyPlayedSongs = request.result.items;
      }
      recentlyPlayedSongs = recentlyPlayedSongs.filter(item => item.id !== song.id);
      recentlyPlayedSongs.unshift(songData);
      const limit = this.recentlyPlayedLimit || 20;
      if (recentlyPlayedSongs.length > limit) {
        recentlyPlayedSongs = recentlyPlayedSongs.slice(0, limit);
      }
      this.recentlyPlayedSongs = recentlyPlayedSongs;
      this._refreshLibrarySection('recent');
      store.put({
        type: 'songs',
        items: recentlyPlayedSongs
      });
      this.renderAdditionalDetails();
    };
    request.onerror = event => {
      console.warn('Error updating recently played songs:', event.target.error);
    };
  }
  saveRecentlyPlayedPlaylist(playlist) {
    if (!this.db || !playlist || playlist.mixLab) {
      return;
    }
    const currentSong = playlist.songs[this.currentSongIndex];
    const playlistData = {
      id: playlist.id,
      name: playlist.name,
      timestamp: Date.now(),
      currentSongName: currentSong ? currentSong.name : '',
      thumbnailUrl: currentSong ? currentSong.thumbnailUrl || `https://i.ytimg.com/vi/${currentSong.videoId}/default.jpg` : ''
    };
    try {
      const transaction = this.db.transaction([ 'recentlyPlayed' ], 'readwrite');
      const store = transaction.objectStore('recentlyPlayed');
      const request = store.get('playlists');
      request.onsuccess = () => {
        let recentlyPlayedPlaylists = [];
        if (request.result && Array.isArray(request.result.items)) {
          recentlyPlayedPlaylists = request.result.items;
        }
        recentlyPlayedPlaylists = recentlyPlayedPlaylists.filter(item => item.id !== playlist.id);
        recentlyPlayedPlaylists.unshift(playlistData);
        if (recentlyPlayedPlaylists.length > 20) {
          recentlyPlayedPlaylists = recentlyPlayedPlaylists.slice(0, 20);
        }
        this.recentlyPlayedPlaylists = recentlyPlayedPlaylists;
        this._refreshLibrarySection('recent');
        store.put({
          type: 'playlists',
          items: recentlyPlayedPlaylists
        });
        this.renderAdditionalDetails();
      };
      request.onerror = event => {
        console.warn('Error updating recently played playlists:', event.target.error);
      };
    } catch (error) {
      console.warn('Error saving recently played playlist:', error);
    }
  }
  renderLyricsTab() {
    if (!this.elements.lyricsPane) {
      return;
    }
    clearInterval(this.lyricsInterval);
    this.lyricsInterval = null;
    this.currentLyrics = [];
    this.currentTimings = [];
    this._lyricsPaneVideoId = this.currentSong?.videoId ?? null;
    this.elements.lyricsPane.innerHTML = '';
    if (this.currentSongIndex === undefined || !this.songLibrary.length && !this.currentPlaylist) {
      const emptyMessage = document.createElement('div');
      emptyMessage.classList.add('empty-lyrics-message');
      emptyMessage.textContent = 'No song is currently playing.';
      this.elements.lyricsPane.appendChild(emptyMessage);
      return;
    }
    const currentSong = this.currentPlaylist ? this.currentPlaylist.songs[this.currentSongIndex] : this.songLibrary[this.currentSongIndex];
    if (!currentSong) {
      const errorMessage = document.createElement('div');
      errorMessage.classList.add('error-message');
      errorMessage.textContent = 'Current song information could not be found.';
      this.elements.lyricsPane.appendChild(errorMessage);
      return;
    }
    let songWithLyrics = currentSong;
    if (this.currentPlaylist) {
      const libraryMatch = this.songLibrary.find(libSong => libSong.videoId === currentSong.videoId);
      if (libraryMatch && libraryMatch.lyrics) {
        songWithLyrics = libraryMatch;
      }
    }
    if (!songWithLyrics.lyrics || songWithLyrics.lyrics.trim() === '') {
      const noLyricsMessage = document.createElement('div');
      noLyricsMessage.classList.add('no-lyrics-message');
      noLyricsMessage.innerHTML = `\n\t            <p>No lyrics available for "${this.escapeHtml(currentSong.name)}".</p>\n\t            <p>You can add lyrics by double-clicking on this song in the library tab.</p>\n\t        `;
      const buttonsContainer = document.createElement('div');
      buttonsContainer.style.display = 'flex';
      buttonsContainer.style.gap = '10px';
      buttonsContainer.style.marginTop = '10px';
      const addLyricsBtn = document.createElement('button');
      addLyricsBtn.textContent = 'Transcribe lyrics';
      addLyricsBtn.classList.add('add-lyrics-btn');
      addLyricsBtn.style.backgroundColor = 'var(--accent-color)';
      addLyricsBtn.style.color = 'var(--button-text-color)';
      addLyricsBtn.style.border = 'none';
      addLyricsBtn.style.borderRadius = '4px';
      addLyricsBtn.style.padding = '8px 16px';
      addLyricsBtn.style.cursor = 'pointer';
      addLyricsBtn.style.flex = '1';
      const importSubtitlesBtn = document.createElement('button');
      importSubtitlesBtn.textContent = 'Import subtitles as lyrics';
      importSubtitlesBtn.classList.add('import-subtitles-btn');
      importSubtitlesBtn.style.backgroundColor = 'var(--hover-color)';
      importSubtitlesBtn.style.color = 'var(--button-text-color)';
      importSubtitlesBtn.style.border = 'none';
      importSubtitlesBtn.style.borderRadius = '4px';
      importSubtitlesBtn.style.padding = '8px 16px';
      importSubtitlesBtn.style.cursor = 'pointer';
      importSubtitlesBtn.style.flex = '1';
      const librarySong = this.currentPlaylist ? this.songLibrary.find(s => s.videoId === currentSong.videoId) : currentSong;
      if (librarySong) {
        addLyricsBtn.addEventListener('click', () => {
          this.openLyricsMakerModal(librarySong.id);
        });
        importSubtitlesBtn.addEventListener('click', () => {
          this.openImportSubtitlesModal(librarySong.id);
        });
        buttonsContainer.appendChild(addLyricsBtn);
        buttonsContainer.appendChild(importSubtitlesBtn);
      }
      noLyricsMessage.appendChild(buttonsContainer);
      this.elements.lyricsPane.appendChild(noLyricsMessage);
      return;
    }
    const lyricsPlayer = document.createElement('div');
    lyricsPlayer.classList.add('lyrics-player');
    lyricsPlayer.style.position = 'relative';
    const lyricsArray = [];
    const timingsArray = [];
    let hasTimestamps = false;
    const lines = songWithLyrics.lyrics.split('\n').filter(line => line.trim() !== '');
    for (const line of lines) {
      if (line.match(/.*\s*\[(\d+):(\d+)\]/)) {
        hasTimestamps = true;
        break;
      }
    }
    for (const line of lines) {
      if (hasTimestamps) {
        const match = line.match(/(.*)\s*\[(\d+):(\d+)\]/);
        if (match) {
          const lyric = match[1].trim();
          const minutes = parseInt(match[2]);
          const seconds = parseInt(match[3]);
          const timeInSeconds = minutes * 60 + seconds;
          lyricsArray.push(lyric);
          timingsArray.push(timeInSeconds);
        }
      } else {
        lyricsArray.push(line.trim());
      }
    }
    const lyricsDisplay = document.createElement('div');
    lyricsDisplay.classList.add('lyrics-display');
    lyricsDisplay.style.margin = '20px 0';
    lyricsDisplay.style.padding = '15px';
    lyricsDisplay.style.border = '1px solid var(--border-color)';
    lyricsDisplay.style.borderRadius = '5px';
    lyricsDisplay.style.backgroundColor = 'var(--bg-primary)';
    lyricsDisplay.style.height = '400px';
    lyricsDisplay.style.overflowY = 'auto';
    for (let i = 0; i < lyricsArray.length; i++) {
      const lineElement = document.createElement('div');
      lineElement.classList.add('lyric-line');
      lineElement.textContent = lyricsArray[i];
      lineElement.id = `lyric-${i}`;
      lyricsDisplay.appendChild(lineElement);
    }
    lyricsPlayer.appendChild(lyricsDisplay);
    const floatingButtonsContainer = document.createElement('div');
    floatingButtonsContainer.style.cssText = `\n\t        position: absolute;\n\t        top: 10px;\n\t        right: 15px;\n\t        display: flex;\n\t        gap: 7px;\n\t        z-index: 100;\n\t        pointer-events: none;\n\t    `;
    const addSimpleHover = btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.opacity = '1';
        btn.style.transform = 'scale(1.1)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.opacity = btn._baseOpacity ?? '0.7';
        btn.style.transform = 'scale(1)';
      });
    };
    if (this.autoCenterLyrics === undefined) {
      this.autoCenterLyrics = true;
    }
    const autoCenterButton = document.createElement('button');
    autoCenterButton.innerHTML = '<i class="fas fa-align-center"></i>';
    autoCenterButton.title = this.autoCenterLyrics ? 'Auto-center: ON' : 'Auto-center: OFF';
    autoCenterButton._baseOpacity = this.autoCenterLyrics ? '1' : '0.5';
    autoCenterButton.style.cssText = `\n\t        background: ${this.autoCenterLyrics ? 'rgba(93, 156, 89, 0.25)' : 'rgba(128, 128, 128, 0.15)'};\n\t        backdrop-filter: blur(10px);\n\t        border: 1px solid rgba(255, 255, 255, 0.2);\n\t        border-radius: 50%;\n\t        width: 25px;\n\t        height: 25px;\n\t        display: flex;\n\t        align-items: center;\n\t        justify-content: center;\n\t        cursor: pointer;\n\t        transition: all 0.3s ease;\n\t        color: var(--text-primary);\n\t        font-size: 10px;\n\t        pointer-events: auto;\n\t        opacity: ${this.autoCenterLyrics ? '1' : '0.5'};\n\t    `;
    const updateAutoCenterStyle = () => {
      const on = this.autoCenterLyrics;
      autoCenterButton.style.background = on ? 'rgba(93, 156, 89, 0.25)' : 'rgba(128, 128, 128, 0.15)';
      autoCenterButton.style.opacity = on ? '1' : '0.5';
      autoCenterButton._baseOpacity = on ? '1' : '0.5';
      autoCenterButton.title = on ? 'Auto-center: ON' : 'Auto-center: OFF';
    };
    autoCenterButton.addEventListener('mouseenter', () => {
      autoCenterButton.style.opacity = '1';
      autoCenterButton.style.transform = 'scale(1.1)';
    });
    autoCenterButton.addEventListener('mouseleave', () => {
      autoCenterButton.style.opacity = autoCenterButton._baseOpacity;
      autoCenterButton.style.transform = 'scale(1)';
    });
    autoCenterButton.addEventListener('click', () => {
      this.autoCenterLyrics = !this.autoCenterLyrics;
      updateAutoCenterStyle();
    });
    floatingButtonsContainer.appendChild(autoCenterButton);
    if (hasTimestamps) {
      const shareButton = document.createElement('button');
      shareButton.innerHTML = '<i class="fas fa-share-alt"></i>';
      shareButton.title = 'Share Karaoke URL';
      shareButton._baseOpacity = '0.7';
      shareButton.style.cssText = `\n\t            background: rgba(128, 128, 128, 0.15);\n\t            backdrop-filter: blur(10px);\n\t            border: 1px solid rgba(255, 255, 255, 0.2);\n\t            border-radius: 50%;\n\t            width: 25px;\n\t            height: 25px;\n\t            display: flex;\n\t            align-items: center;\n\t            justify-content: center;\n\t            cursor: pointer;\n\t            transition: all 0.3s ease;\n\t            color: var(--text-primary);\n\t            font-size: 10px;\n\t            pointer-events: auto;\n\t            opacity: 0.7;\n\t        `;
      addSimpleHover(shareButton);
      shareButton.addEventListener('click', () => {
        this.shareKaraokeURL();
      });
      floatingButtonsContainer.appendChild(shareButton);
    }
    const stageButton = document.createElement('button');
    stageButton.innerHTML = '<i class="fas fa-expand"></i>';
    stageButton.title = 'Fullscreen lyrics';
    stageButton._baseOpacity = '0.7';
    stageButton.style.cssText = `\n\t        background: rgba(128, 128, 128, 0.15);\n\t        backdrop-filter: blur(10px);\n\t        border: 1px solid rgba(255, 255, 255, 0.2);\n\t        border-radius: 50%;\n\t        width: 25px;\n\t        height: 25px;\n\t        display: flex;\n\t        align-items: center;\n\t        justify-content: center;\n\t        cursor: pointer;\n\t        transition: all 0.3s ease;\n\t        color: var(--text-primary);\n\t        font-size: 10px;\n\t        pointer-events: auto;\n\t        opacity: 0.7;\n\t    `;
    addSimpleHover(stageButton);
    stageButton.addEventListener('click', () => this.openLyricsModePicker());
    floatingButtonsContainer.appendChild(stageButton);
    lyricsPlayer.appendChild(floatingButtonsContainer);
    this.elements.lyricsPane.appendChild(lyricsPlayer);
    this.currentLyrics = hasTimestamps ? lyricsArray : [];
    this.currentTimings = hasTimestamps ? timingsArray : [];
    this._startLyricsInterval();
  }
  _startLyricsInterval() {
    clearInterval(this.lyricsInterval);
    this.lyricsInterval = null;
    if (this.currentTimings?.length && this.ytPlayer && this.isTabVisible) {
      this.lyricsInterval = setInterval(() => {
        if (!this.isTabVisible) {
          return;
        }
        if (this.ytPlayer && this.ytPlayer.getCurrentTime && this.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
          const currentTime = this.ytPlayer.getCurrentTime();
          this.updateHighlightedLyric(currentTime, this.currentLyrics, this.currentTimings);
        }
      }, this.batteryActive('updates') ? 700 : 240);
    }
  }
  generateKaraokeURL(song, lyricsWithTimestamps) {
    const lines = [];
    const lyricsArray = lyricsWithTimestamps.split('\n');
    lyricsArray.forEach(line => {
      const match = line.match(/^(.+?)\s*\[(\d+):(\d+)\]$/);
      if (match) {
        const text = match[1].trim();
        const minutes = parseInt(match[2]);
        const seconds = parseInt(match[3]);
        const timeInSeconds = minutes * 60 + seconds;
        lines.push({
          text: text,
          time: timeInSeconds
        });
      }
    });
    if (lines.length === 0) {
      this.showNotification('No timed lyrics found. Please add timestamps first.', 'error');
      return null;
    }
    return KaraokeEncoder.generateURL(song.videoId, lines);
  }
  async shareKaraokeURL() {
    const currentSong = this.currentPlaylist ? this.currentPlaylist.songs[this.currentSongIndex] : this.songLibrary[this.currentSongIndex];
    if (!currentSong) {
      this.showNotification('No song is currently playing', 'error');
      return;
    }
    let songWithLyrics = currentSong;
    if (this.currentPlaylist) {
      const libraryMatch = this.songLibrary.find(libSong => libSong.videoId === currentSong.videoId);
      if (libraryMatch && libraryMatch.lyrics) {
        songWithLyrics = libraryMatch;
      }
    }
    if (!songWithLyrics.lyrics || songWithLyrics.lyrics.trim() === '') {
      this.showNotification('No lyrics available for this song', 'error');
      return;
    }
    const hasTimestamps = songWithLyrics.lyrics.match(/.*\s*\[(\d+):(\d+)\]/);
    if (!hasTimestamps) {
      this.showNotification('Lyrics need timestamps to create karaoke. Use the lyric maker.', 'error');
      return;
    }
    try {
      await loadKaraokeShareDependencies();
    } catch (err) {
      this.showNotification('Failed to load karaoke sharing tools. Check your connection.', 'error');
      return;
    }
    const url = this.generateKaraokeURL(songWithLyrics, songWithLyrics.lyrics);
    if (!url) {
      return;
    }
    const tempInput = document.createElement('input');
    tempInput.value = url;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    this.showNotification('Karaoke URL copied to clipboard!', 'success');
  }
  updateHighlightedLyric(currentTime, lyrics, timings) {
    if (!lyrics.length || !timings.length || timings.length !== lyrics.length) {
      return;
    }
    let highlightIndex = -1;
    for (let i = 0; i < timings.length; i++) {
      if (currentTime >= timings[i]) {
        highlightIndex = i;
      } else {
        break;
      }
    }
    if (highlightIndex !== this.currentHighlightedLyricIndex) {
      if (this.currentHighlightedLyricIndex !== undefined && this.currentHighlightedLyricIndex !== -1) {
        const prevElement = document.getElementById(`lyric-${this.currentHighlightedLyricIndex}`);
        if (prevElement) {
          prevElement.classList.remove('active');
        }
      }
      if (highlightIndex !== -1) {
        const currentElement = document.getElementById(`lyric-${highlightIndex}`);
        if (currentElement) {
          currentElement.classList.add('active');
          if (this.autoCenterLyrics !== false) {
            currentElement.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
          }
        }
      }
      this.currentHighlightedLyricIndex = highlightIndex;
    }
  }
  openLyricsLibraryModal() {
    const dialog = UI.modal({
      title: 'Songs with Lyrics',
      icon: 'fa-closed-captioning',
      size: 'xl',
      className: 'lyrics-library-modal',
      bodyClassName: 'ui-modal__body--stack'
    });
    const songsWithLyrics = this.songLibrary.filter(song => song.lyrics && song.lyrics.trim() !== '');
    if (songsWithLyrics.length === 0) {
      dialog.body.appendChild(UI.el('div', 'ui-empty', `${UI.icon('fa-closed-captioning')}<span>No songs with lyrics found. Add lyrics to your songs to see them here.</span>`));
    } else {
      songsWithLyrics.forEach(song => {
        const songItem = UI.el('div', 'ui-card lyrics-library-item');
        const songInfo = UI.el('div', 'lyrics-library-info');
        const songName = UI.el('div', 'lyrics-library-name');
        songName.textContent = song.name;
        const firstLine = song.lyrics.split('\n')[0]?.replace(/\[.*?\]/g, '').trim() || 'No preview available';
        const lyricsPreview = UI.el('div', 'lyrics-library-preview');
        lyricsPreview.textContent = firstLine.length > 50 ? firstLine.substring(0, 50) + '...' : firstLine;
        songInfo.append(songName, lyricsPreview);
        const copyBtn = UI.button('Copy', {
          variant: 'primary',
          size: 'sm',
          icon: 'fa-copy',
          onClick: () => {
            navigator.clipboard.writeText(song.lyrics).then(() => {
              copyBtn.innerHTML = `${UI.icon('fa-check')} Copied!`;
              setTimeout(() => {
                copyBtn.innerHTML = `${UI.icon('fa-copy')} Copy`;
              }, 1e3);
            }).catch(err => {
              console.error('Failed to copy lyrics:', err);
              alert('Failed to copy lyrics to clipboard');
            });
          }
        });
        const editBtn = UI.button('Edit', {
          size: 'sm',
          icon: 'fa-pen',
          onClick: () => {
            dialog.close();
            this.openSongEditModal(song.id);
          }
        });
        const actions = UI.el('div', 'lyrics-library-actions');
        actions.append(copyBtn, editBtn);
        songItem.append(songInfo, actions);
        dialog.body.appendChild(songItem);
      });
    }
    dialog.open();
  }
  setupLyricsTabContextMenu() {
    const lyricsTab = document.querySelector('.tab[data-tab="lyrics"]');
    if (!lyricsTab) {
      return;
    }
    lyricsTab.addEventListener('contextmenu', e => {
      e.preventDefault();
      this.openLyricsLibraryModal();
    });
  }
  openLyricsMakerModal(songId) {
    const song = this.songLibrary.find(s => s.id === songId);
    if (!song) {
      return;
    }
    if (this.isLocalPlayback && this.localAudio) {
      this.localAudio.pause();
    } else if (this.ytPlayer && typeof this.ytPlayer.pauseVideo === 'function') {
      this.ytPlayer.pauseVideo();
    }
    this.isPlaying = false;
    this.updatePlayerUI();
    this.stopPlaybackTrackingIntervals();
    const modal = document.getElementById('lyricsModal');
    const titleElement = document.getElementById('lyricsTitle');
    titleElement.textContent = `Lyrics Maker for: ${song.name}`;
    if (this.currentLyricMakerSongId !== songId) {
      if (this.lyricMakerCleanup) {
        this.lyricMakerCleanup();
      }
      this.currentLyricMakerSongId = songId;
      this.initLyricMaker(song);
    }
    modal.classList.remove('hidden');
  }
  stopPlaybackTrackingIntervals() {
    clearInterval(this.progressInterval);
    clearInterval(this.lyricsInterval);
    this.progressInterval = null;
    this.lyricsInterval = null;
  }
  initLyricMaker(song) {
    const modal = document.getElementById('lyricsModal');
    const closeBtn = document.getElementById('closeLyricsModal');
    const player = {
      ytPlayer: null,
      audio: null,
      handle: null,
      fileName: '',
      source: '',
      waitTimer: null
    };
    const state = {
      lyrics: [],
      timings: [],
      currentLineIndex: -1,
      isRecording: false,
      timeUpdateInterval: null
    };
    const media = {
      ready: () => Boolean(player.audio || player.ytPlayer?.getDuration),
      play: () => {
        if (player.audio) {
          player.audio.play().catch(error => console.warn('Lyrics Maker audio play failed:', error));
        } else {
          player.ytPlayer?.playVideo?.();
        }
      },
      pause: () => {
        if (player.audio) {
          player.audio.pause();
        } else {
          player.ytPlayer?.pauseVideo?.();
        }
      },
      time: () => (player.audio ? player.audio.currentTime : player.ytPlayer?.getCurrentTime?.()) || 0,
      duration: () => {
        const value = player.audio ? player.audio.duration : player.ytPlayer?.getDuration?.();
        return Number.isFinite(value) ? value : 0;
      },
      seek: seconds => {
        if (player.audio) {
          player.audio.currentTime = seconds;
        } else {
          player.ytPlayer?.seekTo?.(seconds, true);
        }
      }
    };
    const isOffline = () => navigator.onLine === false;
    const plainLyrics = text => String(text || '').split(/\r?\n/).map(line => line.replace(/^\s*(\[\d+:\d+(?:[.:]\d+)?\])+/, '').replace(/\s*\[\d+:\d+\]\s*$/, '').trim()).filter(line => line && !/^\[[a-z]+:.*\]$/i.test(line)).join('\n');
    const closeModal = () => {
      modal.classList.add('hidden');
      clearInterval(state.timeUpdateInterval);
      state.timeUpdateInterval = null;
      media.pause();
    };
    closeBtn.onclick = closeModal;
    const showTab = tabId => {
      document.querySelectorAll('.lyrics-tab, .lyrics-nav-item').forEach(el => el.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
      document.querySelectorAll('.lyrics-nav-item').forEach(item => {
        if (item.dataset.tab === tabId) {
          item.classList.add('active');
        }
      });
    };
    const tabClickHandler = tab => () => showTab(tab.dataset.tab);
    const tabHandlers = [];
    document.querySelectorAll('.lyrics-nav-item').forEach(tab => {
      const handler = tabClickHandler(tab);
      tabHandlers.push({
        element: tab,
        handler: handler
      });
      tab.addEventListener('click', handler);
    });
    const tick = () => {
      if (document.hidden || !media.ready()) {
        return;
      }
      document.getElementById('currentTime').textContent = formatTime(media.time());
      updateLyricMakerVisualTimeline();
    };
    const startTicker = () => {
      clearInterval(state.timeUpdateInterval);
      state.timeUpdateInterval = setInterval(tick, 100);
    };
    const stopTicker = () => {
      clearInterval(state.timeUpdateInterval);
      state.timeUpdateInterval = null;
      tick();
    };
    const renderSourceBar = (message = '') => {
      const label = document.getElementById('lyricmakerSource');
      const linkedBtn = document.getElementById('lyricmakerUseLinked');
      const youtubeBtn = document.getElementById('lyricmakerUseYouTube');
      const linkBtn = document.getElementById('lyricmakerLinkAudio');
      const labels = {
        linked: `Offline file: ${player.fileName}`,
        file: `Audio file: ${player.fileName}`,
        youtube: 'YouTube',
        '': 'No audio loaded'
      };
      if (label) {
        label.textContent = message || labels[player.source];
      }
      if (linkedBtn) {
        linkedBtn.style.display = song.localFileHandle?.getFile && player.source !== 'linked' ? '' : 'none';
      }
      if (youtubeBtn) {
        youtubeBtn.style.display = song.videoId && player.source !== 'youtube' ? '' : 'none';
      }
      if (linkBtn) {
        linkBtn.style.display = player.source === 'file' && player.handle ? '' : 'none';
      }
    };
    const releaseMedia = () => {
      clearInterval(state.timeUpdateInterval);
      state.timeUpdateInterval = null;
      clearInterval(player.waitTimer);
      player.waitTimer = null;
      if (player.ytPlayer) {
        try {
          player.ytPlayer.destroy();
        } catch (error) {}
        player.ytPlayer = null;
      }
      if (player.audio) {
        const audio = player.audio;
        player.audio = null;
        audio.pause();
        URL.revokeObjectURL(audio.src);
        audio.removeAttribute('src');
        audio.load();
      }
      player.handle = null;
      player.fileName = '';
      player.source = '';
      const box = document.getElementById('videoContainer');
      if (box) {
        box.classList.remove('lyricmaker-video-box--audio');
        box.replaceChildren();
      }
    };
    const audioPanel = (iconName, text) => {
      const panel = document.createElement('div');
      panel.className = 'lyricmaker-audio-panel';
      const icon = document.createElement('i');
      icon.className = `fas ${iconName}`;
      const caption = document.createElement('p');
      caption.textContent = text;
      panel.append(icon, caption);
      return panel;
    };
    const showNoSource = message => {
      releaseMedia();
      const box = document.getElementById('videoContainer');
      if (box) {
        box.classList.add('lyricmaker-video-box--audio');
        box.append(audioPanel('fa-file-audio', message));
      }
      renderSourceBar();
      renderLyricMakerVisualTimeline();
    };
    const useAudioFile = (file, source, handle = null) => {
      releaseMedia();
      const box = document.getElementById('videoContainer');
      if (!box) {
        return;
      }
      const audio = document.createElement('audio');
      audio.className = 'lyricmaker-audio';
      audio.controls = true;
      audio.preload = 'metadata';
      audio.volume = (this.savedVolume ?? 100) / 100;
      audio.addEventListener('loadedmetadata', () => {
        tick();
        renderLyricMakerVisualTimeline();
      });
      audio.addEventListener('play', startTicker);
      audio.addEventListener('pause', stopTicker);
      audio.addEventListener('seeked', tick);
      audio.addEventListener('error', () => {
        if (player.audio === audio) {
          showNoSource(`${file.name} could not be played. Pick a different audio file.`);
        }
      });
      audio.src = URL.createObjectURL(file);
      const panel = audioPanel('fa-music', file.name);
      panel.append(audio);
      box.classList.add('lyricmaker-video-box--audio');
      box.append(panel);
      player.audio = audio;
      player.handle = handle;
      player.fileName = file.name;
      player.source = source;
      renderSourceBar();
    };
    const openLinkedFile = async (quiet = false) => {
      const handle = song.localFileHandle;
      if (!handle?.getFile) {
        return false;
      }
      try {
        let permission = await handle.queryPermission?.({
          mode: 'read'
        });
        if (permission && permission !== 'granted' && handle.requestPermission) {
          permission = await handle.requestPermission({
            mode: 'read'
          });
        }
        if (permission && permission !== 'granted') {
          throw new DOMException('Permission denied', 'NotAllowedError');
        }
        useAudioFile(await handle.getFile(), 'linked', handle);
        return true;
      } catch (error) {
        if (!quiet) {
          const reasons = {
            NotFoundError: 'was renamed or moved',
            NotAllowedError: 'was not given permission to be read'
          };
          this.showNotification(`This song's offline file ${reasons[error.name] || 'could not be opened'}. Pick the audio file instead.`, 'error');
        }
        return false;
      }
    };
    const pickAudioFile = async () => {
      if (window.showOpenFilePicker) {
        try {
          const [handle] = await window.showOpenFilePicker({
            types: [ {
              description: 'Audio files',
              accept: {
                'audio/*': [ '.mp3', '.flac', '.wav', '.m4a', '.ogg', '.aac' ]
              }
            } ]
          });
          useAudioFile(await handle.getFile(), 'file', handle);
          return;
        } catch (error) {
          if (error.name === 'AbortError') {
            return;
          }
          console.warn('Lyrics Maker file picker error:', error);
        }
      }
      document.getElementById('lyricmakerAudioInput').click();
    };
    const handleAudioInput = event => {
      const [file] = event.target.files;
      event.target.value = '';
      if (file) {
        useAudioFile(file, 'file');
      }
    };
    const linkAudioToSong = async () => {
      const handle = player.handle;
      if (!handle) {
        return;
      }
      song.localFileHandle = handle;
      song.localFileName = handle.name;
      try {
        await this.saveSingleSong(song);
        player.source = 'linked';
        renderSourceBar();
        this.renderSongLibrary();
        this.showNotification(`${handle.name} is now this song's offline file.`, 'success');
      } catch (error) {
        console.error('Linking offline file failed:', error);
        this.showNotification('Could not link the file to this song.', 'error');
      }
    };
    const useLinkedFile = () => openLinkedFile(false);
    const loadVideo = () => {
      if (!song.videoId) {
        showNoSource('This song has no YouTube video. Pick its audio file to time the lyrics.');
        return;
      }
      if (isOffline()) {
        showNoSource("You're offline. Pick this song's audio file to time the lyrics without YouTube.");
        return;
      }
      if (this.dataSaverActive('offline')) {
        showNoSource('Offline songs only is on in Settings, Metered connection. Pick this song\'s audio file to time the lyrics without YouTube.');
        return;
      }
      releaseMedia();
      player.source = 'youtube';
      renderSourceBar('Loading YouTube…');
      let waited = 0;
      const ready = () => {
        if (!window.YT?.Player) {
          return false;
        }
        clearInterval(player.waitTimer);
        player.waitTimer = null;
        createYouTubePlayer(song.videoId);
        return true;
      };
      if (ready()) {
        return;
      }
      player.waitTimer = setInterval(() => {
        waited += 250;
        if (!ready() && waited >= 8e3) {
          showNoSource("YouTube could not be reached. Pick this song's audio file to time the lyrics offline.");
        }
      }, 250);
    };
    const loadMedia = async () => {
      if (song.localFileHandle?.getFile && await openLinkedFile(true)) {
        return;
      }
      loadVideo();
    };
    const createYouTubePlayer = videoId => {
      const box = document.getElementById('videoContainer');
      if (!box) {
        return;
      }
      const mount = document.createElement('div');
      box.replaceChildren(mount);
      player.ytPlayer = new YT.Player(mount, {
        host: AdvancedMusicPlayer.YOUTUBE_HOST,
        height: '288',
        width: '512',
        videoId: videoId,
        playerVars: {
          playsinline: 1,
          controls: 1
        },
        events: {
          onReady: () => {
            renderSourceBar();
            renderLyricMakerVisualTimeline();
          },
          onStateChange: event => {
            if (event.data === YT.PlayerState.PLAYING) {
              startTicker();
            } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
              stopTicker();
            }
          },
          onError: () => {
            renderSourceBar('YouTube could not play this video. Pick an audio file instead.');
          }
        }
      });
      renderSourceBar();
    };
    const formatTime = seconds => {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = Math.floor(seconds % 60);
      return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };
    const needsNetwork = action => () => {
      if (isOffline()) {
        this.showNotification("You're offline. Type or paste the lyrics, or open a lyrics file.", 'error');
        return;
      }
      action();
    };
    const searchAZLyrics = needsNetwork(() => {
      const songName = song.name ? song.name.replace(/\s+/g, '+') : '';
      const author = song.author ? '+' + song.author.replace(/\s+/g, '+') : '';
      const url = `https://search.azlyrics.com/search.php?q=${songName}${author}&x=acc029721e541ef4da92207eb06ba181719a67575dcaefe50b401ab43356fc32`;
      window.open(url, '_blank');
    });
    const searchLetras = needsNetwork(() => {
      const songName = song.name ? song.name.replace(/\s+/g, '%20') : '';
      const author = song.author ? '%20' + song.author.replace(/\s+/g, '%20') : '';
      const url = `https://www.letras.com/?q=${songName}${author}`;
      window.open(url, '_blank');
    });
    const searchGenius = needsNetwork(() => {
      const songName = song.name ? song.name.replace(/\s+/g, '%20') : '';
      const author = song.author ? '%20' + song.author.replace(/\s+/g, '%20') : '';
      const url = `https://genius.com/search?q=${songName}${author}`;
      window.open(url, '_blank');
    });
    const searchGoogle = needsNetwork(() => {
      const songName = song.name ? song.name.replace(/\s+/g, '%20') : '';
      const author = song.author ? '%20' + song.author.replace(/\s+/g, '%20') : '';
      const url = `https://www.google.com/search?q=${songName}${author}%20lyrics`;
      window.open(url, '_blank');
    });
    const openLyricsFile = () => document.getElementById('lyricsFileInput').click();
    const handleLyricsFile = async event => {
      const [file] = event.target.files;
      event.target.value = '';
      if (!file) {
        return;
      }
      try {
        const text = plainLyrics(await file.text());
        if (!text) {
          this.showNotification(`${file.name} has no lyrics in it.`, 'error');
          return;
        }
        document.getElementById('lyricsInput').value = text;
      } catch (error) {
        console.error('Reading lyrics file failed:', error);
        this.showNotification(`Could not read ${file.name}.`, 'error');
      }
    };
    const autoFetchLyrics = needsNetwork(async () => {
      const btn = document.getElementById('autoFetchLyricsBtn');
      const loadingIndicator = document.getElementById('lyricsFetchLoading');
      const lyricsInput = document.getElementById('lyricsInput');
      if (!song.name) {
        this.showNotification('This song has no title to search with.', 'error');
        return;
      }
      if (btn) {
        btn.disabled = true;
      }
      if (loadingIndicator) {
        loadingIndicator.style.display = 'flex';
      }
      try {
        const params = new URLSearchParams({
          song: song.name
        });
        if (song.author) {
          params.set('artist', song.author);
        }
        const response = await this.apiFetch(`/api/musixmatch?${params.toString()}`);
        const data = await response.json();
        if (!response.ok || !data.lyrics) {
          throw new Error(data.error || 'No lyrics found');
        }
        if (lyricsInput) {
          lyricsInput.value = this.decodeHtmlEntities(data.lyrics);
        }
        this.showNotification('Lyrics fetched from Musixmatch!', 'success');
      } catch (error) {
        console.error('Musixmatch auto-fetch failed:', error);
        this.showNotification('Could not auto-fetch lyrics. Try one of the manual search options below.', 'error');
      } finally {
        if (btn) {
          btn.disabled = false;
        }
        if (loadingIndicator) {
          loadingIndicator.style.display = 'none';
        }
      }
    });
    const prepareLyrics = () => {
      const lyricsText = document.getElementById('lyricsInput').value.trim();
      if (!lyricsText) {
        alert('Please enter lyrics');
        return;
      }
      state.lyrics = lyricsText.split('\n').filter(line => line.trim() !== '');
      const progressContainer = document.getElementById('progressContainer');
      progressContainer.innerHTML = '<h3>Progress</h3>';
      state.lyrics.forEach((line, index) => {
        const lineElement = document.createElement('div');
        lineElement.className = 'progress-item';
        lineElement.innerHTML = `\n\t\t\t\t\t\t<span>${index + 1}. ${this.escapeHtml(line)}</span>\n\t\t\t\t\t\t<span id="time-${index}">Not timed</span>\n\t\t\t\t\t`;
        progressContainer.appendChild(lineElement);
      });
      state.timings = Array(state.lyrics.length).fill(null);
      state.currentLineIndex = -1;
      updateLyricsDisplay();
      showTab('recordTab');
    };
    const updateLyricsDisplay = () => {
      const prevLineElement = document.getElementById('prevLine');
      const currentLineElement = document.getElementById('currentLine');
      const nextLineElement = document.getElementById('nextLine');
      if (!state.isRecording) {
        currentLineElement.textContent = 'Press "Start Recording" when ready';
        prevLineElement.textContent = '';
        nextLineElement.textContent = '';
        return;
      }
      if (state.currentLineIndex === -1) {
        currentLineElement.textContent = "[Click 'Mark Line' to start the first lyric]";
        prevLineElement.textContent = '';
        nextLineElement.textContent = state.lyrics[0] || '';
      } else if (state.currentLineIndex >= state.lyrics.length) {
        currentLineElement.textContent = 'Recording complete!';
        prevLineElement.textContent = state.lyrics[state.lyrics.length - 1] || '';
        nextLineElement.textContent = '';
      } else {
        currentLineElement.textContent = state.lyrics[state.currentLineIndex];
        if (state.currentLineIndex > 0) {
          prevLineElement.textContent = state.lyrics[state.currentLineIndex - 1];
        } else {
          prevLineElement.textContent = '';
        }
        if (state.currentLineIndex < state.lyrics.length - 1) {
          nextLineElement.textContent = state.lyrics[state.currentLineIndex + 1];
        } else {
          nextLineElement.textContent = '';
        }
      }
    };
    const startRecording = () => {
      if (!media.ready()) {
        alert('Load the song first: use its offline file, pick an audio file, or play it from YouTube.');
        return;
      }
      if (!state.lyrics.length) {
        alert('Please prepare lyrics first');
        return;
      }
      media.play();
      state.timings = Array(state.lyrics.length).fill(null);
      state.currentLineIndex = -1;
      state.isRecording = true;
      document.getElementById('startRecording').disabled = true;
      document.getElementById('markLine').disabled = false;
      document.getElementById('finishRecording').disabled = false;
      updateLyricsDisplay();
      updateLyricMakerButtonStates();
      renderLyricMakerVisualTimeline();
    };
    const markCurrentLine = () => {
      if (!state.isRecording) {
        return;
      }
      const currentTime = media.time();
      state.currentLineIndex++;
      if (state.currentLineIndex < state.lyrics.length) {
        let lineToMark = state.currentLineIndex;
        for (let i = 0; i < state.currentLineIndex; i++) {
          if (state.timings[i] !== null && currentTime < state.timings[i]) {
            lineToMark = i;
            break;
          }
        }
        state.timings[lineToMark] = currentTime;
        const timeElement = document.getElementById(`time-${lineToMark}`);
        if (timeElement) {
          timeElement.textContent = formatTime(currentTime);
        }
        const progressItem = timeElement?.parentElement;
        if (progressItem) {
          progressItem.classList.add('lyricmaker-timed');
        }
        updateLyricsDisplay();
        updateLyricMakerButtonStates();
        renderLyricMakerVisualTimeline();
      } else {
        finishRecording();
      }
    };
    const seekVideoToLyricTime = timeInSeconds => {
      media.seek(timeInSeconds);
      tick();
    };
    const updateLyricMakerButtonStates = () => {
      const redoBtn = document.getElementById('redoLineBtn');
      const skipBtn = document.getElementById('skipLineBtn');
      if (!state.isRecording) {
        redoBtn.disabled = true;
        skipBtn.disabled = true;
        return;
      }
      redoBtn.disabled = state.currentLineIndex <= 0;
      skipBtn.disabled = state.currentLineIndex >= state.lyrics.length - 1;
    };
    const updateLyricMakerVisualTimeline = () => {
      const duration = media.duration();
      if (!duration) {
        return;
      }
      const currentTime = media.time();
      const percentage = currentTime / duration * 100;
      const progressFill = document.getElementById('lyricmakerProgressFill');
      if (progressFill) {
        progressFill.style.width = `${percentage}%`;
      }
      const indicator = document.getElementById('lyricmakerProgressIndicator');
      if (indicator) {
        indicator.style.left = `${percentage}%`;
      }
    };
    const renderLyricMakerVisualTimeline = () => {
      const singleLane = document.getElementById('lyricmakerSingleLane');
      const previewArea = document.getElementById('lyricmakerPreviewArea');
      if (!singleLane || !previewArea) {
        return;
      }
      singleLane.innerHTML = '';
      previewArea.innerHTML = '';
      const duration = media.duration();
      if (!duration) {
        return;
      }
      const LAYER_HEIGHT = 16;
      const TOTAL_LAYERS = 15;
      const usedPositions = Array(TOTAL_LAYERS).fill().map(() => []);
      state.timings.forEach((time, index) => {
        if (time === null) {
          return;
        }
        const percentage = time / duration * 100;
        let bestLayer = 0;
        let minConflict = Infinity;
        for (let layer = 0; layer < TOTAL_LAYERS; layer++) {
          let conflict = 0;
          usedPositions[layer].forEach(pos => {
            if (Math.abs(pos - percentage) < 8) {
              conflict++;
            }
          });
          if (conflict < minConflict) {
            minConflict = conflict;
            bestLayer = layer;
          }
        }
        usedPositions[bestLayer].push(percentage);
        const marker = document.createElement('div');
        marker.className = 'lyricmaker-timeline-marker';
        marker.style.left = `${percentage}%`;
        marker.dataset.index = index;
        marker.dataset.time = time;
        marker.dataset.layer = bestLayer;
        singleLane.appendChild(marker);
        const preview = document.createElement('div');
        preview.className = 'lyricmaker-preview-item';
        preview.style.left = `${percentage}%`;
        preview.style.top = `${bestLayer * LAYER_HEIGHT}px`;
        preview.textContent = state.lyrics[index].substring(0, 25);
        preview.title = state.lyrics[index];
        preview.dataset.index = index;
        preview.dataset.layer = bestLayer;
        previewArea.appendChild(preview);
        const connector = document.createElement('div');
        connector.className = 'lyricmaker-connector-line';
        connector.style.left = `${percentage}%`;
        connector.style.top = '30px';
        connector.style.height = `${bestLayer * LAYER_HEIGHT + 4}px`;
        connector.dataset.index = index;
        previewArea.appendChild(connector);
        const setupDragForMarkerGroup = () => {
          let isDragging = false;
          let dragStartX = 0;
          const startDrag = e => {
            isDragging = true;
            dragStartX = e.clientX;
            marker.classList.add('lyricmaker-marker-dragging');
            e.preventDefault();
          };
          const doDrag = e => {
            if (!isDragging) {
              return;
            }
            const timeline = singleLane;
            const rect = timeline.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const newPercentage = Math.max(0, Math.min(100, x / rect.width * 100));
            const newTime = newPercentage / 100 * duration;
            marker.style.left = `${newPercentage}%`;
            preview.style.left = `${newPercentage}%`;
            connector.style.left = `${newPercentage}%`;
            state.timings[index] = newTime;
            const timeElement = document.getElementById(`time-${index}`);
            if (timeElement) {
              timeElement.textContent = formatTime(newTime);
            }
          };
          const stopDrag = () => {
            if (isDragging) {
              isDragging = false;
              marker.classList.remove('lyricmaker-marker-dragging');
            }
          };
          marker.addEventListener('mousedown', startDrag);
          preview.addEventListener('mousedown', startDrag);
          connector.addEventListener('mousedown', startDrag);
          document.addEventListener('mousemove', doDrag);
          document.addEventListener('mouseup', stopDrag);
        };
        setupDragForMarkerGroup();
      });
    };
    const redoCurrentLyricLine = () => {
      if (!state.isRecording || state.currentLineIndex <= 0) {
        return;
      }
      state.currentLineIndex--;
      const previousTimestamp = state.timings[state.currentLineIndex];
      if (previousTimestamp !== null) {
        seekVideoToLyricTime(previousTimestamp);
      }
      updateLyricsDisplay();
      updateLyricMakerButtonStates();
    };
    const setupLyricMakerProgressBarSeek = () => {
      const progressBar = document.getElementById('lyricmakerProgressBarClick');
      if (!progressBar) {
        return;
      }
      progressBar.onclick = e => {
        const duration = media.duration();
        if (!duration) {
          return;
        }
        const rect = progressBar.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = x / rect.width * 100;
        const seekTime = percentage / 100 * duration;
        seekVideoToLyricTime(seekTime);
      };
    };
    const skipCurrentLyricLine = () => {
      if (!state.isRecording) {
        return;
      }
      if (state.currentLineIndex >= state.lyrics.length - 1) {
        return;
      }
      state.currentLineIndex++;
      updateLyricsDisplay();
      updateLyricMakerButtonStates();
    };
    const finishRecording = () => {
      state.isRecording = false;
      clearInterval(state.timeUpdateInterval);
      document.getElementById('startRecording').disabled = false;
      document.getElementById('markLine').disabled = true;
      document.getElementById('finishRecording').disabled = true;
      updateLyricsDisplay();
      updateLyricMakerButtonStates();
      generateExport();
      showTab('exportTab');
    };
    const generateExport = () => {
      if (!state.lyrics.length || !state.timings.length) {
        alert('No lyrics or timings available');
        return;
      }
      const previewContainer = document.getElementById('previewContainer');
      const exportOutput = document.getElementById('exportOutput');
      previewContainer.innerHTML = '';
      let exportText = '';
      for (let i = 0; i < state.lyrics.length; i++) {
        if (state.timings[i] === null) {
          continue;
        }
        const timeString = formatTime(state.timings[i]);
        const formattedLine = `${state.lyrics[i]} [${timeString}]`;
        const lineElement = document.createElement('div');
        lineElement.className = 'progress-item';
        lineElement.textContent = formattedLine;
        previewContainer.appendChild(lineElement);
        exportText += formattedLine + '\n';
      }
      exportOutput.value = exportText;
    };
    const copyToClipboard = () => {
      const exportOutput = document.getElementById('exportOutput');
      exportOutput.select();
      document.execCommand('copy');
      alert('Copied to clipboard!');
    };
    const saveLyrics = () => {
      const lyricsText = document.getElementById('exportOutput').value;
      if (!lyricsText) {
        alert('No lyrics to save');
        return;
      }
      this.updateSongDetails(song.id, song.name, song.author, song.videoId, lyricsText).then(() => {
        alert('Lyrics saved successfully!');
        closeModal();
        if (document.getElementById('lyrics').classList.contains('active')) {
          this.renderLyricsTab();
        }
      }).catch(error => {
        console.error('Error saving lyrics:', error);
        alert('Failed to save lyrics. Please try again.');
      });
    };
    document.getElementById('prepareLyricsBtn').addEventListener('click', prepareLyrics);
    const goToRecordTab = () => showTab('recordTab');
    document.getElementById('nextToRecordBtn').addEventListener('click', goToRecordTab);
    document.getElementById('startRecording').addEventListener('click', startRecording);
    document.getElementById('markLine').addEventListener('click', markCurrentLine);
    document.getElementById('finishRecording').addEventListener('click', finishRecording);
    document.getElementById('redoLineBtn').addEventListener('click', redoCurrentLyricLine);
    document.getElementById('skipLineBtn').addEventListener('click', skipCurrentLyricLine);
    document.getElementById('copyToClipboardBtn').addEventListener('click', copyToClipboard);
    document.getElementById('saveTranscriptLyricsBtn').addEventListener('click', saveLyrics);
    document.getElementById('azlyricsBtn').addEventListener('click', searchAZLyrics);
    document.getElementById('letrasBtn').addEventListener('click', searchLetras);
    document.getElementById('geniusBtn').addEventListener('click', searchGenius);
    document.getElementById('googleBtn').addEventListener('click', searchGoogle);
    document.getElementById('autoFetchLyricsBtn')?.addEventListener('click', autoFetchLyrics);
    document.getElementById('lyricsFileBtn').addEventListener('click', openLyricsFile);
    document.getElementById('lyricsFileInput').addEventListener('change', handleLyricsFile);
    document.getElementById('lyricmakerUseLinked').addEventListener('click', useLinkedFile);
    document.getElementById('lyricmakerPickAudio').addEventListener('click', pickAudioFile);
    document.getElementById('lyricmakerAudioInput').addEventListener('change', handleAudioInput);
    document.getElementById('lyricmakerUseYouTube').addEventListener('click', loadVideo);
    document.getElementById('lyricmakerLinkAudio').addEventListener('click', linkAudioToSong);
    this.lyricMakerCleanup = () => {
      document.getElementById('lyricsFileBtn').removeEventListener('click', openLyricsFile);
      document.getElementById('lyricsFileInput').removeEventListener('change', handleLyricsFile);
      document.getElementById('lyricmakerUseLinked').removeEventListener('click', useLinkedFile);
      document.getElementById('lyricmakerPickAudio').removeEventListener('click', pickAudioFile);
      document.getElementById('lyricmakerAudioInput').removeEventListener('change', handleAudioInput);
      document.getElementById('lyricmakerUseYouTube').removeEventListener('click', loadVideo);
      document.getElementById('lyricmakerLinkAudio').removeEventListener('click', linkAudioToSong);
      document.getElementById('prepareLyricsBtn').removeEventListener('click', prepareLyrics);
      document.getElementById('nextToRecordBtn').removeEventListener('click', goToRecordTab);
      document.getElementById('startRecording').removeEventListener('click', startRecording);
      document.getElementById('markLine').removeEventListener('click', markCurrentLine);
      document.getElementById('finishRecording').removeEventListener('click', finishRecording);
      document.getElementById('redoLineBtn').removeEventListener('click', redoCurrentLyricLine);
      document.getElementById('skipLineBtn').removeEventListener('click', skipCurrentLyricLine);
      document.getElementById('copyToClipboardBtn').removeEventListener('click', copyToClipboard);
      document.getElementById('saveTranscriptLyricsBtn').removeEventListener('click', saveLyrics);
      document.getElementById('azlyricsBtn').removeEventListener('click', searchAZLyrics);
      document.getElementById('letrasBtn').removeEventListener('click', searchLetras);
      document.getElementById('geniusBtn').removeEventListener('click', searchGenius);
      document.getElementById('googleBtn').removeEventListener('click', searchGoogle);
      document.getElementById('autoFetchLyricsBtn')?.removeEventListener('click', autoFetchLyrics);
      tabHandlers.forEach(({element: element, handler: handler}) => {
        element.removeEventListener('click', handler);
      });
      releaseMedia();
      renderSourceBar();
      state.lyrics = [];
      state.timings = [];
      state.currentLineIndex = -1;
      state.isRecording = false;
      document.getElementById('lyricsInput').value = '';
      document.getElementById('exportOutput').value = '';
      document.getElementById('progressContainer').innerHTML = '<h3>Progress</h3>';
      document.getElementById('previewContainer').innerHTML = '';
      document.getElementById('currentTime').textContent = '0:00';
      document.getElementById('prevLine').textContent = '';
      document.getElementById('currentLine').textContent = 'Press "Start Recording" when ready';
      document.getElementById('nextLine').textContent = '';
      document.getElementById('startRecording').disabled = false;
      document.getElementById('markLine').disabled = true;
      document.getElementById('finishRecording').disabled = true;
      document.getElementById('redoLineBtn').disabled = true;
      document.getElementById('skipLineBtn').disabled = true;
      showTab('setupTab');
    };
    document.getElementById('lyricsInput').value = plainLyrics(song.lyrics);
    renderSourceBar();
    setTimeout(loadMedia, 100);
    setupLyricMakerProgressBarSeek();
  }
  openLyricsModePicker() {
    if (this.lyricsModeDialog) {
      return;
    }
    if (!this.lyricsStageMode) {
      this.lyricsStageMode = localStorage.getItem('lyricsStageMode') || 'verse';
    }
    const active = this.lyricsStage?.open ? this.lyricsStage.mode : this.lyricsStageMode;
    const timed = this.parseStageLyrics(this.resolveLyricsStageSong().source?.lyrics).timed;
    const dialog = UI.modal({
      title: 'Fullscreen lyrics',
      icon: 'fa-expand',
      size: 'md',
      className: 'lyrics-mode-modal',
      bodyClassName: 'lyrics-mode-grid',
      onClose: () => {
        this.lyricsModeDialog = null;
      }
    });
    dialog.body.innerHTML = AdvancedMusicPlayer.LYRICS_STAGE_MODES.map(mode => {
      const locked = mode.timed && !timed;
      return `<button type="button" class="lyrics-mode${mode.id === active ? ' active' : ''}" data-mode="${mode.id}"${locked ? ' disabled' : ''}><svg class="lyrics-mode__glyph" viewBox="0 0 40 24" aria-hidden="true">${mode.glyph}</svg><span class="lyrics-mode__name">${mode.name}</span><span class="lyrics-mode__hint">${locked ? 'Needs timed lyrics' : mode.hint}</span></button>`;
    }).join('');
    dialog.body.addEventListener('click', event => {
      const tile = event.target.closest('.lyrics-mode');
      if (!tile || tile.disabled) {
        return;
      }
      dialog.close();
      this.openLyricsStage(tile.dataset.mode);
    });
    this.lyricsModeDialog = dialog;
    dialog.open();
  }
  resolveLyricsStageSong() {
    const song = this.currentPlaylist ? this.currentPlaylist.songs?.[this.currentSongIndex] : this.songLibrary[this.currentSongIndex];
    if (!song) {
      return {
        song: null,
        source: null
      };
    }
    let source = song;
    if (this.currentPlaylist) {
      const match = this.songLibrary.find(libSong => libSong.videoId === song.videoId);
      if (match && match.lyrics) {
        source = match;
      }
    }
    return {
      song,
      source
    };
  }
  parseStageLyrics(text) {
    const rows = String(text || '').split('\n').map(row => row.trim()).filter(Boolean);
    const timed = rows.some(row => /\[\d+:\d+\]/.test(row));
    const lines = [];
    rows.forEach(row => {
      if (!timed) {
        lines.push({
          text: row,
          time: 0
        });
        return;
      }
      const match = row.match(/(.*)\s*\[(\d+):(\d+)\]/);
      if (match) {
        lines.push({
          text: match[1].trim(),
          time: parseInt(match[2], 10) * 60 + parseInt(match[3], 10)
        });
      }
    });
    if (timed) {
      lines.sort((a, b) => a.time - b.time);
    }
    return {
      lines,
      timed
    };
  }
  buildLyricsStage() {
    const root = UI.el('div', 'lyrics-stage', `<div class="lyrics-stage__tools"></div><div class="lyrics-stage__art"><div class="lyrics-stage__cover">${UI.icon('fa-music')}<img alt="" decoding="async"></div><div class="lyrics-stage__meta"><div class="lyrics-stage__title"></div><div class="lyrics-stage__artist"></div></div></div><div class="lyrics-stage__lyrics"></div>`);
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Fullscreen lyrics');
    const tools = root.querySelector('.lyrics-stage__tools');
    [ [ 'fa-layer-group', 'Change lyrics style', () => this.openLyricsModePicker() ], [ 'fa-compress', this.withCloseKey('Exit fullscreen'), () => this.closeLyricsStage() ] ].forEach(([icon, title, onClick]) => {
      const button = UI.button('', {
        icon,
        size: 'sm',
        className: 'lyrics-stage__tool',
        onClick
      });
      button.title = title;
      button.setAttribute('aria-label', title);
      tools.append(button);
    });
    const cover = root.querySelector('.lyrics-stage__cover');
    const img = cover.querySelector('img');
    const fallback = () => {
      if (img.dataset.fallback) {
        img.src = img.dataset.fallback;
        img.dataset.fallback = '';
      } else {
        cover.classList.add('is-empty');
      }
    };
    img.addEventListener('load', () => {
      if (img.naturalHeight <= 90 && img.dataset.fallback) {
        fallback();
      }
    });
    img.addEventListener('error', fallback);
    const stage = {
      root,
      cover,
      img,
      title: root.querySelector('.lyrics-stage__title'),
      artist: root.querySelector('.lyrics-stage__artist'),
      lyrics: root.querySelector('.lyrics-stage__lyrics'),
      open: false,
      dirty: true,
      mode: 'verse',
      view: '',
      song: null,
      source: null,
      text: '',
      lines: [],
      timed: false,
      nodes: [],
      stamps: [],
      shown: new Set(),
      stamp: 0,
      index: -2,
      clock: NaN,
      raw: NaN,
      rawAt: 0,
      lastFrame: 0,
      playing: false,
      drawn: NaN,
      track: null,
      zone: null,
      pitch: 0,
      speed: 0,
      room: 0,
      frame: 0,
      timer: 0
    };
    stage.tick = now => this.tickLyricsStage(now);
    stage.wake = () => {
      stage.timer = 0;
      if (stage.open) {
        stage.frame = requestAnimationFrame(stage.tick);
      }
    };
    stage.resizeObserver = new ResizeObserver(() => this.relayoutLyricsStage());
    stage.barObserver = new ResizeObserver(() => this.syncLyricsStageInset());
    stage.bodyObserver = new MutationObserver(() => this.syncLyricsStageInset());
    this.lyricsStage = stage;
    return stage;
  }
  openLyricsStage(mode) {
    const stage = this.lyricsStage || this.buildLyricsStage();
    stage.mode = AdvancedMusicPlayer.LYRICS_STAGE_MODES.some(item => item.id === mode) ? mode : 'verse';
    this.lyricsStageMode = stage.mode;
    localStorage.setItem('lyricsStageMode', stage.mode);
    if (!stage.open) {
      stage.open = true;
      stage.clock = NaN;
      stage.raw = NaN;
      stage.lastFrame = performance.now();
      document.body.appendChild(stage.root);
      this.addDismissLayer(stage.root, () => this.closeLyricsStage());
      document.documentElement.classList.add('lyrics-stage-open');
      const bar = document.querySelector('.now-playing');
      if (bar) {
        stage.barObserver.observe(bar);
      }
      stage.bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: [ 'class' ]
      });
      this.syncLyricsStageInset();
      stage.resizeObserver.observe(stage.lyrics);
    }
    stage.dirty = true;
    cancelAnimationFrame(stage.frame);
    clearTimeout(stage.timer);
    stage.frame = 0;
    stage.timer = 0;
    this.tickLyricsStage(performance.now());
  }
  closeLyricsStage() {
    const stage = this.lyricsStage;
    if (!stage?.open) {
      return;
    }
    stage.open = false;
    cancelAnimationFrame(stage.frame);
    clearTimeout(stage.timer);
    stage.frame = 0;
    stage.timer = 0;
    stage.resizeObserver.disconnect();
    stage.barObserver.disconnect();
    stage.bodyObserver.disconnect();
    stage.root.remove();
    this.lyricsStage = null;
    document.documentElement.classList.remove('lyrics-stage-open');
    this.lyricsModeDialog?.close();
    if (document.getElementById('lyrics')?.classList.contains('active')) {
      this.renderLyricsTab();
    }
  }
  syncLyricsStageInset() {
    const stage = this.lyricsStage;
    if (!stage) {
      return;
    }
    stage.root.style.setProperty('--lyrics-stage-inset', this.getControlBarInset() + 'px');
  }
  setLyricsStageCover(song) {
    const { cover, img } = this.lyricsStage;
    const custom = song?.thumbnailUrl && !song.thumbnailUrl.includes('i.ytimg.com/') ? song.thumbnailUrl : '';
    const src = custom || (song?.videoId ? `https://i.ytimg.com/vi/${song.videoId}/maxresdefault.jpg` : '');
    img.dataset.fallback = !custom && song?.videoId ? `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg` : '';
    cover.classList.toggle('is-empty', !src);
    if (!src) {
      img.removeAttribute('src');
    } else if (img.getAttribute('src') !== src) {
      img.src = src;
    }
  }
  loadLyricsStageSong() {
    const stage = this.lyricsStage;
    const { song, source } = this.resolveLyricsStageSong();
    const parsed = this.parseStageLyrics(source?.lyrics);
    stage.dirty = false;
    stage.song = song;
    stage.source = source;
    stage.text = source?.lyrics || '';
    stage.lines = parsed.lines;
    stage.timed = parsed.timed;
    stage.view = !stage.lines.length ? 'empty' : stage.timed ? stage.mode : 'flow';
    stage.root.dataset.layout = stage.view === 'mirror' ? 'center' : 'side';
    stage.title.textContent = song?.name || 'Nothing is playing';
    stage.artist.textContent = song?.author || '';
    this.setLyricsStageCover(song);
    stage.index = -2;
    stage.drawn = NaN;
    stage.stamp = 0;
    stage.shown.clear();
    stage.track = null;
    stage.zone = null;
    const make = (className, text) => {
      const node = document.createElement('div');
      node.className = className;
      node.textContent = text;
      return node;
    };
    const lineText = line => line ? line.text || '♪' : '';
    let content;
    if (stage.view === 'empty') {
      stage.nodes = [];
      content = [ make('', song ? 'No lyrics for this song yet' : 'Play a song to see its lyrics here') ];
    } else if (stage.view === 'stanza') {
      stage.nodes = stage.lines.map(line => {
        const node = make('lyrics-stanza__line', '');
        this.fillStageWords(node, lineText(line), 'lyrics-stanza__word');
        return node;
      });
      const slots = [ 0, 1, 2 ].map(() => make('lyrics-stanza__slot', ''));
      stage.nodes.forEach((node, i) => slots[i % 3].append(node));
      content = slots;
    } else if (stage.view === 'mirror') {
      stage.nodes = stage.lines.map(line => {
        const node = make('lyrics-mirror__line', '');
        this.fillStageWords(node, lineText(line), 'lyrics-mirror__word');
        return node;
      });
      const sides = [ make('lyrics-mirror__side lyrics-mirror__side--left', ''), make('lyrics-mirror__side lyrics-mirror__side--right', '') ];
      stage.nodes.forEach((node, i) => sides[i % 2].append(node));
      content = sides;
    } else {
      const className = {
        verse: 'lyrics-verse__line',
        cards: 'lyrics-card',
        flow: 'lyrics-flow__line'
      }[stage.view];
      stage.nodes = stage.lines.map(line => make(className, lineText(line)));
      if (stage.view === 'cards') {
        stage.nodes.forEach(node => {
          const text = document.createElement('span');
          text.className = 'lyrics-card__text';
          text.textContent = node.textContent;
          node.replaceChildren(text);
        });
        stage.zone = make('lyrics-cards__zone', '');
        content = [ stage.zone, ...stage.nodes ];
      } else {
        stage.track = make(stage.view === 'verse' ? 'lyrics-verse__track' : 'lyrics-flow__track', '');
        stage.track.append(...stage.nodes);
        content = [ stage.track ];
      }
    }
    stage.stamps = new Array(stage.nodes.length).fill(0);
    stage.lyrics.className = 'lyrics-stage__lyrics lyrics-stage__lyrics--' + stage.view + (stage.view === 'flow' && !stage.timed ? ' is-static' : '');
    stage.lyrics.replaceChildren(...content);
    stage.lyrics.scrollTop = 0;
    if (stage.zone) {
      this.measureStageCards();
    }
  }
  fillStageWords(node, text, className) {
    const spans = text.split(/\s+/).filter(Boolean).map((word, i) => {
      const span = document.createElement('span');
      span.className = className;
      span.textContent = word;
      span.style.setProperty('--i', String(Math.min(i, 14)));
      return span;
    });
    node.replaceChildren(...spans.flatMap((span, i) => i ? [ ' ', span ] : [ span ]));
    return spans;
  }
  measureStageCards() {
    const stage = this.lyricsStage;
    const height = stage.nodes[0] ? stage.nodes[0].offsetHeight : 0;
    const gaps = stage.lines.slice(1).map((line, i) => line.time - stage.lines[i].time).filter(gap => gap > 0).sort((a, b) => a - b);
    const typical = gaps.length ? gaps[gaps.length >> 1] : 3;
    stage.pitch = height + 10;
    stage.room = stage.lyrics.clientHeight;
    stage.speed = Math.max(40, (stage.room - 14) / Math.min(5, Math.max(1.5, typical * 1.5)));
    stage.zone.style.height = height + 12 + 'px';
    stage.drawn = NaN;
  }
  readLyricsClock(now) {
    const stage = this.lyricsStage;
    let raw = 0;
    let playing = false;
    let rate = 1;
    try {
      if (this.isLocalPlayback && this.localAudio) {
        raw = this.localAudio.currentTime || 0;
        playing = !this.localAudio.paused;
        rate = this.localAudio.playbackRate || 1;
      } else if (this.ytPlayer && typeof this.ytPlayer.getCurrentTime === 'function') {
        raw = this.ytPlayer.getCurrentTime() || 0;
        playing = this.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
        rate = this.currentSpeed || 1;
      }
    } catch {
      playing = false;
    }
    if (raw !== stage.raw || playing !== stage.playing) {
      stage.raw = raw;
      stage.rawAt = now;
    }
    const target = playing ? raw + Math.min(1, (now - stage.rawAt) / 1000) * rate : raw;
    const elapsed = Math.min(0.1, Math.max(0, (now - stage.lastFrame) / 1000));
    stage.lastFrame = now;
    let clock = target;
    if (playing && Number.isFinite(stage.clock)) {
      const step = elapsed * rate;
      const drift = target - (stage.clock + step);
      if (Math.abs(drift) <= 0.6) {
        clock = stage.clock + step * (1 + Math.max(-0.25, Math.min(0.25, drift * 2)));
      }
    }
    stage.clock = clock;
    stage.playing = playing;
    return clock;
  }
  findStageLine(time) {
    const lines = this.lyricsStage.lines;
    let low = 0;
    let high = lines.length - 1;
    let found = -1;
    while (low <= high) {
      const mid = low + high >> 1;
      if (lines[mid].time <= time) {
        found = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return found;
  }
  tickLyricsStage(now) {
    const stage = this.lyricsStage;
    stage.frame = 0;
    if (!stage.open) {
      return;
    }
    const song = this.currentPlaylist ? this.currentPlaylist.songs?.[this.currentSongIndex] : this.songLibrary[this.currentSongIndex];
    if (stage.dirty || (song || null) !== stage.song || (stage.source?.lyrics || '') !== stage.text) {
      this.loadLyricsStageSong();
    }
    const time = this.readLyricsClock(now);
    const live = stage.timed && stage.lines.length > 0;
    if (live) {
      const index = this.findStageLine(time);
      if (index !== stage.index) {
        this.applyStageLine(index);
      }
      if (stage.view === 'cards') {
        this.frameStageCards(time);
      }
    }
    if (live && stage.playing && !this.batteryActive('updates')) {
      stage.frame = requestAnimationFrame(stage.tick);
    } else {
      stage.timer = setTimeout(stage.wake, this.batteryActive('updates') ? 250 : 200);
    }
  }
  relayoutLyricsStage() {
    const stage = this.lyricsStage;
    if (!stage?.open || !stage.timed || stage.index < -1) {
      return;
    }
    if (stage.view === 'verse' || stage.view === 'flow') {
      this.applyStageLine(stage.index);
    } else if (stage.view === 'cards') {
      this.measureStageCards();
    }
  }
  applyStageLine(index) {
    const stage = this.lyricsStage;
    const previous = stage.index;
    stage.index = index;
    if (stage.view === 'verse') {
      this.layoutStageVerse(previous, index);
    } else if (stage.view === 'flow') {
      this.layoutStageFlow(previous, index);
    } else if (stage.view === 'mirror') {
      stage.nodes[previous]?.removeAttribute('data-state');
      stage.nodes[index]?.setAttribute('data-state', 'current');
    } else if (stage.view === 'stanza') {
      this.layoutStageStanza(previous, index);
    } else if (stage.view === 'cards') {
      stage.nodes[previous]?.classList.remove('is-current');
      stage.nodes[index]?.classList.add('is-current');
    }
  }
  layoutStageVerse(previous, index) {
    const nodes = this.lyricsStage.nodes;
    const anchor = Math.max(index, 0);
    const items = [];
    for (let slot = -1; slot <= 3; slot++) {
      const node = nodes[anchor + slot];
      if (node) {
        items.push({
          node,
          slot,
          height: node.offsetHeight
        });
      }
    }
    if (previous > -2) {
      const old = Math.max(previous, 0);
      for (let i = Math.max(old - 1, 0); i <= Math.min(old + 3, nodes.length - 1); i++) {
        if (i < anchor - 1 || i > anchor + 3) {
          nodes[i].removeAttribute('data-slot');
          nodes[i].classList.remove('is-active');
        }
      }
    }
    const gap = 18;
    const small = 0.6;
    let below = 0;
    items.forEach(item => {
      const scale = item.slot === 0 ? 1 : small;
      let y;
      if (item.slot < 0) {
        y = -(item.height * small + gap);
      } else {
        y = below;
        below += item.height * scale + gap;
      }
      item.node.dataset.slot = String(item.slot);
      item.node.classList.toggle('is-active', item.slot === 0 && index >= 0);
      item.node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale})`;
    });
  }
  layoutStageFlow(previous, index) {
    const stage = this.lyricsStage;
    const nodes = stage.nodes;
    const anchor = Math.max(index, 0);
    const target = nodes[anchor];
    const offset = stage.lyrics.clientHeight * 0.42 - (target.offsetTop + target.offsetHeight / 2);
    if (previous > -2) {
      const old = Math.max(previous, 0);
      nodes[old].classList.remove('is-active');
      for (let i = Math.max(old - 2, 0); i <= Math.min(old + 2, nodes.length - 1); i++) {
        nodes[i].removeAttribute('data-near');
      }
    }
    for (let i = Math.max(anchor - 2, 0); i <= Math.min(anchor + 2, nodes.length - 1); i++) {
      nodes[i].dataset.near = String(Math.abs(i - anchor));
    }
    target.classList.toggle('is-active', index >= 0);
    stage.track.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
  layoutStageStanza(previous, index) {
    const nodes = this.lyricsStage.nodes;
    const range = current => {
      const start = Math.max(Math.max(current, 0) - 1, 0);
      return [ start, Math.min(start + 2, nodes.length - 1) ];
    };
    const [ from, to ] = range(index);
    if (previous > -2) {
      const [ oldFrom, oldTo ] = range(previous);
      for (let i = oldFrom; i <= oldTo; i++) {
        if (i < from || i > to) {
          nodes[i].removeAttribute('data-state');
        }
      }
    }
    for (let i = from; i <= to; i++) {
      nodes[i].dataset.state = i === index ? 'current' : i < index ? 'sung' : 'next';
    }
  }
  frameStageCards(time) {
    const stage = this.lyricsStage;
    if (time === stage.drawn) {
      return;
    }
    stage.drawn = time;
    const { lines, nodes, shown, stamps, index, pitch, speed, room } = stage;
    const stamp = ++stage.stamp;
    const top = 14;
    const target = i => top + speed * Math.max(0, lines[i].time - time);
    const first = Math.max(index - 1, 0);
    let last = Math.max(index, 0);
    while (last + 1 < lines.length && target(last + 1) < room) {
      last++;
    }
    let y = Infinity;
    for (let i = last; i >= first; i--) {
      y = Math.min(target(i), y - pitch);
      const opacity = y < top ? 1 - (top - y) / pitch : Math.min(1, (room - y) / (pitch * 0.8));
      if (opacity <= 0.001) {
        continue;
      }
      const node = nodes[i];
      stamps[i] = stamp;
      if (!shown.has(i)) {
        shown.add(i);
        node.classList.add('is-shown');
      }
      node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      node.style.opacity = opacity.toFixed(3);
    }
    shown.forEach(i => {
      if (stamps[i] !== stamp) {
        shown.delete(i);
        nodes[i].classList.remove('is-shown');
      }
    });
  }
  openImportSubtitlesModal(songId) {
    const song = this.songLibrary.find(s => s.id === songId);
    if (!song) {
      return;
    }
    this.currentSongForSubtitlesImport = song;
    const modalTitle = document.getElementById('subtitlesImportModalTitle');
    modalTitle.textContent = `Import Subtitles for: ${song.name}`;
    this.resetSubtitlesImportForm();
    const modal = document.getElementById('subtitlesImportModal');
    modal.style.display = 'flex';
    setTimeout(() => {
      modal.classList.add('subtitles-import-modal-show');
    }, 10);
    this.setupSubtitlesImportEventListeners();
  }
  setupSubtitlesImportEventListeners() {
    if (this.subtitlesModalListenersSetup) {
      return;
    }
    this.subtitlesModalListenersSetup = true;
    const modal = document.getElementById('subtitlesImportModal');
    const closeBtn = document.querySelector('.subtitles-import-modal-close');
    const autoFetchBtn = document.getElementById('autoFetchTranscriptBtn');
    const openYouTubeBtn = document.getElementById('openYouTubeBtn');
    const convertBtn = document.getElementById('convertBtn');
    const saveLyricsBtn = document.getElementById('saveLyricsBtn');
    const cancelImportBtn = document.getElementById('cancelImportBtn');
    closeBtn.addEventListener('click', () => this.closeSubtitlesImportModal());
    cancelImportBtn.addEventListener('click', () => this.closeSubtitlesImportModal());
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        this.closeSubtitlesImportModal();
      }
    });
    autoFetchBtn.addEventListener('click', () => this.autoFetchTranscript());
    openYouTubeBtn.addEventListener('click', () => {
      if (this.currentSongForSubtitlesImport) {
        window.open(`https://www.youtube.com/watch?v=${this.currentSongForSubtitlesImport.videoId}`, '_blank');
      }
    });
    convertBtn.addEventListener('click', () => this.convertTranscriptToLyricsHandler());
    saveLyricsBtn.addEventListener('click', () => this.saveLyricsFromModal());
  }
  closeSubtitlesImportModal() {
    const modal = document.getElementById('subtitlesImportModal');
    modal.classList.remove('subtitles-import-modal-show');
    setTimeout(() => {
      modal.style.display = 'none';
      this.currentSongForSubtitlesImport = null;
    }, 300);
  }
  resetSubtitlesImportForm() {
    document.getElementById('transcriptInput').value = '';
    document.getElementById('lyricsPreview').value = '';
    document.getElementById('lyricsPreviewSection').style.display = 'none';
    document.getElementById('loadingIndicator').style.display = 'none';
  }
  convertTranscriptToLyricsHandler() {
    const transcriptInput = document.getElementById('transcriptInput');
    const lyricsPreview = document.getElementById('lyricsPreview');
    const previewSection = document.getElementById('lyricsPreviewSection');
    const transcriptText = transcriptInput.value.trim();
    if (!transcriptText) {
      this.showNotification('Please paste a transcript first', 'error');
      return;
    }
    const convertedLyrics = this.convertTranscriptToLyrics(transcriptText);
    if (convertedLyrics) {
      lyricsPreview.value = convertedLyrics;
      previewSection.style.display = 'block';
      setTimeout(() => {
        lyricsPreview.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 100);
      this.showNotification('Transcript converted successfully!', 'success');
    } else {
      this.showNotification('Could not convert transcript. Please check the format.', 'error');
    }
  }
  async saveLyricsFromModal() {
    const lyricsPreview = document.getElementById('lyricsPreview');
    const lyricsText = lyricsPreview.value.trim();
    if (!lyricsText) {
      this.showNotification('No lyrics to save', 'error');
      return;
    }
    if (!this.currentSongForSubtitlesImport) {
      this.showNotification('No song selected', 'error');
      return;
    }
    try {
      await this.updateSongDetails(this.currentSongForSubtitlesImport.id, this.currentSongForSubtitlesImport.name, this.currentSongForSubtitlesImport.author, this.currentSongForSubtitlesImport.videoId, lyricsText);
      this.showNotification('Lyrics saved successfully!', 'success');
      this.closeSubtitlesImportModal();
      if (document.getElementById('lyrics')?.classList.contains('active')) {
        this.renderLyricsTab();
      }
    } catch (error) {
      console.error('Error saving lyrics:', error);
      this.showNotification('Failed to save lyrics. Please try again.', 'error');
    }
  }
  convertTranscriptToLyrics(transcript) {
    try {
      const lines = transcript.split('\n');
      const lyrics = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) {
          continue;
        }
        const timestampMatch = line.match(/^(\*\*)?(\d+):(\d+)(\*\*)?$/) || line.match(/^(\d+):(\d+)$/);
        if (timestampMatch) {
          const minutes = parseInt(timestampMatch[2] || timestampMatch[1]);
          const seconds = parseInt(timestampMatch[3] || timestampMatch[2]);
          const lyricLines = [];
          let j = i + 1;
          while (j < lines.length) {
            const nextLine = lines[j].trim();
            if (nextLine.match(/^(\*\*)?(\d+):(\d+)(\*\*)?$/) || nextLine.match(/^(\d+):(\d+)$/)) {
              break;
            }
            if (!nextLine) {
              j++;
              continue;
            }
            if (nextLine.match(/^\[[^\]]+\]$/)) {
              j++;
              continue;
            }
            let lyricContent = '';
            if (nextLine.startsWith('♪') && nextLine.endsWith('♪')) {
              lyricContent = nextLine.slice(1, -1).trim();
            } else if (nextLine.match(/^\([^)]+\)$/) || nextLine.match(/^\*\*[^*]+\*\*$/)) {
              j++;
              continue;
            } else if (nextLine.startsWith('♪')) {
              lyricContent = nextLine.slice(1).replace(/♪$/, '').trim();
            } else {
              lyricContent = nextLine;
            }
            if (lyricContent) {
              lyricContent = lyricContent.replace(/\[[^\]]+\]/g, '').trim();
              if (lyricContent) {
                lyricContent = this.formatLyricText(lyricContent);
                lyricLines.push(lyricContent);
              }
            }
            j++;
          }
          if (lyricLines.length > 0) {
            const combinedLyrics = lyricLines.join(' ');
            lyrics.push(`${combinedLyrics} [${minutes}:${seconds.toString().padStart(2, '0')}]`);
          }
          i = j - 1;
        }
      }
      return lyrics.join('\n');
    } catch (error) {
      console.error('Error converting transcript:', error);
      return null;
    }
  }
  async autoFetchTranscript() {
    if (!this.currentSongForSubtitlesImport) {
      return;
    }
    const loadingIndicator = document.getElementById('loadingIndicator');
    const autoFetchBtn = document.getElementById('autoFetchTranscriptBtn');
    const transcriptInput = document.getElementById('transcriptInput');
    const langSelect = document.getElementById('transcriptLangSelect');
    const selectedLang = langSelect?.value || 'auto';
    try {
      loadingIndicator.style.display = 'flex';
      autoFetchBtn.disabled = true;
      autoFetchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Fetching...';
      const videoUrl = `https://www.youtube.com/watch?v=${this.currentSongForSubtitlesImport.videoId}`;
      const apiUrl = selectedLang === 'auto' ? `https://api.supadata.ai/v1/youtube/transcript?url=${encodeURIComponent(videoUrl)}&text=false` : `https://api.supadata.ai/v1/youtube/transcript?url=${encodeURIComponent(videoUrl)}&text=false&lang=${selectedLang}`;
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'x-api-key': this.supadataApiKey,
          'Content-Type': 'application/json'
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.availableLangs && data.availableLangs.length > 0) {
        this.populateTranscriptLangDropdown(data.availableLangs, data.lang);
      }
      let transcriptText = '';
      if (data.content) {
        if (Array.isArray(data.content)) {
          transcriptText = this.formatSupadataTranscriptForConversion(data.content);
        } else if (typeof data.content === 'string') {
          transcriptText = this.addTimestampsToPlainText(data.content);
        } else {
          throw new Error('Unexpected transcript format');
        }
        if (!transcriptText.trim()) {
          throw new Error('Empty transcript received');
        }
        transcriptInput.value = transcriptText;
        this.showNotification(`Transcript fetched! (${data.lang})`, 'success');
        setTimeout(() => {
          this.convertTranscriptToLyricsHandler();
        }, 500);
      } else {
        throw new Error('No transcript content received');
      }
    } catch (error) {
      console.error('Error fetching transcript:', error);
      let errorMessage = 'Failed to fetch transcript. ';
      if (error.message.includes('401')) {
        errorMessage += 'Invalid API key.';
      } else if (error.message.includes('404')) {
        errorMessage += 'Video not found or no transcript available.';
      } else if (error.message.includes('429')) {
        errorMessage += 'Rate limit exceeded. Please try again later.';
      } else {
        errorMessage += 'This probably means this song does not have transcripts.';
      }
      this.showNotification(errorMessage, 'error');
    } finally {
      loadingIndicator.style.display = 'none';
      autoFetchBtn.disabled = false;
      autoFetchBtn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Auto-Fetch Transcript';
    }
  }
  populateTranscriptLangDropdown(langs, currentLang) {
    const langSelect = document.getElementById('transcriptLangSelect');
    const switchBtn = document.getElementById('switchLangBtn');
    if (!langSelect) {
      return;
    }
    const langNames = {
      en: 'English',
      es: 'Spanish',
      fr: 'French',
      de: 'German',
      pt: 'Portuguese',
      it: 'Italian',
      ja: 'Japanese',
      ko: 'Korean',
      zh: 'Chinese',
      ar: 'Arabic',
      hi: 'Hindi',
      ru: 'Russian',
      tr: 'Turkish',
      nl: 'Dutch',
      pl: 'Polish',
      sv: 'Swedish',
      da: 'Danish',
      fi: 'Finnish',
      no: 'Norwegian',
      id: 'Indonesian',
      th: 'Thai',
      vi: 'Vietnamese',
      uk: 'Ukrainian',
      cs: 'Czech',
      ro: 'Romanian',
      hu: 'Hungarian',
      el: 'Greek'
    };
    const newSelect = langSelect.cloneNode(false);
    langSelect.parentNode.replaceChild(newSelect, langSelect);
    newSelect.innerHTML = '';
    langs.forEach(code => {
      const option = document.createElement('option');
      option.value = code;
      option.textContent = langNames[code] || code.toUpperCase();
      if (code === currentLang) {
        option.selected = true;
      }
      newSelect.appendChild(option);
    });
    newSelect.addEventListener('change', e => {
      this.autoFetchTranscript();
    });
    if (switchBtn) {
      if (langs.length > 1) {
        switchBtn.style.display = 'flex';
        const newBtn = switchBtn.cloneNode(true);
        switchBtn.parentNode.replaceChild(newBtn, switchBtn);
        newBtn.addEventListener('click', () => {
          newSelect.focus();
          newSelect.size = newSelect.options.length;
          newSelect.addEventListener('blur', () => {
            newSelect.size = 1;
          }, {
            once: true
          });
        });
      } else {
        switchBtn.style.display = 'none';
      }
    }
  }
  addTimestampsToPlainText(plainText) {
    try {
      const lines = plainText.split('\n').filter(line => line.trim());
      const formattedLines = [];
      let currentTime = 0;
      const secondsPerLine = 3.5;
      for (const line of lines) {
        if (line.trim()) {
          const minutes = Math.floor(currentTime / 60);
          const seconds = Math.floor(currentTime % 60);
          formattedLines.push(`${minutes}:${seconds.toString().padStart(2, '0')}`);
          formattedLines.push(line.trim());
          formattedLines.push('');
          const wordCount = line.split(' ').length;
          currentTime += Math.max(secondsPerLine, wordCount * 0.5);
        }
      }
      return formattedLines.join('\n');
    } catch (error) {
      console.error('Error adding timestamps to plain text:', error);
      return plainText;
    }
  }
  formatSupadataTranscriptForConversion(transcriptArray) {
    try {
      const formattedLines = [];
      for (const segment of transcriptArray) {
        if (segment.offset !== undefined && segment.text) {
          const totalSeconds = Math.floor(segment.offset / 1e3);
          const minutes = Math.floor(totalSeconds / 60);
          const seconds = totalSeconds % 60;
          formattedLines.push(`${minutes}:${seconds.toString().padStart(2, '0')}`);
          formattedLines.push(segment.text.trim());
          formattedLines.push('');
        }
      }
      return formattedLines.join('\n');
    } catch (error) {
      console.error('Error formatting Supadata transcript:', error);
      return '';
    }
  }
  formatLyricText(text) {
    text = text.replace(/♪/g, '').trim();
    text = text.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    text = text.toLowerCase();
    text = text.charAt(0).toUpperCase() + text.slice(1);
    text = text.replace(/\bi\b/g, 'I');
    text = text.replace(/([.!?]\s+)([a-z])/g, (match, punctuation, letter) => punctuation + letter.toUpperCase());
    return text;
  }
  toggleVideoFullscreen() {
    this.isVideoFullscreen = !this.isVideoFullscreen;
    if (this.isVideoFullscreen) {
      this.showVideoFullscreen();
    } else {
      this.hideVideoFullscreen();
    }
  }
  showVideoFullscreen() {
    const isCurrentlyPlaying = this.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
    const currentTime = this.ytPlayer.getCurrentTime();
    document.querySelector('.main-container').style.display = 'none';
    document.querySelector('.theme-toggle').style.display = 'none';
    document.querySelector('.listening-stats').style.display = 'none';
    document.querySelector('.control-bar-toggle').style.display = 'none';
    document.querySelector('.layout-toggle').style.display = 'none';
    document.querySelector('.watermark').style.display = 'none';
    const ytPlayerEl = document.getElementById('ytPlayer');
    ytPlayerEl.classList.add('fullscreen-video');
    this.ytPlayer.setSize(window.innerWidth, window.innerHeight - 120);
    if (isCurrentlyPlaying) {
      setTimeout(() => {
        this.ytPlayer.seekTo(currentTime, true);
        this.ytPlayer.playVideo();
      }, 100);
    }
    this.showVideoHint();
  }
  hideVideoFullscreen() {
    const isCurrentlyPlaying = this.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
    const currentTime = this.ytPlayer.getCurrentTime();
    document.querySelector('.main-container').style.display = 'flex';
    document.querySelector('.theme-toggle').style.display = 'flex';
    document.querySelector('.listening-stats').style.display = 'flex';
    document.querySelector('.control-bar-toggle').style.display = 'block';
    document.querySelector('.layout-toggle').style.display = 'block';
    document.querySelector('.watermark').style.display = 'block';
    const ytPlayerEl = document.getElementById('ytPlayer');
    ytPlayerEl.classList.remove('fullscreen-video');
    this.ytPlayer.setSize(1, 1);
    if (isCurrentlyPlaying) {
      setTimeout(() => {
        this.ytPlayer.seekTo(currentTime, true);
        this.ytPlayer.playVideo();
      }, 100);
    }
    this.hideVideoHint();
  }
  showVideoHint() {
    let hintEl = document.getElementById('videoHint');
    if (!hintEl) {
      hintEl = document.createElement('div');
      hintEl.id = 'videoHint';
      hintEl.className = 'video-hint';
      hintEl.innerHTML = '<i class="fas fa-keyboard"></i> Press U to exit video mode';
      document.body.appendChild(hintEl);
    }
    hintEl.style.display = 'block';
    setTimeout(() => {
      if (hintEl) {
        hintEl.style.opacity = '0';
        setTimeout(() => {
          if (hintEl && this.isVideoFullscreen) {
            hintEl.style.display = 'none';
          }
        }, 300);
      }
    }, 3e3);
  }
  hideVideoHint() {
    const hintEl = document.getElementById('videoHint');
    if (hintEl) {
      hintEl.style.display = 'none';
    }
  }
  saveQueue() {
    try {
      sessionStorage.setItem('musicPlayerQueue', JSON.stringify(this.songQueue));
    } catch (error) {}
  }
  loadQueue() {
    try {
      const raw = sessionStorage.getItem('musicPlayerQueue');
      this.songQueue = raw ? JSON.parse(raw) : [];
    } catch (error) {
      this.songQueue = [];
    }
    this.updateQueueVisualIndicators();
  }
  addToQueue(song, repeat = 1) {
    const last = this.songQueue[this.songQueue.length - 1];
    if (last && last.type === 'song' && last.videoId === song.videoId && last.repeat !== -1 && repeat !== -1) {
      last.repeat = Math.min(99, last.repeat + repeat);
      this.saveQueue();
      this.updateQueueVisualIndicators();
      this.updatePlayerUI();
      const label = ` (×${last.repeat} total)`;
      this.showQueueNotification(`Updated "${song.name}"${label}`);
      this._queueRefreshPanel();
      return;
    }
    this.songQueue.push({
      ...song,
      type: 'song',
      repeat: repeat === -1 ? -1 : Math.max(1, repeat),
      queueId: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    });
    if (repeat === -1) {
      this.showQueueNotification(`Added "${song.name}" (∞ loop on)`);
    } else {
      const label = repeat > 1 ? ` (×${repeat})` : '';
      this.showQueueNotification(`Added "${song.name}"${label}`);
    }
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this._queueRefreshPanel();
  }
  addStopBlock() {
    this.songQueue.push({
      type: 'stop',
      name: '— Stop —',
      queueId: `stop_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    });
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification('Stop block added');
    this._queueRefreshPanel();
  }
  addLoopBlock() {
    this.songQueue.push({
      type: 'loop',
      name: '— Loop Forever —',
      queueId: `loop_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    });
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification('Loop previous song forever block added');
    this._queueRefreshPanel();
  }
  removeFromQueue(queueId) {
    const idx = this.songQueue.findIndex(b => b.queueId === queueId);
    if (idx === -1) {
      return;
    }
    const name = this.songQueue[idx].name;
    this.songQueue.splice(idx, 1);
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification(`Removed "${name}"`);
    this._queueRefreshPanel();
  }
  clearQueue() {
    this.songQueue = [];
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification('Queue cleared');
    this._queueRefreshPanel();
  }
  shuffleQueue() {
    const stops = [], songs = [];
    this.songQueue.forEach((b, i) => {
      if (b.type === 'stop') {
        stops.push({
          block: b,
          originalIdx: i
        });
      } else {
        songs.push(b);
      }
    });
    for (let i = songs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [songs[i], songs[j]] = [ songs[j], songs[i] ];
    }
    const result = [ ...songs ];
    stops.forEach(({block: block, originalIdx: originalIdx}) => {
      result.splice(Math.min(originalIdx, result.length), 0, block);
    });
    this.songQueue = result;
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification('Queue shuffled');
    this._queueRefreshPanel();
  }
  duplicateQueueBlock(queueId) {
    const idx = this.songQueue.findIndex(b => b.queueId === queueId);
    if (idx === -1) {
      return;
    }
    const orig = this.songQueue[idx];
    const dupe = {
      ...orig,
      queueId: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    };
    this.songQueue.splice(idx + 1, 0, dupe);
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
    this.showQueueNotification(`Duplicated "${orig.name}"`);
    this._queueRefreshPanel();
  }
  _debouncedSaveQueue() {
    clearTimeout(this._saveQueueTimer);
    this._saveQueueTimer = setTimeout(() => this.saveQueue(), 300);
  }
  _consumeQueueHead() {
    if (!this.songQueue.length) {
      return false;
    }
    const block = this.songQueue[0];
    if (block.type === 'stop') {
      this.songQueue.shift();
      this._debouncedSaveQueue();
      this.isAutoplayEnabled = false;
      this.saveSetting('autoplay', false);
      if (this.elements.autoplayBtn) {
        this.elements.autoplayBtn.classList.remove('active');
      }
      if (this.ytPlayer) {
        this.ytPlayer.stopVideo();
      }
      this.isPlaying = false;
      this.updatePlayerUI();
      this.updateQueueVisualIndicators();
      this._queueRefreshPanel();
      return true;
    }
    if (block.type === 'loop') {
      this.songQueue.shift();
      this._debouncedSaveQueue();
      this.isLooping = true;
      this.elements.loopBtn?.classList.add('active');
      this.saveSetting('isLooping', true);
      this.updateQueueVisualIndicators();
      this._queueRefreshPanel();
      this.updatePlayerUI();
      return true;
    }
    if (block.type === 'song') {
      if (block.repeat === -1) {
        this.isLooping = true;
        this.elements.loopBtn?.classList.add('active');
        this.saveSetting('isLooping', true);
        this.songQueue.shift();
      } else {
        block.repeat -= 1;
        if (block.repeat <= 0) {
          this.songQueue.shift();
        }
      }
      this._debouncedSaveQueue();
      this.updateQueueVisualIndicators();
      this._queueRefreshPanel();
      const songInLibrary = this.songLibrary.find(s => s.videoId === block.videoId);
      if (songInLibrary) {
        this.currentSongIndex = this.songLibrary.findIndex(s => s.id === songInLibrary.id);
      }
      this.currentPlaylist = null;
      this.currentSong = block;
      this.saveRecentlyPlayedSong(block);
      this.playSongById(block.videoId);
      this.updatePlayerUI();
      this.updateCurrentSongDisplay();
      this._discordScheduleSend();
      return true;
    }
    return false;
  }
  reorderQueue(fromIdx, toIdx) {
    if (fromIdx === toIdx) {
      return;
    }
    const [moved] = this.songQueue.splice(fromIdx, 1);
    this.songQueue.splice(toIdx, 0, moved);
    this.saveQueue();
    this.updateQueueVisualIndicators();
    this.updatePlayerUI();
  }
  updateQueueVisualIndicators() {
    document.querySelectorAll('.queue-indicator').forEach(el => el.remove());
    const seen = new Map();
    let pos = 0;
    this.songQueue.forEach(block => {
      if (block.type === 'stop') {
        return;
      }
      if (!seen.has(block.videoId)) {
        seen.set(block.videoId, ++pos);
      }
    });
    seen.forEach((position, videoId) => {
      const songElements = [ ...document.querySelectorAll(`[data-video-id="${videoId}"]`), ...document.querySelectorAll(`[onclick*="'${videoId}'"]`) ];
      songElements.forEach(element => {
        if (element.querySelector('.queue-indicator')) {
          return;
        }
        const indicator = document.createElement('span');
        indicator.className = 'queue-indicator';
        indicator.textContent = position;
        indicator.style.cssText = `position:absolute;top:2px;right:2px;background:var(--accent-color);color:#fff;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;z-index:10;pointer-events:none;`;
        element.style.position = 'relative';
        element.appendChild(indicator);
      });
    });
  }
  showQueueNotification(message) {
    const existing = document.querySelector('.queue-notification');
    if (existing) {
      existing.remove();
    }
    const n = document.createElement('div');
    n.className = 'queue-notification';
    n.textContent = message;
    document.body.appendChild(n);
    requestAnimationFrame(() => n.classList.add('queue-notification--in'));
    const hide = () => {
      n.classList.remove('queue-notification--in');
      n.addEventListener('transitionend', () => n.remove(), {
        once: true
      });
    };
    setTimeout(hide, 2200);
  }
  _queueRefreshPanel() {
    const panel = document.getElementById('qv2-panel');
    if (!panel) {
      return;
    }
    this._queueRenderRows();
  }
  _queueBuildOverlay() {
    const backdrop = document.createElement('div');
    backdrop.id = 'qv2-backdrop';
    backdrop.className = 'qv2-backdrop';
    const panel = document.createElement('div');
    panel.id = 'qv2-panel';
    panel.className = 'qv2-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Song Queue');
    panel.innerHTML = `\n\t        <div class="qv2-header">\n\t            <div class="qv2-title">\n\t                <span class="qv2-title-icon"><i class="fas fa-list-ol" aria-hidden="true"></i></span>\n\t                <span>Queue</span>\n\t                <span class="qv2-count" id="qv2-count">${this.songQueue.length}</span>\n\t            </div>\n\t            <div class="qv2-header-actions">\n\t                <button class="qv2-btn-ghost" id="qv2-shuffle" title="Shuffle">\n\t                    <i class="fas fa-random" aria-hidden="true"></i>\n\t                </button>\n\t                <button class="qv2-btn-ghost" id="qv2-add-stop" title="Add stop block">\n\t                    <i class="fas fa-stop-circle" aria-hidden="true"></i>\n\t                </button>\n\t\t\t\t\t<button class="qv2-btn-ghost" id="qv2-add-loop" title="Add loop-forever block">\n\t\t\t\t\t    <i class="fas fa-infinity" aria-hidden="true"></i>\n\t\t\t\t\t</button>\n\t                <button class="qv2-btn-ghost" id="qv2-share" title="Share queue">\n\t                    <i class="fas fa-share-nodes" aria-hidden="true"></i>\n\t                </button>\n\t                <button class="qv2-btn-ghost" id="qv2-clear" title="Clear all">\n\t                    <i class="fas fa-trash-alt" aria-hidden="true"></i>\n\t                </button>\n\t                <button class="qv2-btn-ghost qv2-close" id="qv2-close" aria-label="Close queue">\n\t                    <i class="fas fa-times" aria-hidden="true"></i>\n\t                </button>\n\t            </div>\n\t        </div>\n\t\n\t        <div class="qv2-add-section">\n\t            <div class="qv2-search-wrap">\n\t                <i class="fas fa-search qv2-search-icon" aria-hidden="true"></i>\n\t                <input\n\t                    id="qv2-search-input"\n\t                    class="qv2-search-input"\n\t                    type="text"\n\t                    placeholder="Add song to queue…"\n\t                    autocomplete="off"\n\t                    spellcheck="false"\n\t                />\n\t            </div>\n\t            <div class="qv2-dropdown" id="qv2-dropdown" hidden></div>\n\t        </div>\n\t\n\t        <div class="qv2-rows" id="qv2-rows" role="list"></div>\n\t\n\t        <div class="qv2-empty" id="qv2-empty" hidden>\n\t            <i class="fas fa-music" aria-hidden="true"></i>\n\t            <p>Queue is empty</p>\n\t            <small>Search above to add songs</small>\n\t        </div>\n\t    `;
    backdrop.appendChild(panel);
    document.body.appendChild(backdrop);
    this._queueRenderRows();
    this._queueBindDrag(document.getElementById('qv2-rows'));
    this._queueBindSearch(document.getElementById('qv2-search-input'), document.getElementById('qv2-dropdown'));
    document.getElementById('qv2-shuffle').addEventListener('click', () => this.shuffleQueue());
    document.getElementById('qv2-add-stop').addEventListener('click', () => this.addStopBlock());
    document.getElementById('qv2-add-loop').addEventListener('click', () => this.addLoopBlock());
    document.getElementById('qv2-share').addEventListener('click', () => this.openShareLink('queue'));
    document.getElementById('qv2-clear').addEventListener('click', () => {
      if (!this.songQueue.length) {
        return;
      }
      this.clearQueue();
    });
    const close = () => {
      backdrop.remove();
      this._queueCloseOverlay = null;
    };
    this._queueCloseOverlay = close;
    document.getElementById('qv2-close').addEventListener('click', close);
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) {
        close();
      }
    });
    this.addDismissLayer(backdrop, close);
    requestAnimationFrame(() => backdrop.classList.add('qv2-backdrop--in'));
  }
  showQueueOverlay() {
    if (this._queueCloseOverlay) {
      this._queueCloseOverlay();
      return;
    }
    this._queueBuildOverlay();
  }
  _queueRenderRows() {
    const container = document.getElementById('qv2-rows');
    const emptyEl = document.getElementById('qv2-empty');
    const countEl = document.getElementById('qv2-count');
    if (!container) {
      return;
    }
    if (countEl) {
      countEl.textContent = this.songQueue.length;
    }
    if (!this.songQueue.length) {
      container.innerHTML = '';
      if (emptyEl) {
        emptyEl.hidden = false;
      }
      return;
    }
    if (emptyEl) {
      emptyEl.hidden = true;
    }
    const frag = document.createDocumentFragment();
    this.songQueue.forEach((block, idx) => frag.appendChild(this._queueBuildRow(block, idx)));
    container.innerHTML = '';
    container.appendChild(frag);
  }
  _queueBuildRow(block, idx) {
    const row = document.createElement('div');
    row.className = `qv2-row${block.type === 'stop' ? ' qv2-row--stop' : block.type === 'loop' ? ' qv2-row--loop' : ''}`;
    row.dataset.queueId = block.queueId;
    row.dataset.idx = idx;
    row.setAttribute('role', 'listitem');
    row.draggable = true;
    if (block.type === 'stop') {
      row.innerHTML = `\n\t            <span class="qv2-drag-handle" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span>\n\t            <span class="qv2-row-num">${idx + 1}</span>\n\t            <div class="qv2-row-info qv2-row-info--stop">\n\t                <i class="fas fa-stop-circle"></i>\n\t                <span class="qv2-row-name">Stop Autoplay</span>\n\t            </div>\n\t            <div class="qv2-row-actions">\n\t                <button class="qv2-row-btn qv2-row-btn--remove" data-action="remove" title="Remove"><i class="fas fa-times"></i></button>\n\t            </div>`;
    } else if (block.type === 'loop') {
      row.innerHTML = `\n\t            <span class="qv2-drag-handle" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span>\n\t            <span class="qv2-row-num">${idx + 1}</span>\n\t            <div class="qv2-row-info qv2-row-info--loop">\n\t                <i class="fas fa-infinity"></i>\n\t                <span class="qv2-row-name">Loop Previous Song Forever</span>\n\t            </div>\n\t            <div class="qv2-row-actions">\n\t                <button class="qv2-row-btn qv2-row-btn--remove" data-action="remove" title="Remove"><i class="fas fa-times"></i></button>\n\t            </div>`;
    } else {
      const isInf = block.repeat === -1;
      const repeatVal = isInf ? '∞' : block.repeat;
      row.innerHTML = `\n\t            <span class="qv2-drag-handle" aria-hidden="true"><i class="fas fa-grip-vertical"></i></span>\n\t            <span class="qv2-row-num">${idx + 1}</span>\n\t            <div class="qv2-row-info">\n\t                <span class="qv2-row-name">${this.escapeHtml(block.name)}</span>\n\t                ${block.author ? `<span class="qv2-row-author">${this.escapeHtml(block.author)}</span>` : ''}\n\t            </div>\n\t            <div class="qv2-repeat-control">\n\t                <button class="qv2-repeat-btn" data-action="dec" title="Less" ${isInf ? 'disabled' : ''}>−</button>\n\t                <input class="qv2-repeat-input" type="text" value="${this.escapeHtml(repeatVal)}"\n\t                    data-inf="${isInf}" aria-label="Repeat count"\n\t                    style="width:28px;text-align:center;background:transparent;border:none;color:inherit;font-size:13px;" />\n\t                <button class="qv2-repeat-btn" data-action="inc" title="More" ${isInf ? 'disabled' : ''}>+</button>\n\t            </div>\n\t            <div class="qv2-row-actions">\n\t                <button class="qv2-row-btn" data-action="duplicate" title="Duplicate"><i class="fas fa-copy"></i></button>\n\t                <button class="qv2-row-btn qv2-row-btn--remove" data-action="remove" title="Remove"><i class="fas fa-times"></i></button>\n\t            </div>`;
      const input = row.querySelector('.qv2-repeat-input');
      input.addEventListener('change', () => {
        const v = input.value.trim();
        if (v === '∞') {
          block.repeat = -1;
          input.dataset.inf = 'true';
          row.querySelector('[data-action="inc"]').disabled = true;
          row.querySelector('[data-action="dec"]').disabled = true;
        } else {
          const n = Math.max(1, Math.min(99, parseInt(v) || 1));
          block.repeat = n;
          input.value = n;
          input.dataset.inf = 'false';
          row.querySelector('[data-action="inc"]').disabled = false;
          row.querySelector('[data-action="dec"]').disabled = false;
        }
        this.saveQueue();
      });
      input.addEventListener('keydown', e => {
        const allowed = [ 'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter' ];
        if (allowed.includes(e.key)) {
          return;
        }
        if (e.key === '∞') {
          return;
        }
        if (!/^\d$/.test(e.key)) {
          e.preventDefault();
        }
      });
      row.querySelector('[data-action="inc"]').addEventListener('click', () => {
        if (block.repeat === -1) {
          return;
        }
        block.repeat = Math.min(99, block.repeat + 1);
        input.value = block.repeat;
        this.saveQueue();
      });
      row.querySelector('[data-action="dec"]').addEventListener('click', () => {
        if (block.repeat === -1) {
          return;
        }
        block.repeat = Math.max(1, block.repeat - 1);
        input.value = block.repeat;
        this.saveQueue();
      });
    }
    row.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) {
        return;
      }
      const action = btn.dataset.action;
      if (action === 'remove') {
        this.removeFromQueue(row.dataset.queueId);
      }
      if (action === 'duplicate') {
        this.duplicateQueueBlock(row.dataset.queueId);
      }
    });
    return row;
  }
  _queueBindDrag(container) {
    let dragSrcQueueId = null;
    const getRow = e => {
      const row = e.target.closest('.qv2-row');
      return row && container.contains(row) ? row : null;
    };
    const onDragStart = e => {
      const row = getRow(e);
      if (!row) {
        return;
      }
      dragSrcQueueId = row.dataset.queueId;
      e.dataTransfer.setData('text/plain', dragSrcQueueId);
      e.dataTransfer.effectAllowed = 'move';
      requestAnimationFrame(() => row.classList.add('qv2-row--dragging'));
    };
    const onDragOver = e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const row = getRow(e);
      if (!row || row.dataset.queueId === dragSrcQueueId) {
        return;
      }
      container.querySelectorAll('.qv2-row--over').forEach(r => r.classList.remove('qv2-row--over'));
      row.classList.add('qv2-row--over');
    };
    const onDrop = e => {
      e.preventDefault();
      const row = getRow(e);
      if (!row || !dragSrcQueueId) {
        return;
      }
      const toQueueId = row.dataset.queueId;
      if (toQueueId === dragSrcQueueId) {
        return;
      }
      const fromIdx = this.songQueue.findIndex(b => b.queueId === dragSrcQueueId);
      const toIdx = this.songQueue.findIndex(b => b.queueId === toQueueId);
      if (fromIdx === -1 || toIdx === -1) {
        return;
      }
      this.reorderQueue(fromIdx, toIdx);
      this._queueRenderRows();
      dragSrcQueueId = null;
    };
    const onDragEnd = () => {
      container.querySelectorAll('.qv2-row--dragging, .qv2-row--over').forEach(r => {
        r.classList.remove('qv2-row--dragging', 'qv2-row--over');
      });
      dragSrcQueueId = null;
    };
    container.addEventListener('dragstart', onDragStart);
    container.addEventListener('dragover', onDragOver);
    container.addEventListener('drop', onDrop);
    container.addEventListener('dragend', onDragEnd);
  }
  _queueBindSearch(input, dropdown) {
    if (!input || !dropdown) {
      return;
    }
    let _debounce = null;
    const renderResults = term => {
      if (!term) {
        dropdown.hidden = true;
        return;
      }
      const results = this._rankSongs(this.songLibrary, term).slice(0, 8);
      if (!results.length) {
        dropdown.hidden = true;
        return;
      }
      dropdown.hidden = false;
      const frag = document.createDocumentFragment();
      results.forEach((song, i) => {
        const item = document.createElement('div');
        item.className = 'qv2-result';
        if (i === 0) {
          item.classList.add('qv2-result--focused');
        }
        item.dataset.idx = i;
        item.innerHTML = `\n\t                <div class="qv2-result-info">\n\t                    <span class="qv2-result-name">${this.escapeHtml(song.name)}</span>\n\t                    ${song.author ? `<span class="qv2-result-author">${this.escapeHtml(song.author)}</span>` : ''}\n\t                </div>`;
        item.addEventListener('mousedown', e => {
          e.preventDefault();
          this.addToQueue(song, 1);
          input.value = '';
          dropdown.hidden = true;
        });
        frag.appendChild(item);
      });
      dropdown.innerHTML = '';
      dropdown.appendChild(frag);
    };
    input.addEventListener('input', () => {
      clearTimeout(_debounce);
      _debounce = setTimeout(() => renderResults(input.value.trim()), 120);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (input.value || !dropdown.hidden) {
          e.stopPropagation();
        }
        dropdown.hidden = true;
        input.value = '';
        return;
      }
      const items = [ ...dropdown.querySelectorAll('.qv2-result') ];
      const focused = dropdown.querySelector('.qv2-result--focused');
      let idx = focused ? items.indexOf(focused) : 0;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (items[idx]) {
          items[idx].dispatchEvent(new MouseEvent('mousedown'));
        }
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) {
          return;
        }
        focused?.classList.remove('qv2-result--focused');
        idx = e.key === 'ArrowDown' ? Math.min(idx + 1, items.length - 1) : Math.max(idx - 1, 0);
        items[idx].classList.add('qv2-result--focused');
      }
    });
    input.addEventListener('blur', () => {
      clearTimeout(_debounce);
      dropdown.hidden = true;
    });
  }
  addQueueStyles() {
    if (document.getElementById('qv2-styles')) {
      return;
    }
    const style = document.createElement('style');
    style.id = 'qv2-styles';
    style.textContent = `\n\t        .queue-notification {\n\t            position: fixed;\n\t            top: 20px;\n\t            right: 20px;\n\t            background: var(--accent-color);\n\t            color: #fff;\n\t            padding: 9px 16px;\n\t            border-radius: 6px;\n\t            font-size: 13px;\n\t            z-index: 9999;\n\t            opacity: 0;\n\t            transform: translateX(12px);\n\t            transition: opacity .22s ease, transform .22s ease;\n\t            pointer-events: none;\n\t            box-shadow: 0 4px 14px rgba(0,0,0,.25);\n\t        }\n\t        .queue-notification--in {\n\t            opacity: 1;\n\t            transform: translateX(0);\n\t        }\n\t    `;
    document.head.appendChild(style);
  }
  openDisguiseModal() {
    if (!this.disguiseDialog) {
      this.disguiseDialog = this.buildDisguiseModal();
    }
    this.syncDisguiseModal();
    this.disguiseDialog.open();
  }
  buildDisguiseModal() {
    const dialog = UI.modal({
      title: 'Disguise',
      icon: 'fa-user-secret',
      size: 'lg',
      className: 'disguise-modal',
      bodyClassName: 'disguise-panes'
    });
    const tabPane = UI.el('section', 'disguise-pane', '<span class="ui-section-label">Tab disguise</span><p class="disguise-hint">Swap the tab icon and title.</p>');
    const grid = UI.el('div', 'disguise-grid');
    grid.append(...[ {
      id: '',
      name: 'Original',
      title: 'Restore the original tab'
    }, ...DISGUISE_FAVICONS ].map(item => {
      const tile = UI.el('button', 'disguise-tile', item.svg ? `<img src="${this.disguiseIconUrl(item.svg)}" alt="" width="24" height="24" decoding="async">` : UI.icon('fa-music'));
      const label = UI.el('span');
      label.textContent = item.name;
      tile.append(label);
      tile.type = 'button';
      tile.title = item.title;
      tile.dataset.disguise = item.id;
      return tile;
    }));
    grid.addEventListener('click', e => {
      const tile = e.target.closest('.disguise-tile');
      if (tile) {
        this.applyFaviconDisguise(tile.dataset.disguise);
        this.syncDisguiseModal();
      }
    });
    tabPane.append(grid);
    const pagePane = UI.el('section', 'disguise-pane', '<span class="ui-section-label">Page disguise</span><p class="disguise-hint">Cover the player with a website. Press Esc or the corner × to come back.</p>');
    const form = UI.el('form', 'disguise-url');
    const input = UI.el('input', 'ui-input');
    input.type = 'text';
    input.inputMode = 'url';
    input.placeholder = 'Paste any URL to embed';
    input.value = localStorage.getItem('disguiseCustomUrl') || '';
    input.addEventListener('input', () => input.setCustomValidity(''));
    const openBtn = UI.button('Open', {
      variant: 'primary',
      icon: 'fa-arrow-right'
    });
    openBtn.type = 'submit';
    form.append(input, openBtn);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const url = this.normalizeEmbedUrl(input.value);
      if (!url) {
        input.setCustomValidity('Enter a web address, e.g. example.com');
        input.reportValidity();
        return;
      }
      localStorage.setItem('disguiseCustomUrl', url);
      input.value = url;
      dialog.close();
      this.openWebEmbed(url);
    });
    const list = UI.el('div', 'disguise-sites');
    list.append(...DISGUISE_SITES.map(site => {
      const row = UI.el('button', 'disguise-site', `${UI.icon(site.icon)}<span></span><small></small>`);
      row.type = 'button';
      row.dataset.url = site.url;
      row.querySelector('span').textContent = site.name;
      row.querySelector('small').textContent = new URL(site.url).hostname.replace(/^www\./, '');
      return row;
    }));
    list.addEventListener('click', e => {
      const row = e.target.closest('.disguise-site');
      if (row) {
        dialog.close();
        this.openWebEmbed(row.dataset.url);
      }
    });
    pagePane.append(form, list);
    dialog.body.append(tabPane, pagePane);
    return dialog;
  }
  syncDisguiseModal() {
    const active = this.activeFaviconDisguise || '';
    this.disguiseDialog.body.querySelectorAll('.disguise-tile').forEach(tile => tile.classList.toggle('active', tile.dataset.disguise === active));
  }
  disguiseIconUrl(svg) {
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${svg}</svg>`);
  }
  applyFaviconDisguise(id) {
    const disguise = DISGUISE_FAVICONS.find(item => item.id === id);
    if (!disguise) {
      localStorage.removeItem('faviconDisguise');
      if (!this.activeFaviconDisguise) {
        return;
      }
      this.activeFaviconDisguise = null;
      this.priorityModeActive = false;
      this.stopTitleMonitor();
      this.changeFavicon(this.themedFavicon || this.originalFavicon);
      this.updatePageTitle();
      this.syncMediaSession(this.currentSong);
      return;
    }
    localStorage.setItem('faviconDisguise', disguise.id);
    this.activeFaviconDisguise = disguise.id;
    this.changeFavicon(this.disguiseIconUrl(disguise.svg));
    this.priorityModeActive = true;
    this.startTitleMonitor(disguise.title);
    this.syncMediaSession(this.currentSong);
  }
  normalizeEmbedUrl(value) {
    const text = value.trim();
    if (!text) {
      return null;
    }
    try {
      const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
      return url.hostname.includes('.') || url.hostname === 'localhost' ? url.href : null;
    } catch {
      return null;
    }
  }
  openWebEmbed(url) {
    this.closeWebEmbed();
    const overlay = UI.el('div', 'web-embed-overlay');
    const frame = UI.el('iframe', 'web-embed-overlay__frame');
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads');
    frame.allow = 'fullscreen; clipboard-write';
    frame.referrerPolicy = 'no-referrer';
    frame.src = url;
    const exitBtn = UI.el('button', 'web-embed-overlay__exit', UI.icon('fa-times'));
    exitBtn.type = 'button';
    exitBtn.title = this.withCloseKey('Back to music');
    exitBtn.addEventListener('click', () => this.closeWebEmbed());
    overlay.append(frame, exitBtn);
    document.body.appendChild(overlay);
    this.addDismissLayer(overlay, () => this.closeWebEmbed());
    this.webEmbedOverlay = overlay;
    this.isWebEmbedVisible = true;
  }
  closeWebEmbed() {
    if (!this.webEmbedOverlay) {
      return;
    }
    this.webEmbedOverlay.remove();
    this.webEmbedOverlay = null;
    this.isWebEmbedVisible = false;
  }
  changeFavicon(iconURL) {
    try {
      const existingFavicon = document.querySelector('link[rel="icon"]');
      if (existingFavicon) {
        existingFavicon.parentNode.removeChild(existingFavicon);
      }
      const newFavicon = document.createElement('link');
      newFavicon.rel = 'icon';
      newFavicon.href = iconURL;
      document.head.appendChild(newFavicon);
    } catch (error) {
      console.error('Error changing favicon:', error);
    }
  }
  startTitleMonitor(priorityTitle) {
    if (this.titleObserver) {
      this.titleObserver.disconnect();
    }
    const config = {
      childList: true,
      subtree: true
    };
    this.titleObserver = new MutationObserver(mutationsList => {
      if (this.priorityModeActive && document.title !== priorityTitle) {
        document.title = priorityTitle;
      }
    });
    this.titleObserver.observe(document.querySelector('head'), config);
    document.title = priorityTitle;
  }
  stopTitleMonitor() {
    if (this.titleObserver) {
      this.titleObserver.disconnect();
      this.titleObserver = null;
    }
  }
  updatePageTitle() {
    if (this.priorityModeActive) {
      return;
    }
    const defaultTitle = 'Music';
    const MAX_TITLE_LENGTH = 60;
    if (!this.isPlaying || !this.elements.currentSongName.textContent || this.elements.currentSongName.textContent === 'No Song Playing') {
      document.title = defaultTitle;
      return;
    }
    const songName = this.elements.currentSongName.textContent;
    const fullTitle = `Music - ${songName}`;
    document.title = fullTitle.length <= MAX_TITLE_LENGTH ? fullTitle : songName;
  }
  setSpecificTimeTimer(timeString) {
    const [hours, minutes] = timeString.split(':').map(Number);
    const now = new Date();
    const targetTime = new Date();
    targetTime.setHours(hours, minutes, 0, 0);
    if (targetTime < now) {
      targetTime.setDate(targetTime.getDate() + 1);
    }
    const timeDiff = targetTime - now;
    const minutesDiff = (timeDiff / 6e4).toFixed(2);
    this.setAppTimer(parseFloat(minutesDiff), targetTime);
  }
  setAppTimer(minutes, specificEndTime = null) {
    this.clearAppTimer();
    const milliseconds = minutes * 6e4;
    if (specificEndTime) {
      this.timerEndTime = specificEndTime;
    } else {
      this.timerEndTime = new Date(Date.now() + milliseconds);
    }
    const timerStatus = document.getElementById('timerStatus');
    const actionText = this.timerAction === 'stopMusic' ? 'Music will stop' : 'App will close';
    if (specificEndTime) {
      const formattedTime = this.timerEndTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
      timerStatus.textContent = `${actionText} at ${formattedTime} (in ${minutes.toFixed(2)} minutes)`;
      const timerDisplay = document.getElementById('timerDisplay');
      timerDisplay.textContent = formattedTime;
      timerDisplay.style.display = 'inline';
    } else {
      timerStatus.textContent = `${actionText} in ${minutes.toFixed(2)} minutes`;
      const timerDisplay = document.getElementById('timerDisplay');
      timerDisplay.textContent = `${Math.floor(minutes)}m`;
      timerDisplay.style.display = 'inline';
    }
    document.getElementById('cancelTimer').style.display = 'inline-block';
    this.appTimer = setTimeout(() => {
      if (this.timerAction === 'stopMusic') {
        this.stopMusic();
      } else {
        this.closeApp();
      }
    }, milliseconds);
    document.getElementById('timerModal').style.display = 'none';
    this.updateTimerCountdown();
  }
  stopMusic() {
    if (this.isLocalPlayback && this.localAudio) {
      try {
        this.localAudio.pause();
        this.isPlaying = false;
        this.updatePlayerUI();
      } catch (error) {
        console.error('Error stopping local audio:', error);
      }
    } else if (this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
        this.isPlaying = false;
        this.updatePlayerUI();
      } catch (error) {
        console.error('Error stopping music:', error);
      }
    }
    this.clearAppTimer();
  }
  closeApp() {
    try {
      window.close();
      window.open('', '_self').close();
    } catch (error) {
      console.warn('Standard window close failed:', error);
    }
    try {
      window.location.replace('about:blank');
    } catch (error) {
      console.warn('Navigation redirect failed:', error);
    }
    document.body.innerHTML = '<div style="text-align: center; padding: 50px; background: #1a1a1a; color: #fff; position: fixed; top: 0; left: 0; right: 0; bottom: 0;"><h1>Session Ended</h1><p>Your music session has ended. The app has been closed.</p><button style="padding: 10px 20px; margin-top: 20px; background: #3498db; border: none; color: white; border-radius: 4px; cursor: pointer;">Restart App</button></div>';
    document.body.querySelector('button')?.addEventListener('click', () => window.location.reload());
    const scripts = document.getElementsByTagName('script');
    for (let i = scripts.length - 1; i >= 0; i--) {
      if (scripts[i].parentNode) {
        scripts[i].parentNode.removeChild(scripts[i]);
      }
    }
  }
  clearAppTimer() {
    if (this.appTimer) {
      clearTimeout(this.appTimer);
      this.appTimer = null;
      this.timerEndTime = null;
      const timerStatus = document.getElementById('timerStatus');
      timerStatus.textContent = 'No timer set';
      document.getElementById('cancelTimer').style.display = 'none';
      const timerDisplay = document.getElementById('timerDisplay');
      timerDisplay.textContent = '';
      timerDisplay.style.display = 'none';
    }
  }
  updateTimerCountdown() {
    if (this.timerEndTime) {
      const now = new Date();
      const timeLeft = this.timerEndTime - now;
      if (timeLeft > 0) {
        const minutes = Math.floor(timeLeft / 6e4);
        const seconds = Math.floor(timeLeft % 6e4 / 1e3);
        const timerStatus = document.getElementById('timerStatus');
        const actionText = this.timerAction === 'stopMusic' ? 'Music will stop' : 'App will close';
        timerStatus.textContent = `${actionText} in ${minutes}m ${seconds}s`;
        const timerDisplay = document.getElementById('timerDisplay');
        if (minutes > 0) {
          timerDisplay.textContent = `${minutes}m ${seconds}s`;
        } else {
          timerDisplay.textContent = `${seconds}s`;
        }
        setTimeout(() => this.updateTimerCountdown(), 1e3);
      }
    }
  }
  openTimerModal() {
    document.getElementById('timerModal').style.display = 'flex';
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('specificTimeInput').value = `${hours}:${minutes}`;
  }
  setupTimerEventListeners() {
    document.getElementById('timerButton').addEventListener('click', () => {
      this.openTimerModal();
    });
    document.getElementById('closeTimerModal').addEventListener('click', () => {
      document.getElementById('timerModal').style.display = 'none';
    });
    document.getElementById('stopMusicAction').addEventListener('click', () => {
      this.timerAction = 'stopMusic';
      document.querySelectorAll('.action-btn').forEach(btn => btn.classList.remove('active'));
      document.getElementById('stopMusicAction').classList.add('active');
    });
    document.getElementById('closeAppAction').addEventListener('click', () => {
      this.timerAction = 'closeApp';
      document.querySelectorAll('.action-btn').forEach(btn => btn.classList.remove('active'));
      document.getElementById('closeAppAction').classList.add('active');
    });
    document.querySelectorAll('.timer-options button').forEach(button => {
      button.addEventListener('click', () => {
        const minutes = parseFloat(button.getAttribute('data-time'));
        this.setAppTimer(minutes);
      });
    });
    document.getElementById('setCustomTimer').addEventListener('click', () => {
      const customMinutes = parseFloat(document.getElementById('customTimerInput').value);
      if (customMinutes > 0) {
        this.setAppTimer(customMinutes);
      }
    });
    document.getElementById('cancelTimer').addEventListener('click', () => {
      this.clearAppTimer();
    });
    document.getElementById('setSpecificTime').addEventListener('click', () => {
      const timeInput = document.getElementById('specificTimeInput').value;
      if (timeInput) {
        this.setSpecificTimeTimer(timeInput);
      }
    });
    window.addEventListener('click', event => {
      if (event.target === document.getElementById('timerModal')) {
        document.getElementById('timerModal').style.display = 'none';
      }
    });
  }
  setupLayoutEventListeners() {
    const layoutToggleBtn = document.getElementById('layoutToggleBtn');
    const nowPlayingSection = document.querySelector('.now-playing');
    const playlistSidebar = document.getElementById('currentPlaylistSidebar');
    layoutToggleBtn.addEventListener('click', () => {
      nowPlayingSection.classList.remove('controls-left', 'controls-center', 'controls-right');
      if (this.currentLayout === 'center') {
        this.currentLayout = 'left';
        nowPlayingSection.classList.add('controls-left');
        layoutToggleBtn.title = 'Controls aligned left';
      } else if (this.currentLayout === 'left') {
        this.currentLayout = 'right';
        nowPlayingSection.classList.add('controls-right');
        layoutToggleBtn.title = 'Controls aligned right';
      } else {
        this.currentLayout = 'center';
        nowPlayingSection.classList.add('controls-center');
        layoutToggleBtn.title = 'Controls aligned center';
      }
      localStorage.setItem('controlsLayout', this.currentLayout);
    });
    const savedLayout = localStorage.getItem('controlsLayout');
    if (savedLayout) {
      this.currentLayout = savedLayout;
      nowPlayingSection.classList.add(`controls-${this.currentLayout}`);
    } else {
      nowPlayingSection.classList.add('controls-center');
    }
  }
  toggleControlBar() {
    const controlBarContainer = document.querySelector('.player-controls').closest('.player-container');
    const targetElement = controlBarContainer || document.querySelector('.player-controls').parentElement;
    const layoutToggleBtn = document.querySelector('.layout-toggle-button');
    const isVisible = targetElement.style.visibility !== 'hidden';
    if (isVisible) {
      targetElement.style.visibility = 'hidden';
      targetElement.style.position = 'absolute';
      targetElement.style.pointerEvents = 'none';
      localStorage.setItem('controlBarVisible', 'false');
      document.body.classList.add('control-bar-hidden');
      if (layoutToggleBtn && !targetElement.contains(layoutToggleBtn)) {
        layoutToggleBtn.style.visibility = 'visible';
        layoutToggleBtn.style.position = '';
        layoutToggleBtn.style.pointerEvents = 'auto';
      }
    } else {
      targetElement.style.visibility = 'visible';
      targetElement.style.position = '';
      targetElement.style.pointerEvents = 'auto';
      localStorage.setItem('controlBarVisible', 'true');
      document.body.classList.remove('control-bar-hidden');
    }
  }
  exportLibrary() {
    let exportText = '';
    this.songLibrary.forEach(song => {
      const author = song.author ? `, ${song.author}` : '';
      exportText += `${song.name}, https://www.youtube.com/watch?v=${song.videoId}${author}\n`;
    });
    this.copyToClipboardWithFallback(exportText, 'Library exported to clipboard successfully!', 'Export Library');
  }
  exportPlaylist(playlistId) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (!playlist) {
      alert('Playlist not found');
      return;
    }
    let exportText = `${playlist.name}{\n`;
    playlist.songs.forEach(playlistSong => {
      const libraryMatch = this.songLibrary.find(s => s.videoId === playlistSong.videoId);
      const songName = libraryMatch ? libraryMatch.name : playlistSong.name;
      const author = libraryMatch ? libraryMatch.author : playlistSong.author || '';
      const authorText = author ? `, ${author}` : '';
      exportText += `    ${songName}, https://www.youtube.com/watch?v=${playlistSong.videoId}${authorText}\n`;
    });
    exportText += '}\n';
    navigator.clipboard.writeText(exportText).then(() => this.showQueueNotification(`Copied "${playlist.name}" as text`)).catch(() => this.showExportModal(exportText, 'Export Playlist'));
  }
  copyToClipboardWithFallback(text, successMessage, modalTitle) {
    navigator.clipboard.writeText(text).then(() => {
      alert(successMessage);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      this.showExportModal(text, modalTitle);
    });
  }
  showExportModal(exportText, title = 'Export') {
    const dialog = UI.modal({
      title,
      icon: 'fa-file-export',
      size: 'md',
      bodyClassName: 'ui-modal__body--stack'
    });
    const instructions = UI.el('p', 'instructions', 'Copy the text below to share:');
    const textarea = UI.el('textarea', 'ui-textarea');
    textarea.value = exportText;
    textarea.readOnly = true;
    dialog.body.append(instructions, textarea);
    dialog.addFooter(UI.button('Copy to Clipboard', {
      variant: 'primary',
      icon: 'fa-copy',
      className: 'copy-btn',
      onClick: () => {
        textarea.select();
        document.execCommand('copy');
        alert('Copied to clipboard!');
      }
    }));
    dialog.open();
  }
  showExportDropdown(triggerElement) {
    this.hideExportDropdown();
    const dropdown = document.createElement('div');
    dropdown.id = 'exportDropdown';
    dropdown.className = 'export-dropdown';
    const rect = triggerElement.getBoundingClientRect();
    dropdown.style.position = 'absolute';
    dropdown.style.top = rect.bottom + window.scrollY + 'px';
    dropdown.style.left = rect.left + 'px';
    dropdown.style.minWidth = rect.width + 'px';
    dropdown.style.zIndex = '10000';
    const exportSongsBtn = document.createElement('button');
    exportSongsBtn.className = 'dropdown-item';
    exportSongsBtn.textContent = 'Export Songs';
    exportSongsBtn.onclick = () => {
      this.exportLibrary();
      this.hideExportDropdown();
    };
    const exportSongsWithPlaylistBtn = document.createElement('button');
    exportSongsWithPlaylistBtn.className = 'dropdown-item';
    exportSongsWithPlaylistBtn.textContent = 'Export Songs with Playlist';
    exportSongsWithPlaylistBtn.onclick = () => {
      this.exportSongsWithAllPlaylists();
      this.hideExportDropdown();
    };
    const exportBackupBtn = document.createElement('button');
    exportBackupBtn.className = 'dropdown-item';
    exportBackupBtn.textContent = 'Export Backup Code';
    exportBackupBtn.onclick = () => {
      this.exportFullBackup();
      this.hideExportDropdown();
    };
    const importBackupBtn = document.createElement('button');
    importBackupBtn.className = 'dropdown-item';
    importBackupBtn.textContent = 'Import Backup Code';
    importBackupBtn.onclick = () => {
      this.showImportBackupModal();
      this.hideExportDropdown();
    };
    const exportPlaylistBtn = document.createElement('button');
    exportPlaylistBtn.className = 'dropdown-item';
    exportPlaylistBtn.textContent = 'Export Playlist';
    exportPlaylistBtn.onclick = () => {
      this.showPlaylistSelectionForExport();
      this.hideExportDropdown();
    };
    dropdown.appendChild(exportSongsBtn);
    dropdown.appendChild(exportSongsWithPlaylistBtn);
    dropdown.appendChild(exportPlaylistBtn);
    dropdown.appendChild(exportBackupBtn);
    dropdown.appendChild(importBackupBtn);
    document.body.appendChild(dropdown);
    this.addDismissLayer(dropdown, () => this.hideExportDropdown());
    requestAnimationFrame(() => {
      dropdown.style.opacity = '1';
      dropdown.style.transform = 'translateY(0)';
    });
  }
  hideExportDropdown() {
    const existingDropdown = document.getElementById('exportDropdown');
    if (existingDropdown) {
      existingDropdown.remove();
    }
  }
  showPlaylistSelectionForExport() {
    if (this.playlists.length === 0) {
      alert('No playlists available. Create a playlist first.');
      return;
    }
    const dialog = UI.modal({
      title: 'Select Playlist to Export',
      icon: 'fa-list',
      size: 'md',
      className: 'playlist-export-modal'
    });
    const playlistContainer = UI.el('div', 'playlist-selection-container');
    const sortedPlaylists = [ ...this.playlists ].sort((a, b) => a.name.localeCompare(b.name));
    sortedPlaylists.forEach(playlist => {
      const playlistButton = UI.el('button', 'playlist-selection-btn');
      playlistButton.type = 'button';
      playlistButton.append(UI.el('div', 'playlist-name'), UI.el('div', 'playlist-info'));
      playlistButton.firstChild.textContent = playlist.name;
      playlistButton.lastChild.textContent = `${playlist.songs.length} songs`;
      playlistButton.addEventListener('click', () => {
        this.exportPlaylist(playlist.id);
        dialog.close();
      });
      playlistContainer.appendChild(playlistButton);
    });
    dialog.body.appendChild(playlistContainer);
    dialog.open();
  }
  exportSongsWithAllPlaylists() {
    let exportText = '';
    this.songLibrary.forEach(song => {
      const author = song.author ? `, ${song.author}` : '';
      exportText += `${song.name}, https://www.youtube.com/watch?v=${song.videoId}${author}\n`;
    });
    exportText += '\n';
    this.playlists.forEach(playlist => {
      exportText += `${playlist.name}{\n`;
      playlist.songs.forEach(playlistSong => {
        const libraryMatch = this.songLibrary.find(s => s.videoId === playlistSong.videoId);
        const songName = libraryMatch ? libraryMatch.name : playlistSong.name;
        const author = libraryMatch ? libraryMatch.author : playlistSong.author || '';
        const authorText = author ? `, ${author}` : '';
        exportText += `    ${songName}, https://www.youtube.com/watch?v=${playlistSong.videoId}${authorText}\n`;
      });
      exportText += '}\n';
    });
    this.copyToClipboardWithFallback(exportText, 'Songs and all playlists exported to clipboard successfully!', 'Export Songs with All Playlists');
  }
  importLibrary(importText) {
    if (!importText.trim()) {
      alert('Please enter songs to import.');
      return;
    }
    const lines = importText.split('\n').filter(line => line.trim());
    const importedSongs = [];
    const failedImports = [];
    const duplicates = [];
    const existingIds = new Set(this.songLibrary.map(song => song.id));
    const existingVideoIds = new Set(this.songLibrary.map(song => song.videoId));
    const currentImportVideoIds = new Set();
    const playlists = [];
    let currentPlaylist = null;
    let isPlaylistFormat = false;
    const generateUniqueId = () => {
      let newId;
      do {
        newId = Date.now() + Math.floor(Math.random() * 1e4);
      } while (existingIds.has(newId));
      existingIds.add(newId);
      return newId;
    };
    const findExistingSongByVideoId = videoId => this.songLibrary.find(song => song.videoId === videoId);
    const findImportedSongByVideoId = videoId => importedSongs.find(song => song.videoId === videoId);
    const extractVideoId = url => {
      if (!url) {
        return null;
      }
      const vParam = url.match(/[?&]v=([^&]+)/);
      if (vParam && vParam[1]) {
        return vParam[1];
      }
      if (url.includes('youtu.be/')) {
        const parts = url.split('youtu.be/');
        if (parts.length > 1) {
          return parts[1].split('?')[0].split('&')[0].trim();
        }
      }
      return null;
    };
    for (const line of lines) {
      if (line.includes('{')) {
        isPlaylistFormat = true;
        break;
      }
    }
    if (isPlaylistFormat) {
      const playlistRegex = /^(.+?)\{$/;
      const closeBraceRegex = /^\}$/;
      lines.forEach(line => {
        const playlistMatch = line.match(playlistRegex);
        if (playlistMatch) {
          const playlistName = playlistMatch[1].trim();
          currentPlaylist = {
            name: playlistName,
            songs: []
          };
          playlists.push(currentPlaylist);
        } else if (closeBraceRegex.test(line)) {
          currentPlaylist = null;
        } else if (currentPlaylist) {
          try {
            const parsed = this.parseSongLine(line);
            if (!parsed) {
              failedImports.push(`${line} (invalid format)`);
              return;
            }
            const {songName: songName, songUrl: songUrl, author: author} = parsed;
            if (!songUrl.includes('youtube.com') && !songUrl.includes('youtu.be')) {
              failedImports.push(`${line} (not a YouTube URL)`);
              return;
            }
            const videoId = extractVideoId(songUrl);
            if (!videoId) {
              failedImports.push(`${line} (invalid YouTube URL)`);
              return;
            }
            const existingSong = findExistingSongByVideoId(videoId);
            const importedSong = findImportedSongByVideoId(videoId);
            if (existingSong) {
              duplicates.push(line);
              currentPlaylist.songs.push({
                videoId: videoId,
                name: existingSong.name,
                author: existingSong.author || '',
                entryId: Date.now() + Math.random() * 1e4
              });
            } else if (importedSong) {
              duplicates.push(line);
              currentPlaylist.songs.push({
                videoId: videoId,
                name: importedSong.name,
                author: importedSong.author || '',
                entryId: Date.now() + Math.random() * 1e4
              });
            } else {
              const newSong = {
                id: generateUniqueId(),
                name: songName,
                author: author || '',
                videoId: videoId,
                favorite: false,
                lyrics: '',
                addedOn: (new Date()).toISOString()
              };
              importedSongs.push(newSong);
              existingVideoIds.add(videoId);
              currentImportVideoIds.add(videoId);
              currentPlaylist.songs.push({
                videoId: videoId,
                name: songName,
                author: author || '',
                entryId: Date.now() + Math.random() * 1e4
              });
            }
          } catch (error) {
            console.error('Error processing playlist song:', error);
            failedImports.push(`${line} (processing error)`);
          }
        }
      });
    } else {
      lines.forEach(line => {
        try {
          const parsed = this.parseSongLine(line);
          if (!parsed) {
            failedImports.push(`${line} (invalid format)`);
            return;
          }
          const {songName: songName, songUrl: songUrl, author: author} = parsed;
          if (!songUrl.includes('youtube.com') && !songUrl.includes('youtu.be')) {
            failedImports.push(`${line} (not a YouTube URL)`);
            return;
          }
          const videoId = extractVideoId(songUrl);
          if (!videoId) {
            failedImports.push(`${line} (invalid YouTube URL)`);
            return;
          }
          if (existingVideoIds.has(videoId) || currentImportVideoIds.has(videoId)) {
            duplicates.push(line);
            return;
          }
          const newSong = {
            id: generateUniqueId(),
            name: songName,
            author: author || '',
            videoId: videoId,
            favorite: false,
            lyrics: '',
            addedOn: (new Date()).toISOString()
          };
          importedSongs.push(newSong);
          existingVideoIds.add(videoId);
          currentImportVideoIds.add(videoId);
        } catch (error) {
          console.error('Error processing song:', error);
          failedImports.push(`${line} (processing error)`);
        }
      });
    }
    const processPromises = [];
    if (importedSongs.length > 0) {
      processPromises.push(this.addImportedSongsOneByOne(importedSongs));
    }
    if (playlists.length > 0) {
      processPromises.push(this.createImportedPlaylists(playlists));
    }
    Promise.all(processPromises).then(() => {
      this.renderSongLibrary();
      if (typeof this.updatePlaylistSelection === 'function') {
        this.updatePlaylistSelection();
      }
      this.renderPlaylists();
      let message = '';
      if (importedSongs.length > 0) {
        message += `Successfully imported ${importedSongs.length} new songs. `;
      }
      if (playlists.length > 0) {
        message += `Created ${playlists.length} playlists. `;
      }
      if (duplicates.length > 0) {
        message += `Skipped ${duplicates.length} duplicate songs. `;
      }
      if (failedImports.length > 0) {
        message += `Failed to import ${failedImports.length} songs.`;
        console.warn('Failed imports:', failedImports);
      }
      if (!message) {
        message = 'No new content was imported.';
      }
      alert(message);
    }).catch(error => {
      console.error('Error processing imports:', error);
      alert('An error occurred while importing. Please check the console for details.');
    });
  }
  parseSongLine(line) {
    line = line.trim();
    if (!line) {
      return null;
    }
    const parts = line.split(',');
    if (parts.length < 2) {
      return null;
    }
    let songName = '';
    let songUrl = '';
    let author = '';
    const cleanParts = parts.map(part => part.trim());
    if (cleanParts.length === 2) {
      songName = cleanParts[0];
      songUrl = cleanParts[1];
    } else if (cleanParts.length === 3) {
      songName = cleanParts[0];
      songUrl = cleanParts[1];
      author = cleanParts[2];
    } else {
      let urlIndex = -1;
      for (let i = 0; i < cleanParts.length; i++) {
        if (cleanParts[i].includes('youtube.com') || cleanParts[i].includes('youtu.be')) {
          urlIndex = i;
          break;
        }
      }
      if (urlIndex === -1) {
        urlIndex = cleanParts.length - 1;
      }
      songUrl = cleanParts[urlIndex];
      if (urlIndex < cleanParts.length - 1) {
        author = cleanParts[urlIndex + 1];
        songName = cleanParts.slice(0, urlIndex).join(',').trim();
      } else {
        songName = cleanParts.slice(0, urlIndex).join(',').trim();
      }
    }
    if (!songName || !songUrl) {
      return null;
    }
    return {
      songName: songName,
      songUrl: songUrl,
      author: author
    };
  }
  createImportedPlaylists(playlists) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      playlists.forEach(playlist => {
        const existingPlaylist = this.playlists.find(p => p.name.toLowerCase() === playlist.name.toLowerCase());
        if (existingPlaylist) {
          playlist.songs.forEach(newSong => {
            const isDuplicate = existingPlaylist.songs.some(existingSong => existingSong.videoId === newSong.videoId);
            if (!isDuplicate) {
              existingPlaylist.songs.push(newSong);
            }
          });
        } else {
          const newPlaylist = {
            id: Date.now() + Math.floor(Math.random() * 1e4),
            name: playlist.name,
            songs: playlist.songs,
            position: this.playlists.length
          };
          this.playlists.push(newPlaylist);
        }
      });
      this.savePlaylists().then(() => resolve()).catch(error => {
        console.error('Error saving imported playlists:', error);
        reject(error);
      });
    });
  }
  addImportedSongsOneByOne(importedSongs) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      this.songLibrary = [ ...this.songLibrary, ...importedSongs ];
      const transaction = this.db.transaction([ 'songLibrary' ], 'readwrite');
      const store = transaction.objectStore('songLibrary');
      let successCount = 0;
      importedSongs.forEach(song => {
        try {
          const getRequest = store.get(song.id);
          getRequest.onsuccess = () => {
            if (getRequest.result) {
              song.id = Date.now() + Math.floor(Math.random() * 1e4) + successCount;
            }
            const addRequest = store.add(song);
            addRequest.onsuccess = () => {
              successCount++;
            };
            addRequest.onerror = e => {
              console.error('Failed to add song:', e.target.error);
            };
          };
        } catch (error) {
          console.error('Error adding song:', error);
        }
      });
      transaction.oncomplete = () => {
        this.requestPersistentStorage();
        resolve();
      };
      transaction.onerror = event => {
        console.error('Transaction error:', event.target.error);
        resolve();
      };
    });
  }
  showImportModal() {
    const modal = document.getElementById('importModal');
    modal.style.display = 'block';
  }
  closeImportModal() {
    const modal = document.getElementById('importModal');
    modal.style.display = 'none';
    this.elements.importSongsTextarea.value = '';
  }
  setupExportButtonListeners() {
    const exportButton = document.getElementById('exportLibraryBtn');
    if (exportButton) {
      let hoverTimeout;
      exportButton.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimeout);
        hoverTimeout = setTimeout(() => {
          this.showExportDropdown(exportButton);
        }, 200);
      });
      exportButton.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimeout);
        setTimeout(() => {
          const dropdown = document.getElementById('exportDropdown');
          if (dropdown && !dropdown.matches(':hover') && !exportButton.matches(':hover')) {
            this.hideExportDropdown();
          }
        }, 100);
      });
      document.addEventListener('click', e => {
        if (!exportButton.contains(e.target) && !document.getElementById('exportDropdown')?.contains(e.target)) {
          this.hideExportDropdown();
        }
      });
    }
  }
  handleOpenSettings() {
    this.elements.settingsModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    this.initializeSettingsContent();
  }
  handleCloseSettings() {
    this.elements.settingsModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
  handleSettingsModalClick(event) {
    if (event.target === this.elements.settingsModal) {
      this.handleCloseSettings();
    }
  }
  initializeSettingsContent() {
    this.loadThemeMode();
    this.loadCustomThemeColors();
    this.showSettingsSection(null);
    this.loadDiscoverMoreSettings();
    this.loadLibrarySortSetting();
    this.loadLibraryReverseSetting();
    this.loadSavedThemesList();
  }
  showSettingsSection(name) {
    const body = this.elements.settingsModal?.querySelector('.settings-modal-body');
    if (!body) {
      return;
    }
    const previous = body.dataset.section;
    const tile = name ? body.querySelector(`.settings-tile[data-tab="${name}"]`) : null;
    body.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('active', Boolean(tile) && panel.id === name + 'Panel'));
    body.scrollTop = 0;
    if (!tile) {
      delete body.dataset.section;
      if (previous) {
        body.querySelector(`.settings-tile[data-tab="${previous}"]`)?.focus({
          preventScroll: true
        });
      }
      return;
    }
    body.dataset.section = name;
    document.getElementById('settingsSectionTitle').textContent = tile.querySelector('.settings-tile__name').textContent;
    document.getElementById('settingsBackBtn')?.focus({
      preventScroll: true
    });
    if (name === 'offline') {
      this.renderOfflineFolder();
    }
    if (name === 'keybinds') {
      this.renderKeybindsPanel();
    }
    if (name === 'layout') {
      this.renderToolbarLayoutPanel();
    }
    if (name === 'library') {
      this.renderLibraryLayoutPanel();
    }
    if (name === 'feedback') {
      const iframe = document.querySelector('#feedbackPanel iframe');
      if (iframe && !iframe.src) {
        iframe.src = iframe.dataset.src;
      }
    }
  }
  loadThemeMode() {
    if (!this.db) {
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const request = store.get('themeMode');
    request.onsuccess = () => {
      const savedMode = request.result ? request.result.value : 'dark';
      this.elements.themeMode.value = savedMode;
      this.elements.customThemeSection.style.display = savedMode === 'custom' ? 'block' : 'none';
    };
  }
  getAppearanceDefaults() {
    return {
      surfaceStyle: 'solid',
      glassTint: 34,
      glassBlur: 18,
      glassSat: 160,
      backgroundKind: 'none',
      backgroundGradient: '',
      backgroundFit: 'cover',
      backgroundDim: 40,
      backgroundBlur: 0,
      backgroundAlbumArt: false,
      albumArtBlur: 56,
      albumArtSat: 150,
      visualizerColorMode: 'primary',
      visualizerColor: '#4a9eff'
    };
  }
  getGlassPresets() {
    return {
      frost: {
        glassTint: 26,
        glassBlur: 28,
        glassSat: 180
      },
      smoke: {
        glassTint: 42,
        glassBlur: 20,
        glassSat: 140
      },
      vivid: {
        glassTint: 20,
        glassBlur: 16,
        glassSat: 210
      },
      subtle: {
        glassTint: 58,
        glassBlur: 8,
        glassSat: 115
      }
    };
  }
  getBackgroundGradients() {
    return [ {
      id: 'Aurora',
      css: 'linear-gradient(135deg, #1e3a5f 0%, #2d1b4e 45%, #0f2027 100%)'
    }, {
      id: 'Ember',
      css: 'linear-gradient(135deg, #2d1b2e 0%, #6b2737 50%, #1a1015 100%)'
    }, {
      id: 'Mint',
      css: 'linear-gradient(135deg, #0f3d3e 0%, #1c6b5a 50%, #0a2622 100%)'
    }, {
      id: 'Dusk',
      css: 'linear-gradient(135deg, #24243e 0%, #302b63 50%, #0f0c29 100%)'
    }, {
      id: 'Sand',
      css: 'linear-gradient(135deg, #e8d5b7 0%, #c9ada7 50%, #9a8c98 100%)'
    }, {
      id: 'Frost',
      css: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 50%, #b8c6db 100%)'
    } ];
  }
  getSetting(key) {
    if (!this.db) {
      return Promise.resolve(undefined);
    }
    return new Promise(resolve => {
      const request = this.db.transaction([ 'settings' ], 'readonly').objectStore('settings').get(key);
      request.onsuccess = () => resolve(request.result?.value);
      request.onerror = () => resolve(undefined);
    });
  }
  async initializeAppearance() {
    const defaults = this.getAppearanceDefaults();
    const keys = Object.keys(defaults);
    const values = await Promise.all(keys.map(key => this.getSetting(key)));
    this.appearance = {};
    keys.forEach((key, index) => {
      this.appearance[key] = values[index] ?? defaults[key];
    });
    const blob = await this.getSetting('backgroundBlob');
    if (blob instanceof Blob) {
      this.setAppearanceBackgroundBlob(blob);
    } else if (this.appearance.backgroundKind === 'image') {
      this.appearance.backgroundKind = 'none';
    }
    this.applyAppearance();
    this.renderAppearanceControls();
  }
  setAppearanceBackgroundBlob(blob) {
    if (this.backgroundObjectUrl) {
      URL.revokeObjectURL(this.backgroundObjectUrl);
    }
    this.backgroundObjectUrl = blob ? URL.createObjectURL(blob) : null;
    this.sampleAppearanceBackground();
  }
  applyAppearance() {
    const state = this.appearance || this.getAppearanceDefaults();
    const root = document.documentElement;
    root.setAttribute('data-surface', this.isGlassSurface() ? 'glass' : 'solid');
    root.style.setProperty('--glass-tint', String(state.glassTint));
    root.style.setProperty('--glass-blur', state.glassBlur + 'px');
    root.style.setProperty('--glass-sat', state.glassSat + '%');
    root.style.setProperty('--app-bg-dim', String(state.backgroundDim / 100));
    root.style.setProperty('--app-bg-blur', state.backgroundBlur + 'px');
    root.style.setProperty('--app-bg-size', state.backgroundFit === 'tile' ? 'auto' : state.backgroundFit);
    root.style.setProperty('--app-bg-repeat', state.backgroundFit === 'tile' ? 'repeat' : 'no-repeat');
    root.style.setProperty('--art-blur', state.albumArtBlur + 'px');
    root.style.setProperty('--art-sat', state.albumArtSat + '%');
    root.style.setProperty('--art-drift-steps', String(state.albumArtBlur >= 24 ? 25 : 75));
    const image = this.getAppearanceBackgroundValue();
    root.style.setProperty('--app-bg-image', image || 'none');
    this.syncAlbumArtBackdrop();
    this.scheduleGlassLegibility();
    this.renderBatterySaverControls();
  }
  getAppearanceBackgroundValue() {
    const state = this.appearance || this.getAppearanceDefaults();
    if (state.backgroundKind === 'image' && this.backgroundObjectUrl) {
      return 'url("' + this.backgroundObjectUrl + '")';
    }
    if (state.backgroundKind === 'gradient' && state.backgroundGradient) {
      return state.backgroundGradient;
    }
    return '';
  }
  readCssColor(value) {
    if (!this.colorProbe) {
      this.colorProbe = document.createElement('canvas').getContext('2d');
    }
    const ctx = this.colorProbe;
    ctx.fillStyle = '#000000';
    ctx.fillStyle = String(value || '').trim() || '#000000';
    const resolved = String(ctx.fillStyle);
    if (resolved.charAt(0) === '#') {
      const packed = parseInt(resolved.slice(1, 7), 16);
      return [ packed >> 16 & 255, packed >> 8 & 255, packed & 255 ];
    }
    const parts = resolved.match(/[0-9.]+/g);
    return parts && parts.length >= 3 ? [ Number(parts[0]), Number(parts[1]), Number(parts[2]) ] : [ 0, 0, 0 ];
  }
  sampleAppearanceBackground() {
    const url = this.backgroundObjectUrl;
    this.backgroundSamples = null;
    if (!url) {
      return;
    }
    const image = new Image();
    image.onload = () => {
      if (url !== this.backgroundObjectUrl) {
        return;
      }
      this.backgroundSamples = this.sampleImageColors(image);
      this.scheduleGlassLegibility();
    };
    image.src = url;
  }
  sampleImageColors(image) {
    const size = 24;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', {
      willReadFrequently: true
    });
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, size, size);
    let data;
    try {
      data = ctx.getImageData(0, 0, size, size).data;
    } catch (error) {
      return null;
    }
    const samples = [];
    for (let i = 0; i < data.length; i += 4) {
      samples.push([ data[i], data[i + 1], data[i + 2], data[i + 3] / 255 ]);
    }
    return samples;
  }
  getAlbumArtSong() {
    if (!this.isGlassSurface() || !this.appearance?.backgroundAlbumArt || this.batteryActive('artwork')) {
      return null;
    }
    if (this.temporarySongArt) {
      return this.temporarySongArt;
    }
    if (!this.currentSong) {
      return null;
    }
    return this.songLibrary.find(s => s.videoId === this.currentSong.videoId) || this.currentSong;
  }
  syncAlbumArtBackdrop() {
    const root = document.documentElement;
    const song = this.getAlbumArtSong();
    const custom = song?.thumbnailUrl && !song.thumbnailUrl.includes('i.ytimg.com/') ? song.thumbnailUrl : '';
    const key = custom || song?.videoId || '';
    root.setAttribute('data-app-art', key ? 'on' : 'off');
    root.setAttribute('data-app-bg', key || (!this.batteryActive('artwork') && this.getAppearanceBackgroundValue()) ? 'on' : 'off');
    root.toggleAttribute('data-art-playing', Boolean(key && (this.isPlaying || this.temporarySongArt)));
    if (key === this.albumArtKey) {
      const state = this.appearance || this.getAppearanceDefaults();
      if (key && this.albumArtImage && this.albumArtLook !== state.albumArtBlur + '|' + state.albumArtSat) {
        clearTimeout(this.albumArtLookTimer);
        this.albumArtLookTimer = setTimeout(() => this.paintAlbumArt(false), 90);
      }
      return;
    }
    clearTimeout(this.albumArtLookTimer);
    this.albumArtKey = key;
    this.albumArtSamples = null;
    this.albumArtImage = null;
    this.scheduleGlassLegibility();
    if (!key) {
      return;
    }
    const sources = custom ? [ [ custom, true ], [ custom, false ] ] : [ [ `https://i.ytimg.com/vi/${key}/maxresdefault.jpg`, true ], [ `https://i.ytimg.com/vi/${key}/hqdefault.jpg`, true ], [ `https://i.ytimg.com/vi/${key}/hqdefault.jpg`, false ] ];
    this.loadAlbumArt(key, sources);
  }
  loadAlbumArt(key, sources) {
    const [ [ src, cors ], ...rest ] = sources;
    const image = new Image();
    const next = () => {
      if (key !== this.albumArtKey) {
        return;
      }
      if (rest.length) {
        this.loadAlbumArt(key, rest);
      } else {
        this.albumArtSamples = false;
        this.scheduleGlassLegibility();
      }
    };
    image.onload = () => {
      if (key !== this.albumArtKey) {
        return;
      }
      if (image.naturalHeight <= 90) {
        next();
        return;
      }
      this.albumArtSamples = cors && this.sampleImageColors(image) || false;
      this.albumArtImage = this.albumArtSamples ? image : null;
      this.albumArtSource = src;
      this.paintAlbumArt(true);
      this.scheduleGlassLegibility();
    };
    image.onerror = next;
    if (cors) {
      image.crossOrigin = 'anonymous';
    }
    image.src = src;
  }
  paintAlbumArt(crossfade) {
    const key = this.albumArtKey;
    const state = this.appearance || this.getAppearanceDefaults();
    const look = state.albumArtBlur + '|' + state.albumArtSat;
    this.albumArtLook = look;
    const apply = url => {
      if (key !== this.albumArtKey || look !== this.albumArtLook) {
        if (url) {
          URL.revokeObjectURL(url);
        }
        return;
      }
      this.showAlbumArt(url || this.albumArtSource, !url, crossfade);
    };
    if (!this.albumArtImage) {
      apply(null);
      return;
    }
    this.renderAlbumArt(this.albumArtImage, state, url => {
      if (!url) {
        apply(null);
        return;
      }
      const probe = new Image();
      probe.src = url;
      probe.decode().catch(() => {}).then(() => apply(url));
    });
  }
  renderAlbumArt(image, state, done) {
    const width = image.naturalWidth;
    const aspect = width / image.naturalHeight;
    const blur = Math.max(0, Number(state.albumArtBlur) || 0);
    const cover = Math.max(window.innerWidth, window.innerHeight * aspect) * 1.24 * 1.12;
    const canvasWidth = Math.round(Math.max(64, Math.min(width, cover, blur ? cover * 6 / blur : width)));
    const canvasHeight = Math.max(1, Math.round(canvasWidth / aspect));
    const canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d', {
      alpha: false
    });
    if (!ctx || typeof ctx.filter !== 'string') {
      done(null);
      return;
    }
    const radius = blur * canvasWidth / cover;
    const pad = radius * 3;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'blur(' + radius.toFixed(2) + 'px) saturate(' + state.albumArtSat + '%)';
    try {
      ctx.drawImage(image, -pad, -pad, canvasWidth + pad * 2, canvasHeight + pad * 2);
      canvas.toBlob(blob => done(blob ? URL.createObjectURL(blob) : null), 'image/jpeg', 0.9);
    } catch (error) {
      done(null);
    }
  }
  showAlbumArt(src, raw, crossfade) {
    const layers = document.querySelectorAll('.app-backdrop__art');
    if (layers.length < 2) {
      return;
    }
    if (crossfade || this.albumArtLayer === undefined) {
      this.albumArtLayer = this.albumArtLayer ? 0 : 1;
    }
    const index = this.albumArtLayer;
    const incoming = layers[index];
    this.albumArtUrls = this.albumArtUrls || [ '', '' ];
    const previous = this.albumArtUrls[index];
    this.albumArtUrls[index] = src;
    incoming.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")';
    incoming.classList.toggle('app-backdrop__art--raw', raw);
    incoming.classList.add('is-visible');
    layers[1 - index].classList.remove('is-visible');
    if (previous && previous !== src && previous.indexOf('blob:') === 0) {
      URL.revokeObjectURL(previous);
    }
  }
  getGlassBackdropColors(styles) {
    const state = this.appearance || this.getAppearanceDefaults();
    const base = this.readCssColor(styles.getPropertyValue('--bg-primary-base'));
    const blend = (top, bottom, amount) => top.map((channel, i) => channel * amount + bottom[i] * (1 - amount));
    const dim = state.backgroundDim / 100;
    const scrim = color => blend(base, color, dim);
    if (this.albumArtKey) {
      if (this.albumArtSamples === null) {
        return null;
      }
      const samples = this.albumArtSamples || [ [ 255, 255, 255, 1 ], [ 0, 0, 0, 1 ], [ 128, 128, 128, 1 ] ];
      return samples.map(([r, g, b, a]) => scrim(blend([ r, g, b ], base, a)));
    }
    if (state.backgroundKind === 'image' && this.backgroundObjectUrl) {
      return this.backgroundSamples ? this.backgroundSamples.map(([r, g, b, a]) => scrim(blend([ r, g, b ], base, a))) : null;
    }
    if (state.backgroundKind === 'gradient' && state.backgroundGradient) {
      const stops = state.backgroundGradient.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) || [];
      return stops.map(stop => scrim(this.readCssColor(stop))).concat([ base ]);
    }
    const accent = this.readCssColor(styles.getPropertyValue('--accent-color'));
    const hover = this.readCssColor(styles.getPropertyValue('--hover-color'));
    return [ base, blend(accent, base, 0.48), blend(hover, base, 0.34) ];
  }
  observeRootStyle() {
    if (this.legibilityObserver) {
      return;
    }
    this.legibilityObserver = new MutationObserver(() => this.scheduleGlassLegibility());
    this.legibilityObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [ 'data-theme', 'style' ]
    });
  }
  scheduleGlassLegibility() {
    this.observeRootStyle();
    this.invalidateVisualizerPalette();
    if (this.legibilityFrame) {
      return;
    }
    this.legibilityFrame = requestAnimationFrame(() => {
      this.legibilityFrame = 0;
      this.refreshGlassLegibility();
    });
  }
  refreshGlassLegibility() {
    const root = document.documentElement;
    const state = this.appearance || this.getAppearanceDefaults();
    const glass = this.isGlassSurface();
    const inline = root.style;
    const signature = [ glass, root.getAttribute('data-theme'), state.glassTint, state.backgroundKind, state.backgroundGradient, state.backgroundDim, this.backgroundSamples ? this.backgroundObjectUrl : '', this.albumArtKey + ':' + (this.albumArtSamples ? 'sampled' : String(this.albumArtSamples)) ].concat([ 'primary', 'background', 'secondary', 'text-primary', 'text-secondary', 'hover', 'accent' ].map(name => inline.getPropertyValue('--custom-' + name))).join('|');
    if (signature === this.legibilitySignature) {
      return;
    }
    const overrides = [ '--text-primary', '--text-secondary', '--glass-legible-floor', '--glass-float-floor' ];
    overrides.forEach(name => inline.removeProperty(name));
    if (!glass) {
      this.legibilitySignature = signature;
      return;
    }
    const styles = getComputedStyle(root);
    const backdrops = this.getGlassBackdropColors(styles);
    if (!backdrops) {
      return;
    }
    this.legibilitySignature = signature;
    const surface = this.readCssColor(styles.getPropertyValue('--bg-secondary-base'));
    const luminance = rgb => this.relativeLuminance(rgb);
    const contrast = (a, b) => this.contrastRatio(a, b);
    const blend = (top, bottom, amount) => top.map((channel, i) => channel * amount + bottom[i] * (1 - amount));
    const readable = (texts, tint, behind, ratio) => behind.every(color => {
      const glassColor = blend(surface, color, tint);
      return texts.every(text => contrast(text, glassColor) >= ratio);
    });
    const lowest = (from, limit, passes) => {
      if (from >= limit || passes(from)) {
        return from;
      }
      let low = from;
      let high = limit;
      for (let i = 0; i < 10; i++) {
        const mid = (low + high) / 2;
        if (passes(mid)) {
          high = mid;
        } else {
          low = mid;
        }
      }
      return high;
    };
    const target = 4.5;
    const tint = state.glassTint / 100;
    const extreme = luminance(this.readCssColor(styles.getPropertyValue('--text-primary'))) >= luminance(surface) ? [ 255, 255, 255 ] : [ 0, 0, 0 ];
    const texts = [ [ '--text-primary', 1 ], [ '--text-secondary', 0.5 ] ].map(([name, reach]) => {
      const original = this.readCssColor(styles.getPropertyValue(name));
      const push = lowest(0, reach, amount => readable([ blend(extreme, original, amount) ], tint, backdrops, target));
      const color = blend(extreme, original, push).map(Math.round);
      if (push > 0) {
        inline.setProperty(name, 'rgb(' + color.join(', ') + ')');
      }
      return color;
    });
    const panelFloor = lowest(tint, 1, amount => readable(texts, amount, backdrops, target));
    const floatTint = Math.min(tint * 2, 0.85);
    const floatFloor = lowest(floatTint, 1, amount => readable(texts, amount, backdrops, target) && readable(texts, amount, [ [ 255, 255, 255 ], [ 0, 0, 0 ] ], 3));
    if (panelFloor > tint) {
      inline.setProperty('--glass-legible-floor', (panelFloor * 100).toFixed(1) + '%');
    }
    if (floatFloor > floatTint) {
      inline.setProperty('--glass-float-floor', (floatFloor * 100).toFixed(1) + '%');
    }
  }
  renderAppearanceControls() {
    const state = this.appearance;
    const els = this.elements;
    if (!state || !els.surfaceStyle) {
      return;
    }
    els.surfaceStyle.value = state.surfaceStyle;
    if (els.glassControls) {
      els.glassControls.style.display = state.surfaceStyle === 'glass' ? 'flex' : 'none';
    }
    if (els.albumArtControls) {
      els.albumArtControls.style.display = state.surfaceStyle === 'glass' ? 'flex' : 'none';
    }
    if (els.backgroundAlbumArt) {
      els.backgroundAlbumArt.checked = Boolean(state.backgroundAlbumArt);
    }
    if (els.albumArtTuning) {
      els.albumArtTuning.style.display = state.backgroundAlbumArt ? 'flex' : 'none';
    }
    [ [ 'glassTint', 'glassTintValue', '%', true ], [ 'glassBlur', 'glassBlurValue', 'px' ], [ 'glassSat', 'glassSatValue', '%' ], [ 'backgroundDim', 'backgroundDimValue', '%' ], [ 'backgroundBlur', 'backgroundBlurValue', 'px' ], [ 'albumArtBlur', 'albumArtBlurValue', 'px' ], [ 'albumArtSat', 'albumArtSatValue', '%' ] ].forEach(([key, labelKey, suffix, invert]) => {
      const shown = invert ? 100 - state[key] : state[key];
      if (els[key]) {
        els[key].value = shown;
      }
      if (els[labelKey]) {
        els[labelKey].textContent = shown + suffix;
      }
    });
    if (els.backgroundFit) {
      els.backgroundFit.value = state.backgroundFit;
    }
    this.renderAppearancePresets();
    this.renderBackgroundGradients();
    this.renderBackgroundPreview();
    this.renderVisualizerColorControls();
  }
  relativeLuminance(rgb) {
    const linear = channel => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * linear(rgb[0]) + 0.7152 * linear(rgb[1]) + 0.0722 * linear(rgb[2]);
  }
  contrastRatio(a, b) {
    const x = this.relativeLuminance(a) + 0.05;
    const y = this.relativeLuminance(b) + 0.05;
    return x > y ? x / y : y / x;
  }
  renderVisualizerColorControls() {
    const state = this.appearance;
    const els = this.elements;
    if (!state || !els.visualizerColorModes) {
      return;
    }
    els.visualizerColorModes.querySelectorAll('.appearance-preset').forEach(button => {
      button.classList.toggle('active', button.dataset.visColor === state.visualizerColorMode);
    });
    if (els.visualizerColorCustomRow) {
      els.visualizerColorCustomRow.style.display = state.visualizerColorMode === 'custom' ? 'grid' : 'none';
    }
    if (els.visualizerColorPicker) {
      els.visualizerColorPicker.value = state.visualizerColor;
    }
    if (els.visualizerColorValue) {
      els.visualizerColorValue.textContent = state.visualizerColor.toUpperCase();
    }
    if (els.visualizerColorCustomSwatch) {
      els.visualizerColorCustomSwatch.style.background = state.visualizerColor;
    }
  }
  handleVisualizerColorModeClick(event) {
    const button = event.target.closest('.appearance-preset');
    if (button && [ 'primary', 'custom', 'auto' ].includes(button.dataset.visColor)) {
      this.updateAppearance({
        visualizerColorMode: button.dataset.visColor
      });
    }
  }
  handleVisualizerColorInput(event) {
    const color = event.target.value;
    this.appearance.visualizerColor = color;
    this.renderVisualizerColorControls();
    this.invalidateVisualizerPalette();
    clearTimeout(this.visualizerColorSaveTimer);
    this.visualizerColorSaveTimer = setTimeout(() => this.saveSetting('visualizerColor', color), 250);
  }
  renderAppearancePresets() {
    if (!this.elements.appearancePresets) {
      return;
    }
    const presets = this.getGlassPresets();
    this.elements.appearancePresets.querySelectorAll('.appearance-preset').forEach(button => {
      const preset = presets[button.dataset.preset];
      const matches = preset && Object.keys(preset).every(key => Number(this.appearance[key]) === preset[key]);
      button.classList.toggle('active', Boolean(matches));
    });
  }
  renderBackgroundGradients() {
    const host = this.elements.backgroundGradients;
    if (!host) {
      return;
    }
    if (!host.children.length) {
      this.getBackgroundGradients().forEach(gradient => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'background-swatch';
        button.dataset.gradient = gradient.css;
        button.title = gradient.id;
        button.style.backgroundImage = gradient.css;
        host.appendChild(button);
      });
    }
    host.querySelectorAll('.background-swatch').forEach(button => {
      button.classList.toggle('active', this.appearance.backgroundKind === 'gradient' && this.appearance.backgroundGradient === button.dataset.gradient);
    });
  }
  renderBackgroundPreview() {
    const preview = this.elements.backgroundPreview;
    if (!preview) {
      return;
    }
    const image = this.getAppearanceBackgroundValue();
    preview.style.backgroundImage = image || 'none';
    preview.classList.toggle('has-image', Boolean(image));
  }
  async updateAppearance(changes) {
    Object.assign(this.appearance, changes);
    this.applyAppearance();
    this.renderAppearanceControls();
    await Promise.all(Object.entries(changes).map(([key, value]) => this.saveSetting(key, value)));
  }
  handleSurfaceStyleChange(event) {
    this.updateAppearance({
      surfaceStyle: event.target.value
    });
  }
  handleAlbumArtToggle(event) {
    this.updateAppearance({
      backgroundAlbumArt: event.target.checked
    });
  }
  handleGlassPresetClick(event) {
    const button = event.target.closest('.appearance-preset');
    if (!button) {
      return;
    }
    const preset = this.getGlassPresets()[button.dataset.preset];
    if (preset) {
      this.updateAppearance(Object.assign({}, preset));
    }
  }
  handleAppearanceSliderInput(key, suffix, labelKey, invert) {
    return event => {
      const shown = Number(event.target.value);
      const value = invert ? 100 - shown : shown;
      this.appearance[key] = value;
      this.applyAppearance();
      if (this.elements[labelKey]) {
        this.elements[labelKey].textContent = shown + suffix;
      }
      if (key.indexOf('glass') === 0) {
        this.renderAppearancePresets();
      }
      this.appearanceSaveTimers = this.appearanceSaveTimers || {};
      clearTimeout(this.appearanceSaveTimers[key]);
      this.appearanceSaveTimers[key] = setTimeout(() => this.saveSetting(key, value), 250);
    };
  }
  handleBackgroundFitChange(event) {
    this.updateAppearance({
      backgroundFit: event.target.value
    });
  }
  handleBackgroundGradientClick(event) {
    const button = event.target.closest('.background-swatch');
    if (!button) {
      return;
    }
    const isActive = this.appearance.backgroundKind === 'gradient' && this.appearance.backgroundGradient === button.dataset.gradient;
    this.updateAppearance(isActive ? {
      backgroundKind: 'none',
      backgroundGradient: ''
    } : {
      backgroundKind: 'gradient',
      backgroundGradient: button.dataset.gradient
    });
  }
  async handleBackgroundFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      this.showNotification('Please choose an image file', 'error');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      this.showNotification('Image is larger than 12MB - try a smaller one', 'error');
      return;
    }
    try {
      await this.saveSetting('backgroundBlob', file);
      this.setAppearanceBackgroundBlob(file);
      await this.updateAppearance({
        backgroundKind: 'image'
      });
      this.showNotification('Background updated', 'success');
    } catch (error) {
      console.error('Failed to save background image:', error);
      this.showNotification('Could not save that image', 'error');
    }
  }
  async handleBackgroundRemove() {
    await this.saveSetting('backgroundBlob', null);
    this.setAppearanceBackgroundBlob(null);
    await this.updateAppearance({
      backgroundKind: 'none',
      backgroundGradient: ''
    });
  }
  setupAppearanceListeners() {
    const els = this.elements;
    const bindings = [ [ els.surfaceStyle, 'change', this.handleSurfaceStyleChange.bind(this) ], [ els.backgroundAlbumArt, 'change', this.handleAlbumArtToggle.bind(this) ], [ els.visualizerColorModes, 'click', this.handleVisualizerColorModeClick.bind(this) ], [ els.visualizerColorPicker, 'input', this.handleVisualizerColorInput.bind(this) ], [ els.appearancePresets, 'click', this.handleGlassPresetClick.bind(this) ], [ els.glassTint, 'input', this.handleAppearanceSliderInput('glassTint', '%', 'glassTintValue', true) ], [ els.glassBlur, 'input', this.handleAppearanceSliderInput('glassBlur', 'px', 'glassBlurValue') ], [ els.glassSat, 'input', this.handleAppearanceSliderInput('glassSat', '%', 'glassSatValue') ], [ els.backgroundDim, 'input', this.handleAppearanceSliderInput('backgroundDim', '%', 'backgroundDimValue') ], [ els.backgroundBlur, 'input', this.handleAppearanceSliderInput('backgroundBlur', 'px', 'backgroundBlurValue') ], [ els.albumArtBlur, 'input', this.handleAppearanceSliderInput('albumArtBlur', 'px', 'albumArtBlurValue') ], [ els.albumArtSat, 'input', this.handleAppearanceSliderInput('albumArtSat', '%', 'albumArtSatValue') ], [ els.backgroundFit, 'change', this.handleBackgroundFitChange.bind(this) ], [ els.backgroundGradients, 'click', this.handleBackgroundGradientClick.bind(this) ], [ els.backgroundChooseBtn, 'click', () => els.backgroundFileInput?.click() ], [ els.backgroundFileInput, 'change', this.handleBackgroundFileChange.bind(this) ], [ els.backgroundRemoveBtn, 'click', this.handleBackgroundRemove.bind(this) ] ];
    bindings.forEach(([element, event, handler]) => {
      if (element) {
        element.addEventListener(event, handler);
      }
    });
  }
  initializeTheme() {
    if (!this.db) {
      document.documentElement.setAttribute('data-theme', 'dark');
      this.updateThemeIcon('dark');
      setTimeout(() => {
        this.updateFaviconThemeFromDB();
      }, 100);
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const request = store.get('themeMode');
    request.onsuccess = () => {
      const savedTheme = request.result ? request.result.value : 'dark';
      if (savedTheme === 'custom') {
        this.loadCustomTheme();
      } else {
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
        setTimeout(() => {
          this.updateFaviconThemeFromDB();
        }, 100);
      }
    };
    request.onerror = event => {
      console.error('Error loading theme setting:', event.target.error);
      document.documentElement.setAttribute('data-theme', 'dark');
      this.updateThemeIcon('dark');
      setTimeout(() => {
        this.updateFaviconThemeFromDB();
      }, 100);
    };
  }
  handleSaveCustomTheme() {
    const shadowColor = this.elements.shadowColorPicker.value;
    const shadowOpacity = this.elements.shadowOpacity.value;
    const shadowRgba = this.hexToRgba(shadowColor, shadowOpacity);
    const customColors = {
      primary: this.elements.primaryColorPicker.value,
      background: this.elements.backgroundColorPicker.value,
      secondary: this.elements.secondaryColorPicker?.value || '#334155',
      textPrimary: this.elements.textPrimaryColorPicker?.value || '#e2e8f0',
      textSecondary: this.elements.textSecondaryColorPicker?.value || '#94a3b8',
      hover: this.elements.hoverColorPicker?.value || '#2563eb',
      border: this.elements.borderColorPicker?.value || '#475569',
      accent: this.elements.accentColorPicker?.value || this.elements.primaryColorPicker.value,
      buttonText: this.elements.buttonTextColorPicker?.value || '#ffffff',
      shadow: shadowRgba,
      error: this.elements.errorColorPicker?.value || '#dc3545',
      errorHover: this.elements.errorHoverColorPicker?.value || '#c82333',
      youtubeRed: this.elements.youtubeRedColorPicker?.value || '#FF0000'
    };
    this.applyCustomColors(customColors);
    document.documentElement.setAttribute('data-theme', 'custom');
    const savePromises = [ this.saveSetting('customPrimary', customColors.primary), this.saveSetting('customBackground', customColors.background), this.saveSetting('customSecondary', customColors.secondary), this.saveSetting('customTextPrimary', customColors.textPrimary), this.saveSetting('customTextSecondary', customColors.textSecondary), this.saveSetting('customHover', customColors.hover), this.saveSetting('customBorder', customColors.border), this.saveSetting('customAccent', customColors.accent), this.saveSetting('customButtonText', customColors.buttonText), this.saveSetting('customShadow', customColors.shadow), this.saveSetting('customError', customColors.error), this.saveSetting('customErrorHover', customColors.errorHover), this.saveSetting('customYoutubeRed', customColors.youtubeRed), this.saveSetting('themeMode', 'custom') ];
    Promise.all(savePromises).then(() => {
      this.showNotification('Custom theme saved!', 'success');
    }).catch(error => {
      console.error('Error saving custom theme:', error);
      this.showNotification('Error saving theme', 'error');
    });
  }
  applyCustomColors(colors) {
    document.documentElement.style.setProperty('--custom-primary', colors.primary);
    document.documentElement.style.setProperty('--custom-background', colors.background);
    document.documentElement.style.setProperty('--custom-secondary', colors.secondary);
    document.documentElement.style.setProperty('--custom-text-primary', colors.textPrimary);
    document.documentElement.style.setProperty('--custom-text-secondary', colors.textSecondary);
    document.documentElement.style.setProperty('--custom-hover', colors.hover);
    document.documentElement.style.setProperty('--custom-border', colors.border);
    document.documentElement.style.setProperty('--custom-accent', colors.accent);
    document.documentElement.style.setProperty('--custom-button-text', colors.buttonText);
    document.documentElement.style.setProperty('--custom-shadow', colors.shadow);
    document.documentElement.style.setProperty('--custom-error', colors.error);
    document.documentElement.style.setProperty('--custom-error-hover', colors.errorHover);
    document.documentElement.style.setProperty('--custom-youtube-red', colors.youtubeRed);
    setTimeout(() => {
      this.updateFaviconThemeFromDB();
    }, 150);
  }
  loadCustomTheme() {
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const colorKeys = [ 'customPrimary', 'customBackground', 'customSecondary', 'customTextPrimary', 'customTextSecondary', 'customHover', 'customBorder', 'customAccent', 'customButtonText', 'customShadow', 'customError', 'customErrorHover', 'customYoutubeRed' ];
    const requests = colorKeys.map(key => {
      const request = store.get(key);
      return new Promise(resolve => {
        request.onsuccess = () => resolve({
          key: key,
          value: request.result?.value
        });
      });
    });
    Promise.all(requests).then(results => {
      const colors = {};
      const defaults = {
        customPrimary: '#3b82f6',
        customBackground: '#1e293b',
        customSecondary: '#334155',
        customTextPrimary: '#e2e8f0',
        customTextSecondary: '#94a3b8',
        customHover: '#2563eb',
        customBorder: '#475569',
        customAccent: '#3b82f6'
      };
      results.forEach(result => {
        colors[result.key] = result.value || defaults[result.key];
      });
      this.applyCustomColors({
        primary: colors.customPrimary,
        background: colors.customBackground,
        secondary: colors.customSecondary,
        textPrimary: colors.customTextPrimary,
        textSecondary: colors.customTextSecondary,
        hover: colors.customHover,
        border: colors.customBorder,
        accent: colors.customAccent
      });
      this.updateColorPickerValues(colors);
      document.documentElement.setAttribute('data-theme', 'custom');
      this.updateThemeIcon('custom');
    });
  }
  loadCustomThemeColors() {
    if (!this.db) {
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readonly');
    const store = transaction.objectStore('settings');
    const colorKeys = [ 'customPrimary', 'customBackground', 'customSecondary', 'customTextPrimary', 'customTextSecondary', 'customHover', 'customBorder', 'customAccent', 'customButtonText', 'customShadow', 'customError', 'customErrorHover', 'customYoutubeRed' ];
    colorKeys.forEach(key => {
      const request = store.get(key);
      request.onsuccess = () => {
        if (request.result?.value) {
          this.updateColorPickerByKey(key, request.result.value);
        }
      };
    });
  }
  updateColorPickerByKey(key, value) {
    const pickerMap = {
      customPrimary: 'primaryColorPicker',
      customBackground: 'backgroundColorPicker',
      customSecondary: 'secondaryColorPicker',
      customTextPrimary: 'textPrimaryColorPicker',
      customTextSecondary: 'textSecondaryColorPicker',
      customHover: 'hoverColorPicker',
      customBorder: 'borderColorPicker',
      customAccent: 'accentColorPicker'
    };
    const elementKey = pickerMap[key];
    if (this.elements[elementKey]) {
      this.elements[elementKey].value = value;
    }
  }
  updateColorPickerValues(colors) {
    const pickerMap = {
      primaryColorPicker: colors.customPrimary,
      backgroundColorPicker: colors.customBackground,
      secondaryColorPicker: colors.customSecondary,
      textPrimaryColorPicker: colors.customTextPrimary,
      textSecondaryColorPicker: colors.customTextSecondary,
      hoverColorPicker: colors.customHover,
      borderColorPicker: colors.customBorder,
      accentColorPicker: colors.customAccent
    };
    Object.entries(pickerMap).forEach(([picker, value]) => {
      if (this.elements[picker]) {
        this.elements[picker].value = value;
      }
    });
  }
  handleThemeModeChange(event) {
    const mode = event.target.value;
    this.elements.customThemeSection.style.display = mode === 'custom' ? 'block' : 'none';
    if (mode !== 'custom') {
      document.documentElement.setAttribute('data-theme', mode);
      this.updateThemeIcon(mode);
      this.saveSetting('themeMode', mode);
      setTimeout(() => {
        this.updateFaviconThemeFromDB();
      }, 100);
    } else {
      this.loadCustomTheme();
    }
  }
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme;
    switch (currentTheme) {
     case 'light':
      newTheme = 'dark';
      break;

     case 'dark':
      newTheme = 'custom';
      break;

     case 'custom':
     default:
      newTheme = 'light';
      break;
    }
    if (newTheme === 'custom') {
      this.loadCustomTheme();
    } else {
      document.documentElement.setAttribute('data-theme', newTheme);
      this.updateThemeIcon(newTheme);
      setTimeout(() => {
        this.updateFaviconThemeFromDB();
      }, 100);
    }
    this.saveSetting('themeMode', newTheme).catch(error => {
      console.error('Error saving theme:', error);
      document.documentElement.setAttribute('data-theme', currentTheme);
      this.updateThemeIcon(currentTheme);
    });
    if (this.elements.themeMode) {
      this.elements.themeMode.value = newTheme;
      this.elements.customThemeSection.style.display = newTheme === 'custom' ? 'block' : 'none';
    }
  }
  updateFaviconThemeFromDB() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'custom') {
      if (!this.db) {
        console.warn('Database not available');
        return;
      }
      const transaction = this.db.transaction([ 'settings' ], 'readonly');
      const store = transaction.objectStore('settings');
      const request = store.get('customAccent');
      request.onsuccess = () => {
        const accentColor = request.result?.value || '#3b82f6';
        const finalColor = this.lightenDarkColor(accentColor);
        this.updateFaviconColor(finalColor);
      };
      request.onerror = () => {
        console.warn('Failed to load accent color from DB, using fallback');
        this.updateFaviconColor('#3b82f6');
      };
    } else {
      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim().replace(/`/g, '');
      if (!accentColor) {
        return;
      }
      const finalColor = this.lightenDarkColor(accentColor);
      this.updateFaviconColor(finalColor);
    }
  }
  updateFaviconColor(color) {
    fetch('favicon.svg').then(response => response.text()).then(svgText => {
      const coloredSvg = svgText.replace(/fill="#5D9C59"/g, `fill="${color}"`);
      const blob = new Blob([ coloredSvg ], {
        type: 'image/svg+xml'
      });
      const url = URL.createObjectURL(blob);
      if (this.themedFavicon) {
        URL.revokeObjectURL(this.themedFavicon);
      }
      this.themedFavicon = url;
      const favicon = document.querySelector('link[rel="icon"]');
      if (favicon && !this.activeFaviconDisguise) {
        favicon.href = url;
      }
    }).catch(error => console.error('Favicon update failed:', error));
  }
  lightenDarkColor(color) {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1e3;
    if (brightness < 100) {
      const factor = 1.5;
      const newR = Math.min(255, Math.floor(r * factor));
      const newG = Math.min(255, Math.floor(g * factor));
      const newB = Math.min(255, Math.floor(b * factor));
      return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    }
    return color;
  }
  updateThemeIcon(theme) {
    const icon = this.elements.themeToggle.querySelector('i');
    icon.classList.remove('fa-moon', 'fa-sun', 'fa-palette');
    if (theme === 'custom') {
      icon.classList.add('fa-palette');
    } else {
      icon.classList.add(theme === 'light' ? 'fa-moon' : 'fa-sun');
    }
  }
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `\n    position: fixed;\n    top: 20px;\n    right: 20px;\n    padding: 10px 20px;\n    border-radius: 4px;\n    color: white;\n    background-color: ${type === 'success' ? 'var(--accent-color)' : '#f44336'};\n    z-index: 10000;\n    opacity: 0;\n    transition: opacity 0.3s;\n  `;
    document.body.appendChild(notification);
    setTimeout(() => notification.style.opacity = '1', 10);
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 3e3);
  }
  exportTheme() {
    try {
      const themeData = {
        primary: this.elements.primaryColorPicker?.value || '#000000',
        background: this.elements.backgroundColorPicker?.value || '#ffffff',
        secondary: this.elements.secondaryColorPicker?.value || '#cccccc',
        textPrimary: this.elements.textPrimaryColorPicker?.value || '#000000',
        textSecondary: this.elements.textSecondaryColorPicker?.value || '#666666',
        hover: this.elements.hoverColorPicker?.value || '#eeeeee',
        border: this.elements.borderColorPicker?.value || '#dddddd',
        accent: this.elements.accentColorPicker?.value || '#007bff',
        buttonText: this.elements.buttonTextColorPicker?.value || '#ffffff',
        shadow: this.elements.shadowColorPicker?.value || '#000000',
        shadowOpacity: this.elements.shadowOpacity?.value || '0.1',
        error: this.elements.errorColorPicker?.value || '#f44336',
        errorHover: this.elements.errorHoverColorPicker?.value || '#d32f2f',
        youtubeRed: this.elements.youtubeRedColorPicker?.value || '#ff0000'
      };
      const themeString = JSON.stringify(themeData, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(themeString).then(() => {
          this.showNotification('Theme exported to clipboard!', 'success');
        }).catch(err => {
          console.error('Failed to copy theme: ', err);
          this.fallbackCopyToClipboard(themeString);
        });
      } else {
        this.fallbackCopyToClipboard(themeString);
      }
    } catch (error) {
      console.error('Export error:', error);
      this.showNotification('Failed to export theme', 'error');
    }
  }
  importTheme() {
    const themeText = this.elements.themeImportText?.value?.trim();
    if (!themeText) {
      this.showNotification('Please paste a theme code first', 'error');
      return;
    }
    try {
      const themeData = JSON.parse(themeText);
      if (typeof themeData !== 'object' || themeData === null) {
        throw new Error('Invalid theme format: not an object');
      }
      const expectedProps = [ 'primary', 'background', 'secondary', 'textPrimary' ];
      const hasValidProps = expectedProps.some(prop => themeData.hasOwnProperty(prop));
      if (!hasValidProps) {
        throw new Error('Invalid theme format: missing expected properties');
      }
      this.applyImportedTheme(themeData);
      this.showNotification('Theme imported successfully! Press save theme buttom.', 'success');
      this.elements.themeImportText.value = '';
    } catch (error) {
      console.error('Failed to parse theme:', error);
      this.showNotification('Invalid theme format', 'error');
    }
  }
  applyImportedTheme(themeData) {
    try {
      const isValidHex = hex => /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
      if (themeData.primary && isValidHex(themeData.primary)) {
        this.elements.primaryColorPicker.value = themeData.primary;
      }
      if (themeData.background && isValidHex(themeData.background)) {
        this.elements.backgroundColorPicker.value = themeData.background;
      }
      if (themeData.secondary && isValidHex(themeData.secondary)) {
        this.elements.secondaryColorPicker.value = themeData.secondary;
      }
      if (themeData.textPrimary && isValidHex(themeData.textPrimary)) {
        this.elements.textPrimaryColorPicker.value = themeData.textPrimary;
      }
      if (themeData.textSecondary && isValidHex(themeData.textSecondary)) {
        this.elements.textSecondaryColorPicker.value = themeData.textSecondary;
      }
      if (themeData.hover && isValidHex(themeData.hover)) {
        this.elements.hoverColorPicker.value = themeData.hover;
      }
      if (themeData.border && isValidHex(themeData.border)) {
        this.elements.borderColorPicker.value = themeData.border;
      }
      if (themeData.accent && isValidHex(themeData.accent)) {
        this.elements.accentColorPicker.value = themeData.accent;
      }
      if (themeData.buttonText && isValidHex(themeData.buttonText)) {
        this.elements.buttonTextColorPicker.value = themeData.buttonText;
      }
      if (themeData.shadow && isValidHex(themeData.shadow)) {
        this.elements.shadowColorPicker.value = themeData.shadow;
      }
      if (themeData.shadowOpacity && !isNaN(parseFloat(themeData.shadowOpacity))) {
        this.elements.shadowOpacity.value = themeData.shadowOpacity;
      }
      if (themeData.error && isValidHex(themeData.error)) {
        this.elements.errorColorPicker.value = themeData.error;
      }
      if (themeData.errorHover && isValidHex(themeData.errorHover)) {
        this.elements.errorHoverColorPicker.value = themeData.errorHover;
      }
      if (themeData.youtubeRed && isValidHex(themeData.youtubeRed)) {
        this.elements.youtubeRedColorPicker.value = themeData.youtubeRed;
      }
      if (typeof this.handleSaveCustomTheme === 'function') {
        this.handleSaveCustomTheme();
      }
    } catch (error) {
      console.error('Error applying imported theme:', error);
      this.showNotification('Error applying theme', 'error');
    }
  }
  hexToRgba(hex, opacity) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    return `rgba(0, 0, 0, ${opacity})`;
  }
  resetCustomTheme() {
    const defaultColors = {
      primary: '#3b82f6',
      background: '#1e293b',
      secondary: '#334155',
      textPrimary: '#e2e8f0',
      textSecondary: '#94a3b8',
      hover: '#2563eb',
      border: '#475569',
      accent: '#3b82f6'
    };
    this.applyCustomColors(defaultColors);
    this.updateColorPickerValues({
      customPrimary: defaultColors.primary,
      customBackground: defaultColors.background,
      customSecondary: defaultColors.secondary,
      customTextPrimary: defaultColors.textPrimary,
      customTextSecondary: defaultColors.textSecondary,
      customHover: defaultColors.hover,
      customBorder: defaultColors.border,
      customAccent: defaultColors.accent
    });
  }
  saveNamedTheme() {
    const nameInput = document.getElementById('savedThemeName');
    const name = nameInput?.value?.trim();
    if (!name) {
      this.showNotification('Enter a theme name first', 'error');
      return;
    }
    if (!this.db) {
      this.showNotification('Database not available', 'error');
      return;
    }
    const themeData = {
      primary: this.elements.primaryColorPicker?.value || '#3b82f6',
      background: this.elements.backgroundColorPicker?.value || '#1e293b',
      secondary: this.elements.secondaryColorPicker?.value || '#334155',
      textPrimary: this.elements.textPrimaryColorPicker?.value || '#e2e8f0',
      textSecondary: this.elements.textSecondaryColorPicker?.value || '#94a3b8',
      hover: this.elements.hoverColorPicker?.value || '#2563eb',
      border: this.elements.borderColorPicker?.value || '#475569',
      accent: this.elements.accentColorPicker?.value || '#3b82f6',
      buttonText: this.elements.buttonTextColorPicker?.value || '#ffffff',
      shadowHex: this.elements.shadowColorPicker?.value || '#000000',
      shadowOpacity: this.elements.shadowOpacity?.value || '0.1',
      error: this.elements.errorColorPicker?.value || '#dc3545',
      errorHover: this.elements.errorHoverColorPicker?.value || '#c82333',
      youtubeRed: this.elements.youtubeRedColorPicker?.value || '#FF0000'
    };
    this._getSavedThemesRecord().then(themes => {
      themes.push({
        id: `st_${Date.now()}`,
        name: name,
        data: themeData,
        savedAt: Date.now()
      });
      this._writeSavedThemes(themes).then(() => {
        this.showNotification(`Theme "${name}" saved!`, 'success');
        nameInput.value = '';
        this.loadSavedThemesList();
      });
    });
  }
  loadSavedThemesList() {
    const container = document.getElementById('savedThemesList');
    if (!container) {
      return;
    }
    this._getSavedThemesRecord().then(themes => {
      if (!themes.length) {
        container.innerHTML = '';
        return;
      }
      themes.sort((a, b) => b.savedAt - a.savedAt);
      container.innerHTML = themes.map(t => {
        const d = t.data;
        const date = new Date(t.savedAt).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: '2-digit'
        });
        const swatches = [ d.background, d.secondary, d.primary, d.accent, d.textPrimary ].map(c => `<div class="saved-theme-swatch" style="background:${this.escapeHtml(c)}"></div>`).join('');
        const safeName = this.escapeHtml(d.name || t.name);
        return `\n\t\t\t\t<div class="saved-theme-item" data-id="${this.escapeHtml(t.id)}">\n\t\t\t\t  <div class="saved-theme-swatches">${swatches}</div>\n\t\t\t\t  <span class="saved-theme-name">${this.escapeHtml(t.name)}</span>\n\t\t\t\t  <span class="saved-theme-date">${date}</span>\n\t\t\t\t  <div class="saved-theme-actions">\n\t\t\t\t\t<button class="load-theme-btn" title="Apply" data-call="applySavedTheme" data-args="${this.callArgs(t.id)}"><i class="fa-solid fa-check"></i></button>\n\t\t\t\t\t<button class="delete-theme-btn" title="Delete" data-call="deleteSavedTheme" data-args="${this.callArgs(t.id)}"><i class="fa-solid fa-trash"></i></button>\n\t\t\t\t  </div>\n\t\t\t\t</div>`;
      }).join('');
    });
  }
  applySavedTheme(id) {
    this._getSavedThemesRecord().then(themes => {
      const theme = themes.find(t => t.id === id);
      if (!theme) {
        return;
      }
      const d = theme.data;
      const set = (el, v) => {
        if (this.elements[el]) {
          this.elements[el].value = v;
        }
      };
      set('primaryColorPicker', d.primary);
      set('backgroundColorPicker', d.background);
      set('secondaryColorPicker', d.secondary);
      set('textPrimaryColorPicker', d.textPrimary);
      set('textSecondaryColorPicker', d.textSecondary);
      set('hoverColorPicker', d.hover);
      set('borderColorPicker', d.border);
      set('accentColorPicker', d.accent);
      set('buttonTextColorPicker', d.buttonText);
      set('errorColorPicker', d.error);
      set('errorHoverColorPicker', d.errorHover);
      set('youtubeRedColorPicker', d.youtubeRed);
      if (this.elements.shadowColorPicker) {
        this.elements.shadowColorPicker.value = d.shadowHex || '#000000';
      }
      if (this.elements.shadowOpacity) {
        this.elements.shadowOpacity.value = d.shadowOpacity || '0.1';
      }
      this.handleSaveCustomTheme();
      this.showNotification(`Applied "${theme.name}"`, 'success');
    });
  }
  deleteSavedTheme(id) {
    this._getSavedThemesRecord().then(themes => {
      this._writeSavedThemes(themes.filter(t => t.id !== id)).then(() => {
        this.showNotification('Theme deleted', 'success');
        this.loadSavedThemesList();
      });
    });
  }
  _getSavedThemesRecord() {
    return new Promise(resolve => {
      if (!this.db) {
        return resolve([]);
      }
      const req = this.db.transaction([ 'settings' ], 'readonly').objectStore('settings').get('savedThemes');
      req.onsuccess = () => {
        try {
          resolve(JSON.parse(req.result?.value || '[]'));
        } catch {
          resolve([]);
        }
      };
      req.onerror = () => resolve([]);
    });
  }
  _writeSavedThemes(themes) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([ 'settings' ], 'readwrite');
      tx.objectStore('settings').put({
        name: 'savedThemes',
        value: JSON.stringify(themes)
      });
      tx.oncomplete = resolve;
      tx.onerror = reject;
    });
  }
  initializeVisualizer() {
    const v = this.visualizer;
    v.canvas = document.getElementById('visualizerCanvas');
    if (!v.canvas) {
      return;
    }
    v.ctx = v.canvas.getContext('2d', {
      alpha: true,
      desynchronized: true
    });
    if (!v.ctx) {
      return;
    }
    v.roundedBars = typeof v.ctx.roundRect === 'function';
    this.observeRootStyle();
    v.reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this._visualizerTick = timestamp => this.renderVisualizerFrame(timestamp);
    this._visualizerResizeHandler = this.debounce(() => this.resizeCanvas(), 200);
    window.addEventListener('resize', this._visualizerResizeHandler);
    this.resizeCanvas();
    this.refreshVisualizerPower();
  }
  resizeCanvas() {
    const v = this.visualizer;
    if (!v.canvas || !v.ctx) {
      return;
    }
    const cssWidth = Math.max(1, v.canvas.clientWidth || window.innerWidth);
    const cssHeight = Math.max(1, v.canvas.clientHeight || window.innerHeight);
    const scale = Math.min(1, v.maxRenderWidth / cssWidth);
    const width = Math.max(1, Math.round(cssWidth * scale));
    const height = Math.max(1, Math.round(cssHeight * scale));
    if (v.canvas.width !== width || v.canvas.height !== height) {
      v.canvas.width = width;
      v.canvas.height = height;
      v.gradient = null;
      v.glowSprites = null;
    }
    v.width = width;
    v.height = height;
    const barCount = Math.max(20, Math.min(56, Math.round(cssWidth / 26)));
    if (barCount !== (v.levels ? v.levels.length : 0)) {
      this.buildVisualizerBars(barCount);
    }
    this.drawVisualizerFrame();
  }
  buildVisualizerBars(barCount) {
    const v = this.visualizer;
    v.levels = new Float32Array(barCount);
    v.targets = new Float32Array(barCount);
    v.phases = new Float32Array(barCount);
    v.envelope = new Float32Array(barCount);
    v.tilt = new Float32Array(barCount);
    v.cos = new Float32Array(barCount);
    v.sin = new Float32Array(barCount);
    for (let i = 0; i < barCount; i++) {
      const position = barCount > 1 ? i / (barCount - 1) : 0.5;
      const angle = i / barCount * Math.PI * 2 - Math.PI / 2;
      v.phases[i] = position * 7.4 + Math.sin(position * 11.3) * 1.7;
      v.envelope[i] = 0.34 + 0.66 * Math.pow(Math.sin(Math.PI * Math.pow(position, 0.78)), 1.35);
      v.tilt[i] = 1.28 + 1.5 * Math.pow(position, 1.1);
      v.cos[i] = Math.cos(angle);
      v.sin[i] = Math.sin(angle);
    }
    v.wavePoints = new Float32Array(Math.max(32, Math.min(128, barCount * 3)));
    v.ribbonTop = new Float32Array(barCount);
    v.ribbonBottom = new Float32Array(barCount);
    this.buildVisualizerBands();
  }
  buildVisualizerBands() {
    const v = this.visualizer;
    if (!v.analyser || !v.levels) {
      v.bands = null;
      return;
    }
    const barCount = v.levels.length;
    const bins = v.analyser.frequencyBinCount;
    const nyquist = (v.audioCtx ? v.audioCtx.sampleRate : 44100) / 2;
    const minHz = 30;
    const maxHz = Math.min(16000, nyquist);
    const span = Math.log(maxHz / minHz);
    const edges = new Int32Array(barCount + 1);
    for (let i = 0; i <= barCount; i++) {
      const hz = minHz * Math.exp(span * (i / barCount));
      edges[i] = Math.max(0, Math.min(bins, Math.round(hz / nyquist * bins)));
    }
    for (let i = 1; i <= barCount; i++) {
      if (edges[i] <= edges[i - 1]) {
        edges[i] = Math.min(bins, edges[i - 1] + 1);
      }
    }
    v.bands = edges;
  }
  attachVisualizerAnalyser() {
    const v = this.visualizer;
    if (v.source || v.audioGraphFailed || !this.localAudio) {
      return;
    }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      v.audioGraphFailed = true;
      return;
    }
    let source = null;
    try {
      v.audioCtx = new AudioCtor();
      source = v.audioCtx.createMediaElementSource(this.localAudio);
      v.source = source;
      const analyser = v.audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.45;
      analyser.minDecibels = -84;
      analyser.maxDecibels = -20;
      source.connect(analyser);
      analyser.connect(v.audioCtx.destination);
      v.analyser = analyser;
      v.freq = new Uint8Array(analyser.frequencyBinCount);
      v.timeDomain = new Uint8Array(analyser.fftSize);
      this.buildVisualizerBands();
    } catch (error) {
      v.analyser = null;
      v.freq = null;
      v.timeDomain = null;
      v.bands = null;
      v.audioGraphFailed = true;
      if (source && v.audioCtx) {
        try {
          source.disconnect();
          source.connect(v.audioCtx.destination);
        } catch (reconnectError) {
          console.warn('Visualizer could not restore audio routing:', reconnectError.message);
        }
      } else if (v.audioCtx) {
        v.audioCtx.close().catch(() => {});
        v.audioCtx = null;
      }
      console.warn('Visualizer audio graph unavailable:', error.message);
    }
  }
  resumeVisualizerAudio() {
    clearTimeout(this._visualizerIdleTimer);
    const ctx = this.visualizer.audioCtx;
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(error => console.warn('Visualizer audio resume failed:', error.message));
    }
  }
  idleVisualizerAudio() {
    clearTimeout(this._visualizerIdleTimer);
    this._visualizerIdleTimer = setTimeout(() => {
      const ctx = this.visualizer.audioCtx;
      if (ctx && ctx.state === 'running' && this.localAudio?.paused) {
        ctx.suspend().catch(() => {});
      }
    }, 5e3);
  }
  startVisualizer() {
    const v = this.visualizer;
    if (!v.isActive || !v.ctx || this.isVisualizerQueued()) {
      return;
    }
    v.lastFrame = 0;
    v.animationId = requestAnimationFrame(this._visualizerTick);
  }
  isVisualizerQueued() {
    const v = this.visualizer;
    return v.animationId !== null || v.frameTimer !== 0;
  }
  queueVisualizerFrame() {
    const v = this.visualizer;
    v.frameTimer = setTimeout(() => {
      v.frameTimer = 0;
      v.animationId = requestAnimationFrame(this._visualizerTick);
    }, Math.max(0, v.lastFrame + v.frameInterval - performance.now() - 4));
  }
  stopVisualizerFrame() {
    const v = this.visualizer;
    clearTimeout(v.frameTimer);
    if (v.animationId !== null) {
      cancelAnimationFrame(v.animationId);
    }
    v.frameTimer = 0;
    v.animationId = null;
  }
  renderVisualizerFrame(timestamp) {
    const v = this.visualizer;
    v.animationId = null;
    if (!v.isActive || !v.ctx) {
      return;
    }
    const delta = v.lastFrame ? Math.min((timestamp - v.lastFrame) / 1000, 0.12) : 1 / 30;
    v.lastFrame = timestamp;
    v.now = timestamp;
    const still = v.reducedMotion ? v.reducedMotion.matches : false;
    const playing = !still && this.isPlaying && this.isTabVisible && !this.batteryIdle;
    const settling = this.sampleVisualizerLevels(playing, timestamp, delta);
    this.drawVisualizerFrame();
    if (playing || settling) {
      this.queueVisualizerFrame();
    }
  }
  sampleVisualizerLevels(playing, timestamp, delta) {
    const v = this.visualizer;
    const levels = v.levels;
    const targets = v.targets;
    if (!levels) {
      return false;
    }
    const barCount = levels.length;
    const live = playing && this.isLocalPlayback && v.analyser && v.bands;
    if (live) {
      v.analyser.getByteFrequencyData(v.freq);
      const freq = v.freq;
      const bands = v.bands;
      const limit = freq.length;
      for (let i = 0; i < barCount; i++) {
        const from = Math.min(bands[i], limit - 1);
        const to = Math.max(from + 1, Math.min(bands[i + 1], limit));
        let peak = 0;
        for (let j = from; j < to; j++) {
          if (freq[j] > peak) {
            peak = freq[j];
          }
        }
        const normalized = peak / 255 * v.tilt[i];
        const core = normalized > 1 ? 1 : normalized;
        const expanded = core * core * (0.72 + 0.28 * core);
        const excess = normalized - 1;
        targets[i] = excess > 0 ? expanded + v.headroom * (1 - Math.exp(-excess * 1.5)) : expanded;
      }
    } else if (playing) {
      const seconds = timestamp * 0.001;
      for (let i = 0; i < barCount; i++) {
        const phase = v.phases[i];
        const wave = Math.sin(seconds * 2.3 + phase) * 0.5 + Math.sin(seconds * 0.87 + phase * 2.1) * 0.32 + Math.sin(seconds * 3.9 + phase * 0.6) * 0.18;
        const swing = wave * 0.5 + 0.5;
        targets[i] = Math.max(0.02, swing * swing * (0.76 + 0.46 * swing) * v.envelope[i]);
      }
    } else {
      targets.fill(0);
    }
    const attack = 1 - Math.exp(-delta * 62);
    const release = 1 - Math.exp(-delta * 17);
    let raw = 0;
    for (let i = 0; i < barCount; i++) {
      raw += targets[i];
    }
    raw /= barCount;
    v.energySlow += (raw - v.energySlow) * (playing ? 0.075 : 0.25);
    const surge = raw - v.energySlow;
    const punchTarget = surge > 0 ? Math.min(0.62, surge * 2.9) : 0;
    v.punch += (punchTarget - v.punch) * (punchTarget > v.punch ? 0.72 : Math.min(1, delta * 7));
    const drive = 1 + v.punch;
    let settling = false;
    let sum = 0;
    let low = 0;
    let high = 0;
    const third = Math.max(1, Math.round(barCount / 3));
    for (let i = 0; i < barCount; i++) {
      const target = targets[i] * drive;
      const current = levels[i];
      const next = current + (target - current) * (target > current ? attack : release);
      levels[i] = next;
      sum += next;
      if (i < third) {
        low += next;
      } else if (i >= barCount - third) {
        high += next;
      }
      if (!settling && Math.abs(next - target) > 0.002) {
        settling = true;
      }
    }
    v.energy = sum / barCount;
    v.lowEnergy = low / third;
    v.highEnergy = high / third;
    const ampTarget = playing ? 1 : 0;
    v.amp += (ampTarget - v.amp) * (ampTarget > v.amp ? attack : release);
    if (Math.abs(v.amp - ampTarget) > 0.002) {
      settling = true;
    }
    if (v.style === 'wave') {
      this.sampleVisualizerWave(live, playing, timestamp);
    }
    return settling;
  }
  sampleVisualizerWave(live, playing, timestamp) {
    const v = this.visualizer;
    const points = v.wavePoints;
    const count = points.length;
    if (live && v.timeDomain) {
      v.analyser.getByteTimeDomainData(v.timeDomain);
      const data = v.timeDomain;
      const stride = data.length / count;
      for (let i = 0; i < count; i++) {
        const from = Math.floor(i * stride);
        const to = Math.min(data.length, Math.floor((i + 1) * stride));
        let crest = 128;
        let swing = 0;
        for (let j = from; j < to; j++) {
          const offset = data[j] - 128;
          const size = offset < 0 ? -offset : offset;
          if (size > swing) {
            swing = size;
            crest = data[j];
          }
        }
        points[i] += ((crest - 128) / 128 - points[i]) * 0.78;
      }
    } else if (playing) {
      const seconds = timestamp * 0.001;
      for (let i = 0; i < count; i++) {
        const position = i / count;
        points[i] = (Math.sin(position * 18 + seconds * 4.1) * 0.5 + Math.sin(position * 7 - seconds * 2.3) * 0.3 + Math.sin(position * 31 + seconds * 6.7) * 0.2) * (0.35 + v.energy);
      }
    }
    let peak = 0;
    for (let i = 0; i < count; i++) {
      const magnitude = points[i] < 0 ? -points[i] : points[i];
      if (magnitude > peak) {
        peak = magnitude;
      }
    }
    v.wavePeak = peak > v.wavePeak ? peak : Math.max(0.05, v.wavePeak * 0.972);
  }
  readVisualizerColor(value) {
    const ctx = this.visualizer.ctx;
    ctx.fillStyle = '#000000';
    ctx.fillStyle = value;
    const resolved = String(ctx.fillStyle);
    if (resolved.charAt(0) === '#') {
      const raw = resolved.length === 4 ? resolved.charAt(1) + resolved.charAt(1) + resolved.charAt(2) + resolved.charAt(2) + resolved.charAt(3) + resolved.charAt(3) : resolved.slice(1, 7);
      const packed = parseInt(raw, 16);
      return [ packed >> 16 & 255, packed >> 8 & 255, packed & 255 ];
    }
    const parts = resolved.match(/[0-9.]+/g);
    return parts && parts.length >= 3 ? [ Number(parts[0]), Number(parts[1]), Number(parts[2]) ] : [ 74, 158, 255 ];
  }
  vividVisualizerColor(rgb, saturation, lift, whiten) {
    const luma = rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
    const raw = [ 0, 0, 0 ];
    let peak = 0;
    for (let i = 0; i < 3; i++) {
      const boosted = (luma + (rgb[i] - luma) * saturation) * lift;
      raw[i] = boosted < 0 ? 0 : boosted;
      if (raw[i] > peak) {
        peak = raw[i];
      }
    }
    const normalise = peak > 255 ? 255 / peak : 1;
    const veil = whiten || 0;
    const out = [ 0, 0, 0 ];
    for (let i = 0; i < 3; i++) {
      out[i] = Math.round(raw[i] * normalise * (1 - veil) + 255 * veil);
    }
    return `rgb(${out[0]},${out[1]},${out[2]})`;
  }
  invalidateVisualizerPalette() {
    const v = this.visualizer;
    v.paletteDirty = true;
    if (!v.isActive || !v.ctx || this.isVisualizerQueued() || v.paletteFrame) {
      return;
    }
    v.paletteFrame = requestAnimationFrame(() => {
      v.paletteFrame = 0;
      if (!this.isVisualizerQueued() && v.isActive) {
        this.drawVisualizerFrame();
      }
    });
  }
  pickVibrantColor(samples) {
    if (!samples || !samples.length) {
      return null;
    }
    const bins = new Float32Array(12);
    const members = [];
    for (let i = 0; i < samples.length; i++) {
      const [r, g, b, a] = samples[i];
      const max = Math.max(r, g, b);
      const chroma = max - Math.min(r, g, b);
      if (chroma < 28 || a < 0.5) {
        continue;
      }
      const hue = max === r ? (g - b) / chroma % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
      const bin = Math.floor((hue + 6) % 6 * 2) % 12;
      bins[bin] += chroma * chroma;
      members.push([ bin, chroma, r, g, b ]);
    }
    if (!members.length) {
      return null;
    }
    let best = 0;
    for (let i = 1; i < 12; i++) {
      if (bins[i] > bins[best]) {
        best = i;
      }
    }
    const sum = [ 0, 0, 0 ];
    let weight = 0;
    members.forEach(([bin, chroma, r, g, b]) => {
      if (bin === best) {
        sum[0] += r * chroma;
        sum[1] += g * chroma;
        sum[2] += b * chroma;
        weight += chroma;
      }
    });
    return sum.map(channel => channel / weight);
  }
  getVisualizerBackdropColors(styles) {
    if (document.documentElement.getAttribute('data-app-bg') === 'on') {
      const colors = this.getGlassBackdropColors(styles);
      if (colors && colors.length) {
        return colors;
      }
    }
    return [ this.readCssColor(styles.getPropertyValue('--bg-primary-base')), this.readCssColor(styles.getPropertyValue('--bg-secondary-base')) ];
  }
  getAutoVisualizerColor(styles, accent) {
    const v = this.visualizer;
    const backdrops = this.getVisualizerBackdropColors(styles);
    const seed = (this.albumArtKey ? this.pickVibrantColor(this.albumArtSamples) : null) || (this.backgroundSamples && this.appearance?.backgroundKind === 'image' ? this.pickVibrantColor(this.backgroundSamples) : null) || this.readVisualizerColor(accent);
    const blend = (top, bottom, amount) => top.map((channel, i) => channel * amount + bottom[i] * (1 - amount));
    const mean = backdrops.reduce((total, color) => total.map((channel, i) => channel + color[i] / backdrops.length), [ 0, 0, 0 ]);
    const lighter = this.relativeLuminance(mean) <= 0.179;
    const opacity = Math.min(1, Math.max(0.05, parseFloat(getComputedStyle(v.canvas).opacity) || 0.5));
    const needed = Math.ceil(backdrops.length * 0.8);
    const passing = color => backdrops.filter(behind => this.contrastRatio(blend(color, behind, opacity), behind) >= 2).length;
    const [hue, saturation, lightness] = this.rgbToHsl(seed);
    const tone = level => this.hslToRgb(hue, Math.max(saturation, 0.6), level).map(Math.round);
    let best = null;
    for (let step = 0; step <= 50 && !(best && best.score >= needed); step++) {
      const offsets = step ? lighter ? [ step, -step ] : [ -step, step ] : [ 0 ];
      for (const offset of offsets) {
        const level = lightness + offset * 0.02;
        if (level < 0 || level > 1) {
          continue;
        }
        const color = tone(level);
        const score = passing(color);
        if (!best || score > best.score) {
          best = {
            color: color,
            score: score,
            away: level >= lightness ? [ 255, 255, 255 ] : [ 0, 0, 0 ]
          };
        }
        if (score >= needed) {
          break;
        }
      }
    }
    return {
      color: best.color,
      away: best.away
    };
  }
  rgbToHsl([r, g, b]) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lightness = (max + min) / 2;
    const chroma = max - min;
    if (!chroma) {
      return [ 0, 0, lightness ];
    }
    const saturation = chroma / (1 - Math.abs(2 * lightness - 1));
    const hue = max === r ? (g - b) / chroma % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
    return [ (hue * 60 + 360) % 360, saturation, lightness ];
  }
  hslToRgb(hue, saturation, lightness) {
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const channel = n => {
      const k = (n + hue / 30) % 12;
      return (lightness - chroma / 2 * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
    };
    return [ channel(0), channel(8), channel(4) ];
  }
  refreshVisualizerPalette() {
    const v = this.visualizer;
    if (!v.ctx) {
      return;
    }
    v.paletteDirty = false;
    const state = this.appearance || this.getAppearanceDefaults();
    const mode = state.visualizerColorMode;
    const styles = getComputedStyle(document.documentElement);
    const accent = (styles.getPropertyValue('--accent-color') || '#4a9eff').trim();
    const hover = (styles.getPropertyValue('--hover-color') || accent).trim();
    const picked = mode === 'auto' ? this.getAutoVisualizerColor(styles, accent) : mode === 'custom' ? {
      color: this.readVisualizerColor(state.visualizerColor),
      away: [ 255, 255, 255 ]
    } : null;
    const key = (picked ? mode + '|' + picked.color.join(',') + '|' + picked.away[0] : accent + '|' + hover) + '|' + v.height + '|' + v.scale.toFixed(3);
    if (key === v.paletteKey && v.gradient) {
      return;
    }
    v.paletteKey = key;
    let crest;
    if (picked) {
      const [r, g, b] = picked.color;
      const lift = picked.away[0] ? 0.3 : 0;
      v.accent = `rgb(${r},${g},${b})`;
      v.hover = this.vividVisualizerColor(picked.color, 1.3, 1);
      crest = picked.away[0] ? this.vividVisualizerColor(picked.color, 1.1, 1, lift) : this.vividVisualizerColor(picked.color, 1.2, 0.7);
    } else {
      const accentRgb = this.readVisualizerColor(accent);
      const hoverRgb = this.readVisualizerColor(hover);
      v.accent = this.vividVisualizerColor(accentRgb, 1.55, 1.34);
      v.hover = this.vividVisualizerColor(hoverRgb, 1.55, 1.16);
      crest = this.vividVisualizerColor(accentRgb, 1.8, 1.9, 0.2);
    }
    v.crest = crest;
    const band = Math.max(6, v.height * 0.46 * v.scale * (1 + v.headroom));
    const gradient = v.ctx.createLinearGradient(0, v.height * 0.5 - band, 0, v.height * 0.5 + band);
    gradient.addColorStop(0, v.hover);
    gradient.addColorStop(0.3, v.accent);
    gradient.addColorStop(0.46, crest);
    gradient.addColorStop(0.54, crest);
    gradient.addColorStop(0.7, v.accent);
    gradient.addColorStop(1, v.hover);
    v.gradient = gradient;
    v.glowSprites = null;
  }
  buildVisualizerGlowSprites() {
    const v = this.visualizer;
    const size = 192;
    const sprites = [ v.crest || v.accent, v.accent ].map(color => {
      const sprite = document.createElement('canvas');
      sprite.width = size;
      sprite.height = size;
      const ctx = sprite.getContext('2d');
      const half = size / 2;
      const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)');
      gradient.addColorStop(0.42, 'rgba(255,255,255,0.44)');
      gradient.addColorStop(0.68, 'rgba(255,255,255,0.16)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, size, size);
      return sprite;
    });
    v.glowSprites = sprites;
  }
  drawVisualizerFrame() {
    const v = this.visualizer;
    const ctx = v.ctx;
    if (!ctx || !v.levels) {
      return;
    }
    if (!v.gradient || v.paletteDirty) {
      this.refreshVisualizerPalette();
    }
    ctx.clearRect(0, 0, v.width, v.height);
    switch (v.style) {
     case 'levels':
      this.drawVisualizerLevels();
      break;

     case 'wave':
      this.drawVisualizerWave();
      break;

     case 'ribbon':
      this.drawVisualizerRibbon();
      break;

     case 'radial':
      this.drawVisualizerRadial();
      break;

     case 'glow':
      this.drawVisualizerGlow();
      break;

     default:
      this.drawVisualizerBars();
    }
  }
  drawVisualizerBars() {
    const v = this.visualizer;
    const ctx = v.ctx;
    const levels = v.levels;
    const barCount = levels.length;
    const slot = v.width / barCount;
    const barWidth = Math.max(2, slot * 0.5);
    const radius = barWidth * 0.3;
    const middle = v.height * 0.5;
    const reach = v.height * 0.46 * v.scale;
    const rounded = v.roundedBars;
    ctx.beginPath();
    for (let i = 0; i < barCount; i++) {
      const half = Math.max(radius * 0.7, levels[i] * reach);
      const x = slot * (i + 0.5) - radius;
      if (rounded) {
        ctx.roundRect(x, middle - half, barWidth, half * 2, radius);
      } else {
        ctx.rect(x, middle - half, barWidth, half * 2);
      }
    }
    ctx.fillStyle = v.gradient;
    ctx.fill();
  }
  drawVisualizerLevels() {
    const v = this.visualizer;
    const ctx = v.ctx;
    const levels = v.levels;
    const barCount = levels.length;
    const slot = v.width / barCount;
    const barWidth = Math.max(3, slot * 0.62);
    const middle = v.height * 0.5;
    const reach = v.height * 0.46 * v.scale;
    const cell = Math.max(4, v.height / 30 * v.scale);
    const segment = cell * 0.66;
    const split = (cell - segment) * 0.5;
    const steps = Math.max(1, Math.floor(reach / cell));
    ctx.beginPath();
    for (let i = 0; i < barCount; i++) {
      const lit = Math.max(1, Math.round(levels[i] * steps));
      const x = slot * (i + 0.5) - barWidth * 0.5;
      for (let s = 0; s < lit; s++) {
        const offset = s * cell;
        ctx.rect(x, middle - split - offset - segment, barWidth, segment);
        ctx.rect(x, middle + split + offset, barWidth, segment);
      }
    }
    ctx.fillStyle = v.gradient;
    ctx.fill();
  }
  drawVisualizerWave() {
    const v = this.visualizer;
    const ctx = v.ctx;
    const points = v.wavePoints;
    const count = points.length;
    const middle = v.height * 0.5;
    const reach = v.height * 0.44 * v.amp * v.scale * Math.min(4.2, 0.98 / Math.max(v.wavePeak, 0.05));
    const step = v.width / (count - 1);
    ctx.lineWidth = Math.max(2.5, v.height / 140);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = v.gradient;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const y = middle + points[i] * reach;
      if (i === 0) {
        ctx.moveTo(0, y);
      } else {
        ctx.lineTo(i * step, y);
      }
    }
    ctx.stroke();
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const y = middle - points[i] * reach;
      if (i === 0) {
        ctx.moveTo(0, y);
      } else {
        ctx.lineTo(i * step, y);
      }
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  drawVisualizerRibbon() {
    const v = this.visualizer;
    const ctx = v.ctx;
    const levels = v.levels;
    const barCount = levels.length;
    const slot = v.width / barCount;
    const middle = v.height * 0.5;
    const sway = v.height * 0.18 * v.scale;
    const flow = v.now * 0.0009;
    const base = v.height * 0.022 * v.scale;
    const reach = v.height * 0.27 * v.scale;
    const top = v.ribbonTop;
    const bottom = v.ribbonBottom;
    for (let i = 0; i < barCount; i++) {
      const center = middle + Math.sin(i * 0.36 + flow) * sway + Math.sin(i * 0.11 - flow * 1.7) * sway * 0.45;
      const half = base + levels[i] * reach;
      top[i] = center - half;
      bottom[i] = center + half;
    }
    ctx.beginPath();
    ctx.moveTo(0, top[0]);
    for (let i = 0; i < barCount - 1; i++) {
      const x = slot * (i + 0.5);
      ctx.quadraticCurveTo(x, top[i], (x + slot * (i + 1.5)) * 0.5, (top[i] + top[i + 1]) * 0.5);
    }
    ctx.quadraticCurveTo(slot * (barCount - 0.5), top[barCount - 1], v.width, top[barCount - 1]);
    ctx.lineTo(v.width, bottom[barCount - 1]);
    for (let i = barCount - 1; i > 0; i--) {
      const x = slot * (i + 0.5);
      ctx.quadraticCurveTo(x, bottom[i], (x + slot * (i - 0.5)) * 0.5, (bottom[i] + bottom[i - 1]) * 0.5);
    }
    ctx.quadraticCurveTo(slot * 0.5, bottom[0], 0, bottom[0]);
    ctx.closePath();
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = v.gradient;
    ctx.fill();
    ctx.globalAlpha = 0.95;
    ctx.lineWidth = Math.max(2, v.height / 210);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = v.gradient;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  drawVisualizerRadial() {
    const v = this.visualizer;
    const ctx = v.ctx;
    const levels = v.levels;
    const barCount = levels.length;
    const centerX = v.width * 0.5;
    const centerY = v.height * 0.5;
    const base = Math.min(v.width, v.height) * 0.15 * v.scale;
    const reach = Math.min(v.width, v.height) * 0.38 * v.scale;
    const inner = base * (1 + v.lowEnergy * 0.34);
    ctx.lineWidth = Math.max(2, Math.min(v.width, v.height) / 110);
    ctx.lineCap = 'round';
    ctx.strokeStyle = v.gradient;
    ctx.beginPath();
    for (let i = 0; i < barCount; i++) {
      const outer = inner + Math.max(1, levels[i] * reach);
      const cos = v.cos[i];
      const sin = v.sin[i];
      ctx.moveTo(centerX + cos * inner, centerY + sin * inner);
      ctx.lineTo(centerX + cos * outer, centerY + sin * outer);
    }
    ctx.stroke();
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.arc(centerX, centerY, inner * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  drawVisualizerGlow() {
    const v = this.visualizer;
    const ctx = v.ctx;
    if (!v.glowSprites) {
      this.buildVisualizerGlowSprites();
    }
    const sprites = v.glowSprites;
    const centerX = v.width * 0.5;
    const centerY = v.height * 0.5;
    const span = Math.min(v.width, v.height);
    const spreadX = v.width * 0.3;
    const spreadY = v.height * 0.26;
    const drift = v.now * 0.00013;
    const scaled = span * v.scale;
    const blobs = [ [ 0, scaled * (0.3 + v.lowEnergy * 0.62), 0.9, 0, 0.18 ], [ 2.1, scaled * (0.24 + v.energy * 0.54), 0.68, 1, 1 ], [ 4.2, scaled * (0.2 + v.highEnergy * 0.48), 0.58, 1, 1.15 ], [ 1.1, scaled * (0.16 + v.highEnergy * 0.42), 0.52, 0, 0.9 ] ];
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < blobs.length; i++) {
      const [ phase, size, weight, sprite, reach ] = blobs[i];
      const angle = drift * (1 + i * 0.4) + phase;
      const x = centerX + Math.cos(angle) * spreadX * reach - size * 0.5;
      const y = centerY + Math.sin(angle * 1.3) * spreadY * reach - size * 0.5;
      ctx.globalAlpha = Math.min(1, (0.1 + v.energy * 1.25) * weight);
      ctx.drawImage(sprites[sprite], x, y, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  destroyVisualizer() {
    this.visualizer.isActive = false;
    this.stopVisualizerFrame();
  }
  refreshVisualizerPower() {
    const v = this.visualizer;
    const host = document.getElementById('musicVisualizer');
    const shown = this.isVisualizerShown();
    if (host) {
      host.style.display = shown ? 'block' : 'none';
    }
    v.isActive = shown;
    if (!v.isActive) {
      this.stopVisualizerFrame();
      if (v.ctx) {
        v.ctx.clearRect(0, 0, v.width, v.height);
      }
      return;
    }
    if (v.canvas && !v.width) {
      this.resizeCanvas();
    }
    this.startVisualizer();
  }
  syncVisualizerUI() {
    if (this.elements.visualizerToggle) {
      this.elements.visualizerToggle.checked = this.visualizerEnabled;
    }
    this.visualizer.style = this.visualizerStyle;
    this.visualizer.scale = this.visualizerGain / 3;
    this.visualizer.paletteDirty = true;
    if (this.elements.visualizerGain) {
      this.elements.visualizerGain.value = this.visualizerGain;
    }
    this.renderVisualizerGainLabel();
    this.renderVisualizerStyleOptions();
    this.refreshVisualizerPower();
  }
  renderVisualizerStyleOptions() {
    const host = this.elements.visualizerStyleGrid;
    if (!host) {
      return;
    }
    host.querySelectorAll('.vis-style').forEach(button => {
      button.classList.toggle('active', button.dataset.visStyle === this.visualizerStyle);
    });
  }
  handleVisualizerStyleClick(event) {
    const button = event.target.closest('.vis-style');
    if (!button || !AdvancedMusicPlayer.VISUALIZER_STYLES.has(button.dataset.visStyle)) {
      return;
    }
    this.setVisualizerStyle(button.dataset.visStyle);
  }
  setVisualizerStyle(style) {
    if (!AdvancedMusicPlayer.VISUALIZER_STYLES.has(style)) {
      return;
    }
    this.visualizerStyle = style;
    this.visualizer.style = style;
    this.renderVisualizerStyleOptions();
    if (this.visualizer.ctx) {
      this.drawVisualizerFrame();
    }
    this.startVisualizer();
    this.saveSetting('visualizerStyle', style);
  }
  clampVisualizerGain(value) {
    const gain = Number(value);
    if (!isFinite(gain)) {
      return 1;
    }
    return Math.min(6, Math.max(0.2, gain));
  }
  renderVisualizerGainLabel() {
    if (this.elements.visualizerGainValue) {
      this.elements.visualizerGainValue.textContent = this.visualizerGain.toFixed(1) + 'x';
    }
  }
  handleVisualizerGainInput(event) {
    this.visualizerGain = this.clampVisualizerGain(event.target.value);
    this.visualizer.scale = this.visualizerGain / 3;
    this.visualizer.paletteDirty = true;
    this.renderVisualizerGainLabel();
    if (this.visualizer.ctx) {
      this.drawVisualizerFrame();
    }
    this.startVisualizer();
    clearTimeout(this._visualizerGainSaveTimer);
    this._visualizerGainSaveTimer = setTimeout(() => this.saveSetting('visualizerGain', this.visualizerGain), 250);
  }
  handleVisualizerToggle(event) {
    this.visualizerEnabled = event.target.checked;
    if (this.isVisualizerShown() && this.isLocalPlayback) {
      this.attachVisualizerAnalyser();
      this.resumeVisualizerAudio();
    }
    this.refreshVisualizerPower();
    this.renderBatterySaverControls();
    this.saveSetting('visualizerEnabled', this.visualizerEnabled);
  }
  getBatterySaverDefaults() {
    return {
      on: false,
      level: 2,
      features: this.getBatteryLevelFeatures(2)
    };
  }
  getBatteryLevelFeatures(level) {
    return Object.fromEntries(AdvancedMusicPlayer.BATTERY_FEATURES.map(feature => [ feature.key, feature.level <= level ]));
  }
  async loadBatterySaver() {
    const saved = await this.getSetting('batterySaver');
    if (!saved || typeof saved !== 'object') {
      return;
    }
    const level = Math.min(4, Math.max(1, Math.round(Number(saved.level)) || 2));
    const features = this.getBatteryLevelFeatures(level);
    Object.keys(features).forEach(key => {
      if (typeof saved.features?.[key] === 'boolean') {
        features[key] = saved.features[key];
      }
    });
    this.batterySaver = {
      on: saved.on === true,
      level,
      features
    };
  }
  saveBatterySaver() {
    const { on, level, features } = this.batterySaver;
    clearTimeout(this._batterySaveTimer);
    this._batterySaveTimer = setTimeout(() => {
      this.saveSetting('batterySaver', {
        on,
        level,
        features: { ...features }
      }).catch(error => console.error('Error saving battery saver:', error));
    }, 250);
  }
  batteryActive(key) {
    return this.batterySaver.on && this.batterySaver.features[key] === true;
  }
  isGlassSurface() {
    return (this.appearance || this.getAppearanceDefaults()).surfaceStyle === 'glass' && !this.batteryActive('glass');
  }
  isVisualizerShown() {
    return this.visualizerEnabled && !this.batteryActive('visualizer');
  }
  initBatterySaver() {
    const els = this.elements;
    if (els.batteryFeatures) {
      els.batteryFeatures.replaceChildren(...AdvancedMusicPlayer.BATTERY_FEATURES.map(feature => this.buildSaverOption(feature, 'batteryKey')));
      els.batteryFeatures.addEventListener('change', event => {
        const key = event.target.dataset.batteryKey;
        if (key) {
          this.setBatteryFeature(key, event.target.checked);
        }
      });
    }
    els.batteryButton?.addEventListener('click', () => this.toggleBatterySaver());
    els.batteryLevel?.addEventListener('input', event => this.setBatteryLevel(event.target.value));
    window.addEventListener('focus', () => this.syncBatteryFocus());
    window.addEventListener('blur', () => setTimeout(() => this.syncBatteryFocus(), 0));
    this.applyBatterySaver();
  }
  buildSaverOption(feature, keyName) {
    const row = UI.el('label', 'battery-option');
    const input = UI.el('input', 'battery-option__check');
    const text = UI.el('span', 'battery-option__text');
    const name = UI.el('span', 'battery-option__name');
    const hint = UI.el('span', 'battery-option__hint');
    const gain = UI.el('span', 'ui-chip battery-option__gain');
    input.type = 'checkbox';
    input.dataset[keyName] = feature.key;
    name.textContent = feature.name;
    hint.textContent = feature.hint;
    gain.textContent = feature.saves || '';
    text.append(name, hint);
    row.append(input, text, gain);
    return row;
  }
  toggleBatterySaver() {
    this.batterySaver.on = !this.batterySaver.on;
    this.applyBatterySaver();
    this.saveBatterySaver();
    this.showNotification(this.batterySaver.on ? `Battery saver on: ${this.getBatteryLevelName()}` : 'Battery saver off', 'success');
  }
  setBatteryLevel(value) {
    const level = Math.min(4, Math.max(1, Math.round(Number(value)) || 1));
    this.batterySaver.level = level;
    this.batterySaver.features = this.getBatteryLevelFeatures(level);
    this.applyBatterySaver();
    this.saveBatterySaver();
  }
  setBatteryFeature(key, checked) {
    this.batterySaver.features[key] = checked;
    this.applyBatterySaver();
    this.saveBatterySaver();
  }
  applyBatterySaver() {
    const root = document.documentElement;
    const active = AdvancedMusicPlayer.BATTERY_FEATURES.map(feature => feature.key).filter(key => this.batteryActive(key));
    if (active.length) {
      root.setAttribute('data-battery', active.join(' '));
    } else {
      root.removeAttribute('data-battery');
    }
    this.visualizer.frameInterval = 1000 / (this.batteryActive('vizLite') ? 12 : 30);
    this.syncBatteryFocus();
    if (this.appearance) {
      this.applyAppearance();
    }
    if (this.isVisualizerShown() && this.isLocalPlayback) {
      this.attachVisualizerAnalyser();
      this.resumeVisualizerAudio();
    }
    this.refreshVisualizerPower();
    if (this.isPlaying) {
      this.updateProgressBar();
    }
    this._startLyricsInterval();
    this.restartMiniplayerTimer();
    this.renderBatterySaverControls();
  }
  syncBatteryFocus() {
    const idle = this.batteryActive('background') && !document.hasFocus();
    if (idle === this.batteryIdle) {
      return;
    }
    this.batteryIdle = idle;
    document.documentElement.toggleAttribute('data-battery-idle', idle);
    if (!idle) {
      this.startVisualizer();
    }
  }
  getBatteryLevelName() {
    const { level, features } = this.batterySaver;
    const preset = this.getBatteryLevelFeatures(level);
    const custom = Object.keys(preset).some(key => preset[key] !== features[key]);
    return custom ? 'Custom' : AdvancedMusicPlayer.BATTERY_LEVELS[level - 1];
  }
  estimateBatteryDraw(features) {
    const look = this.appearance || this.getAppearanceDefaults();
    const glass = look.surfaceStyle === 'glass' && !features.glass;
    const backdrop = !features.artwork && Boolean(this.getAppearanceBackgroundValue() || glass && look.backgroundAlbumArt);
    const awake = features.background ? 0.7 : 1;
    const visualizer = this.visualizerEnabled && !features.visualizer ? (features.vizLite ? 0.4 : 1) * (16 + (glass ? 14 : 0)) : 0;
    return (features.dim ? 54 : 60) + visualizer * awake + (glass ? 2 : 0) + (backdrop ? (features.motion ? 1 : 3) * awake : 0) + (features.motion ? 0 : 1.5) + (features.updates ? 0.5 : 2);
  }
  estimateBatteryGain(features) {
    return Math.max(0, Math.round(this.estimateBatteryDraw({}) / this.estimateBatteryDraw(features) * 100 - 100));
  }
  renderBatterySaverControls() {
    const els = this.elements;
    const { on, level, features } = this.batterySaver;
    const name = this.getBatteryLevelName();
    if (els.batteryButton) {
      els.batteryButton.setAttribute('aria-pressed', String(on));
      els.batteryButton.firstElementChild.className = on ? 'fas fa-leaf' : 'fas fa-battery-half';
      els.batteryButton.title = on ? `Battery saver on: ${name}` : 'Battery saver';
    }
    if (!els.batteryFeatures) {
      return;
    }
    els.batteryLevel.value = level;
    els.batteryLevelValue.textContent = name;
    els.batteryFeatures.querySelectorAll('.battery-option').forEach(row => {
      const input = row.querySelector('.battery-option__check');
      const key = input.dataset.batteryKey;
      const gain = this.estimateBatteryGain({
        [key]: true
      });
      input.checked = features[key] === true;
      row.querySelector('.battery-option__gain').textContent = '+' + gain + '%';
      row.classList.toggle('is-idle', gain === 0);
    });
    const total = this.estimateBatteryGain(features);
    els.batteryEstimate.textContent = total ? `Estimated +${total}% battery life while music plays, compared with running without it.` : 'With your current settings none of these would make a difference.';
  }
  getDataSaverDefaults() {
    return {
      on: false,
      level: 2,
      features: this.getDataSaverLevelFeatures(2)
    };
  }
  getDataSaverLevelFeatures(level) {
    return Object.fromEntries(AdvancedMusicPlayer.DATA_SAVER_FEATURES.map(feature => [ feature.key, feature.level <= level ]));
  }
  async loadDataSaver() {
    const saved = await this.getSetting('dataSaver');
    if (!saved || typeof saved !== 'object') {
      return;
    }
    const level = Math.min(4, Math.max(1, Math.round(Number(saved.level)) || 2));
    const features = this.getDataSaverLevelFeatures(level);
    Object.keys(features).forEach(key => {
      if (typeof saved.features?.[key] === 'boolean') {
        features[key] = saved.features[key];
      }
    });
    this.dataSaver = {
      on: saved.on === true,
      level,
      features
    };
  }
  saveDataSaver() {
    const { on, level, features } = this.dataSaver;
    clearTimeout(this._dataSaverSaveTimer);
    this._dataSaverSaveTimer = setTimeout(() => {
      this.saveSetting('dataSaver', {
        on,
        level,
        features: { ...features }
      }).catch(error => console.error('Error saving data saver:', error));
    }, 250);
  }
  dataSaverActive(key) {
    return this.dataSaver.on && this.dataSaver.features[key] === true;
  }
  initDataSaver() {
    const els = this.elements;
    if (els.dataSaverFeatures) {
      els.dataSaverFeatures.replaceChildren(...AdvancedMusicPlayer.DATA_SAVER_FEATURES.map(feature => this.buildSaverOption(feature, 'dataSaverKey')));
      els.dataSaverFeatures.addEventListener('change', event => {
        const key = event.target.dataset.dataSaverKey;
        if (key) {
          this.dataSaver.features[key] = event.target.checked;
          this.dataSaver.on = this.dataSaver.on || event.target.checked;
          this.applyDataSaver();
        }
      });
    }
    els.dataSaverToggle?.addEventListener('change', event => {
      this.dataSaver.on = event.target.checked;
      this.applyDataSaver();
      this.showNotification(this.dataSaver.on ? `Saving mobile data: ${this.getDataSaverLevelName()}` : 'Mobile data saving off', 'success');
    });
    els.dataSaverLevel?.addEventListener('input', event => {
      const level = Math.min(4, Math.max(1, Math.round(Number(event.target.value)) || 1));
      this.dataSaver.level = level;
      this.dataSaver.features = this.getDataSaverLevelFeatures(level);
      this.dataSaver.on = true;
      this.applyDataSaver();
    });
    els.cacheEverythingBtn?.addEventListener('click', () => this.cacheEverything());
    this.renderDataSaverControls();
    this.syncDataSaverWorker();
  }
  applyDataSaver() {
    this.renderDataSaverControls();
    this.syncDataSaverWorker();
    this.saveDataSaver();
    if (this.ytPlayerDeferred && !this.dataSaverActive('player')) {
      this.setupYouTubePlayer();
    }
    if (this.dataSaverActive('offline')) {
      this.stopStreaming();
    }
  }
  stopStreaming() {
    try {
      if (!this.isLocalPlayback && this.ytPlayerReady && this.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
        this.ytPlayer.pauseVideo();
        this.isPlaying = false;
        this.updatePlayerUI();
      }
      if (this.tempYtPlayerReady && this.tempYtPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
        this.tempYtPlayer.pauseVideo();
      }
    } catch (error) {
      console.warn('Could not pause YouTube:', error);
    }
  }
  showStreamingBlocked() {
    this.showNotification('Offline songs only is on, so YouTube songs don\'t play. Change it in Settings, Metered connection.', 'error');
  }
  syncDataSaverWorker() {
    navigator.serviceWorker?.ready.then(registration => registration.active?.postMessage({
      type: 'DATA_SAVER',
      thumbs: this.dataSaverActive('thumbs'),
      images: this.dataSaverActive('images'),
      updates: this.dataSaverActive('updates')
    })).catch(error => console.warn('Could not reach the service worker:', error));
  }
  getDataSaverLevelName() {
    const { level, features } = this.dataSaver;
    const preset = this.getDataSaverLevelFeatures(level);
    const custom = Object.keys(preset).some(key => preset[key] !== features[key]);
    return custom ? 'Custom' : AdvancedMusicPlayer.DATA_SAVER_LEVELS[level - 1];
  }
  renderDataSaverControls() {
    const els = this.elements;
    if (!els.dataSaverFeatures) {
      return;
    }
    const { on, level, features } = this.dataSaver;
    els.dataSaverToggle.checked = on;
    els.dataSaverLevel.value = level;
    els.dataSaverLevelValue.textContent = this.getDataSaverLevelName();
    els.dataSaverFeatures.querySelectorAll('.battery-option').forEach(row => {
      const input = row.querySelector('.battery-option__check');
      input.checked = features[input.dataset.dataSaverKey] === true;
      row.classList.toggle('is-idle', !on);
    });
  }
  async loadLeaveGuard() {
    this.confirmLeave = await this.getSetting('confirmLeave') !== false;
  }
  async loadOfflineFolder() {
    const saved = await this.getSetting('offlineFolder');
    if (!saved || typeof saved !== 'object') {
      return;
    }
    const options = saved.options || {};
    this.offlineFolder = {
      handle: typeof saved.handle?.values === 'function' ? saved.handle : null,
      auto: saved.auto !== false,
      options: {
        videoId: options.videoId !== false,
        title: options.title !== false,
        name: options.name !== false,
        replace: (options.replace ?? saved.replace) !== false
      }
    };
  }
  saveOfflineFolder() {
    const { handle, auto, options } = this.offlineFolder;
    return this.saveSetting('offlineFolder', {
      handle,
      auto,
      options: { ...options }
    }).catch(error => console.error('Error saving the music folder:', error));
  }
  initOfflineFolder() {
    const els = this.elements;
    if (!els.offlineLinkBtn) {
      return;
    }
    if (!window.showDirectoryPicker) {
      els.offlineLinkBtn.disabled = true;
      els.offlineCheckBtn.hidden = true;
      els.offlineForgetBtn.hidden = true;
      els.offlineLinkSummary.textContent = 'Linking a folder needs Chrome or Edge on a computer.';
      return;
    }
    els.offlineLinkBtn.addEventListener('click', () => this.openFolderLinker());
    els.offlineCheckBtn.addEventListener('click', () => this.checkOfflineFolder(true));
    els.offlineForgetBtn.addEventListener('click', () => this.forgetOfflineFolder());
    els.offlineAutoToggle.addEventListener('change', event => {
      this.offlineFolder.auto = event.target.checked;
      this.saveOfflineFolder();
    });
    window.addEventListener('focus', () => {
      if (this.offlineFolder.handle && this.offlineFolder.auto && Date.now() - (this.offlineCheckedAt || 0) > 3e5) {
        this.checkOfflineFolder(false);
      }
    });
    this.renderOfflineFolder();
    if (this.offlineFolder.handle && this.offlineFolder.auto) {
      setTimeout(() => this.checkOfflineFolder(false), 4e3);
    }
  }
  renderOfflineFolder() {
    const els = this.elements;
    if (!els.offlineFolderName) {
      return;
    }
    const { handle, auto } = this.offlineFolder;
    els.offlineFolderName.textContent = handle ? `Folder: ${handle.name}` : 'No folder linked yet.';
    els.offlineLinkLabel.textContent = handle ? 'Review folder links' : 'Link music folder';
    els.offlineCheckBtn.hidden = !handle;
    els.offlineForgetBtn.hidden = !handle;
    els.offlineAutoToggle.checked = auto;
    if (window.showDirectoryPicker && !this.offlineCheckRunning) {
      const linked = this.songLibrary.filter(song => song.localFileHandle).length;
      els.offlineLinkSummary.textContent = `${linked} of ${this.songLibrary.length} songs in your library have a file.`;
    }
  }
  forgetOfflineFolder() {
    const name = this.offlineFolder.handle?.name || 'the folder';
    this.offlineFolder.handle = null;
    this.saveOfflineFolder();
    this.renderOfflineFolder();
    this.showNotification(`Forgot ${name}. Songs keep the files they are linked to.`, 'success');
  }
  async offlineFolderAllowed(ask) {
    const handle = this.offlineFolder.handle;
    if (!handle) {
      return false;
    }
    try {
      let state = await handle.queryPermission({
        mode: 'read'
      });
      if (state !== 'granted' && ask) {
        state = await handle.requestPermission({
          mode: 'read'
        });
      }
      return state === 'granted';
    } catch (error) {
      return false;
    }
  }
  async checkOfflineFolder(manual) {
    if (this.offlineCheckRunning) {
      return;
    }
    const els = this.elements;
    if (!await this.offlineFolderAllowed(manual)) {
      if (manual) {
        els.offlineLinkSummary.textContent = `SweetEscape is not allowed to read ${this.offlineFolder.handle?.name || 'the folder'} right now. Press Review folder links to choose it again.`;
      }
      return;
    }
    this.offlineCheckRunning = true;
    this.offlineCheckedAt = Date.now();
    if (manual) {
      els.offlineLinkSummary.textContent = `Checking ${this.offlineFolder.handle.name} for new files…`;
    }
    let linked = 0;
    try {
      const files = await this.listOfflineFiles(this.offlineFolder.handle);
      const { links } = this.matchOfflineFiles(files, this.songLibrary.filter(song => !song.localFileHandle), {
        videoId: true,
        title: false,
        name: false
      });
      for (const { file, song } of links) {
        song.localFileHandle = file.handle;
        song.localFileName = file.name;
        await this.saveSingleSong(song);
        linked++;
      }
    } catch (error) {
      console.warn('Could not read the music folder:', error);
    }
    this.offlineCheckRunning = false;
    if (linked) {
      this.renderSongLibrary?.();
    }
    this.renderOfflineFolder();
    if (linked || manual) {
      this.showNotification(linked ? `Linked ${linked} new offline song${linked === 1 ? '' : 's'} from ${this.offlineFolder.handle.name}` : `No new files in ${this.offlineFolder.handle.name} whose name holds a song's video ID. Review folder links to pair the rest.`, linked ? 'success' : 'info');
    }
  }
  async listOfflineFiles(folder) {
    const files = [];
    const walk = async (dir, depth, prefix) => {
      for await (const entry of dir.values()) {
        if (files.length >= 2e4) {
          return;
        }
        if (entry.kind === 'directory') {
          if (depth < 6) {
            await walk(entry, depth + 1, prefix + entry.name + '/');
          }
        } else if (AdvancedMusicPlayer.AUDIO_FILE_PATTERN.test(entry.name)) {
          files.push({
            handle: entry,
            name: entry.name,
            path: prefix + entry.name
          });
        }
      }
    };
    await walk(folder, 0, '');
    return files;
  }
  offlineMatchKey(text) {
    const plain = String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    return plain ? this._searchFold(plain) : '';
  }
  matchOfflineFiles(files, songs, { videoId = true, title = true, name = true } = {}) {
    const byVideo = new Map();
    if (videoId) {
      songs.forEach(song => {
        if (song.videoId) {
          byVideo.set(song.videoId, [ ...byVideo.get(song.videoId) || [], song ]);
        }
      });
    }
    const stripBrackets = text => String(text || '').replace(/[([{【][^)\]}】]*[)\]}】]/g, ' ');
    const titled = title || name ? songs.map(song => {
      const texts = [ ...title ? [ song.youtubeTitle, stripBrackets(song.youtubeTitle) ] : [], ...name ? [ song.name, stripBrackets(song.name) ] : [] ];
      const keys = [ ...new Set(texts.map(text => this.offlineMatchKey(text))) ].filter(key => key.length >= 3);
      return {
        song,
        keys,
        author: this.offlineMatchKey(song.author)
      };
    }).filter(entry => entry.keys.length) : [];
    const candidates = [];
    const ambiguous = [];
    const unmatched = [];
    files.forEach(file => {
      const base = file.name.replace(/\.[^.]+$/, '');
      const ids = [ ...base.matchAll(/(?:^|[^A-Za-z0-9_-])([A-Za-z0-9_-]{11})(?=$|[^A-Za-z0-9_-])/g) ].map(match => match[1]).filter(id => byVideo.has(id));
      if (ids.length) {
        byVideo.get(ids[ids.length - 1]).forEach(song => candidates.push({
          file,
          song,
          score: 1e4,
          slack: 0
        }));
        return;
      }
      const fileKey = this.offlineMatchKey(base);
      const scored = [];
      titled.forEach(({ song, keys, author }) => {
        const withAuthor = author.length >= 2 && fileKey.includes(author);
        let best = null;
        keys.forEach((key, index) => {
          if (!fileKey.includes(key) || key.length < 5 && !withAuthor) {
            return;
          }
          const score = 100 + Math.min(key.length, 60) - index * 5 + (withAuthor ? 50 : 0);
          if (!best || score > best.score) {
            best = {
              file,
              song,
              score,
              slack: fileKey.length - key.length
            };
          }
        });
        if (best) {
          scored.push(best);
        }
      });
      if (!scored.length) {
        unmatched.push(file);
        return;
      }
      scored.sort((a, b) => b.score - a.score || a.slack - b.slack);
      if (scored[1] && scored[1].score === scored[0].score && scored[1].slack === scored[0].slack) {
        ambiguous.push(file);
        return;
      }
      candidates.push(...scored.slice(0, 3));
    });
    candidates.sort((a, b) => b.score - a.score || a.slack - b.slack);
    const links = [];
    const usedFiles = new Set();
    const usedSongs = new Set();
    candidates.forEach(candidate => {
      if (usedSongs.has(candidate.song.id) || candidate.score < 1e4 && usedFiles.has(candidate.file)) {
        return;
      }
      links.push(candidate);
      usedFiles.add(candidate.file);
      usedSongs.add(candidate.song.id);
    });
    files.forEach(file => {
      if (!usedFiles.has(file) && !ambiguous.includes(file) && !unmatched.includes(file)) {
        unmatched.push(file);
      }
    });
    return {
      links,
      unmatched,
      ambiguous
    };
  }
  async lookUpYouTubeTitles(songs, onProgress, stillWanted = () => true) {
    const queue = songs.filter(song => song.videoId && !song.youtubeTitle).slice(0, 400);
    const total = queue.length;
    const found = [];
    let done = 0;
    const next = async () => {
      while (queue.length && stillWanted()) {
        const song = queue.shift();
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6e3);
        try {
          const response = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(song.videoId)}&format=json`, {
            signal: controller.signal
          });
          const title = response.ok ? this.decodeHtmlEntities((await response.json()).title || '') : '';
          if (title) {
            song.youtubeTitle = title;
            found.push(song);
          }
        } catch (error) {} finally {
          clearTimeout(timer);
        }
        done++;
        onProgress?.(done, total);
      }
    };
    await Promise.all(Array.from({
      length: 6
    }, next));
    for (const song of found) {
      await this.saveSingleSong(song).catch(error => console.warn('Could not store a YouTube title:', error));
    }
  }
  async pickMusicFolder() {
    try {
      return await window.showDirectoryPicker({
        id: 'sweetescape-music',
        mode: 'read'
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        this.showNotification('Could not open that folder. Press the button again to choose it.', 'error');
      }
      return null;
    }
  }
  async openFolderLinker() {
    let folder = this.offlineFolder.handle;
    if (folder && !await this.offlineFolderAllowed(true)) {
      folder = null;
    }
    folder = folder || await this.pickMusicFolder();
    if (folder) {
      this.buildFolderLinker(folder);
    }
  }
  buildFolderLinker(folder) {
    this.folderLinker?.dialog.close();
    const dialog = UI.modal({
      title: 'Link music folder',
      size: 'xl',
      className: 'folder-linker',
      bodyClassName: 'folder-linker__body',
      onClose: () => {
        if (this.folderLinker?.dialog === dialog) {
          this.folderLinker.run++;
          this.folderLinker = null;
        }
      }
    });
    const st = {
      dialog,
      folder,
      files: [],
      pairs: new Map(),
      songFile: new Map(),
      picking: null,
      pickQuery: '',
      query: '',
      options: { ...this.offlineFolder.options },
      run: 0,
      busy: false,
      els: {}
    };
    this.folderLinker = st;
    const els = st.els;
    const text = (tag, className, value = '') => {
      const node = UI.el(tag, className);
      node.textContent = value;
      return node;
    };
    const top = UI.el('div', 'folder-linker__top');
    const where = UI.el('div', 'folder-linker__folder');
    els.folderName = text('div', 'folder-linker__folder-name');
    els.folderMeta = text('div', 'folder-linker__folder-meta');
    where.append(els.folderName, els.folderMeta);
    top.append(where, UI.button('Change folder', {
      variant: 'ghost',
      size: 'sm',
      onClick: async () => {
        const next = await this.pickMusicFolder();
        if (next && this.folderLinker === st) {
          st.folder = next;
          this.loadFolderLinkerFiles(false);
        }
      }
    }));
    const overview = UI.el('div', 'folder-linker__overview');
    els.headline = text('div', 'folder-linker__headline');
    els.progress = UI.el('div', 'folder-linker__progress');
    const track = UI.el('div', 'folder-linker__progress-bar');
    els.progressFill = UI.el('div', 'folder-linker__progress-fill');
    els.progressText = text('span', 'folder-linker__progress-text');
    track.append(els.progressFill);
    els.progress.append(track, els.progressText);
    overview.append(els.headline, els.progress);
    const tools = UI.el('div', 'folder-linker__tools');
    els.search = UI.el('input', 'ui-input folder-linker__search');
    els.search.type = 'search';
    els.search.placeholder = 'Search files and songs';
    els.search.addEventListener('input', this.debounce(() => {
      st.query = els.search.value;
      this.renderFolderLinkerLists();
    }, 120));
    tools.append(els.search, UI.button('Check for new files', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => this.loadFolderLinkerFiles(true)
    }));
    const lists = UI.el('div', 'folder-linker__lists ui-scroll');
    const section = title => {
      const box = UI.el('section', 'folder-linker__section');
      const head = UI.el('div', 'folder-linker__section-head');
      const heading = text('h3', 'folder-linker__section-title', title);
      const count = text('span', 'folder-linker__section-count');
      const actions = UI.el('div', 'folder-linker__section-actions');
      const list = UI.el('ul', 'folder-linker__list');
      head.append(heading, count, actions);
      box.append(head, list);
      return {
        box,
        count,
        actions,
        list
      };
    };
    const missing = section('Not matched');
    const matched = section('Matched');
    els.missingBox = missing.box;
    els.missingCount = missing.count;
    els.missingList = missing.list;
    els.matchedBox = matched.box;
    els.matchedCount = matched.count;
    els.matchedList = matched.list;
    matched.actions.append(UI.button('Tick all', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => this.setFolderLinkerTicks(true)
    }), UI.button('Untick all', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => this.setFolderLinkerTicks(false)
    }));
    lists.append(missing.box, matched.box);
    const advanced = UI.el('details', 'folder-linker__advanced');
    const summary = text('summary', '', 'Matching options');
    const options = UI.el('div', 'folder-linker__options');
    const option = (key, label) => {
      const wrap = UI.el('label', 'folder-linker__option');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = st.options[key];
      input.addEventListener('change', () => {
        st.options[key] = input.checked;
        this.offlineFolder.options = { ...st.options };
        this.saveOfflineFolder();
        this.runFolderMatching(true);
      });
      wrap.append(input, text('span', '', label));
      options.append(wrap);
    };
    options.append(text('span', 'folder-linker__options-label', 'Match files by'));
    option('videoId', 'the video ID in the file name');
    option('title', 'the YouTube title');
    option('name', 'the song name');
    const replace = UI.el('div', 'folder-linker__options');
    options.append(replace);
    replace.append(text('span', 'folder-linker__options-label', 'Songs that already have a file'));
    const replaceOption = UI.el('label', 'folder-linker__option');
    const replaceInput = document.createElement('input');
    replaceInput.type = 'checkbox';
    replaceInput.checked = st.options.replace;
    replaceInput.addEventListener('change', () => {
      st.options.replace = replaceInput.checked;
      this.offlineFolder.options = { ...st.options };
      this.saveOfflineFolder();
      this.runFolderMatching(true);
    });
    replaceOption.append(replaceInput, text('span', '', 'can get a file from this folder (repairs links that stopped working)'));
    replace.append(replaceOption);
    els.matchAgain = UI.button('Match again from scratch', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => this.runFolderMatching(true)
    });
    advanced.append(summary, options, els.matchAgain);
    lists.append(advanced);
    const onRowEvent = event => {
      const pick = event.target.closest('[data-pick]');
      if (pick) {
        const index = Number(pick.dataset.pick);
        st.picking = st.picking === index ? null : index;
        st.pickQuery = st.picking === null ? '' : this.cleanFileTitle(st.files[index].name);
        this.renderFolderLinkerLists();
        if (st.picking !== null) {
          lists.querySelector('.folder-linker__picker-input')?.focus();
        }
        return;
      }
      const choose = event.target.closest('[data-choose]');
      if (choose && st.picking !== null) {
        const song = this.songLibrary.find(entry => String(entry.id) === choose.dataset.choose);
        if (song) {
          this.pairFolderFile(st.picking, song, 'chosen by you');
          st.picking = null;
          st.pickQuery = '';
          this.renderFolderLinker();
        }
        return;
      }
      const tick = event.target.closest('[data-tick]');
      if (tick && event.type === 'change') {
        const pair = st.pairs.get(Number(tick.dataset.tick));
        if (pair) {
          pair.on = tick.checked;
          this.renderFolderLinker();
        }
      }
    };
    lists.addEventListener('click', onRowEvent);
    lists.addEventListener('change', onRowEvent);
    lists.addEventListener('input', this.debounce(event => {
      if (event.target.classList.contains('folder-linker__picker-input')) {
        st.pickQuery = event.target.value;
        this.renderFolderLinkerPicker();
      }
    }, 120));
    lists.addEventListener('keydown', event => {
      if (event.key === 'Escape' && st.picking !== null) {
        event.stopPropagation();
        st.picking = null;
        this.renderFolderLinkerLists();
      }
    });
    dialog.body.append(top, overview, tools, lists);
    els.footnote = text('span', 'folder-linker__summary');
    els.save = UI.button('Save links', {
      variant: 'primary',
      onClick: () => this.saveFolderLinks()
    });
    dialog.addFooter(els.footnote, UI.button('Cancel', {
      variant: 'ghost',
      onClick: () => dialog.close()
    }), els.save);
    dialog.open();
    this.loadFolderLinkerFiles(false);
  }
  cleanFileTitle(name) {
    return String(name || '').replace(/\.[^.]+$/, '').replace(/\[[A-Za-z0-9_-]{11}\]/g, ' ').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  setFolderLinkerTicks(on) {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    st.pairs.forEach(pair => {
      pair.on = on;
    });
    this.renderFolderLinker();
  }
  async loadFolderLinkerFiles(keepPairs) {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    st.run++;
    const kept = keepPairs ? new Map([ ...st.pairs ].map(([ index, pair ]) => [ st.files[index]?.path, pair ])) : new Map();
    const before = st.files.length;
    st.pairs.clear();
    st.songFile.clear();
    st.picking = null;
    st.els.folderName.textContent = st.folder.name;
    st.els.folderMeta.textContent = 'Reading the folder…';
    this.setFolderLinkerBusy(true);
    this.setFolderLinkerProgress(`Reading ${st.folder.name}…`, 0);
    let files;
    try {
      files = await this.listOfflineFiles(st.folder);
    } catch (error) {
      if (this.folderLinker === st) {
        st.files = [];
        this.setFolderLinkerBusy(false);
        st.els.folderMeta.textContent = 'Could not read this folder.';
        this.setFolderLinkerProgress(`Could not read ${st.folder.name} (${error.name}). Choose it again with Change folder.`, null);
        this.renderFolderLinker();
      }
      return;
    }
    if (this.folderLinker !== st) {
      return;
    }
    files.sort((a, b) => this._compareText(a.path, b.path));
    files.forEach((file, index) => {
      file.index = index;
      file.key = this.offlineMatchKey(file.path);
      const pair = kept.get(file.path);
      if (pair && !st.songFile.has(pair.song.id)) {
        this.pairFolderFile(index, pair.song, pair.how, pair.on);
      }
    });
    st.files = files;
    st.els.folderMeta.textContent = `${files.length} audio file${files.length === 1 ? '' : 's'}, folders inside it included`;
    if (keepPairs) {
      const added = Math.max(0, files.length - before);
      this.showNotification(added ? `Found ${added} new file${added === 1 ? '' : 's'} in ${st.folder.name}` : `No new files in ${st.folder.name}`, 'info');
    }
    this.renderFolderLinker();
    this.runFolderMatching(!keepPairs);
  }
  setFolderLinkerBusy(busy) {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    st.busy = busy;
    st.els.progress.classList.toggle('is-busy', busy);
    st.els.matchAgain.disabled = busy;
    this.renderFolderLinkerSummary();
  }
  setFolderLinkerProgress(text, fraction) {
    const els = this.folderLinker?.els;
    if (!els) {
      return;
    }
    els.progressText.textContent = text;
    if (fraction !== null) {
      els.progressFill.style.width = `${Math.round(Math.min(1, Math.max(0, fraction)) * 100)}%`;
    }
  }
  pairFolderFile(index, song, how, on = true) {
    const st = this.folderLinker;
    const previousFile = st.songFile.get(song.id);
    if (previousFile !== undefined) {
      st.pairs.delete(previousFile);
    }
    const previous = st.pairs.get(index);
    if (previous) {
      st.songFile.delete(previous.song.id);
    }
    st.pairs.set(index, {
      song,
      how,
      on
    });
    st.songFile.set(song.id, index);
  }
  unpairFolderFile(index) {
    const st = this.folderLinker;
    const pair = st.pairs.get(index);
    if (pair) {
      st.pairs.delete(index);
      st.songFile.delete(pair.song.id);
    }
  }
  async runFolderMatching(fresh) {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    if (!st.files.length) {
      this.setFolderLinkerBusy(false);
      this.setFolderLinkerProgress('', 0);
      this.renderFolderLinker();
      return;
    }
    const run = ++st.run;
    const alive = () => this.folderLinker === st && st.run === run;
    if (fresh) {
      [ ...st.pairs ].forEach(([ index, pair ]) => {
        if (pair.how !== 'chosen by you') {
          this.unpairFolderFile(index);
        }
      });
    }
    const refresh = () => st.picking === null ? this.renderFolderLinker() : this.renderFolderLinkerSummary();
    this.setFolderLinkerBusy(true);
    refresh();
    const freeFiles = () => st.files.filter(file => !st.pairs.has(file.index));
    const freeSongs = () => this.songLibrary.filter(song => !st.songFile.has(song.id) && (st.options.replace || !song.localFileHandle));
    const phases = [ [ 'videoId', 'video ID' ], [ 'title', 'YouTube title' ], [ 'name', 'song name' ] ].filter(([ key ]) => st.options[key]);
    for (const [ step, [ key, label ] ] of phases.entries()) {
      if (!freeFiles().length) {
        break;
      }
      const base = step / phases.length;
      const share = 1 / phases.length;
      if (key === 'title') {
        await this.lookUpYouTubeTitles(freeSongs(), (done, total) => {
          if (alive()) {
            this.setFolderLinkerProgress(`Looking up YouTube titles: ${done} of ${total}. You can save at any time.`, base + share * 0.5 * done / total);
          }
        }, alive);
        if (!alive()) {
          return;
        }
      }
      const { links } = this.matchOfflineFiles(freeFiles(), freeSongs(), {
        videoId: key === 'videoId',
        title: key === 'title',
        name: key === 'name'
      });
      for (let i = 0; i < links.length; i += 12) {
        if (!alive()) {
          return;
        }
        links.slice(i, i + 12).forEach(({ file, song }) => {
          if (!st.pairs.has(file.index) && !st.songFile.has(song.id)) {
            this.pairFolderFile(file.index, song, `by ${label}`);
          }
        });
        refresh();
        this.setFolderLinkerProgress(`Matching by ${label}…`, base + share * (0.5 + 0.5 * Math.min(i + 12, links.length) / links.length));
        await new Promise(resolve => setTimeout(resolve, 30));
      }
    }
    if (!alive()) {
      return;
    }
    this.setFolderLinkerBusy(false);
    this.setFolderLinkerProgress('', 1);
    refresh();
  }
  renderFolderLinker() {
    this.renderFolderLinkerLists();
    this.renderFolderLinkerSummary();
  }
  renderFolderLinkerSummary() {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    const { els } = st;
    const total = st.files.length;
    const matched = st.pairs.size;
    const ticked = [ ...st.pairs.values() ].filter(pair => pair.on).length;
    els.headline.textContent = !total ? st.busy ? '' : 'There are no audio files in this folder.' : st.busy ? `${matched} of ${total} files matched so far` : matched === total ? `All ${total} files matched to songs in your library` : `${matched} of ${total} files matched to songs in your library`;
    els.progress.hidden = !st.busy;
    els.footnote.textContent = ticked ? `${ticked} song${ticked === 1 ? '' : 's'} will play from ${ticked === 1 ? 'its file' : 'their files'} after saving.` : 'Tick the matches you want to keep.';
    els.save.disabled = !ticked || Boolean(st.saving);
    els.save.textContent = ticked ? `Save ${ticked} link${ticked === 1 ? '' : 's'}` : 'Save links';
  }
  renderFolderLinkerLists() {
    const st = this.folderLinker;
    if (!st) {
      return;
    }
    const { els } = st;
    const query = this.offlineMatchKey(st.query);
    const fits = file => {
      const pair = st.pairs.get(file.index);
      return !query || file.key.includes(query) || pair && [ pair.song.name, pair.song.author ].some(value => this.offlineMatchKey(value).includes(query));
    };
    const missing = st.files.filter(file => !st.pairs.has(file.index) && fits(file));
    const matched = st.files.filter(file => st.pairs.has(file.index) && fits(file));
    const unmatchedTotal = st.files.length - st.pairs.size;
    els.missingCount.textContent = String(unmatchedTotal);
    els.matchedCount.textContent = String(st.pairs.size);
    els.missingBox.hidden = !unmatchedTotal;
    els.matchedBox.hidden = !st.pairs.size;
    const cap = rows => rows.slice(0, 300);
    els.missingList.replaceChildren(...cap(missing).flatMap(file => this.buildFolderLinkerRow(file)));
    els.matchedList.replaceChildren(...cap(matched).flatMap(file => this.buildFolderLinkerRow(file)));
    [ [ els.missingList, missing ], [ els.matchedList, matched ] ].forEach(([ list, rows ]) => {
      if (rows.length > 300 || !rows.length && query) {
        const note = UI.el('li', 'folder-linker__note');
        note.textContent = rows.length ? `Showing 300 of ${rows.length}. Search to find the rest.` : 'Nothing here matches your search.';
        list.append(note);
      }
    });
    this.renderFolderLinkerPicker();
  }
  buildFolderLinkerRow(file) {
    const st = this.folderLinker;
    const pair = st.pairs.get(file.index);
    const row = UI.el('li', 'folder-linker__row');
    const main = UI.el('div', 'folder-linker__row-main');
    const name = UI.el('span', 'folder-linker__file');
    name.textContent = file.path;
    row.classList.toggle('is-off', Boolean(pair && !pair.on));
    row.classList.toggle('is-picking', st.picking === file.index);
    if (pair) {
      const tick = document.createElement('input');
      tick.type = 'checkbox';
      tick.className = 'folder-linker__tick';
      tick.checked = pair.on;
      tick.dataset.tick = file.index;
      tick.setAttribute('aria-label', `Link ${file.name} to ${pair.song.name}`);
      const song = UI.el('span', 'folder-linker__song');
      const how = UI.el('span', 'folder-linker__how');
      song.textContent = `→ ${pair.song.name}${pair.song.author ? ' · ' + pair.song.author : ''}`;
      how.textContent = pair.how;
      main.append(name, song, how);
      const label = UI.el('label', 'folder-linker__row-label');
      label.append(tick, main);
      row.append(label);
    } else {
      main.append(name);
      row.append(main);
    }
    const button = UI.button(st.picking === file.index ? 'Close' : pair ? 'Change' : 'Choose song', {
      variant: pair ? 'ghost' : '',
      size: 'sm',
      className: 'folder-linker__pick-btn'
    });
    button.dataset.pick = file.index;
    row.append(button);
    if (st.picking !== file.index) {
      return [ row ];
    }
    const picker = UI.el('li', 'folder-linker__picker');
    const input = UI.el('input', 'ui-input folder-linker__picker-input');
    input.type = 'search';
    input.value = st.pickQuery;
    input.placeholder = 'Search your library';
    input.setAttribute('aria-label', `Find the song for ${file.name}`);
    picker.append(input, UI.el('ul', 'folder-linker__results'));
    return [ row, picker ];
  }
  renderFolderLinkerPicker() {
    const st = this.folderLinker;
    const results = st?.dialog.body.querySelector('.folder-linker__results');
    if (!results) {
      return;
    }
    const tokens = String(st.pickQuery || '').split(/[^\p{L}\p{N}]+/u).filter(word => word.length >= 2);
    const words = tokens.filter(word => !/^\d+$/.test(word) || tokens.every(other => /^\d+$/.test(other))).map(word => this.offlineMatchKey(word)).filter(Boolean);
    const scored = this.songLibrary.map(song => {
      const hay = this.offlineMatchKey([ song.name, song.author, song.youtubeTitle ].filter(Boolean).join(' '));
      const hits = words.filter(word => hay.includes(word)).length;
      return {
        song,
        score: words.length ? hits / words.length + (song.localFileHandle || st.songFile.has(song.id) ? 0 : 0.01) : song.localFileHandle ? 0 : 1
      };
    }).filter(entry => entry.score > 0.02).sort((a, b) => b.score - a.score || this._compareText(a.song.name, b.song.name)).slice(0, 8);
    results.replaceChildren(...scored.map(({ song }) => {
      const item = UI.el('li', 'folder-linker__result');
      const label = UI.el('div', 'folder-linker__row-main');
      const name = UI.el('span', 'folder-linker__result-name');
      const sub = UI.el('span', 'folder-linker__how');
      const index = st.songFile.get(song.id);
      name.textContent = song.name;
      sub.textContent = [ song.author, index !== undefined ? `now matched to ${st.files[index]?.name}` : song.localFileHandle ? 'already has a file' : '' ].filter(Boolean).join(' · ');
      label.append(name, sub);
      const use = UI.button('Use', {
        variant: 'primary',
        size: 'sm'
      });
      use.dataset.choose = song.id;
      item.append(label, use);
      return item;
    }));
    if (!scored.length) {
      const empty = UI.el('li', 'folder-linker__note');
      empty.textContent = 'No song in your library fits. Try other words.';
      results.append(empty);
    }
  }
  async saveFolderLinks() {
    const st = this.folderLinker;
    const chosen = st ? [ ...st.pairs ].filter(([, pair ]) => pair.on) : [];
    if (!st || !chosen.length || st.saving) {
      return;
    }
    st.saving = true;
    st.run++;
    st.busy = false;
    st.els.save.disabled = true;
    st.els.save.textContent = 'Saving…';
    let saved = 0;
    const failed = [];
    for (const [ index, { song } ] of chosen) {
      const file = st.files[index];
      const target = this.songLibrary.find(entry => entry.id === song.id);
      if (!file || !target) {
        continue;
      }
      const previous = [ target.localFileHandle, target.localFileName ];
      target.localFileHandle = file.handle;
      target.localFileName = file.name;
      try {
        await this.saveSingleSong(target);
        saved++;
      } catch (error) {
        [ target.localFileHandle, target.localFileName ] = previous;
        failed.push(target.name);
        console.error('Could not save the link for', target.name, error);
      }
    }
    this.offlineFolder.handle = st.folder;
    await this.saveOfflineFolder();
    this.renderSongLibrary?.();
    this.renderOfflineFolder();
    if (failed.length) {
      st.saving = false;
      this.renderFolderLinkerSummary();
      st.els.progress.hidden = false;
      this.setFolderLinkerProgress(`Saved ${saved} link${saved === 1 ? '' : 's'}, but ${failed.length} could not be saved: ${failed.slice(0, 5).join(', ')}${failed.length > 5 ? '…' : ''}`, null);
      return;
    }
    st.dialog.close();
    this.showNotification(`Saved ${saved} link${saved === 1 ? '' : 's'}. ${saved === 1 ? 'That song plays' : 'Those songs play'} from ${st.folder.name} now.`, 'success');
  }
  async healOfflineLink(song) {
    if (!this.offlineFolder.handle || !await this.offlineFolderAllowed(true)) {
      return null;
    }
    try {
      const files = await this.listOfflineFiles(this.offlineFolder.handle);
      const name = String(song.localFileName || '').toLowerCase();
      const file = name && files.find(entry => entry.name.toLowerCase() === name) || this.matchOfflineFiles(files, [ song ]).links[0]?.file;
      if (!file) {
        return null;
      }
      const blob = await file.handle.getFile();
      song.localFileHandle = file.handle;
      song.localFileName = file.name;
      this.saveSongLibrary();
      return blob;
    } catch (error) {
      console.warn('Could not relink from the music folder:', error);
      return null;
    }
  }
  waitForFilePermission(song) {
    this.filePermissionSong = song;
    this.offlineSkips = 0;
    if (this.localAudio && !this.localAudio.paused) {
      this.localAudio.pause();
    }
    this.isPlaying = false;
    this.updatePlayerUI();
    this.showNotification(`Press play to open the offline file for ${song.name}. The browser asks again for each file after the page reloads.`, 'info');
  }
  skipStreamedSong() {
    const limit = this.currentPlaylist?.songs?.length || this.songLibrary.length;
    this.offlineSkips = (this.offlineSkips || 0) + 1;
    if (this.isAutoplayEnabled && this.offlineSkips < limit) {
      if (this.offlineSkips === 1) {
        this.showNotification('Skipping songs without an offline file (Offline songs only is on)', 'info');
      }
      setTimeout(() => this.playNextSong(), 0);
      return;
    }
    this.offlineSkips = 0;
    this.isPlaying = false;
    this.updatePlayerUI();
    this.showStreamingBlocked();
  }
  async cacheEverything() {
    const els = this.elements;
    const worker = navigator.serviceWorker?.controller;
    if (!worker) {
      els.cacheEverythingStatus.textContent = 'Saving needs the offline helper, which starts after the page has loaded once. Reload the page and try again.';
      return;
    }
    const ids = [ ...new Set([ ...this.songLibrary, ...this.playlists.flatMap(playlist => playlist.songs || []) ].map(song => song.videoId).filter(Boolean)) ];
    els.cacheEverythingBtn.disabled = true;
    els.cacheEverythingStatus.textContent = 'Saving the app and its icons…';
    await new Promise(resolve => {
      const channel = new MessageChannel();
      const timer = setTimeout(resolve, 6e4);
      channel.port1.onmessage = () => {
        clearTimeout(timer);
        resolve();
      };
      worker.postMessage({
        type: 'CACHE_APP'
      }, [ channel.port2 ]);
    });
    const queue = ids.slice();
    let done = 0;
    let failed = 0;
    const saveNext = async () => {
      while (queue.length) {
        const id = queue.shift();
        try {
          const response = await fetch(`https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg?se-save=1`, {
            mode: 'cors',
            credentials: 'omit'
          });
          if (!response.ok) {
            failed++;
          }
        } catch {
          failed++;
        }
        done++;
        els.cacheEverythingStatus.textContent = `Saving artwork: ${done} of ${ids.length}`;
      }
    };
    await Promise.all(Array.from({
      length: 6
    }, saveNext));
    await this.requestPersistentStorage(true);
    const estimate = await navigator.storage?.estimate?.().catch(() => null);
    const used = estimate?.usage ? ` SweetEscape now keeps ${(estimate.usage / 1048576).toFixed(1)} MB on this device.` : '';
    const missed = failed ? ` ${failed} could not be reached.` : '';
    els.cacheEverythingStatus.textContent = `Saved the app and artwork for ${ids.length - failed} songs.${missed}${used}`;
    els.cacheEverythingBtn.disabled = false;
  }
  restartMiniplayerTimer() {
    if (!this.miniplayerWindow) {
      return;
    }
    clearInterval(this._miniplayerInterval);
    this._miniplayerInterval = setInterval(() => this.updateMiniplayerUI(), this.batteryActive('updates') ? 1500 : 500);
  }
  toggleMiniplayer() {
    if (this.miniplayerWindow) {
      this.closeMiniplayer();
    } else {
      this.openMiniplayer();
    }
  }
  async openMiniplayer() {
    if (this.miniplayerWindow) {
      return;
    }
    if (!('documentPictureInPicture' in window)) {
      this.showNotification('Miniplayer requires Chrome or Edge.', 'error');
      return;
    }
    try {
      const pipWindow = await documentPictureInPicture.requestWindow({
        width: 320,
        height: 96
      });
      this.miniplayerWindow = pipWindow;
      this.buildMiniplayerDOM(pipWindow);
      this.updateMiniplayerUI();
      this.restartMiniplayerTimer();
      pipWindow.addEventListener('pagehide', () => this.handleMiniplayerClosed(), {
        once: true
      });
      this.showNotification('Miniplayer on', 'success');
    } catch (err) {
      console.warn('Failed to open miniplayer:', err);
      this.showNotification('Could not open miniplayer.', 'error');
    }
  }
  closeMiniplayer() {
    if (!this.miniplayerWindow) {
      return;
    }
    this.miniplayerWindow.close();
  }
  handleMiniplayerClosed() {
    if (!this.miniplayerWindow) {
      return;
    }
    this.miniplayerWindow = null;
    this._miniplayerEls = null;
    if (this._miniplayerInterval) {
      clearInterval(this._miniplayerInterval);
      this._miniplayerInterval = null;
    }
    this.showNotification('Miniplayer off', 'success');
  }
  buildMiniplayerDOM(pipWindow) {
    const doc = pipWindow.document;
    const root = document.documentElement;
    const cs = getComputedStyle(root);
    const varNames = [ '--bg-primary-base', '--bg-secondary-base', '--border-color-base', '--bg-primary', '--bg-secondary', '--text-primary', '--text-secondary', '--accent-color', '--hover-color', '--border-color', '--button-text-color', '--glass-blur', '--glass-sat', '--glass-sheen', '--glass-edge', '--glass-shade' ];
    const varsCss = varNames.map(name => `${name}:${cs.getPropertyValue(name).trim()}`).filter(pair => !pair.endsWith(':')).join(';');
    doc.documentElement.setAttribute('style', varsCss);
    doc.documentElement.setAttribute('data-theme', root.getAttribute('data-theme') || 'dark');
    doc.documentElement.setAttribute('data-surface', root.getAttribute('data-surface') || 'solid');
    const iconLink = doc.createElement('link');
    iconLink.rel = 'stylesheet';
    iconLink.href = '/all.min.css';
    doc.head.appendChild(iconLink);
    const style = doc.createElement('style');
    style.textContent = `
	        * { margin:0; padding:0; box-sizing:border-box; }
	        html { width:100%; height:100%; background:var(--bg-primary-base); }
	        html[data-surface="glass"] { background-image: radial-gradient(420px 300px at 8% -20%, color-mix(in srgb, var(--accent-color) 46%, transparent), transparent 62%), radial-gradient(380px 280px at 104% 4%, color-mix(in srgb, var(--hover-color) 32%, transparent), transparent 58%); }
	        body { width:100%; height:100%; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color:var(--text-primary); overflow:hidden; display:flex; align-items:stretch; justify-content:center; background:none; }
	        .mp-body { display:flex; align-items:center; gap:10px; height:100%; width:100%; padding:10px 12px; background:var(--bg-secondary); }
	        html[data-surface="glass"] .mp-body { background-color:color-mix(in srgb, var(--bg-secondary-base) 62%, transparent); background-image:linear-gradient(to bottom, var(--glass-sheen), transparent 46%); backdrop-filter:blur(var(--glass-blur)) saturate(var(--glass-sat)); -webkit-backdrop-filter:blur(var(--glass-blur)) saturate(var(--glass-sat)); box-shadow:inset 0 1px 0 var(--glass-sheen); }
	        .mp-thumb { width:52px; height:52px; border-radius:6px; object-fit:cover; flex-shrink:0; background:var(--bg-primary); border:1px solid var(--border-color); }
	        .mp-info { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; gap:2px; }
	        .mp-name { font-size:13px; font-weight:600; line-height:1.3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
	        .mp-artist { font-size:11px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
	        .mp-controls { display:flex; align-items:center; gap:4px; flex-shrink:0; }
	        .mp-btn { border:1px solid transparent; background:transparent; color:var(--text-secondary); cursor:pointer; width:30px; height:30px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:13px; transition:background-color .15s, color .15s; }
	        .mp-btn:hover { background:var(--bg-primary); color:var(--text-primary); }
	        .mp-play { width:34px; height:34px; background:var(--accent-color); border-color:var(--accent-color); color:var(--button-text-color); font-size:14px; }
	        .mp-play:hover { background:var(--hover-color); border-color:var(--hover-color); color:var(--button-text-color); }
	        html[data-surface="glass"] .mp-btn { backdrop-filter:blur(8px) saturate(var(--glass-sat)); -webkit-backdrop-filter:blur(8px) saturate(var(--glass-sat)); }
	        html[data-surface="glass"] .mp-play { background-color:color-mix(in srgb, var(--accent-color) 82%, transparent); border-color:color-mix(in srgb, var(--accent-color) 92%, transparent); box-shadow:inset 0 1px 0 var(--glass-sheen); }
	        @media (prefers-reduced-motion: reduce) { .mp-btn { transition:none; } }
	    `;
    doc.head.appendChild(style);
    const body = doc.createElement('div');
    body.className = 'mp-body';
    body.innerHTML = `
	        <img class="mp-thumb" id="mpThumb" alt="">
	        <div class="mp-info">
	            <div class="mp-name" id="mpName">No Song Playing</div>
	            <div class="mp-artist" id="mpArtist"></div>
	        </div>
	        <div class="mp-controls">
	            <button class="mp-btn" id="mpPrev" title="Previous" aria-label="Previous"><i class="fas fa-step-backward"></i></button>
	            <button class="mp-btn mp-play" id="mpPlayPause" title="Play/Pause" aria-label="Play/Pause"><i class="fas fa-play" id="mpPlayPauseIcon"></i></button>
	            <button class="mp-btn" id="mpNext" title="Next" aria-label="Next"><i class="fas fa-step-forward"></i></button>
	        </div>
	    `;
    doc.body.appendChild(body);
    doc.getElementById('mpPrev').addEventListener('click', () => this.playPreviousSong());
    doc.getElementById('mpPlayPause').addEventListener('click', () => this.togglePlayPause());
    doc.getElementById('mpNext').addEventListener('click', () => this.playNextSong());
    this._miniplayerEls = {
      thumb: doc.getElementById('mpThumb'),
      name: doc.getElementById('mpName'),
      artist: doc.getElementById('mpArtist'),
      playPauseIcon: doc.getElementById('mpPlayPauseIcon'),
      last: {
        thumb: '',
        name: '',
        artist: '',
        isPlaying: null
      }
    };
  }
  updateMiniplayerUI() {
    const els = this._miniplayerEls;
    if (!els) {
      return;
    }
    const last = els.last;
    const thumb = document.getElementById('currentSongThumbnail');
    const name = document.getElementById('currentSongName');
    const author = document.getElementById('currentSongAuthor');
    const thumbSrc = thumb && thumb.src || '';
    const nameText = name?.textContent || 'No Song Playing';
    const artistText = author?.textContent || '';
    const isPlaying = this.isLocalPlayback && this.localAudio ? !this.localAudio.paused : this.isPlaying;
    if (thumbSrc && thumbSrc !== last.thumb) {
      last.thumb = thumbSrc;
      els.thumb.src = thumbSrc;
    }
    if (nameText !== last.name) {
      last.name = nameText;
      els.name.textContent = nameText;
    }
    if (artistText !== last.artist) {
      last.artist = artistText;
      els.artist.textContent = artistText;
    }
    if (isPlaying !== last.isPlaying) {
      last.isPlaying = isPlaying;
      els.playPauseIcon.className = `fas ${isPlaying ? 'fa-pause' : 'fa-play'}`;
    }
  }
  initSupabaseForFindSongs() {
    if (this.supabase) {
      return Promise.resolve(this.supabase);
    }
    if (!this.supabaseReadyPromise) {
      this.supabaseReadyPromise = loadScriptOnce('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js').then(() => {
        const supabaseUrl = 'https://cwhxanbpymkngzpbsshh.supabase.co';
        const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3aHhhbmJweW1rbmd6cGJzc2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4NTQzMTksImV4cCI6MjA2OTQzMDMxOX0.6K3eM1XoWaPmyMHsLYgw0mAnSxYjME4clflL4PxQalQ';
        this.supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
        return this.supabase;
      }).catch(error => {
        this.supabaseReadyPromise = null;
        throw error;
      });
    }
    return this.supabaseReadyPromise;
  }
  initGlobalLibraryDebouncedSearch() {
    this.globalLibrarySearchDebounceTimer = null;
    this.globalLibrarySearchAbortController = null;
    this.globalLibraryCurrentArtistContext = null;
    const bar = document.getElementById('globalLibraryDebouncedSearchBar');
    if (!bar) {
      return;
    }
    bar.addEventListener('input', e => this.handleGlobalLibraryDebouncedSearchInput(e));
    bar.addEventListener('focus', () => {
      if (bar.value.trim().length >= 2) {
        document.getElementById('globalLibrarySearchSuggestionsDropdown')?.classList.add('visible');
      }
    });
    this.globalLibraryOutsideClick = e => {
      const dropdown = document.getElementById('globalLibrarySearchSuggestionsDropdown');
      if (!dropdown) {
        return;
      }
      if (!dropdown.contains(e.target) && e.target !== bar) {
        this.closeGlobalLibrarySearchSuggestionsDropdown();
      }
    };
    document.addEventListener('click', this.globalLibraryOutsideClick);
    const warmUp = () => this.initSupabaseForFindSongs().catch(() => {});
    this.elements.findSongsBtn?.addEventListener('pointerenter', warmUp, {
      once: true
    });
    this.elements.findSongsBtn?.addEventListener('focus', warmUp, {
      once: true
    });
  }
  handleGlobalLibraryDebouncedSearchInput(event) {
    const query = event.target.value.trim();
    clearTimeout(this.globalLibrarySearchDebounceTimer);
    if (query.length < 2) {
      this.closeGlobalLibrarySearchSuggestionsDropdown();
      return;
    }
    this.renderGlobalLibrarySearchSuggestionsDropdownLoading();
    this.globalLibrarySearchDebounceTimer = setTimeout(() => {
      this.executeGlobalLibraryCatalogSearch(query);
    }, 350);
  }
  async executeGlobalLibraryCatalogSearch(query) {
    if (this.globalLibrarySearchAbortController) {
      this.globalLibrarySearchAbortController.abort();
    }
    this.globalLibrarySearchAbortController = new AbortController();
    const signal = this.globalLibrarySearchAbortController.signal;
    try {
      const [deezerResult, playlistResults] = await Promise.all([ this.apiFetch(`/api/deezer?type=search&query=${encodeURIComponent(query)}&limit=8`, {
        signal: signal
      }).then(r => r.json()).catch(() => null), this.searchPremadePlaylistsSupabase(query).catch(() => []) ]);
      if (signal.aborted) {
        return;
      }
      const tracks = deezerResult && deezerResult.data && deezerResult.data.data || [];
      const seenArtistIds = new Set();
      const artists = [];
      tracks.forEach(t => {
        if (t.artist && !seenArtistIds.has(t.artist.id)) {
          seenArtistIds.add(t.artist.id);
          artists.push(t.artist);
        }
      });
      this.renderGlobalLibrarySearchSuggestionsDropdown({
        tracks: tracks.slice(0, 6),
        artists: artists.slice(0, 4),
        playlists: playlistResults
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Global library search failed:', error);
        this.renderGlobalLibrarySearchSuggestionsDropdownError();
      }
    }
  }
  async searchPremadePlaylistsSupabase(query) {
    await this.initSupabaseForFindSongs();
    const {data: data, error: error} = await this.supabase.from('premade_playlists').select('id, name').ilike('name', `%${query}%`).limit(3);
    if (error) {
      throw error;
    }
    return data || [];
  }
  renderGlobalLibrarySearchSuggestionsDropdownLoading() {
    const dropdown = document.getElementById('globalLibrarySearchSuggestionsDropdown');
    if (!dropdown) {
      return;
    }
    dropdown.classList.add('visible');
    dropdown.innerHTML = '<div class="global-library-suggestions-loading">Searching…</div>';
  }
  renderGlobalLibrarySearchSuggestionsDropdownError() {
    const dropdown = document.getElementById('globalLibrarySearchSuggestionsDropdown');
    if (!dropdown) {
      return;
    }
    dropdown.innerHTML = '<div class="global-library-suggestions-loading">Search unavailable — try again</div>';
  }
  renderGlobalLibrarySearchSuggestionsDropdown({tracks: tracks, artists: artists, playlists: playlists}) {
    const dropdown = document.getElementById('globalLibrarySearchSuggestionsDropdown');
    if (!dropdown) {
      return;
    }
    if (tracks.length === 0 && artists.length === 0 && playlists.length === 0) {
      dropdown.innerHTML = '<div class="global-library-suggestions-loading">No results found</div>';
      dropdown.classList.add('visible');
      return;
    }
    let html = '';
    if (artists.length > 0) {
      html += `<div class="global-library-suggestions-section-label">Artists</div>`;
      html += artists.map(a => `\n\t            <div class="global-library-suggestion-artist-card" data-artist-id="${this.escapeHtml(a.id)}" data-artist-name="${this.escapeHtml(a.name)}">\n\t                <img src="${this.escapeHtml(a.picture_medium || a.picture)}" alt="" class="global-library-suggestion-artist-thumb" loading="lazy">\n\t                <div class="global-library-suggestion-artist-name">${this.escapeHtml(a.name)}</div>\n\t            </div>\n\t        `).join('');
    }
    if (tracks.length > 0) {
      html += `<div class="global-library-suggestions-section-label">Songs</div>`;
      html += tracks.map(t => `\n\t            <div class="global-library-suggestion-track-card"\n\t                 data-song-name="${this.escapeHtml(t.title)}"\n\t                 data-artist-name="${this.escapeHtml(t.artist.name)}"\n\t                 data-album-cover="${this.escapeHtml(t.album?.cover_medium)}"\n\t                 data-deezer-track-id="${this.escapeHtml(t.id)}">\n\t                <img src="${this.escapeHtml(t.album?.cover_medium)}" alt="" class="global-library-suggestion-track-thumb" loading="lazy">\n\t                <div class="global-library-suggestion-track-meta">\n\t                    <div class="global-library-suggestion-track-title">${this.escapeHtml(t.title)}</div>\n\t                    <div class="global-library-suggestion-track-artist">${this.escapeHtml(t.artist.name)}</div>\n\t                </div>\n\t            </div>\n\t        `).join('');
    }
    if (playlists.length > 0) {
      html += `<div class="global-library-suggestions-section-label">Playlists</div>`;
      html += playlists.map(p => `\n\t            <div class="global-library-suggestion-playlist-card" data-playlist-id="${this.escapeHtml(p.id)}" data-playlist-name="${this.escapeHtml(p.name)}">\n\t                <div class="global-library-suggestion-playlist-icon">🎶</div>\n\t                <div class="global-library-suggestion-track-title">${this.escapeHtml(p.name)}</div>\n\t            </div>\n\t        `).join('');
    }
    dropdown.innerHTML = html;
    dropdown.classList.add('visible');
    dropdown.querySelectorAll('.global-library-suggestion-artist-card').forEach(el => {
      el.addEventListener('click', () => this.handleGlobalLibraryArtistCardClick({
        id: el.dataset.artistId,
        name: el.dataset.artistName
      }));
    });
    dropdown.querySelectorAll('.global-library-suggestion-track-card').forEach(el => {
      el.addEventListener('click', () => this.handleGlobalLibrarySongCardClick({
        name: el.dataset.songName,
        artist: el.dataset.artistName,
        albumCover: el.dataset.albumCover,
        deezerTrackId: el.dataset.deezerTrackId,
        sourceContext: 'root'
      }));
    });
    dropdown.querySelectorAll('.global-library-suggestion-playlist-card').forEach(el => {
      el.addEventListener('click', () => this.addPremadePlaylistToLocalLibrary(el.dataset.playlistId, el.dataset.playlistName));
    });
  }
  closeGlobalLibrarySearchSuggestionsDropdown() {
    const dropdown = document.getElementById('globalLibrarySearchSuggestionsDropdown');
    if (dropdown) {
      dropdown.classList.remove('visible');
      dropdown.innerHTML = '';
    }
  }
  async handleGlobalLibraryArtistCardClick(artist) {
    this.closeGlobalLibrarySearchSuggestionsDropdown();
    this.globalLibraryCurrentArtistContext = {
      id: artist.id,
      name: artist.name,
      index: 0,
      songs: []
    };
    await this.renderGlobalLibraryArtistSongsGrid();
  }
  async renderGlobalLibraryArtistSongsGrid(appendMode = false) {
    const ctx = this.globalLibraryCurrentArtistContext;
    if (!ctx) {
      return;
    }
    const container = document.getElementById('globalLibraryArtistSongsGrid');
    if (!container) {
      return;
    }
    container.classList.add('visible');
    if (!appendMode) {
      container.innerHTML = `\n\t            <div class="global-library-artist-grid-header">\n\t                <button id="globalLibraryArtistGridBackBtn" class="global-library-artist-grid-back-btn">← Back</button>\n\t                <h3>${this.escapeHtml(ctx.name)}</h3>\n\t            </div>\n\t            <div id="globalLibraryArtistGridSongsList" class="global-library-artist-grid-songs-list"></div>\n\t            <button id="globalLibraryArtistGridLoadMoreBtn" class="global-library-artist-grid-load-more-btn" style="display:none;">Load more</button>\n\t        `;
      document.getElementById('globalLibraryArtistGridBackBtn').addEventListener('click', () => this.closeGlobalLibraryArtistSongsGrid());
      document.getElementById('globalLibraryArtistGridLoadMoreBtn').addEventListener('click', () => this.loadMoreGlobalLibraryArtistSongs());
    }
    const listEl = document.getElementById('globalLibraryArtistGridSongsList');
    listEl.insertAdjacentHTML('beforeend', '<div class="global-library-suggestions-loading" id="globalLibraryArtistGridSpinner">Loading songs…</div>');
    try {
      const res = await this.apiFetch(`/api/deezer?type=artist_top&artistId=${encodeURIComponent(ctx.id)}&index=${ctx.index}&limit=25`);
      const result = await res.json();
      document.getElementById('globalLibraryArtistGridSpinner')?.remove();
      const tracks = result.data && result.data.data || [];
      ctx.songs.push(...tracks);
      listEl.insertAdjacentHTML('beforeend', tracks.map(t => `\n\t            <div class="global-library-artist-grid-song-row"\n\t                 data-song-name="${this.escapeHtml(t.title)}"\n\t                 data-artist-name="${this.escapeHtml(ctx.name)}"\n\t                 data-album-cover="${this.escapeHtml(t.album?.cover_medium)}">\n\t                <img src="${this.escapeHtml(t.album?.cover_medium)}" alt="" class="global-library-artist-grid-song-thumb" loading="lazy">\n\t                <div class="global-library-artist-grid-song-title">${this.escapeHtml(t.title)}</div>\n\t            </div>\n\t        `).join(''));
      listEl.querySelectorAll('.global-library-artist-grid-song-row:not([data-bound])').forEach(el => {
        el.setAttribute('data-bound', 'true');
        el.addEventListener('click', () => this.handleGlobalLibrarySongCardClick({
          name: el.dataset.songName,
          artist: el.dataset.artistName,
          albumCover: el.dataset.albumCover,
          sourceContext: 'artist'
        }));
      });
      const loadMoreBtn = document.getElementById('globalLibraryArtistGridLoadMoreBtn');
      loadMoreBtn.style.display = tracks.length === 25 && ctx.index + 25 < 50 ? 'block' : 'none';
    } catch (error) {
      document.getElementById('globalLibraryArtistGridSpinner')?.remove();
      listEl.insertAdjacentHTML('beforeend', '<div class="global-library-suggestions-loading">Couldn\'t load songs — try again</div>');
      console.error('Artist songs fetch failed:', error);
    }
  }
  loadMoreGlobalLibraryArtistSongs() {
    if (!this.globalLibraryCurrentArtistContext) {
      return;
    }
    this.globalLibraryCurrentArtistContext.index += 25;
    this.renderGlobalLibraryArtistSongsGrid(true);
  }
  closeGlobalLibraryArtistSongsGrid() {
    this.globalLibraryCurrentArtistContext = null;
    const container = document.getElementById('globalLibraryArtistSongsGrid');
    if (container) {
      container.classList.remove('visible');
      container.innerHTML = '';
    }
  }
  async handleGlobalLibrarySongCardClick(song) {
    this.closeGlobalLibrarySearchSuggestionsDropdown();
    this.renderGlobalLibrarySongDetailCardLoading(song);
    try {
      const resolved = await this.resolveGlobalLibrarySongYouTubeId(song.name, song.artist);
      this.renderGlobalLibrarySongDetailCard(resolved, song.albumCover);
    } catch (error) {
      console.error('Song resolution failed:', error);
      this.renderGlobalLibrarySongDetailCardError();
    }
  }
  renderGlobalLibrarySongDetailCardLoading(song) {
    const card = document.getElementById('globalLibrarySongDetailCard');
    if (!card) {
      return;
    }
    card.classList.add('visible');
    card.innerHTML = `\n\t        <button id="globalLibrarySongDetailCloseBtn" class="global-library-song-detail-close-btn">×</button>\n\t        <div class="global-library-song-detail-loading">\n\t            <img src="${this.escapeHtml(song.albumCover)}" alt="" class="global-library-song-detail-thumb-placeholder">\n\t            <div>Finding "${this.escapeHtml(song.name)}"…</div>\n\t        </div>\n\t    `;
    document.getElementById('globalLibrarySongDetailCloseBtn').addEventListener('click', () => this.closeGlobalLibrarySongDetailCard());
  }
  renderGlobalLibrarySongDetailCardError() {
    const card = document.getElementById('globalLibrarySongDetailCard');
    if (!card) {
      return;
    }
    card.innerHTML = `\n\t        <button id="globalLibrarySongDetailCloseBtn" class="global-library-song-detail-close-btn">×</button>\n\t        <div class="global-library-song-detail-loading">Couldn't find a match — try another search</div>\n\t    `;
    document.getElementById('globalLibrarySongDetailCloseBtn').addEventListener('click', () => this.closeGlobalLibrarySongDetailCard());
  }
  renderGlobalLibrarySongDetailCard(songRow) {
    const card = document.getElementById('globalLibrarySongDetailCard');
    if (!card) {
      return;
    }
    const thumbUrl = `https://i.ytimg.com/vi/${songRow.yt_id}/hqdefault.jpg`;
    const viewsText = songRow.view_count ? `${Number(songRow.view_count).toLocaleString()} views` : 'View count unavailable';
    const dateText = songRow.published_at ? new Date(songRow.published_at).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) : 'Date unavailable';
    card.innerHTML = `\n\t        <button id="globalLibrarySongDetailCloseBtn" class="global-library-song-detail-close-btn">×</button>\n\t        <img src="${this.escapeHtml(thumbUrl)}" alt="" class="global-library-song-detail-thumb">\n\t        <div class="global-library-song-detail-info">\n\t            <div class="global-library-song-detail-title">${this.escapeHtml(songRow.name)}</div>\n\t            <div class="global-library-song-detail-artist">${this.escapeHtml(songRow.artist)}</div>\n\t            <div class="global-library-song-detail-meta">${this.escapeHtml(viewsText)} · ${this.escapeHtml(dateText)}</div>\n\t        </div>\n\t        <div class="global-library-song-detail-actions">\n\t\t\t    <button id="globalLibrarySongDetailListenBtn" class="listen-temp-song-btn" title="Preview this song">▶ Listen</button>\n\t\t\t    <button id="globalLibrarySongDetailAddBtn" class="global-library-song-detail-add-btn">+ Add to local library</button>\n\t\t\t</div>\n\t    `;
    document.getElementById('globalLibrarySongDetailCloseBtn').addEventListener('click', () => this.closeGlobalLibrarySongDetailCard());
    document.getElementById('globalLibrarySongDetailAddBtn').addEventListener('click', () => this.populateAddSongToLibraryModalFromGlobalLibrary(songRow));
    document.getElementById('globalLibrarySongDetailListenBtn').addEventListener('click', () => this.samplePlayTemporarySong(`https://www.youtube.com/watch?v=${songRow.yt_id}`, songRow));
  }
  closeGlobalLibrarySongDetailCard() {
    const card = document.getElementById('globalLibrarySongDetailCard');
    if (card) {
      card.classList.remove('visible');
      card.innerHTML = '';
    }
  }
  normalizeGlobalLibrarySearchKey(name, artist) {
    return `${name.trim().toLowerCase()}::${(artist || '').trim().toLowerCase()}`;
  }
  async resolveGlobalLibrarySongYouTubeId(songName, artistName) {
    await this.initSupabaseForFindSongs();
    const searchKey = this.normalizeGlobalLibrarySearchKey(songName, artistName);
    const cached = await this.checkGlobalSongCacheSupabase(searchKey).catch(error => {
      console.warn('Global song cache lookup failed:', error);
      return null;
    });
    if (cached) {
      return cached;
    }
    const resolvedFromYouTube = await this.fetchGlobalLibrarySongFromYouTube(songName, artistName);
    const row = {
      search_key: searchKey,
      name: songName,
      artist: artistName,
      yt_id: resolvedFromYouTube.yt_id,
      view_count: resolvedFromYouTube.view_count,
      published_at: resolvedFromYouTube.published_at
    };
    return this.insertGlobalSongCacheSupabase(row).catch(error => {
      console.warn('Global song cache write failed:', error);
      return row;
    });
  }
  async checkGlobalSongCacheSupabase(searchKey) {
    await this.initSupabaseForFindSongs();
    const {data: data, error: error} = await this.supabase.from('global_song_cache').select('*').eq('search_key', searchKey).maybeSingle();
    if (error) {
      throw error;
    }
    return data || null;
  }
  async insertGlobalSongCacheSupabase(payload) {
    await this.initSupabaseForFindSongs();
    const {data: data, error: error} = await this.supabase.from('global_song_cache').upsert([ payload ], {
      onConflict: 'search_key',
      ignoreDuplicates: false
    }).select('*').single();
    if (error) {
      throw error;
    }
    return data;
  }
  async fetchGlobalLibrarySongFromYouTube(songName, artistName) {
    const topicQuery = `${songName} ${artistName} "topic"`;
    let items = await this.runGlobalLibraryYouTubeSearch(topicQuery);
    if (items.length === 0) {
      const plainQuery = `${songName} ${artistName}`;
      items = await this.runGlobalLibraryYouTubeSearch(plainQuery);
    }
    if (items.length === 0) {
      throw new Error('No YouTube match found for this song');
    }
    const item = items[0];
    return {
      yt_id: item.id.videoId,
      view_count: item.statistics ? parseInt(item.statistics.viewCount, 10) : null,
      published_at: item.snippet?.publishedAt ? item.snippet.publishedAt.slice(0, 10) : null
    };
  }
  async runGlobalLibraryYouTubeSearch(query) {
    const MAX_RETRIES = 5;
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      const keyIndex = this.youtubeKeyIndexFor(query, attempt);
      try {
        const url = `/api/youtube?query=${encodeURIComponent(query)}&maxResults=1&type=combined&keyIndex=${keyIndex}`;
        const response = await this.apiFetch(url);
        const result = await response.json();
        if (result.status !== 200) {
          if (result.status === 403) {
            this.exhaustedYouTubeKeys.add(keyIndex);
            console.warn(`API key index ${keyIndex} quota exceeded, retrying with a different key`);
            continue;
          }
          throw new Error(`YouTube API error: ${result.status}`);
        }
        return result.data.items || [];
      } catch (error) {
        console.error(`Global library YouTube search attempt ${attempt + 1} failed:`, error);
      }
    }
    throw new Error('Unable to resolve song after multiple attempts');
  }
  getRandomYouTubeApiKey() {
    return Math.floor(Math.random() * this.YOUTUBE_API_KEYS_COUNT);
  }
  youtubeKeyIndexFor(query, attempt) {
    const count = this.YOUTUBE_API_KEYS_COUNT;
    const open = [];
    for (let i = 0; i < count; i++) {
      if (!this.exhaustedYouTubeKeys.has(i)) {
        open.push(i);
      }
    }
    if (!open.length) {
      return this.getRandomYouTubeApiKey();
    }
    if (attempt > 0) {
      return open[Math.floor(Math.random() * open.length)];
    }
    let hash = 0;
    for (let i = 0; i < query.length; i++) {
      hash = hash * 31 + query.charCodeAt(i) | 0;
    }
    let index = Math.abs(hash) % count;
    while (this.exhaustedYouTubeKeys.has(index)) {
      index = (index + 1) % count;
    }
    return index;
  }
  populateAddSongToLibraryModalFromGlobalLibrary(songRow, onClose) {
    this.elements.songNameInput.value = songRow.name;
    this.elements.songAuthorInput.value = songRow.artist;
    this.elements.songUrlInput.value = `https://www.youtube.com/watch?v=${songRow.yt_id}`;
    this.onLibraryModalCloseCallback = () => {
      this.returnToGlobalLibraryPreviousView();
      if (onClose) {
        onClose();
      }
    };
    this.closeGlobalLibrarySongDetailCard();
    this.openLibraryModal();
  }
  returnToGlobalLibraryPreviousView() {
    if (this.globalLibraryCurrentArtistContext) {
      document.getElementById('globalLibraryArtistSongsGrid')?.classList.add('visible');
    }
  }
  async addPremadePlaylistToLocalLibrary(playlistId, playlistName) {
    try {
      await this.initSupabaseForFindSongs();
      const {data: data, error: error} = await this.supabase.from('premade_playlist_songs').select(`position, global_song_cache(name, artist, yt_id)`).eq('playlist_id', playlistId).order('position', {
        ascending: true
      });
      if (error) {
        throw error;
      }
      const importText = data.map(row => `${row.global_song_cache.name},https://www.youtube.com/watch?v=${row.global_song_cache.yt_id},${row.global_song_cache.artist || ''}`).join('\n');
      const playlistImportText = `${playlistName}{\n${importText}\n}`;
      this.importLibrary(playlistImportText);
      this.closeGlobalLibrarySearchSuggestionsDropdown();
    } catch (error) {
      console.error('Error adding premade playlist to library:', error);
      alert('Error adding playlist to library');
    }
  }
  async openFindSongs() {
    if (!document.documentElement.classList.contains('global-library-open')) {
      this.globalLibraryScrollY = window.scrollY;
      document.documentElement.classList.add('global-library-open');
    }
    this.elements.findSongsDiv.style.display = 'flex';
    this.watchGlobalLibraryInset(true);
    this.renderMixLab();
    document.getElementById('globalLibraryDebouncedSearchBar')?.focus();
    await this.loadRecommendations();
  }
  closeFindSongs() {
    this.elements.findSongsDiv.style.display = 'none';
    this.watchGlobalLibraryInset(false);
    if (document.documentElement.classList.contains('global-library-open')) {
      document.documentElement.classList.remove('global-library-open');
      window.scrollTo(0, this.globalLibraryScrollY || 0);
    }
    document.getElementById('globalLibraryDebouncedSearchBar').value = '';
    this.closeGlobalLibrarySearchSuggestionsDropdown();
    this.closeGlobalLibrarySongDetailCard();
    this.closeGlobalLibraryArtistSongsGrid();
    this.closeMixLabSuggestions();
  }
  getControlBarInset() {
    const bar = document.querySelector('.now-playing');
    return !bar || document.body.classList.contains('control-bar-hidden') ? 0 : bar.offsetHeight;
  }
  watchGlobalLibraryInset(active) {
    if (this.globalLibraryInsetObservers) {
      this.globalLibraryInsetObservers.forEach(observer => observer.disconnect());
      this.globalLibraryInsetObservers = null;
    }
    if (!active) {
      return;
    }
    const sync = () => this.elements.findSongsDiv.style.setProperty('--global-library-inset', this.getControlBarInset() + 'px');
    const bar = document.querySelector('.now-playing');
    const resize = new ResizeObserver(sync);
    const classes = new MutationObserver(sync);
    if (bar) {
      resize.observe(bar);
    }
    classes.observe(document.body, {
      attributes: true,
      attributeFilter: [ 'class' ]
    });
    this.globalLibraryInsetObservers = [ resize, classes ];
    sync();
  }
  initMixLab() {
    const root = document.getElementById('mixLab');
    if (!root) {
      return;
    }
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem('mixLabSeeds') || '[]');
    } catch (error) {
      saved = [];
    }
    this.mixLab = {
      input: document.getElementById('mixLabInput'),
      suggest: document.getElementById('mixLabSuggest'),
      pickedEl: document.getElementById('mixLabPicked'),
      seedsEl: document.getElementById('mixLabSeeds'),
      startersEl: document.getElementById('mixLabStarters'),
      countEl: document.getElementById('mixLabCount'),
      makeBtn: document.getElementById('mixLabMakeBtn'),
      resultsEl: document.getElementById('mixLabResults'),
      savedSeeds: Array.isArray(saved) ? saved : [],
      seeds: [],
      basis: [],
      sources: new Map(),
      playlistTracks: new Map(),
      resolved: new Map(),
      shown: new Set(),
      dismissed: new Set(),
      results: [],
      notes: [],
      suggestions: [],
      activeSuggestion: -1,
      rows: new Map(),
      view: null,
      buildController: null,
      importing: null,
      importedToken: -1,
      status: 'idle',
      token: 0,
      playlist: null
    };
    const lab = this.mixLab;
    lab.input.addEventListener('input', () => this.renderMixLabSuggestions());
    lab.input.addEventListener('focus', () => this.renderMixLabSuggestions());
    lab.input.addEventListener('click', () => {
      if (lab.suggest.hidden) {
        this.renderMixLabSuggestions();
      }
    });
    lab.input.addEventListener('keydown', event => this.handleMixLabInputKeydown(event));
    lab.input.addEventListener('blur', () => this.closeMixLabSuggestions());
    lab.suggest.addEventListener('mousedown', event => event.preventDefault());
    root.addEventListener('click', event => this.handleMixLabClick(event));
  }
  cleanupMixLab() {
    const lab = this.mixLab;
    if (!lab) {
      return;
    }
    lab.buildController?.abort();
    lab.token += 1;
    lab.sources.clear();
    lab.playlistTracks.clear();
    lab.resolved.clear();
    lab.rows.clear();
  }
  renderMixLab() {
    const lab = this.mixLab;
    if (!lab) {
      return;
    }
    if (lab.savedSeeds) {
      lab.seeds = lab.savedSeeds.map(saved => {
        if (saved && (saved.kind === 'mood' || saved.kind === 'vibe') && saved.text) {
          return this.mixLabMoodSeed(saved.text);
        }
        const song = saved && saved.kind === 'song' && this.songLibrary.find(item => item.id === saved.songId);
        return song ? this.mixLabSongSeed(song) : null;
      }).filter(Boolean).slice(0, AdvancedMusicPlayer.MIX_LAB_MAX_SEEDS);
      lab.savedSeeds = null;
    }
    lab.seeds = lab.seeds.filter(seed => seed.kind === 'mood' || this.songLibrary.some(song => song.id === seed.songId));
    this.renderMixLabSeeds();
    this.syncMixLabLibraryState();
    this.syncMixLabPlayback();
  }
  mixLabSongSeed(song) {
    return {
      id: `song:${song.id}`,
      kind: 'song',
      songId: song.id,
      name: song.name,
      author: this.stripYouTubeTopicSuffix(song.author || ''),
      thumb: song.thumbnailUrl || (song.videoId ? `https://i.ytimg.com/vi/${song.videoId}/default.jpg` : '')
    };
  }
  mixLabMoodSeed(text) {
    const clean = String(text).trim().replace(/\s+/g, ' ').slice(0, 60);
    return {
      id: `mood:${clean.toLowerCase()}`,
      kind: 'mood',
      text: clean
    };
  }
  mixLabSeedLabel(seed) {
    return seed.kind === 'mood' ? seed.text : seed.name;
  }
  mixLabSeedThumbHtml(seed, className) {
    if (seed.kind === 'song' && seed.thumb) {
      return `<img class="${className}" src="${this.escapeHtml(seed.thumb)}" alt="" loading="lazy" decoding="async">`;
    }
    return `<span class="${className}"><i class="fas ${seed.kind === 'mood' ? 'fa-tag' : 'fa-music'}"></i></span>`;
  }
  saveMixLabSeeds() {
    try {
      localStorage.setItem('mixLabSeeds', JSON.stringify(this.mixLab.seeds.map(seed => seed.kind === 'song' ? {
        kind: 'song',
        songId: seed.songId
      } : {
        kind: 'mood',
        text: seed.text
      })));
    } catch (error) {
      console.warn('Could not save Mix Lab picks:', error);
    }
  }
  addMixLabSeed(seed) {
    const lab = this.mixLab;
    if (lab.seeds.some(existing => existing.id === seed.id)) {
      return false;
    }
    if (lab.seeds.length >= AdvancedMusicPlayer.MIX_LAB_MAX_SEEDS) {
      this.showNotification(`Mix Lab takes up to ${AdvancedMusicPlayer.MIX_LAB_MAX_SEEDS} picks. Remove one to add another.`, 'error');
      return false;
    }
    lab.seeds.push(seed);
    this.saveMixLabSeeds();
    this.renderMixLabSeeds();
    return true;
  }
  removeMixLabSeed(seedId) {
    const lab = this.mixLab;
    lab.seeds = lab.seeds.filter(seed => seed.id !== seedId);
    this.saveMixLabSeeds();
    this.renderMixLabSeeds();
  }
  toggleMixLabMood(text) {
    const seed = this.mixLabMoodSeed(text);
    if (this.mixLab.seeds.some(existing => existing.id === seed.id)) {
      this.removeMixLabSeed(seed.id);
    } else {
      this.addMixLabSeed(seed);
    }
  }
  addMixLabStarter(kind) {
    const lab = this.mixLab;
    const picked = new Set(lab.seeds.map(seed => seed.songId));
    let pool;
    if (kind === 'favorites') {
      pool = this._shuffleArray(this.songLibrary.filter(song => song.favorite));
    } else if (kind === 'recent') {
      pool = this.recentlyPlayedSongs.map(item => this.songLibrary.find(song => song.id === item.id));
    } else {
      pool = this._shuffleArray(this.songLibrary.slice());
    }
    const room = Math.min(3, AdvancedMusicPlayer.MIX_LAB_MAX_SEEDS - lab.seeds.length);
    const songs = [ ...new Set(pool.filter(song => song && !picked.has(song.id))) ].slice(0, room);
    if (!songs.length) {
      this.showNotification('Those songs are already in your picks', 'error');
      return;
    }
    songs.forEach(song => lab.seeds.push(this.mixLabSongSeed(song)));
    this.saveMixLabSeeds();
    this.renderMixLabSeeds();
  }
  renderMixLabSeeds() {
    const lab = this.mixLab;
    const max = AdvancedMusicPlayer.MIX_LAB_MAX_SEEDS;
    const full = lab.seeds.length >= max;
    lab.seedsEl.innerHTML = lab.seeds.map(seed => {
      const label = this.escapeHtml(this.mixLabSeedLabel(seed));
      const tip = this.escapeHtml(seed.kind === 'song' && seed.author ? `${seed.name} · ${seed.author}` : this.mixLabSeedLabel(seed));
      return `<span class="mix-lab-seed" title="${tip}">${seed.kind === 'song' ? this.mixLabSeedThumbHtml(seed, 'mix-lab-seed__thumb') : ''}<span class="mix-lab-seed__label">${label}</span><button type="button" class="mix-lab-seed__remove" data-mix-remove="${this.escapeHtml(seed.id)}" aria-label="Remove ${label}" title="Remove"><i class="fas fa-xmark"></i></button></span>`;
    }).join('');
    lab.pickedEl.hidden = !lab.seeds.length;
    lab.countEl.textContent = `${lab.seeds.length} of ${max}`;
    const moods = new Set(lab.seeds.filter(seed => seed.kind === 'mood').map(seed => seed.id));
    const starters = [];
    if (this.songLibrary.some(song => song.favorite)) {
      starters.push([ 'favorites', 'fa-heart', 'Favourites' ]);
    }
    if (this.recentlyPlayedSongs.length) {
      starters.push([ 'recent', 'fa-clock-rotate-left', 'Recently played' ]);
    }
    if (this.songLibrary.length) {
      starters.push([ 'random', 'fa-shuffle', 'Random' ]);
    }
    const library = starters.map(([kind, icon, label]) => `<button type="button" class="mix-lab__starter" data-mix-starter="${kind}"${full ? ' disabled' : ''}><i class="fas ${icon}"></i>${label}</button>`).join('');
    const moodChips = AdvancedMusicPlayer.MIX_LAB_MOODS.map(mood => {
      const active = moods.has(this.mixLabMoodSeed(mood).id);
      return `<button type="button" class="mix-lab__starter" data-mix-mood="${this.escapeHtml(mood)}" aria-pressed="${active}"${full && !active ? ' disabled' : ''}>${this.escapeHtml(mood)}</button>`;
    }).join('');
    lab.startersEl.innerHTML = `<span class="mix-lab__starters-label">Try</span>${library}${library ? '<span class="mix-lab__starters-sep" aria-hidden="true"></span>' : ''}${moodChips}`;
    const loading = lab.status === 'loading';
    lab.makeBtn.disabled = !lab.seeds.length || loading;
    lab.makeBtn.innerHTML = loading ? '<i class="fas fa-circle-notch fa-spin"></i> Creating' : 'Create mix';
  }
  renderMixLabSuggestions() {
    const lab = this.mixLab;
    const text = lab.input.value.trim();
    const picked = new Set(lab.seeds.map(seed => seed.id));
    let songs;
    if (text) {
      const folded = this._searchFold(text);
      songs = folded ? this.songLibrary.filter(song => this._searchFold(song.name).includes(folded) || this._searchFold(song.author || '').includes(folded)).slice(0, 6) : [];
    } else {
      const recent = this.recentlyPlayedSongs.map(item => this.songLibrary.find(song => song.id === item.id));
      songs = [ ...new Set([ ...recent, ...this.songLibrary.filter(song => song.favorite) ].filter(Boolean)) ].slice(0, 6);
      if (!songs.length) {
        songs = this.songLibrary.slice(-6).reverse();
      }
    }
    lab.suggestions = songs.map(song => this.mixLabSongSeed(song));
    if (text.length >= 2) {
      lab.suggestions.push(this.mixLabMoodSeed(text));
    }
    lab.activeSuggestion = lab.suggestions.findIndex(seed => !picked.has(seed.id));
    let html = '';
    if (songs.length) {
      html += `<div class="mix-lab__suggest-label">${text ? 'Your library' : 'Recently played and favourites'}</div>`;
      html += lab.suggestions.slice(0, songs.length).map((seed, index) => this.mixLabOptionHtml(seed, index, picked.has(seed.id))).join('');
    } else if (text && this.songLibrary.length) {
      html += '<div class="mix-lab__suggest-hint">No songs in your library match that</div>';
    }
    if (text.length >= 2) {
      html += '<div class="mix-lab__suggest-label">Mood, genre or artist</div>';
      html += this.mixLabOptionHtml(lab.suggestions[songs.length], songs.length, picked.has(lab.suggestions[songs.length].id));
    } else {
      html += '<div class="mix-lab__suggest-hint">Or type a mood, genre or artist and press Enter</div>';
    }
    lab.suggest.innerHTML = html;
    lab.suggest.hidden = false;
    lab.input.setAttribute('aria-expanded', 'true');
    this.syncMixLabActiveSuggestion();
  }
  mixLabOptionHtml(seed, index, added) {
    const mood = seed.kind === 'mood';
    const name = this.escapeHtml(mood ? seed.text : seed.name);
    const sub = mood ? 'Find songs like this' : this.escapeHtml(seed.author || 'Unknown artist');
    return `<button type="button" class="mix-lab__option" role="option" id="mixLabOption${index}" data-mix-option="${index}" aria-selected="false"${added ? ' disabled' : ''}>${this.mixLabSeedThumbHtml(seed, 'mix-lab__option-thumb')}<span class="mix-lab__option-text"><span class="mix-lab__option-name">${name}</span><span class="mix-lab__option-sub">${sub}</span></span><i class="fas ${added ? 'fa-check' : 'fa-plus'} mix-lab__option-icon"></i></button>`;
  }
  syncMixLabActiveSuggestion() {
    const lab = this.mixLab;
    const options = lab.suggest.querySelectorAll('.mix-lab__option');
    options.forEach((option, index) => option.setAttribute('aria-selected', String(index === lab.activeSuggestion)));
    const active = options[lab.activeSuggestion];
    if (active) {
      active.scrollIntoView({
        block: 'nearest'
      });
      lab.input.setAttribute('aria-activedescendant', active.id);
    } else {
      lab.input.removeAttribute('aria-activedescendant');
    }
  }
  moveMixLabSuggestion(step) {
    const lab = this.mixLab;
    const options = [ ...lab.suggest.querySelectorAll('.mix-lab__option') ];
    if (!options.some(option => !option.disabled)) {
      return;
    }
    let index = lab.activeSuggestion < 0 ? step > 0 ? -1 : 0 : lab.activeSuggestion;
    do {
      index = (index + step + options.length) % options.length;
    } while (options[index].disabled);
    lab.activeSuggestion = index;
    this.syncMixLabActiveSuggestion();
  }
  closeMixLabSuggestions() {
    const lab = this.mixLab;
    if (!lab || lab.suggest.hidden) {
      return;
    }
    lab.suggest.hidden = true;
    lab.suggest.innerHTML = '';
    lab.suggestions = [];
    lab.activeSuggestion = -1;
    lab.input.setAttribute('aria-expanded', 'false');
    lab.input.removeAttribute('aria-activedescendant');
  }
  pickMixLabSuggestion(index) {
    const lab = this.mixLab;
    const seed = lab.suggestions[index];
    if (seed && this.addMixLabSeed(seed)) {
      lab.input.value = '';
    }
    this.closeMixLabSuggestions();
  }
  handleMixLabInputKeydown(event) {
    const lab = this.mixLab;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (lab.suggest.hidden) {
        this.renderMixLabSuggestions();
      } else {
        this.moveMixLabSuggestion(event.key === 'ArrowDown' ? 1 : -1);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const text = lab.input.value.trim();
      if (!lab.suggest.hidden && lab.activeSuggestion >= 0) {
        this.pickMixLabSuggestion(lab.activeSuggestion);
      } else if (text.length >= 2 && this.addMixLabSeed(this.mixLabMoodSeed(text))) {
        lab.input.value = '';
        this.closeMixLabSuggestions();
      }
    } else if (event.key === 'Escape' && !lab.suggest.hidden) {
      event.preventDefault();
      event.stopPropagation();
      this.closeMixLabSuggestions();
    } else if (event.key === 'Backspace' && !lab.input.value && lab.seeds.length) {
      this.removeMixLabSeed(lab.seeds[lab.seeds.length - 1].id);
    }
  }
  handleMixLabClick(event) {
    const target = event.target.closest('[data-mix-option], [data-mix-remove], [data-mix-starter], [data-mix-mood], [data-mix-action], .mix-lab-row[data-mix-key]');
    if (!target || target.disabled) {
      return;
    }
    const {mixOption: mixOption, mixRemove: mixRemove, mixStarter: mixStarter, mixMood: mixMood, mixAction: mixAction} = target.dataset;
    const key = target.closest('.mix-lab-row')?.dataset.mixKey;
    if (mixOption !== undefined) {
      this.pickMixLabSuggestion(Number(mixOption));
    } else if (mixRemove) {
      this.removeMixLabSeed(mixRemove);
    } else if (mixStarter) {
      this.addMixLabStarter(mixStarter);
    } else if (mixMood) {
      this.toggleMixLabMood(mixMood);
    } else if (mixAction === 'make') {
      this.buildMixLab(false);
    } else if (mixAction === 'refresh') {
      this.buildMixLab(true);
    } else if (mixAction === 'play') {
      this.toggleMixLabPlayback();
    } else if (mixAction === 'shuffle') {
      this.playMixLab(null, true);
    } else if (mixAction === 'next') {
      this.playNextSong();
    } else if (mixAction === 'import') {
      this.importMixLabPlaylist();
    } else if (mixAction === 'share') {
      this.openShareLink('mix');
    } else if (mixAction === 'add') {
      this.addMixLabTrackToLibrary(key);
    } else if (mixAction === 'hide') {
      this.hideMixLabTrack(key);
    } else if (key) {
      this.playMixLabTrack(key);
    }
  }
  mixLabKey(text) {
    return String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[([{【].*?[)\]}】]/g, ' ').replace(/\s(?:feat|ft|featuring)\b.*$/, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  cleanMixLabTitle(name) {
    return String(name || '').split('|')[0].replace(/[([{【].*?[)\]}】]/g, ' ').replace(/\b(?:official|music video|lyric video|lyrics?|audio|video|visualizer|mv|hd|hq|4k)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  }
  mixLabArtistMatches(name, key) {
    const other = this.mixLabKey(name);
    return Boolean(other && key) && (other === key || other.includes(key) || key.includes(other));
  }
  async fetchMixLabDeezer(params, signal) {
    const response = await this.apiFetch(`/api/deezer?${new URLSearchParams(params)}`, {
      signal: signal
    });
    const result = await response.json().catch(() => null);
    const deezerError = result && result.data && result.data.error;
    if (deezerError) {
      if (deezerError.code === 800) {
        return [];
      }
      throw new Error(deezerError.message || 'Music catalog request failed');
    }
    if (!response.ok || !result) {
      throw new Error(`Music catalog request failed: ${response.status}`);
    }
    return Array.isArray(result.data && result.data.data) ? result.data.data : [];
  }
  async findMixLabSource(seed, signal) {
    if (seed.kind === 'song') {
      const artist = this.stripYouTubeTopicSuffix(seed.author || '').trim();
      const artistKey = this.mixLabKey(artist);
      const tracks = await this.fetchMixLabDeezer({
        type: 'search',
        query: `${this.cleanMixLabTitle(seed.name)} ${artist}`.trim(),
        limit: 10
      }, signal);
      const match = artistKey ? tracks.find(track => this.mixLabArtistMatches(track.artist && track.artist.name, artistKey)) : tracks[0];
      let artistId = match && match.artist && match.artist.id;
      if (!artistId && artist) {
        const artists = await this.fetchMixLabDeezer({
          type: 'search_artist',
          query: artist,
          limit: 1
        }, signal);
        artistId = artists[0] && artists[0].id;
      }
      return {
        artistId: artistId || tracks[0] && tracks[0].artist && tracks[0].artist.id || null,
        playlistIds: []
      };
    }
    const like = seed.text.match(/^(?:(?:songs?|music|tracks?|artists?|stuff)\s+)?(?:like|similar to|sounds? like|inspired by|in the style of)\s+(.+)$/i);
    if (like) {
      const artists = await this.fetchMixLabDeezer({
        type: 'search_artist',
        query: like[1],
        limit: 1
      }, signal);
      if (artists[0]) {
        return {
          artistId: artists[0].id,
          playlistIds: []
        };
      }
    }
    const [artists, playlists] = await Promise.all([ this.fetchMixLabDeezer({
      type: 'search_artist',
      query: seed.text,
      limit: 1
    }, signal), this.fetchMixLabDeezer({
      type: 'search_playlist',
      query: seed.text,
      limit: 10
    }, signal) ]);
    if (artists[0] && artists[0].nb_fan >= 25000 && this.mixLabKey(artists[0].name) === this.mixLabKey(seed.text)) {
      return {
        artistId: artists[0].id,
        playlistIds: []
      };
    }
    const usable = playlists.filter(playlist => playlist.nb_tracks >= 12);
    const curated = usable.filter(playlist => /deezer/i.test(playlist.user && playlist.user.name || ''));
    const ordered = [ ...curated, ...usable.filter(playlist => !curated.includes(playlist)) ];
    if (!ordered.length && artists[0]) {
      return {
        artistId: artists[0].id,
        playlistIds: []
      };
    }
    return {
      artistId: null,
      playlistIds: ordered.slice(0, 2).map(playlist => playlist.id)
    };
  }
  async fetchMixLabSeedTracks(seed, signal) {
    const lab = this.mixLab;
    if (!lab.sources.has(seed.id)) {
      lab.sources.set(seed.id, await this.findMixLabSource(seed, signal));
    }
    const source = lab.sources.get(seed.id);
    if (source.artistId) {
      return this.fetchMixLabDeezer({
        type: 'artist_radio',
        artistId: source.artistId,
        limit: 50
      }, signal);
    }
    const lists = await Promise.all(source.playlistIds.map(async playlistId => {
      if (!lab.playlistTracks.has(playlistId)) {
        lab.playlistTracks.set(playlistId, await this.fetchMixLabDeezer({
          type: 'playlist_tracks',
          playlistId: playlistId,
          limit: 80
        }, signal));
      }
      return this._shuffleArray(lab.playlistTracks.get(playlistId).slice());
    }));
    const merged = [];
    const longest = Math.max(0, ...lists.map(list => list.length));
    for (let i = 0; i < longest; i++) {
      lists.forEach(list => {
        if (list[i]) {
          merged.push(list[i]);
        }
      });
    }
    return merged;
  }
  fetchMixLabOutcomes(seeds, signal) {
    return Promise.all(seeds.map(seed => this.fetchMixLabSeedTracks(seed, signal).then(tracks => ({
      seed: seed,
      tracks: tracks
    })).catch(error => {
      if (error.name !== 'AbortError') {
        console.warn('Mix Lab could not use a pick:', seed, error);
      }
      return {
        seed: seed,
        tracks: [],
        failed: true
      };
    })));
  }
  getMixLabLibraryIndex() {
    return this.songLibrary.map(song => ({
      title: this.mixLabKey(song.name),
      artist: this.mixLabKey(this.stripYouTubeTopicSuffix(song.author || ''))
    }));
  }
  isMixLabTrackInLibrary(library, title, artist) {
    return library.some(entry => {
      if (!entry.title || entry.title !== title && !(title.length > 3 && entry.title.includes(title))) {
        return false;
      }
      if (!entry.artist) {
        return entry.title === title || entry.title.includes(artist);
      }
      return entry.artist.includes(artist) || artist.includes(entry.artist);
    });
  }
  rankMixLabTracks(outcomes, exclude) {
    const lab = this.mixLab;
    const library = this.getMixLabLibraryIndex();
    const pool = new Map();
    outcomes.forEach(({tracks: tracks}, seedIndex) => {
      tracks.forEach((track, position) => {
        if (!track || !track.title || !track.artist || !track.artist.name || track.readable === false) {
          return;
        }
        const title = this.decodeHtmlEntities(track.title);
        const artist = this.decodeHtmlEntities(track.artist.name);
        const titleKey = this.mixLabKey(title);
        const artistKey = this.mixLabKey(artist);
        const key = `${titleKey}|${artistKey}`;
        if (!titleKey || exclude.has(key) || lab.dismissed.has(key) || /\b(?:sped up|speed up|slowed|reverb|nightcore|8d audio|karaoke)\b/i.test(title)) {
          return;
        }
        let entry = pool.get(key);
        if (!entry) {
          if (this.isMixLabTrackInLibrary(library, titleKey, artistKey)) {
            return;
          }
          const cover = track.album && (track.album.cover_medium || track.album.cover) || '';
          entry = {
            key: key,
            artistKey: artistKey,
            title: title,
            artist: artist,
            cover: cover,
            thumb: cover.replace(/\/\d+x\d+-/, '/120x120-'),
            coverBig: track.album && (track.album.cover_big || track.album.cover_medium) || '',
            duration: Number(track.duration) || 0,
            seeds: [],
            score: Math.random() * 0.6 + Math.min(track.rank || 0, 1e6) / 4e6
          };
          pool.set(key, entry);
        }
        if (!entry.seeds.includes(seedIndex)) {
          entry.seeds.push(seedIndex);
          entry.score += 2.5 - position / Math.max(tracks.length, 1);
        }
      });
    });
    const ranked = [ ...pool.values() ].sort((a, b) => b.score - a.score);
    const queues = outcomes.map((outcome, seedIndex) => ranked.filter(entry => entry.seeds.includes(seedIndex)));
    const picks = [];
    const taken = new Set();
    const perArtist = new Map();
    let progressed = true;
    while (picks.length < AdvancedMusicPlayer.MIX_LAB_PAGE_SIZE && progressed) {
      progressed = false;
      queues.forEach(queue => {
        while (queue.length && picks.length < AdvancedMusicPlayer.MIX_LAB_PAGE_SIZE) {
          const entry = queue.shift();
          const count = perArtist.get(entry.artistKey) || 0;
          if (taken.has(entry.key) || count >= 2) {
            continue;
          }
          taken.add(entry.key);
          perArtist.set(entry.artistKey, count + 1);
          picks.push({
            key: entry.key,
            searchKey: this.normalizeGlobalLibrarySearchKey(entry.title, entry.artist),
            title: entry.title,
            artist: entry.artist,
            cover: entry.cover,
            thumb: entry.thumb,
            coverBig: entry.coverBig,
            duration: entry.duration,
            because: entry.seeds.map(index => outcomes[index].seed),
            busy: null,
            inLibrary: false
          });
          progressed = true;
          break;
        }
      });
    }
    return picks;
  }
  async buildMixLab(fresh) {
    const lab = this.mixLab;
    const seeds = fresh ? lab.basis.slice() : lab.seeds.slice();
    if (!seeds.length) {
      return;
    }
    const token = ++lab.token;
    lab.buildController?.abort();
    lab.buildController = new AbortController();
    const signal = lab.buildController.signal;
    if (!fresh) {
      lab.shown = new Set();
    }
    lab.status = 'loading';
    this.closeMixLabSuggestions();
    this.renderMixLabSeeds();
    this.renderMixLabResults();
    this.revealMixLabResults();
    const outcomes = await this.fetchMixLabOutcomes(seeds, signal);
    if (token !== lab.token) {
      return;
    }
    let picks = this.rankMixLabTracks(outcomes, lab.shown);
    if (fresh && picks.length < 8 && lab.shown.size) {
      lab.shown = new Set();
      picks = this.rankMixLabTracks(outcomes, lab.shown);
    }
    picks.forEach(track => lab.shown.add(track.key));
    lab.results = picks;
    lab.basis = seeds;
    lab.notes = outcomes.filter(outcome => !outcome.tracks.length && !outcome.failed).map(outcome => this.mixLabSeedLabel(outcome.seed));
    lab.status = picks.length ? 'ready' : outcomes.every(outcome => outcome.failed) ? 'error' : 'empty';
    lab.buildController = null;
    this.renderMixLabSeeds();
    this.renderMixLabResults();
    if (picks.length) {
      this.prefetchMixLabResolutions(picks, token);
    }
  }
  async extendMixLabPlaylist(playlist) {
    const lab = this.mixLab;
    if (playlist.extending || playlist.exhausted) {
      return;
    }
    playlist.extending = true;
    try {
      const outcomes = await this.fetchMixLabOutcomes(playlist.seeds);
      const picks = this.rankMixLabTracks(outcomes, new Set(playlist.songs.map(song => song.mixKey)));
      if (!picks.length) {
        playlist.exhausted = true;
        return;
      }
      playlist.songs.push(...picks.map(track => this.mixLabTrackSong(track)));
      if (playlist === lab.playlist && playlist.token === lab.token && lab.status === 'ready') {
        picks.forEach(track => lab.shown.add(track.key));
        lab.results.push(...picks);
        this.appendMixLabRows(picks);
        this.updateMixLabSummary();
        this.prefetchMixLabResolutions(picks, lab.token);
      }
      if (this.currentPlaylist === playlist) {
        this.updatePlayerUI();
        if (this.isSidebarVisible) {
          this.renderPlaylistSidebar();
        }
      }
    } finally {
      playlist.extending = false;
    }
  }
  revealMixLabResults() {
    const container = this.mixLab.resultsEl.closest('.find-songs-main-content');
    if (!container) {
      return;
    }
    const offset = this.mixLab.resultsEl.getBoundingClientRect().top - container.getBoundingClientRect().top;
    if (offset > container.clientHeight * 0.55) {
      container.scrollBy({
        top: offset - 16,
        behavior: 'smooth'
      });
    }
  }
  mixLabBasisText(seeds) {
    const labels = seeds.map(seed => this.mixLabSeedLabel(seed));
    if (labels.length <= 1) {
      return labels.join('');
    }
    if (labels.length <= 3) {
      return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
    }
    return `${labels.slice(0, 2).join(', ')} and ${labels.length - 2} more`;
  }
  mixLabTitle(seeds) {
    const label = this.mixLabSeedLabel(seeds[0]);
    return `${label.charAt(0).toUpperCase()}${label.slice(1)} Mix`;
  }
  mixLabSummaryText() {
    const results = this.mixLab.results;
    const minutes = Math.round(results.reduce((total, track) => total + track.duration, 0) / 60);
    const length = minutes >= 60 ? `${Math.floor(minutes / 60)} hr${minutes % 60 ? ` ${minutes % 60} min` : ''}` : `${minutes} min`;
    return `${results.length} ${results.length === 1 ? 'song' : 'songs'}${minutes ? ', ' + length : ''}`;
  }
  updateMixLabSummary() {
    const summary = this.mixLab.resultsEl.querySelector('.mix-lab-hero__summary');
    if (summary) {
      summary.textContent = this.mixLabSummaryText();
    }
  }
  renderMixLabResults() {
    const lab = this.mixLab;
    const el = lab.resultsEl;
    lab.rows.clear();
    lab.view = null;
    if (lab.status === 'idle') {
      el.innerHTML = '';
      return;
    }
    if (lab.status === 'loading') {
      el.innerHTML = `<div class="mix-lab-hero" aria-busy="true"><div class="mix-lab-hero__art mix-lab-skeleton"></div><div class="mix-lab-hero__info"><span class="mix-lab-skeleton mix-lab-skeleton--short"></span><span class="mix-lab-skeleton mix-lab-skeleton--title"></span><span class="mix-lab-skeleton mix-lab-skeleton--line"></span></div></div><ol class="mix-lab-list">${'<li class="mix-lab-row mix-lab-row--skeleton"><span></span><span class="mix-lab-row__main"><span class="mix-lab-row__cover mix-lab-skeleton"></span><span class="mix-lab-row__text"><span class="mix-lab-skeleton mix-lab-skeleton--line"></span><span class="mix-lab-skeleton mix-lab-skeleton--short"></span></span></span></li>'.repeat(6)}</ol>`;
      return;
    }
    if (lab.status === 'error') {
      el.innerHTML = '<p class="mix-lab__message">Couldn’t reach the music catalog. Check your connection and <button type="button" class="mix-lab__retry" data-mix-action="make">try again</button>.</p>';
      return;
    }
    if (lab.status === 'empty') {
      el.innerHTML = '<p class="mix-lab__message">Everything we found is already in your library. Try different songs or another mood.</p>';
      return;
    }
    el.classList.toggle('is-single', lab.basis.length === 1);
    const covers = [ ...new Set(lab.results.map(track => track.cover).filter(Boolean)) ].slice(0, 4);
    const art = (covers.length === 4 ? covers : covers.slice(0, 1)).map(src => `<img src="${this.escapeHtml(src)}" alt="" decoding="async">`).join('');
    const title = this.escapeHtml(this.mixLabTitle(lab.basis));
    const notes = lab.notes.length ? `<p class="mix-lab__note">Nothing found for ${this.escapeHtml(lab.notes.join(', '))}, so ${lab.notes.length === 1 ? 'it was' : 'they were'} left out.</p>` : '';
    el.innerHTML = `<div class="mix-lab-hero"><div class="mix-lab-hero__art${covers.length === 4 ? ' mix-lab-hero__art--grid' : ''}">${art}</div><div class="mix-lab-hero__info"><span class="mix-lab-hero__eyebrow">Mix</span><h4 class="mix-lab-hero__title">${title}</h4><p class="mix-lab-hero__meta">${this.escapeHtml(this.mixLabBasisText(lab.basis))}<span class="mix-lab-hero__dot" aria-hidden="true">·</span><span class="mix-lab-hero__summary">${this.mixLabSummaryText()}</span></p><div class="mix-lab-hero__actions"><button type="button" class="mix-lab-hero__play" data-mix-action="play" aria-label="Play mix" title="Play"><i class="fas fa-play"></i></button><button type="button" class="mix-lab-hero__next" data-mix-action="next" aria-label="Next song" title="Next song"><i class="fas fa-forward-step"></i></button><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm" data-mix-action="shuffle"><i class="fas fa-shuffle"></i> Shuffle</button><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm" data-mix-action="refresh"><i class="fas fa-rotate-right"></i> New picks</button><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm mix-lab-hero__import" data-mix-action="import"></button><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm" data-mix-action="share"><i class="fas fa-share-nodes"></i> Share</button></div></div></div>${notes}<div class="mix-lab-list__head" aria-hidden="true"><span>#</span><span>Title</span><span>From</span><span><i class="far fa-clock"></i></span><span></span></div><ol class="mix-lab-list"></ol>`;
    this.appendMixLabRows(lab.results);
    this.syncMixLabImportButton();
    this.syncMixLabPlayback();
  }
  syncMixLabImportButton() {
    const lab = this.mixLab;
    const button = lab.resultsEl.querySelector('.mix-lab-hero__import');
    if (!button) {
      return;
    }
    const importing = lab.importing && lab.importing.token === lab.token ? lab.importing : null;
    const imported = lab.importedToken === lab.token;
    button.disabled = Boolean(importing || imported || lab.importing);
    button.classList.toggle('is-busy', Boolean(importing));
    button.classList.toggle('is-saved', imported);
    button.title = imported ? 'This mix is in your playlists' : 'Add every song to your library and save them as a playlist';
    button.innerHTML = importing ? `<i class="fas fa-circle-notch fa-spin"></i> Importing ${importing.done} of ${importing.total}` : imported ? '<i class="fas fa-check"></i> Saved as playlist' : '<i class="fas fa-file-import"></i> Import as playlist';
  }
  uniquePlaylistName(base) {
    const taken = new Set(this.playlists.map(playlist => playlist.name.toLowerCase()));
    let name = base;
    for (let n = 2; taken.has(name.toLowerCase()); n++) {
      name = `${base} ${n}`;
    }
    return name;
  }
  extractYouTubePlaylistId(text) {
    const match = String(text || '').match(/(?:youtube\.com|youtu\.be)\/\S*?[?&]list=([\w-]{2,64})/i);
    return match ? match[1] : null;
  }
  _youtubePlaylistBlockReason(listId) {
    if (/^RD/.test(listId)) {
      return 'YouTube Mixes are put together for you on the fly, so they can’t be imported. Save the songs to a playlist on YouTube, then paste that link.';
    }
    if (/^(LL|WL|LM)$/.test(listId)) {
      return 'That list is private to your YouTube account. Copy its songs into a public or unlisted playlist, then paste that link.';
    }
    return '';
  }
  _youtubePlaylistErrorText(error) {
    if (error.status === 404 || error.reason === 'playlistNotFound') {
      return 'This playlist doesn’t exist or is private. On YouTube, set it to Public or Unlisted and try again.';
    }
    if (error.status === 403) {
      return 'This playlist is private. On YouTube, set it to Public or Unlisted and try again.';
    }
    if (error.status === 400) {
      return 'That doesn’t look like a YouTube playlist link.';
    }
    return 'Couldn’t reach YouTube. Check your connection and try again.';
  }
  async fetchYouTubePlaylistPage(listId, pageToken, signal) {
    const query = `playlist:${listId}`;
    let lastError = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      const keyIndex = this.youtubeKeyIndexFor(query, attempt);
      let url = `/api/youtube?type=playlist&query=${encodeURIComponent(listId)}&keyIndex=${keyIndex}`;
      if (pageToken) {
        url += `&pageToken=${encodeURIComponent(pageToken)}`;
      }
      let result;
      try {
        const response = await this.apiFetch(url, {
          signal: signal
        });
        result = await response.json();
      } catch (error) {
        if (error.name === 'AbortError') {
          throw error;
        }
        lastError = error;
        continue;
      }
      if (result.status === 200 && result.data) {
        return result.data;
      }
      if (result.status === 403 && result.reason !== 'playlistItemsNotAccessible') {
        this.exhaustedYouTubeKeys.add(keyIndex);
        continue;
      }
      const error = new Error(result.reason || result.error || `YouTube answered ${result.status}`);
      error.status = result.status || 0;
      error.reason = result.reason || '';
      if (!result.status || result.status >= 500) {
        lastError = error;
        continue;
      }
      throw error;
    }
    throw lastError || new Error('Every YouTube key is busy right now');
  }
  _youtubePlaylistSource(listId) {
    let source = this._ytPlaylistCache.get(listId);
    if (!source) {
      source = {
        meta: null,
        items: [],
        total: 0,
        next: undefined
      };
      this._ytPlaylistCache.set(listId, source);
    }
    return source;
  }
  handleGlobalLinkPaste(event) {
    const text = event.clipboardData?.getData('text/plain')?.trim();
    if (!text || text.length > 2048 || !/youtu\.?be/i.test(text)) {
      return;
    }
    if (!this.extractYouTubePlaylistId(text)) {
      const videoId = this.extractYouTubeId(text);
      if (videoId && !event.target.closest?.('textarea, input, select, [contenteditable]:not([contenteditable="false"])')) {
        event.preventDefault();
        this.showPastedLinkCard(videoId);
      }
      return;
    }
    const field = event.target.closest?.('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"], [type="radio"], [type="range"], [type="button"], [type="submit"], [type="color"], [type="file"])');
    if (field && field !== this.elements.librarySearch && field !== this.elements.playlistSearch) {
      return;
    }
    event.preventDefault();
    if (field === this.elements.librarySearch && field.value.trim()) {
      field.value = '';
      this.hideYouTubeSearchSuggestion();
      this.renderLibraryView();
    }
    this.openYouTubePlaylistImport(text);
  }
  async submitLibrarySearch() {
    this.replaceTargetSongId = null;
    const searchTerm = this.elements.librarySearch.value.trim();
    if (this.extractYouTubePlaylistId(searchTerm)) {
      this._openPlaylistFromLibrarySearch(searchTerm);
      return;
    }
    const videoId = this.extractYouTubeId(searchTerm);
    if (videoId && this.elements.youtubeSearchSuggestion.style.display !== 'none') {
      this.autofillFromUrl(searchTerm);
      return;
    }
    if (!videoId) {
      this.rememberSearch(searchTerm);
    }
    const visibleSongs = this.elements.songLibrary.querySelectorAll('.song-item');
    if (visibleSongs.length > 0) {
      this.playFirstVisibleSong();
    } else if (searchTerm && this._youtubeSearchTerm !== searchTerm) {
      this._youtubeSearchTerm = searchTerm;
      const hint = this.elements.songLibrary.querySelector('.empty-library-message small');
      if (hint) {
        hint.textContent = 'Searching YouTube…';
      }
      try {
        const {items: items, nextPageToken: nextPageToken} = await this.searchYouTubeForLibraryMatches(searchTerm);
        if (this.elements.librarySearch.value.trim() !== searchTerm) {
          return;
        }
        if (items.length > 0) {
          this.renderYouTubeLibrarySearchResults(items, searchTerm, nextPageToken);
        } else {
          if (hint?.isConnected) {
            hint.textContent = 'Nothing on YouTube either';
          }
          this.showYouTubeSearchSuggestion(searchTerm);
        }
      } catch (error) {
        console.error('YouTube search failed:', error);
        if (hint?.isConnected) {
          hint.textContent = 'YouTube search failed. Press Enter to try again';
        }
        this.showYouTubeSearchSuggestion(searchTerm);
      } finally {
        if (this._youtubeSearchTerm === searchTerm) {
          this._youtubeSearchTerm = null;
        }
      }
    }
  }
  _defaultToolbarLayout() {
    const items = AdvancedMusicPlayer.TOOLBAR_ITEMS;
    return {
      order: items.map(item => item.id),
      visibility: Object.fromEntries(items.map(item => [ item.id, item.when || item.follows ? 'auto' : item.initial || 'show' ]))
    };
  }
  async loadToolbarLayout() {
    const saved = await this.getSetting('toolbarLayout');
    const layout = this._defaultToolbarLayout();
    if (saved && typeof saved === 'object') {
      const items = new Map(AdvancedMusicPlayer.TOOLBAR_ITEMS.map(item => [ item.id, item ]));
      const order = Array.isArray(saved.order) ? saved.order.filter(id => items.has(id)) : [];
      layout.order = [ ...new Set([ ...order, ...layout.order ]) ];
      Object.entries(saved.visibility || {}).forEach(([ id, mode ]) => {
        const item = items.get(id);
        if (item && (mode === 'show' || mode === 'hide' || mode === 'auto' && (item.when || item.follows))) {
          layout.visibility[id] = mode;
        }
      });
    }
    this.toolbarLayout = layout;
  }
  _saveToolbarLayout() {
    return this.saveSetting('toolbarLayout', {
      order: [ ...this.toolbarLayout.order ],
      visibility: {
        ...this.toolbarLayout.visibility
      }
    }).catch(error => console.warn('Could not save the toolbar layout:', error));
  }
  _toolbarItemShown(item) {
    const mode = this.toolbarLayout.visibility[item.id];
    return mode === 'auto' ? Boolean(this[item.when]) : mode !== 'hide';
  }
  applyToolbarLayout() {
    const bar = this.elements?.toolbar;
    if (!bar) {
      return;
    }
    const items = new Map(AdvancedMusicPlayer.TOOLBAR_ITEMS.map(item => [ item.id, item ]));
    const order = this.toolbarLayout.order;
    let next = bar.querySelector('#settingsButton');
    for (let i = order.length - 1; i >= 0; i--) {
      const button = document.getElementById(order[i]);
      if (!button) {
        continue;
      }
      if (button.nextElementSibling !== next) {
        bar.insertBefore(button, next);
      }
      button.classList.toggle('is-tool-hidden', !this._toolbarItemShown(items.get(order[i])));
      next = button;
    }
  }
  renderToolbarLayoutPanel() {
    const list = this.elements.toolbarLayoutList;
    if (!list) {
      return;
    }
    const items = new Map(AdvancedMusicPlayer.TOOLBAR_ITEMS.map(item => [ item.id, item ]));
    list.innerHTML = this.toolbarLayout.order.map(id => {
      const item = items.get(id);
      const mode = this.toolbarLayout.visibility[id];
      const modes = item.when ? [ [ 'show', 'Show' ], [ 'auto', 'When on' ], [ 'hide', 'Hide' ] ] : [ [ 'show', 'Show' ], [ 'hide', 'Hide' ] ];
      const icon = document.getElementById(id)?.querySelector('i')?.outerHTML || '';
      const hint = mode === 'auto' && !this[item.when] ? `<span class="tb-hint">${item.offHint}</span>` : '';
      const tabs = modes.map(([ value, label ]) => `<button type="button" class="ui-tab${value === mode ? ' active' : ''}" role="radio" aria-checked="${value === mode}" data-mode="${value}"${value === 'auto' ? ` title="${item.whenTitle}"` : ''}>${label}</button>`).join('');
      return `<li class="tb-row" data-id="${id}"><button type="button" class="tb-grip" aria-label="Move ${item.name}" title="Drag, or press the arrow keys"><i class="fas fa-grip-vertical"></i></button><span class="tb-icon" aria-hidden="true">${icon}</span><span class="tb-text"><span class="tb-name">${item.name}</span>${hint}</span><button type="button" class="ui-btn ui-btn--ghost ui-btn--sm tb-open">Open</button><div class="ui-tabs tb-modes" role="radiogroup" aria-label="${item.name} button">${tabs}</div></li>`;
    }).join('');
  }
  _setupToolbarLayout() {
    const settled = AdvancedMusicPlayer.TOOLBAR_ITEMS.filter(item => item.follows && this.toolbarLayout.visibility[item.id] === 'auto');
    settled.forEach(item => this.toolbarLayout.visibility[item.id] = this[item.follows] ? 'show' : 'hide');
    if (settled.length) {
      this._saveToolbarLayout();
    }
    this.applyToolbarLayout();
    const list = this.elements.toolbarLayoutList;
    if (!list) {
      return;
    }
    list.addEventListener('click', e => {
      const row = e.target.closest('.tb-row');
      if (!row) {
        return;
      }
      const modeBtn = e.target.closest('[data-mode]');
      if (modeBtn) {
        this.toolbarLayout.visibility[row.dataset.id] = modeBtn.dataset.mode;
        this._commitToolbarLayout(row.dataset.id, `[data-mode="${modeBtn.dataset.mode}"]`);
      } else if (e.target.closest('.tb-open')) {
        this._openToolbarItem(row.dataset.id);
      }
    });
    list.addEventListener('keydown', e => {
      const grip = e.target.closest('.tb-grip');
      if (!grip || e.key !== 'ArrowUp' && e.key !== 'ArrowDown') {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const from = this.toolbarLayout.order.indexOf(grip.closest('.tb-row').dataset.id);
      this._moveToolbarItem(from, from + (e.key === 'ArrowUp' ? -1 : 1));
    });
    list.addEventListener('pointerdown', e => this._dragListRow(e, list, (from, to) => this._moveToolbarItem(from, to)));
    document.getElementById('toolbarLayoutReset')?.addEventListener('click', () => {
      this.toolbarLayout = this._defaultToolbarLayout();
      this._commitToolbarLayout();
    });
  }
  _commitToolbarLayout(focusId, focusSelector = '.tb-grip') {
    this._saveToolbarLayout();
    this.applyToolbarLayout();
    this.renderToolbarLayoutPanel();
    if (focusId) {
      this.elements.toolbarLayoutList.querySelector(`.tb-row[data-id="${focusId}"] ${focusSelector}`)?.focus({
        preventScroll: true
      });
    }
  }
  _moveToolbarItem(from, to) {
    const order = this.toolbarLayout.order;
    if (from < 0 || to < 0 || to >= order.length || to === from) {
      return;
    }
    const [ id ] = order.splice(from, 1);
    order.splice(to, 0, id);
    this._commitToolbarLayout(id);
  }
  _openToolbarItem(id) {
    const item = AdvancedMusicPlayer.TOOLBAR_ITEMS.find(entry => entry.id === id);
    if (item?.section) {
      this.showSettingsSection(item.section);
      return;
    }
    this.handleCloseSettings();
    document.getElementById(id)?.click();
  }
  _dragListRow(e, list, onMove) {
    const grip = e.target.closest('.tb-grip');
    if (!grip || e.button !== 0) {
      return;
    }
    const rows = [ ...list.children ];
    const row = grip.closest('.tb-row');
    const from = rows.indexOf(row);
    const boxes = rows.map(el => el.getBoundingClientRect());
    const centers = boxes.map(box => box.top + box.height / 2);
    const pitch = rows.length > 1 ? boxes[from].height + boxes[1].top - boxes[0].bottom : 0;
    const startY = e.clientY;
    let to = from;
    e.preventDefault();
    grip.setPointerCapture(e.pointerId);
    row.classList.add('is-dragging');
    const move = ev => {
      const dy = ev.clientY - startY;
      row.style.transform = `translateY(${dy}px)`;
      const center = centers[from] + dy;
      const next = centers.reduce((n, c, i) => n + (i !== from && c < center ? 1 : 0), 0);
      if (next === to) {
        return;
      }
      to = next;
      rows.forEach((el, i) => {
        if (i === from) {
          return;
        }
        const shift = from < to && i > from && i <= to ? -pitch : from > to && i >= to && i < from ? pitch : 0;
        el.style.transform = shift ? `translateY(${shift}px)` : '';
      });
    };
    const end = () => {
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', end);
      grip.removeEventListener('pointercancel', end);
      row.classList.remove('is-dragging');
      rows.forEach(el => el.style.transform = '');
      if (to !== from) {
        onMove(from, to);
      }
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
  }
  async loadSearchHistory() {
    const saved = await this.getSetting('searchHistory');
    if (saved && typeof saved === 'object') {
      this.searchHistory = {
        enabled: saved.enabled !== false,
        terms: Array.isArray(saved.terms) ? saved.terms.filter(term => typeof term === 'string' && term).slice(0, 8) : []
      };
    }
  }
  _saveSearchHistory() {
    return this.saveSetting('searchHistory', {
      enabled: this.searchHistory.enabled,
      terms: [ ...this.searchHistory.terms ]
    }).catch(error => console.warn('Could not save recent searches:', error));
  }
  rememberSearch(term) {
    const text = term.trim().slice(0, 100);
    if (!this.searchHistory.enabled || !text) {
      return;
    }
    const key = text.toLowerCase();
    this.searchHistory.terms = [ text, ...this.searchHistory.terms.filter(t => t.toLowerCase() !== key) ].slice(0, 8);
    this._saveSearchHistory();
  }
  setSearchHistoryEnabled(enabled) {
    this.searchHistory = {
      enabled,
      terms: enabled ? this.searchHistory.terms : []
    };
    if (this.elements.searchHistoryToggle) {
      this.elements.searchHistoryToggle.checked = enabled;
    }
    this._saveSearchHistory();
  }
  _setupSearchHistory() {
    const input = this.elements.librarySearch;
    const toggle = this.elements.searchHistoryToggle;
    if (toggle) {
      toggle.checked = this.searchHistory.enabled;
      toggle.addEventListener('change', () => this.setSearchHistoryEnabled(toggle.checked));
    }
    const wrap = input?.parentElement;
    if (!wrap) {
      return;
    }
    const list = UI.el('div', 'search-history');
    list.id = 'librarySearchHistory';
    list.hidden = true;
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', 'Recent searches');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-expanded', 'false');
    wrap.appendChild(list);
    let active = -1;
    const setActive = index => {
      const rows = list.querySelectorAll('.search-history__item');
      active = rows.length ? (index + rows.length) % rows.length : -1;
      rows.forEach((row, i) => {
        row.classList.toggle('is-active', i === active);
        row.setAttribute('aria-selected', String(i === active));
      });
      if (active >= 0) {
        input.setAttribute('aria-activedescendant', rows[active].id);
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    };
    const close = () => {
      if (list.hidden) {
        return;
      }
      list.hidden = true;
      active = -1;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    };
    const open = () => {
      const { enabled, terms } = this.searchHistory;
      if (!enabled || !terms.length || input.value || document.activeElement !== input) {
        close();
        return;
      }
      list.innerHTML = '<div class="search-history__head"><span class="search-history__label">Recent searches</span><button type="button" class="search-history__action" data-act="clear">Clear</button><button type="button" class="search-history__action" data-act="off" title="Stop saving searches. Turn it back on in Settings, under Privacy">Turn off</button></div>' + terms.map((term, i) => `<div class="search-history__item" role="option" aria-selected="false" id="searchHistory${i}" data-index="${i}"><i class="fas fa-clock-rotate-left" aria-hidden="true"></i><span class="search-history__term">${this.escapeHtml(term)}</span><button type="button" class="search-history__remove" data-act="remove" tabindex="-1" aria-label="Remove ${this.escapeHtml(term)}"><i class="fas fa-xmark"></i></button></div>`).join('');
      active = -1;
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      input.removeAttribute('aria-activedescendant');
    };
    const pick = term => {
      close();
      input.value = term;
      this.replaceTargetSongId = null;
      this.filterLibrarySongs();
      if (!this.elements.songLibrary.querySelector('.song-item')) {
        this.submitLibrarySearch();
      }
    };
    list.addEventListener('pointerdown', e => e.preventDefault());
    list.addEventListener('click', e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      const row = e.target.closest('.search-history__item');
      if (act === 'clear') {
        this.searchHistory.terms = [];
        this._saveSearchHistory();
        close();
      } else if (act === 'off') {
        this.setSearchHistoryEnabled(false);
        close();
        this.showNotification('Recent searches are off and cleared. Turn them back on in Settings, under Privacy.');
      } else if (act === 'remove' && row) {
        this.searchHistory.terms.splice(Number(row.dataset.index), 1);
        this._saveSearchHistory();
        open();
      } else if (row) {
        pick(this.searchHistory.terms[Number(row.dataset.index)]);
      }
    });
    input.addEventListener('focus', open);
    input.addEventListener('blur', close);
    input.addEventListener('input', () => input.value ? close() : open());
    wrap.addEventListener('keydown', e => {
      if (list.hidden || e.target !== input) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(e.key === 'ArrowDown' ? active + 1 : active < 0 ? -1 : active - 1);
      } else if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        e.stopPropagation();
        pick(this.searchHistory.terms[active]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    }, true);
  }
  showPastedLinkCard(videoId) {
    this._pasteCardClose?.();
    const song = this.songLibrary.find(s => s.videoId === videoId);
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    const info = {
      videoId,
      name: song?.name || '',
      author: song?.author || ''
    };
    const card = UI.el('div', 'paste-card', '<img class="paste-card__thumb" alt="" decoding="async"><div class="paste-card__info"><div class="paste-card__title"></div><div class="paste-card__meta"></div></div><div class="paste-card__actions"></div>');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'Pasted YouTube link');
    const [ thumb, details, actions ] = card.children;
    thumb.src = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
    const paint = () => {
      details.firstChild.textContent = info.name || 'Loading…';
      details.lastChild.textContent = [ info.author, song ? 'In your library' : 'YouTube link' ].filter(Boolean).join(' · ');
    };
    const asSong = () => song || {
      ...info,
      name: info.name || videoId
    };
    const controller = new AbortController();
    let closed = false;
    const onOutside = e => {
      if (!card.contains(e.target)) {
        close();
      }
    };
    const close = () => {
      if (closed) {
        return;
      }
      closed = true;
      controller.abort();
      document.removeEventListener('pointerdown', onOutside, true);
      if (this._pasteCardClose === close) {
        this._pasteCardClose = null;
      }
      card.classList.remove('paste-card--in');
      setTimeout(() => card.remove(), 200);
    };
    const action = (label, icon, run) => UI.button(label, {
      variant: 'ghost',
      size: 'sm',
      icon,
      onClick: () => {
        close();
        run();
      }
    });
    actions.append(...[ action('Play', 'fa-play', () => song ? this.playSong(song.id) : this.samplePlayTemporarySong(url)), action('Queue', 'fa-list-ol', () => this.addToQueue(asSong())), song ? null : action('Add', 'fa-plus', () => this.autofillFromUrl(url)), action('Download', 'fa-download', () => this.downloadSong(asSong())) ].filter(Boolean));
    const dismiss = UI.button('', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-xmark',
      className: 'paste-card__close',
      onClick: close
    });
    dismiss.setAttribute('aria-label', 'Dismiss');
    actions.appendChild(dismiss);
    paint();
    if (!song) {
      fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, {
        signal: controller.signal
      }).then(r => r.ok ? r.json() : Promise.reject(new Error(`oEmbed answered ${r.status}`))).then(data => {
        info.name = this.decodeHtmlEntities(data.title || '');
        info.author = this.stripYouTubeTopicSuffix(this.decodeHtmlEntities(data.author_name || ''));
        paint();
      }).catch(error => {
        if (error.name !== 'AbortError') {
          info.name = 'YouTube video';
          paint();
        }
      });
    }
    this._pasteCardClose = close;
    document.body.appendChild(card);
    this.addDismissLayer(card, close);
    document.addEventListener('pointerdown', onOutside, true);
    requestAnimationFrame(() => card.classList.add('paste-card--in'));
    actions.firstChild.focus({
      preventScroll: true
    });
  }
  _importPlaylistFromSongUrl() {
    const url = this.elements.songUrlInput.value.trim();
    this.elements.songUrlInput.value = '';
    this.elements.songNameInput.value = '';
    this.elements.songAuthorInput.value = '';
    this.removeYouTubeThumbnailPreview();
    this._syncPlaylistLinkHint('');
    this._syncEmbedWarning(null);
    this.elements.autofillBtn.disabled = true;
    this.closeLibraryModal();
    this.openYouTubePlaylistImport(url);
  }
  _syncPlaylistLinkHint(url) {
    if (this.elements.songUrlPlaylistHint) {
      this.elements.songUrlPlaylistHint.hidden = !this.extractYouTubePlaylistId(url);
    }
  }
  _openPlaylistFromLibrarySearch(link) {
    this.elements.librarySearch.value = '';
    this.hideYouTubeSearchSuggestion();
    this.renderLibraryView();
    this.openYouTubePlaylistImport(link);
  }
  showYouTubePlaylistSuggestion(link) {
    const suggestion = this.elements.youtubeSearchSuggestion;
    suggestion.querySelector('.search-query').textContent = 'Import this YouTube playlist';
    suggestion.style.display = 'block';
    suggestion.onclick = () => this._openPlaylistFromLibrarySearch(link);
  }
  openYouTubePlaylistImport(link = '') {
    this._ytPlaylistDialog?.close();
    let session = null;
    let rows = [];
    let byId = new Map();
    let libraryMap = new Map();
    let source = null;
    let target = null;
    let targetIds = null;
    let currentListId = '';
    let filter = 'all';
    let matcher = null;
    let lastIndex = null;
    let shiftHeld = false;
    let nameTouched = false;
    let loading = false;
    let partial = false;
    let busy = false;
    let repeats = 0;
    const dialog = UI.modal({
      title: 'Import from YouTube',
      icon: 'fab fa-youtube',
      size: 'lg',
      className: 'ytpl-modal',
      bodyClassName: 'ytpl-body',
      onClose: () => {
        session?.abort();
        session = null;
        if (this._ytPlaylistDialog === dialog) {
          this._ytPlaylistDialog = null;
        }
      }
    });
    this._ytPlaylistDialog = dialog;
    const form = UI.el('form', 'ytpl-link');
    form.noValidate = true;
    const linkInput = UI.el('input', 'ui-input');
    linkInput.type = 'text';
    linkInput.inputMode = 'url';
    linkInput.placeholder = 'Paste a YouTube playlist link';
    linkInput.autocomplete = 'off';
    linkInput.spellcheck = false;
    linkInput.setAttribute('aria-label', 'YouTube playlist link');
    const loadBtn = UI.button('Load', {
      icon: 'fa-arrow-right'
    });
    loadBtn.type = 'submit';
    form.append(linkInput, loadBtn);
    const hero = UI.el('div', 'ytpl-hero', `<img class="ytpl-cover" alt="" decoding="async" hidden><div class="ytpl-hero-text"><strong class="ytpl-title"></strong><span class="ytpl-sub"></span><span class="ytpl-notes"></span></div><a class="ui-btn ui-btn--ghost ui-btn--sm ytpl-open" target="_blank" rel="noopener noreferrer" title="Open on YouTube" aria-label="Open on YouTube">${UI.icon('fa-arrow-up-right-from-square')}</a><div class="ytpl-progress" hidden><span></span></div>`);
    hero.hidden = true;
    const [ cover, heroText, openLink, progress ] = hero.children;
    const [ titleEl, subEl, notesEl ] = heroText.children;
    const notice = UI.el('div', 'ui-empty ytpl-notice', `<i class="fab fa-youtube"></i><strong></strong><span></span>`);
    const retryBtn = UI.button('Try again', {
      size: 'sm',
      icon: 'fa-rotate-right',
      onClick: () => start(linkInput.value.trim())
    });
    notice.appendChild(retryBtn);
    const toolbar = UI.el('div', 'ytpl-toolbar', `<label class="ytpl-all"><input type="checkbox" class="ytpl-check" aria-label="Select every song shown"><span class="ytpl-count"></span></label><div class="ui-tabs ytpl-tabs"><button type="button" class="ui-tab active" data-filter="all">All</button><button type="button" class="ui-tab" data-filter="new">New <span class="ytpl-tab-n"></span></button><button type="button" class="ui-tab" data-filter="owned">In library <span class="ytpl-tab-n"></span></button></div>`);
    const filterInput = UI.el('input', 'ui-input ytpl-filter');
    filterInput.type = 'search';
    filterInput.placeholder = 'Filter songs';
    filterInput.autocomplete = 'off';
    filterInput.setAttribute('aria-label', 'Filter songs');
    toolbar.appendChild(filterInput);
    toolbar.hidden = true;
    const master = toolbar.querySelector('.ytpl-check');
    const countEl = toolbar.querySelector('.ytpl-count');
    const tabs = toolbar.querySelector('.ytpl-tabs');
    const [ newCountEl, ownedCountEl ] = tabs.querySelectorAll('.ytpl-tab-n');
    const list = UI.el('div', 'ytpl-list ui-scroll');
    list.hidden = true;
    const none = UI.el('div', 'ytpl-none', 'No songs match');
    none.hidden = true;
    const save = UI.el('div', 'ytpl-save', `<div class="toggle-switch"><input type="checkbox" id="ytplMakePlaylist" class="toggle-input" checked><label for="ytplMakePlaylist" class="toggle-label"><span class="toggle-slider"></span></label></div><div class="ytpl-save-text"><label for="ytplMakePlaylist" class="ytpl-save-label"></label><span class="ytpl-save-hint"></span></div>`);
    const nameInput = UI.el('input', 'ui-input ytpl-save-name');
    nameInput.type = 'text';
    nameInput.maxLength = 100;
    nameInput.autocomplete = 'off';
    nameInput.placeholder = 'Playlist name';
    nameInput.setAttribute('aria-label', 'Playlist name');
    save.appendChild(nameInput);
    save.hidden = true;
    const makeToggle = save.querySelector('.toggle-input');
    const saveLabel = save.querySelector('.ytpl-save-label');
    const saveHint = save.querySelector('.ytpl-save-hint');
    const singleBtn = UI.button('Just this song', {
      variant: 'ghost',
      icon: 'fa-music',
      className: 'ytpl-single',
      onClick: () => {
        const url = linkInput.value.trim();
        dialog.close();
        this.autofillFromUrl(url);
      }
    });
    singleBtn.hidden = true;
    const cancelBtn = UI.button('Cancel', {
      variant: 'ghost',
      onClick: dialog.close
    });
    const importBtn = UI.button('Add songs', {
      variant: 'primary',
      icon: 'fa-plus'
    });
    importBtn.disabled = true;
    dialog.addFooter(singleBtn, cancelBtn, importBtn);
    dialog.body.append(form, hero, notice, toolbar, list, save);
    const setButton = (label, icon, enabled) => {
      importBtn.innerHTML = `${UI.icon(icon)} `;
      importBtn.append(label);
      importBtn.disabled = !enabled;
    };
    const showNotice = (title, text, retry = false) => {
      notice.children[1].textContent = title;
      notice.children[2].textContent = text;
      retryBtn.hidden = !retry;
      notice.hidden = false;
      hero.hidden = rows.length === 0;
      toolbar.hidden = list.hidden = save.hidden = rows.length === 0;
      setButton('Add songs', 'fa-plus', false);
    };
    const visible = row => {
      if (filter === 'new' && (row.owned || row.state === 'gone')) {
        return false;
      }
      if (filter === 'owned' && !row.owned) {
        return false;
      }
      return !matcher || matcher(row.name) || matcher(row.author);
    };
    const applyFilter = () => {
      let shown = 0;
      rows.forEach(row => {
        const show = visible(row);
        row.el.hidden = !show;
        shown += show ? 1 : 0;
      });
      none.hidden = shown > 0 || rows.length === 0;
      lastIndex = null;
      sync();
    };
    const rowHtml = (row, index) => {
      const esc = text => this.escapeHtml(text || '');
      let tag = '';
      if (row.owned) {
        tag = '<span class="ytpl-tag">In library</span>';
      } else if (row.state === 'gone') {
        tag = '<span class="ytpl-tag ytpl-tag--muted">Unavailable</span>';
      } else if (row.state === 'blocked') {
        tag = `<span class="ytpl-tag ytpl-tag--warn" title="Its uploader only allows it to be played on YouTube, so it can’t play in SweetEscape. Left unticked; tick it to add it anyway.">${UI.icon('fa-ban')} Won’t play here</span>`;
      }
      const thumb = row.state === 'gone' ? `<span class="ytpl-thumb ytpl-thumb--empty">${UI.icon('fa-ban')}</span>` : `<img class="ytpl-thumb" src="https://i.ytimg.com/vi/${esc(row.id)}/mqdefault.jpg" alt="" loading="lazy" decoding="async">`;
      const edit = row.owned || row.state === 'gone' ? '<span class="ytpl-edit-gap"></span>' : `<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm ytpl-edit" title="Edit name and artist" aria-label="Edit name and artist">${UI.icon('fa-pen')}</button>`;
      return `<label class="ytpl-row${row.state === 'gone' ? ' is-gone' : ''}" data-i="${index}"><input type="checkbox" class="ytpl-check"${row.checked ? ' checked' : ''}${row.state === 'gone' ? ' disabled' : ''}>${thumb}<span class="ytpl-text"><span class="ytpl-name">${esc(row.name)}</span><span class="ytpl-artist">${esc(row.author)}</span></span>${tag}<span class="ytpl-time">${row.duration ? this.formatDuration(row.duration) : ''}</span>${edit}</label>`;
    };
    const showSkeleton = () => {
      list.replaceChildren(...Array.from({
        length: 6
      }, () => UI.el('div', 'ytpl-row ytpl-skeleton', '<span class="ytpl-thumb"></span><span class="ytpl-text"><span></span><span></span></span>')), none);
    };
    const append = items => {
      const start = rows.length;
      let html = '';
      items.forEach(item => {
        if (byId.has(item.id)) {
          repeats += 1;
          return;
        }
        const owned = libraryMap.get(item.id) || null;
        const title = this.decodeHtmlEntities(item.title || '');
        const channel = this.stripYouTubeTopicSuffix(this.decodeHtmlEntities(item.channel || ''));
        let name = title;
        let author = channel;
        if (owned) {
          name = owned.name;
          author = owned.author || '';
        } else if (item.state !== 'gone') {
          const parsed = this.parseVideoTitle(title);
          name = parsed.songName || title;
          author = parsed.author || channel;
        }
        const row = {
          id: item.id,
          name: name,
          author: author,
          duration: item.duration || 0,
          state: item.state,
          owned: owned,
          checked: item.state === 'ok',
          el: null
        };
        byId.set(row.id, row);
        rows.push(row);
        html += rowHtml(row, rows.length - 1);
      });
      if (!html) {
        return;
      }
      list.querySelectorAll('.ytpl-skeleton').forEach(node => node.remove());
      const template = document.createElement('template');
      template.innerHTML = html;
      Array.from(template.content.children).forEach((el, offset) => {
        const row = rows[start + offset];
        row.el = el;
        el.hidden = !visible(row);
      });
      list.insertBefore(template.content, none);
      none.hidden = rows.some(row => !row.el.hidden);
    };
    const renderHero = () => {
      const meta = source?.meta;
      const total = Math.max(source?.total || 0, meta?.count || 0, rows.length);
      titleEl.textContent = meta?.title || 'YouTube playlist';
      const art = meta?.thumb || (rows[0] && rows[0].state !== 'gone' ? `https://i.ytimg.com/vi/${rows[0].id}/mqdefault.jpg` : '');
      if (art && cover.getAttribute('src') !== art) {
        cover.src = art;
      }
      cover.hidden = !art;
      const seconds = rows.reduce((sum, row) => sum + row.duration, 0);
      subEl.textContent = [ meta?.channel, total ? this._songCountText(total) : '', seconds ? this.formatDuration(seconds) : '' ].filter(Boolean).join(' · ');
      const gone = rows.filter(row => row.state === 'gone').length;
      const blocked = rows.filter(row => row.state === 'blocked').length;
      notesEl.textContent = [ repeats ? `${repeats} repeat${repeats === 1 ? '' : 's'} merged` : '', gone ? `${gone} unavailable` : '', blocked ? `${blocked} can only play on YouTube, so ${blocked === 1 ? 'it’s' : 'they’re'} left unticked` : '', partial ? 'Couldn’t load the rest of the list' : '' ].filter(Boolean).join(' · ');
      notesEl.hidden = !notesEl.textContent;
      progress.hidden = !loading;
      progress.firstChild.style.width = `${total ? Math.min(100, Math.round(rows.length / total * 100)) : 8}%`;
      openLink.href = `https://www.youtube.com/playlist?list=${encodeURIComponent(currentListId)}`;
      if (!nameTouched && !target && meta?.title && !nameInput.value) {
        nameInput.value = this.uniquePlaylistName(meta.title);
      }
    };
    const sync = () => {
      let usable = 0;
      let picked = 0;
      let fresh = 0;
      let owned = 0;
      let toPlaylist = 0;
      let shownUsable = 0;
      let shownPicked = 0;
      rows.forEach(row => {
        if (row.state === 'gone') {
          return;
        }
        usable += 1;
        if (row.owned) {
          owned += 1;
        }
        const shown = !row.el.hidden;
        shownUsable += shown ? 1 : 0;
        if (!row.checked) {
          return;
        }
        picked += 1;
        shownPicked += shown ? 1 : 0;
        if (!row.owned) {
          fresh += 1;
        }
        if (targetIds && !targetIds.has(row.id)) {
          toPlaylist += 1;
        }
      });
      countEl.textContent = usable && picked === usable ? `All ${usable.toLocaleString()} selected` : `${picked.toLocaleString()} of ${usable.toLocaleString()} selected`;
      master.checked = shownUsable > 0 && shownPicked === shownUsable;
      master.indeterminate = shownPicked > 0 && shownPicked < shownUsable;
      master.disabled = shownUsable === 0;
      newCountEl.textContent = (usable - owned).toLocaleString();
      ownedCountEl.textContent = owned.toLocaleString();
      tabs.children[2].hidden = owned === 0 && filter !== 'owned';
      const make = makeToggle.checked;
      nameInput.hidden = !make || Boolean(target);
      if (target) {
        saveLabel.textContent = `Also update “${target.name}”`;
        saveHint.textContent = make ? toPlaylist ? `${this._songCountText(toPlaylist)} it doesn’t have yet` : 'It already has every selected song' : 'You imported this playlist before';
      } else {
        saveLabel.textContent = 'Also create a playlist';
        const name = nameInput.value.trim();
        const finalName = name ? this.uniquePlaylistName(name) : '';
        saveHint.textContent = !make ? 'Songs go to your library only' : finalName && finalName !== name ? `You already have one with that name, so it’ll be saved as “${finalName}”` : `With all ${this._songCountText(picked)} selected`;
      }
      renderHero();
      if (busy) {
        return;
      }
      if (loading) {
        const total = Math.max(source?.total || 0, source?.meta?.count || 0);
        setButton(total ? `Loading ${rows.length.toLocaleString()} of ${total.toLocaleString()}…` : 'Loading…', 'fa-circle-notch fa-spin', false);
        return;
      }
      if (make && !target) {
        setButton(fresh ? `Add ${this._songCountText(fresh)} & create playlist` : 'Create playlist', 'fa-plus', picked > 0);
      } else if (make && target) {
        setButton(fresh ? `Add ${this._songCountText(fresh)} & update playlist` : toPlaylist ? `Add ${this._songCountText(toPlaylist)} to playlist` : 'Already up to date', 'fa-plus', fresh + toPlaylist > 0);
      } else {
        setButton(fresh ? `Add ${this._songCountText(fresh)}` : picked ? 'Already in your library' : 'Add songs', 'fa-plus', fresh > 0);
      }
    };
    const editRow = row => {
      const text = row.el.querySelector('.ytpl-text');
      if (text.classList.contains('is-editing')) {
        return;
      }
      text.classList.add('is-editing');
      const nameField = UI.el('input', 'ui-input ytpl-edit-input');
      nameField.value = row.name;
      nameField.setAttribute('aria-label', 'Song name');
      const authorField = UI.el('input', 'ui-input ytpl-edit-input');
      authorField.value = row.author;
      authorField.placeholder = 'Artist';
      authorField.setAttribute('aria-label', 'Artist');
      text.replaceChildren(nameField, authorField);
      const finish = keep => {
        text.removeEventListener('focusout', onFocusOut);
        if (keep) {
          row.name = nameField.value.trim() || row.name;
          row.author = authorField.value.trim();
        }
        text.classList.remove('is-editing');
        text.innerHTML = '<span class="ytpl-name"></span><span class="ytpl-artist"></span>';
        text.firstChild.textContent = row.name;
        text.lastChild.textContent = row.author;
      };
      const onFocusOut = event => {
        if (!text.contains(event.relatedTarget)) {
          finish(true);
        }
      };
      text.addEventListener('focusout', onFocusOut);
      [ nameField, authorField ].forEach(field => field.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          finish(event.key === 'Enter');
          row.el.firstChild.focus();
        }
      }));
      nameField.focus();
      nameField.select();
    };
    const start = async raw => {
      session?.abort();
      session = null;
      linkInput.value = raw;
      rows = [];
      byId = new Map();
      repeats = 0;
      lastIndex = null;
      partial = false;
      loading = false;
      source = null;
      target = null;
      targetIds = null;
      nameTouched = false;
      nameInput.value = '';
      matcher = null;
      filterInput.value = '';
      list.replaceChildren(none);
      const videoId = this.extractYouTubeId(raw);
      libraryMap = this._libraryByVideoId();
      singleBtn.hidden = !videoId || libraryMap.has(videoId);
      const listId = this.extractYouTubePlaylistId(raw) || (/^(PL|OL|UU|FL)[\w-]{10,62}$/.test(raw) ? raw : null);
      currentListId = listId || '';
      if (!raw) {
        showNotice('Paste a playlist link', 'Every song in it shows up here, so you can pick what to add.');
        linkInput.focus();
        return;
      }
      if (!listId) {
        showNotice('That isn’t a playlist link', 'Copy the link from a YouTube playlist, or from a video playing inside one. It contains “list=”.');
        return;
      }
      const blocked = this._youtubePlaylistBlockReason(listId);
      if (blocked) {
        showNotice('This list can’t be imported', blocked);
        return;
      }
      target = this.playlists.find(p => p.source?.type === 'youtube' && p.source.id === listId) || null;
      targetIds = target ? new Set(target.songs.map(entry => entry.videoId)) : null;
      source = this._youtubePlaylistSource(listId);
      loading = source.next !== null;
      notice.hidden = true;
      hero.hidden = false;
      toolbar.hidden = false;
      list.hidden = false;
      save.hidden = false;
      append(source.items);
      if (!rows.length) {
        showSkeleton();
      }
      sync();
      if (!loading) {
        if (!rows.length) {
          showNotice('This playlist is empty', 'Add some videos to it on YouTube, then try again.');
        }
        return;
      }
      const controller = new AbortController();
      session = controller;
      try {
        while (source.next !== null) {
          const page = await this.fetchYouTubePlaylistPage(listId, source.next || null, controller.signal);
          if (page.playlist) {
            source.meta = page.playlist;
          }
          if (page.total) {
            source.total = page.total;
          }
          source.items.push(...page.items);
          source.next = page.next || null;
          if (session !== controller) {
            return;
          }
          append(page.items);
          sync();
        }
      } catch (error) {
        if (session !== controller) {
          return;
        }
        session = null;
        loading = false;
        if (!rows.length) {
          showNotice('Couldn’t load this playlist', this._youtubePlaylistErrorText(error), !error.status || error.status >= 500);
          return;
        }
        partial = true;
        sync();
        return;
      }
      session = null;
      loading = false;
      if (!rows.length) {
        showNotice('This playlist is empty', 'Add some videos to it on YouTube, then try again.');
        return;
      }
      sync();
    };
    form.addEventListener('submit', event => {
      event.preventDefault();
      start(linkInput.value.trim());
    });
    linkInput.addEventListener('paste', () => setTimeout(() => {
      const value = linkInput.value.trim();
      if (this.extractYouTubePlaylistId(value)) {
        start(value);
      }
    }));
    tabs.addEventListener('click', event => {
      const tab = event.target.closest('.ui-tab');
      if (!tab || tab.dataset.filter === filter) {
        return;
      }
      filter = tab.dataset.filter;
      tabs.querySelectorAll('.ui-tab').forEach(node => node.classList.toggle('active', node === tab));
      applyFilter();
    });
    filterInput.addEventListener('input', this.debounce(() => {
      const term = filterInput.value.trim();
      matcher = term ? this._searchMatcher(term) : null;
      applyFilter();
    }, 120));
    master.addEventListener('change', () => {
      rows.forEach(row => {
        if (row.state !== 'gone' && !row.el.hidden) {
          row.checked = master.checked;
          row.el.firstChild.checked = master.checked;
        }
      });
      lastIndex = null;
      sync();
    });
    list.addEventListener('pointerdown', event => {
      shiftHeld = event.shiftKey;
    });
    list.addEventListener('click', event => {
      const edit = event.target.closest('.ytpl-edit');
      if (edit) {
        event.preventDefault();
        editRow(rows[Number(edit.closest('.ytpl-row').dataset.i)]);
      }
    });
    list.addEventListener('keydown', event => {
      shiftHeld = event.shiftKey;
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
        return;
      }
      const box = event.target.closest('.ytpl-check');
      if (!box) {
        return;
      }
      event.preventDefault();
      let next = box.closest('.ytpl-row');
      do {
        next = event.key === 'ArrowDown' ? next.nextElementSibling : next.previousElementSibling;
      } while (next && (next.hidden || !next.dataset.i || next.firstChild.disabled));
      next?.firstChild.focus();
    });
    list.addEventListener('change', event => {
      const box = event.target;
      if (!box.classList.contains('ytpl-check')) {
        return;
      }
      const index = Number(box.closest('.ytpl-row').dataset.i);
      if (shiftHeld && lastIndex !== null && lastIndex !== index) {
        const from = Math.min(lastIndex, index);
        const to = Math.max(lastIndex, index);
        for (let i = from; i <= to; i++) {
          const row = rows[i];
          if (row.state !== 'gone' && !row.el.hidden) {
            row.checked = box.checked;
            row.el.firstChild.checked = box.checked;
          }
        }
      } else {
        rows[index].checked = box.checked;
      }
      lastIndex = index;
      shiftHeld = false;
      sync();
    });
    makeToggle.addEventListener('change', sync);
    nameInput.addEventListener('input', () => {
      nameTouched = true;
      sync();
    });
    importBtn.addEventListener('click', async () => {
      if (busy || loading) {
        return;
      }
      const picked = rows.filter(row => row.checked && row.state !== 'gone');
      if (!picked.length) {
        return;
      }
      busy = true;
      setButton('Importing…', 'fa-circle-notch fa-spin', false);
      try {
        const result = await this.importYouTubePlaylistSongs(picked, {
          listId: currentListId,
          name: nameInput.value.trim() || source?.meta?.title || 'YouTube playlist',
          makePlaylist: makeToggle.checked,
          target: target
        });
        dialog.close();
        this._announceYouTubePlaylistImport(result, picked.length);
      } catch (error) {
        console.error('Error importing YouTube playlist:', error);
        busy = false;
        sync();
        this.showNotification('Couldn’t import the playlist. Please try again.', 'error');
      }
    });
    dialog.open();
    start(String(link || '').trim());
  }
  async importYouTubePlaylistSongs(picked, { listId, name, makePlaylist, target }) {
    const library = this._libraryByVideoId();
    const ids = new Set(this.songLibrary.map(song => song.id));
    const addedOn = (new Date()).toISOString();
    let nextId = Date.now();
    const added = [];
    const entries = [];
    picked.forEach(row => {
      let song = library.get(row.id);
      if (!song) {
        while (ids.has(nextId)) {
          nextId += 1;
        }
        ids.add(nextId);
        song = {
          id: nextId,
          name: row.name,
          author: row.author,
          videoId: row.id,
          favorite: false,
          lyrics: '',
          addedOn: addedOn
        };
        library.set(row.id, song);
        added.push(song);
      }
      entries.push(this._newPlaylistEntry(song));
    });
    if (added.length) {
      await this.addImportedSongsOneByOne(added);
    }
    let playlist = null;
    let appended = [];
    if (makePlaylist && target && this.playlists.includes(target)) {
      const have = new Set(target.songs.map(entry => entry.videoId));
      appended = entries.filter(entry => !have.has(entry.videoId));
      if (appended.length) {
        target.songs.push(...appended);
        await this.savePlaylist(target);
      }
      playlist = target;
    } else if (makePlaylist) {
      playlist = await this.createPlaylist(this.uniquePlaylistName(name), entries, {
        source: {
          type: 'youtube',
          id: listId
        }
      });
    }
    this._refreshAfterYouTubePlaylistImport(playlist);
    return {
      added: added,
      playlist: playlist,
      created: Boolean(playlist) && playlist !== target,
      appended: appended
    };
  }
  _refreshAfterYouTubePlaylistImport(playlist) {
    const term = this.elements.librarySearch ? this.elements.librarySearch.value.trim() : '';
    term === '' ? this.renderLibraryView() : this.renderSongLibrary(term);
    this.renderPlaylists();
    this.updatePlaylistSelection();
    this.renderAdditionalDetails();
    if (playlist && this.currentPlaylist?.id === playlist.id) {
      this.renderPlaylistSidebar();
    }
  }
  _announceYouTubePlaylistImport(result, pickedCount) {
    const { added, playlist, created, appended } = result;
    const parts = [];
    if (added.length) {
      parts.push(`Added ${this._songCountText(added.length)}`);
    }
    if (pickedCount > added.length) {
      parts.push(`${pickedCount - added.length} already in your library`);
    }
    if (created) {
      parts.push(`created “${playlist.name}”`);
    } else if (playlist) {
      parts.push(appended.length ? `${this._songCountText(appended.length)} added to “${playlist.name}”` : `“${playlist.name}” was already up to date`);
    }
    const message = parts.join(' · ');
    const text = message.charAt(0).toUpperCase() + message.slice(1);
    if (added.length || created || appended.length) {
      this.showUndoToast(text, () => this.undoYouTubePlaylistImport(result));
    } else {
      this.showQueueNotification(text);
    }
  }
  async undoYouTubePlaylistImport({ added, playlist, created, appended }) {
    try {
      if (created) {
        this.playlists = this.playlists.filter(p => p.id !== playlist.id);
        await this.savePlaylists();
      } else if (playlist && appended.length) {
        const drop = new Set(appended.map(entry => entry.entryId));
        playlist.songs = playlist.songs.filter(entry => !drop.has(entry.entryId));
        await this.savePlaylist(playlist);
      }
      if (added.length) {
        const drop = new Set(added.map(song => song.id));
        this.songLibrary = this.songLibrary.filter(song => !drop.has(song.id));
        await new Promise((resolve, reject) => {
          const transaction = this.db.transaction([ 'songLibrary' ], 'readwrite');
          const store = transaction.objectStore('songLibrary');
          drop.forEach(id => store.delete(id));
          transaction.oncomplete = () => resolve();
          transaction.onerror = event => reject(event.target.error);
        });
      }
      this.showQueueNotification('Import undone');
    } catch (error) {
      console.error('Error undoing YouTube playlist import:', error);
      this.showNotification('Couldn’t undo the import. Please try again.', 'error');
    }
    this._refreshAfterYouTubePlaylistImport(created ? null : playlist);
  }
  async importMixLabPlaylist() {
    const lab = this.mixLab;
    if (lab.importing || !lab.results.length || lab.importedToken === lab.token) {
      return;
    }
    const token = lab.token;
    const tracks = lab.results.slice();
    const title = this.mixLabTitle(lab.basis);
    lab.importing = {
      token: token,
      done: 0,
      total: tracks.length
    };
    this.syncMixLabImportButton();
    const rows = new Array(tracks.length);
    let cursor = 0;
    const worker = async () => {
      while (cursor < tracks.length) {
        const index = cursor++;
        try {
          rows[index] = await this.resolveMixLabTrack(tracks[index]);
        } catch (error) {
          console.warn('Mix Lab could not find a song to import:', tracks[index].title, error);
        }
        lab.importing.done += 1;
        this.syncMixLabImportButton();
      }
    };
    try {
      await Promise.all([ worker(), worker(), worker() ]);
      const library = new Map(this.songLibrary.map(song => [ song.videoId, song ]));
      const ids = new Set(this.songLibrary.map(song => song.id));
      const seen = new Set();
      const added = [];
      const entries = [];
      rows.forEach((row, index) => {
        if (!row || !row.yt_id || seen.has(row.yt_id)) {
          return;
        }
        seen.add(row.yt_id);
        const owned = library.get(row.yt_id);
        const name = owned ? owned.name : tracks[index].title;
        const author = owned ? owned.author || '' : tracks[index].artist;
        if (!owned) {
          let id = Date.now() + added.length;
          while (ids.has(id)) {
            id += 1;
          }
          ids.add(id);
          added.push({
            id: id,
            name: name,
            author: author,
            videoId: row.yt_id,
            favorite: false,
            lyrics: '',
            addedOn: (new Date()).toISOString()
          });
        }
        entries.push({
          videoId: row.yt_id,
          name: name,
          author: author,
          entryId: Date.now() + Math.random() * 1e4
        });
      });
      if (!entries.length) {
        this.showNotification('Couldn’t find any of these songs on YouTube. Try again later.', 'error');
        return;
      }
      const name = this.uniquePlaylistName(title);
      if (added.length) {
        await this.addImportedSongsOneByOne(added);
      }
      await this.createImportedPlaylists([ {
        name: name,
        songs: entries
      } ]);
      lab.importedToken = token;
      const searchTerm = this.elements.librarySearch ? this.elements.librarySearch.value.trim() : '';
      searchTerm === '' ? this.renderLibraryView() : this.renderSongLibrary(searchTerm.toLowerCase());
      this.updatePlaylistSelection();
      this.renderPlaylists();
      const missing = tracks.length - entries.length;
      this.showNotification(`Saved "${name}" to your playlists with ${entries.length} songs${missing ? `, ${missing} couldn’t be found` : ''}`, 'success');
    } catch (error) {
      console.error('Mix Lab import failed:', error);
      this.showNotification('Couldn’t save this mix. Please try again.', 'error');
    } finally {
      lab.importing = null;
      this.syncMixLabLibraryState();
      this.syncMixLabImportButton();
    }
  }
  appendMixLabRows(tracks) {
    const lab = this.mixLab;
    const list = lab.resultsEl.querySelector('.mix-lab-list');
    if (!list) {
      return;
    }
    const template = document.createElement('template');
    template.innerHTML = tracks.map(track => this.mixLabRowHtml(track)).join('');
    template.content.querySelectorAll('.mix-lab-row').forEach(row => lab.rows.set(row.dataset.mixKey, row));
    list.append(template.content);
  }
  mixLabRowHtml(track) {
    const title = this.escapeHtml(track.title);
    const artist = this.escapeHtml(track.artist);
    const from = this.escapeHtml(track.because.map(seed => this.mixLabSeedLabel(seed)).join(', '));
    const cover = track.thumb ? `<img class="mix-lab-row__cover" src="${this.escapeHtml(track.thumb)}" alt="" loading="lazy" decoding="async">` : '<span class="mix-lab-row__cover"><i class="fas fa-music"></i></span>';
    const addClass = track.inLibrary ? ' is-added' : '';
    const addState = track.inLibrary ? ' disabled title="In your library"' : ' title="Add to library"';
    return `<li class="mix-lab-row" data-mix-key="${this.escapeHtml(track.key)}"><button type="button" class="mix-lab-row__index" data-mix-action="row" aria-label="Play ${title} by ${artist}"><span class="mix-lab-row__num"></span><i class="fas fa-play mix-lab-row__play"></i><span class="mix-lab-row__eq" aria-hidden="true"><span></span><span></span><span></span></span></button><span class="mix-lab-row__main">${cover}<span class="mix-lab-row__text"><span class="mix-lab-row__title" title="${title}">${title}</span><span class="mix-lab-row__artist">${artist}</span></span></span><span class="mix-lab-row__from" title="From ${from}">${from}</span><span class="mix-lab-row__time">${track.duration ? this.formatTime(track.duration) : ''}</span><span class="mix-lab-row__actions"><button type="button" class="mix-lab-row__btn mix-lab-row__add${addClass}" data-mix-action="add" aria-label="Add ${title} to your library"${addState}><i class="fas ${track.inLibrary ? 'fa-check' : 'fa-plus'}"></i></button><button type="button" class="mix-lab-row__btn" data-mix-action="hide" aria-label="Hide ${title}" title="Hide"><i class="fas fa-xmark"></i></button></span></li>`;
  }
  findMixLabTrack(key) {
    return this.mixLab && key ? this.mixLab.results.find(track => track.key === key) : null;
  }
  findMixLabRow(key) {
    return this.mixLab.rows.get(key);
  }
  updateMixLabTrack(track) {
    const add = this.findMixLabRow(track.key)?.querySelector('.mix-lab-row__add');
    if (!add) {
      return;
    }
    add.disabled = track.inLibrary || track.busy === 'add';
    add.classList.toggle('is-added', track.inLibrary);
    add.title = track.inLibrary ? 'In your library' : 'Add to library';
    add.querySelector('i').className = track.busy === 'add' ? 'fas fa-circle-notch fa-spin' : track.inLibrary ? 'fas fa-check' : 'fas fa-plus';
  }
  syncMixLabLibraryState() {
    const lab = this.mixLab;
    if (!lab || !lab.results.length) {
      return;
    }
    const ids = new Set(this.songLibrary.map(song => song.videoId));
    lab.results.forEach(track => {
      const row = lab.resolved.get(track.searchKey);
      const inLibrary = Boolean(row && ids.has(row.yt_id));
      if (inLibrary !== track.inLibrary) {
        track.inLibrary = inLibrary;
        this.updateMixLabTrack(track);
      }
    });
  }
  async prefetchMixLabResolutions(tracks, token) {
    const lab = this.mixLab;
    const keys = tracks.map(track => track.searchKey).filter(key => !lab.resolved.has(key));
    if (!keys.length) {
      this.syncMixLabLibraryState();
      return;
    }
    try {
      await this.initSupabaseForFindSongs();
      const {data: data, error: error} = await this.supabase.from('global_song_cache').select('*').in('search_key', keys);
      if (error) {
        throw error;
      }
      (data || []).forEach(row => lab.resolved.set(row.search_key, row));
      if (token === lab.token) {
        this.syncMixLabLibraryState();
      }
    } catch (error) {
      console.warn('Mix Lab cache lookup failed:', error);
    }
  }
  async resolveMixLabTrack(track) {
    const lab = this.mixLab;
    const key = track.searchKey || this.normalizeGlobalLibrarySearchKey(track.title, track.artist);
    if (!lab.resolved.has(key)) {
      lab.resolved.set(key, await this.resolveGlobalLibrarySongYouTubeId(track.title, track.artist));
    }
    return {
      ...lab.resolved.get(key),
      name: track.title,
      artist: track.artist
    };
  }
  async addMixLabTrackToLibrary(key) {
    const track = this.findMixLabTrack(key);
    if (!track || track.busy || track.inLibrary) {
      return;
    }
    track.busy = 'add';
    this.updateMixLabTrack(track);
    try {
      const row = await this.resolveMixLabTrack(track);
      track.busy = null;
      if (this.songLibrary.some(song => song.videoId === row.yt_id)) {
        this.syncMixLabLibraryState();
        this.showNotification(`"${track.title}" is already in your library`, 'success');
        return;
      }
      this.populateAddSongToLibraryModalFromGlobalLibrary(row, () => this.syncMixLabLibraryState());
    } catch (error) {
      console.error('Mix Lab add failed:', error);
      this.showNotification(`Couldn't find "${track.title}" on YouTube`, 'error');
    } finally {
      track.busy = null;
      this.updateMixLabTrack(track);
    }
  }
  hideMixLabTrack(key) {
    const lab = this.mixLab;
    if (!this.findMixLabTrack(key)) {
      return;
    }
    lab.dismissed.add(key);
    lab.results = lab.results.filter(track => track.key !== key);
    this.findMixLabRow(key)?.remove();
    lab.rows.delete(key);
    this.updateMixLabSummary();
    const playlist = this.currentPlaylist;
    if (playlist && playlist.mixLab) {
      const index = playlist.songs.findIndex(song => song.mixKey === key);
      if (index !== -1 && index !== this.currentSongIndex) {
        playlist.songs.splice(index, 1);
        if (index < this.currentSongIndex) {
          this.currentSongIndex -= 1;
        }
        this.updatePlayerUI();
        if (this.isSidebarVisible) {
          this.renderPlaylistSidebar();
        }
      }
    }
    if (!lab.results.length) {
      this.buildMixLab(true);
    }
  }
  mixLabTrackSong(track) {
    const row = this.mixLab.resolved.get(track.searchKey);
    return {
      id: `mix:${track.key}`,
      entryId: `mix:${track.key}`,
      mixKey: track.key,
      searchKey: track.searchKey,
      name: track.title,
      author: track.artist,
      videoId: row ? row.yt_id : null,
      thumbnailUrl: track.coverBig || track.cover
    };
  }
  isMixLabActive() {
    const lab = this.mixLab;
    return Boolean(lab && lab.playlist && this.currentPlaylist === lab.playlist && lab.playlist.token === lab.token);
  }
  toggleMixLabPlayback() {
    if (this.isMixLabActive()) {
      this.togglePlayPause();
    } else {
      this.playMixLab(null, false);
    }
  }
  playMixLabTrack(key) {
    if (this.isMixLabActive()) {
      const index = this.currentPlaylist.songs.findIndex(song => song.mixKey === key);
      if (index === this.currentSongIndex) {
        this.togglePlayPause();
        return;
      }
      if (index !== -1) {
        this.playSongFromPlaylist(index);
        return;
      }
    }
    this.playMixLab(key, false);
  }
  playMixLab(key, shuffle) {
    const lab = this.mixLab;
    if (!lab.results.length) {
      return;
    }
    const tracks = shuffle ? this._shuffleArray(lab.results.slice()) : lab.results.slice();
    const playlist = {
      id: 'mix-lab',
      name: this.mixLabTitle(lab.basis),
      mixLab: true,
      token: lab.token,
      seeds: lab.basis.slice(),
      songs: tracks.map(track => this.mixLabTrackSong(track))
    };
    lab.playlist = playlist;
    this.currentPlaylist = playlist;
    this.currentSongIndex = Math.max(0, key ? playlist.songs.findIndex(song => song.mixKey === key) : 0);
    this.currentSong = playlist.songs[this.currentSongIndex];
    this.playSongById(this.currentSong.videoId);
    this.updateCurrentSongDisplay();
    if (this.isSidebarVisible) {
      this.renderPlaylistSidebar();
    }
    this._discordScheduleSend();
  }
  async playMixLabSong(song) {
    const playlist = this.currentPlaylist;
    if (this.ytPlayer && this.ytPlayerReady && this.isPlaying && !this.isLocalPlayback) {
      try {
        this.ytPlayer.pauseVideo();
      } catch (error) {
        console.warn('Could not pause before the next mix song:', error);
      }
    }
    this.syncMixLabPlayback();
    let row;
    try {
      row = await this.resolveMixLabTrack({
        title: song.name,
        artist: song.author,
        searchKey: song.searchKey
      });
    } catch (error) {
      console.warn('Mix Lab could not find a song on YouTube:', song.name, error);
      if (this.currentSong !== song) {
        return;
      }
      this.mixLabMisses = (this.mixLabMisses || 0) + 1;
      if (this.mixLabMisses >= 3) {
        this.mixLabMisses = 0;
        this.isPlaying = false;
        this.updatePlayerUI();
        this.showNotification('Couldn’t load the songs in this mix. Check your connection and try again.', 'error');
        return;
      }
      this.playNextSong();
      return;
    }
    this.mixLabMisses = 0;
    song.videoId = song.videoId || row.yt_id;
    if (this.currentSong === song && this.currentPlaylist === playlist) {
      this.playSongById(song.videoId);
      this.updateCurrentSongDisplay();
    }
  }
  prepareMixLabAhead() {
    const playlist = this.currentPlaylist;
    const next = playlist.songs[this.currentSongIndex + 1];
    if (next && !next.videoId) {
      this.resolveMixLabTrack({
        title: next.name,
        artist: next.author,
        searchKey: next.searchKey
      }).then(row => {
        next.videoId = next.videoId || row.yt_id;
      }).catch(error => console.warn('Mix Lab could not look up the next song:', error));
    }
    if (this.currentSongIndex >= playlist.songs.length - 3) {
      this.extendMixLabPlaylist(playlist).catch(error => console.warn('Mix Lab could not add more songs:', error));
    }
  }
  syncMixLabPlayback() {
    const lab = this.mixLab;
    if (!lab || lab.status !== 'ready') {
      return;
    }
    const active = this.isMixLabActive();
    const current = active ? this.currentSong : null;
    const view = {
      active: active,
      key: current ? current.mixKey : null,
      loading: Boolean(current && !current.videoId),
      playing: Boolean(active && this.isPlaying)
    };
    const last = lab.view;
    if (last && last.active === view.active && last.key === view.key && last.loading === view.loading && last.playing === view.playing) {
      return;
    }
    lab.view = view;
    const hero = lab.resultsEl.querySelector('.mix-lab-hero');
    if (hero) {
      hero.classList.toggle('is-active', active);
      const play = hero.querySelector('.mix-lab-hero__play');
      play.querySelector('i').className = view.playing ? 'fas fa-pause' : 'fas fa-play';
      play.title = view.playing ? 'Pause' : 'Play';
      play.setAttribute('aria-label', view.playing ? 'Pause mix' : 'Play mix');
    }
    if (last && last.key && last.key !== view.key) {
      this.paintMixLabRow(lab.rows.get(last.key), false, false, false);
    }
    if (view.key) {
      this.paintMixLabRow(lab.rows.get(view.key), true, view.loading, view.playing);
    }
  }
  paintMixLabRow(row, current, loading, playing) {
    if (!row) {
      return;
    }
    row.classList.toggle('is-current', current);
    row.classList.toggle('is-loading', loading);
    row.classList.toggle('is-playing', current && playing && !loading);
    row.querySelector('.mix-lab-row__play').className = `fas mix-lab-row__play ${loading ? 'fa-circle-notch fa-spin' : current && playing ? 'fa-pause' : 'fa-play'}`;
  }
  async loadRecommendations() {
    if (this.recommendationsLoadedAt && Date.now() - this.recommendationsLoadedAt < 18e5) {
      return;
    }
    const loaded = await Promise.all([ this.loadBillboardHot100Top3(), this.loadRandomRecommendations() ]);
    this.recommendationsLoadedAt = loaded.every(Boolean) ? Date.now() : 0;
  }
  async loadRandomRecommendations() {
    try {
      if (!this.randomRecommendationPool) {
        await this.initSupabaseForFindSongs();
        const {data: randomSongs, error: error} = await this.supabase.from('songs').select('id, name, artist, yt_id').limit(100);
        if (error) {
          throw error;
        }
        this.randomRecommendationPool = randomSongs || [];
      }
      this.displayRandomRecommendations(this._shuffleArray(this.randomRecommendationPool.slice()).slice(0, 3));
      return true;
    } catch (error) {
      console.error('Error loading random recommendations:', error);
      document.getElementById('randomSongsContainer').innerHTML = '<div style="color: var(--text-secondary); font-size: 12px;">Unable to load recommendations</div>';
      return false;
    }
  }
  displayRandomRecommendations(songs) {
    const container = document.getElementById('randomSongsContainer');
    if (!songs || songs.length === 0) {
      container.innerHTML = '<div style="color: var(--text-secondary); font-size: 12px;">No recommendations available</div>';
      return;
    }
    container.innerHTML = songs.map(song => {
      const youtubeUrl = `https://www.youtube.com/watch?v=${song.yt_id}`;
      const thumbnailUrl = `https://i.ytimg.com/vi/${song.yt_id}/mqdefault.jpg`;
      return `\n\t            <div class="recommendation-song-item" data-call="samplePlayTemporarySong" data-args="${this.callArgs(youtubeUrl)}" style="cursor: pointer;" title="Click to preview">\n\t                <img src="${this.escapeHtml(thumbnailUrl)}" \n\t                     alt="Thumbnail" \n\t                     class="song-thumbnail" loading="lazy" decoding="async" \n\t                     data-fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='30' viewBox='0 0 40 30'%3E%3Crect fill='%23ddd' width='40' height='30'/%3E%3Ctext x='20' y='18' text-anchor='middle' font-size='8' fill='%23666'%3E♪%3C/text%3E%3C/svg%3E">\n\t                <div class="recommendation-song-info">\n\t                    <div class="recommendation-song-name">${this.escapeHtml(song.name)}</div>\n\t                    <div class="recommendation-song-author">by ${this.escapeHtml(song.artist || 'Unknown')}</div>\n\t                </div>\n\t            </div>\n\t        `;
    }).join('');
  }
  async loadBillboardHot100Top3() {
    try {
      await this.initSupabaseForFindSongs();
      const {data: top3Songs, error: error} = await this.supabase.from('billboard_top_3').select('*').order('position');
      if (error) {
        throw error;
      }
      this.displayBillboardHot100Top3(top3Songs || []);
      return true;
    } catch (error) {
      console.error('Error loading Billboard Hot 100 top 3:', error);
      document.getElementById('topSongsContainer').innerHTML = '<div style="color: var(--text-secondary); font-size: 12px;">Unable to load Billboard Hot 100</div>';
      return false;
    }
  }
  displayBillboardHot100Top3(top3Songs) {
    const container = document.getElementById('topSongsContainer');
    if (!top3Songs || top3Songs.length === 0) {
      container.innerHTML = '<div style="color: var(--text-secondary); font-size: 12px;">No Billboard Hot 100 data available</div>';
      document.getElementById('billboardLastUpdated').innerHTML = '';
      return;
    }
    if (top3Songs[0]?.last_updated) {
      const lastUpdated = new Date(top3Songs[0].last_updated);
      const timeAgo = this.getTimeAgo(lastUpdated);
      document.getElementById('billboardLastUpdated').innerHTML = `Updated ${timeAgo} • <a href="https://www.billboard.com/charts/hot-100/" target="_blank" style="color: var(--accent-color); text-decoration: none;">View Official Chart</a>`;
    }
    container.innerHTML = top3Songs.map(song => {
      const thumbnailUrl = this.getYouTubeThumbnail(song.youtube_url);
      return `\n            <div class="recommendation-song-item" data-call="samplePlayTemporarySong" data-args="${this.callArgs(song.youtube_url)}" style="cursor: pointer;" title="Click to preview">\n                <img src="${this.escapeHtml(thumbnailUrl)}" \n                     alt="Thumbnail" \n                     class="song-thumbnail" \n                     data-fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='30' viewBox='0 0 40 30'%3E%3Crect fill='%23ddd' width='40' height='30'/%3E%3Ctext x='20' y='18' text-anchor='middle' font-size='8' fill='%23666'%3E♪%3C/text%3E%3C/svg%3E">\n                <div class="recommendation-song-info">\n                    <div class="recommendation-song-name">${this.escapeHtml(song.song)}</div>\n                    <div class="recommendation-song-author">by ${this.escapeHtml(song.artist)}</div>\n                </div>\n            </div>\n        `;
    }).join('');
  }
  getTimeAgo(date) {
    const now = new Date();
    const updateTime = new Date(date);
    const seconds = Math.floor((now - updateTime) / 1e3);
    if (seconds < 10) {
      return 'just now';
    }
    const intervals = {
      year: 31536e3,
      month: 2592e3,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
      }
    }
    return `${seconds} second${seconds !== 1 ? 's' : ''} ago`;
  }
  async openBillboardHot100Modal() {
    try {
      await this.initSupabaseForFindSongs();
      const {data: allSongs, error: error} = await this.supabase.from('billboard_hot_100').select('*').order('this_week');
      if (error) {
        throw error;
      }
      this.displayBillboardHot100FullModal(allSongs || []);
    } catch (error) {
      console.error('Error loading full Billboard Hot 100:', error);
      alert('Error loading Billboard Hot 100 chart');
    }
  }
  displayBillboardHot100FullModal(songs) {
    const modal = document.createElement('div');
    modal.className = 'billboard-hot-100-modal ui-overlay';
    modal.id = 'billboardHot100Modal';
    modal.innerHTML = `\n        <div class="billboard-modal-content ui-modal ui-modal--full">\n            <div class="billboard-modal-header ui-modal__header">\n                <h2 class="ui-modal__title"><i class="fas fa-chart-line"></i> Billboard Hot 100</h2>\n                <button class="billboard-close-btn ui-modal__close" title="Close" data-call="closeBillboardHot100Modal"><i class="fas fa-times"></i></button>\n            </div>\n            <div class="billboard-songs-container ui-modal__body">\n                ${songs.map(song => this.createBillboardSongElementInModal(song)).join('')}\n            </div>\n        </div>\n    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        this.closeBillboardHot100Modal();
      }
    });
  }
  createBillboardSongElementInModal(song) {
    const isRising = song.last_week && song.last_week > song.this_week;
    const isFalling = song.last_week && song.last_week < song.this_week;
    const isNew = !song.last_week || song.weeks_on_chart === 1;
    const isSteady = song.last_week === song.this_week;
    const isPeakPosition = song.this_week === song.peak_position;
    let movementIndicator = '';
    let movementClass = '';
    if (isNew) {
      movementIndicator = '<span class="billboard-new-badge">NEW</span>';
      movementClass = 'billboard-new';
    } else if (isRising) {
      const movement = song.last_week - song.this_week;
      movementIndicator = `<span class="billboard-rising">▲ ${movement}</span>`;
      movementClass = 'billboard-rising-item';
    } else if (isFalling) {
      const movement = song.this_week - song.last_week;
      movementIndicator = `<span class="billboard-falling">▼ ${movement}</span>`;
      movementClass = 'billboard-falling-item';
    } else if (isSteady) {
      movementIndicator = '<span class="billboard-steady">—</span>';
      movementClass = 'billboard-steady-item';
    }
    const thumbnailUrl = this.getYouTubeThumbnail(song.youtube_url);
    return `\n        <div class="billboard-song-item ${movementClass}">\n            <div class="billboard-position-badge ${isPeakPosition ? 'billboard-peak' : ''}">#${this.escapeHtml(song.this_week)}</div>\n            <img src="${this.escapeHtml(thumbnailUrl)}" \n                 alt="${this.escapeHtml(song.song)}" \n                 class="billboard-song-thumbnail" loading="lazy" decoding="async"\n                 data-fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Crect fill='%23ddd' width='60' height='60'/%3E%3Ctext x='30' y='35' text-anchor='middle' font-size='14' fill='%23666'%3E♪%3C/text%3E%3C/svg%3E">\n            <div class="billboard-song-details">\n                <div class="billboard-song-title">${this.escapeHtml(song.song)}</div>\n                <div class="billboard-song-artist">${this.escapeHtml(song.artist)}</div>\n                <div class="billboard-song-stats">\n                    <span class="billboard-stat">Peak: #${this.escapeHtml(song.peak_position)}</span>\n                    <span class="billboard-stat">Weeks: ${this.escapeHtml(song.weeks_on_chart)}</span>\n                    ${song.last_week ? `<span class="billboard-stat">Last: #${this.escapeHtml(song.last_week)}</span>` : ''}\n                </div>\n            </div>\n            <div class="billboard-song-actions">\n                ${movementIndicator}\n                <button class="billboard-add-btn" \n                        data-call="addBillboardSongToLibrary" data-args="${this.callArgs(song.song, song.artist, song.youtube_url)}"\n                        title="Add to Library">+ Add</button>\n                <button class="billboard-play-btn" \n\t\t\t\t        data-call="samplePlayTemporarySong" data-args="${this.callArgs(song.youtube_url)}"\n\t\t\t\t        title="Preview song">▶</button>\n            </div>\n        </div>\n    `;
  }
  async addBillboardSongToLibrary(songName, artist, youtubeUrl) {
    const videoId = this.extractYouTubeId(youtubeUrl);
    if (!videoId) {
      this.showNotification('Invalid YouTube URL', 'error');
      return;
    }
    if (this.songLibrary.some(song => song.videoId === videoId)) {
      this.showNotification('This song is already in your library', 'error');
      return;
    }
    const newSong = {
      id: Date.now(),
      name: songName,
      author: artist,
      videoId: videoId,
      favorite: false
    };
    this.songLibrary.push(newSong);
    try {
      await this.saveSongLibrary();
      this.renderSongLibrary();
      this.updatePlaylistSelection();
      this.showNotification(`Added "${songName}" to library!`, 'success');
    } catch (error) {
      console.error('Error adding song to library:', error);
      this.showNotification('Failed to save song. Please try again.', 'error');
    }
  }
  closeBillboardHot100Modal() {
    const modal = document.getElementById('billboardHot100Modal');
    if (modal) {
      modal.remove();
    }
  }
  getYouTubeThumbnail(youtubeUrl) {
    const videoId = this.extractYouTubeId(youtubeUrl);
    return videoId ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` : '';
  }
  async refreshRandomRecommendations() {
    await this.loadRandomRecommendations();
  }
  async searchYouTubeForLibraryMatches(searchTerm, pageToken = null) {
    const maxResults = 5;
    const effectiveSearchTerm = this.topicKeywordEnabled ? `${searchTerm} "topic"` : searchTerm;
    this._setYouTubeSearchBusy(true);
    try {
      return await this._requestYouTubeLibraryMatches(effectiveSearchTerm, maxResults, pageToken);
    } finally {
      this._setYouTubeSearchBusy(false);
    }
  }
  _setYouTubeSearchBusy(busy) {
    this._youtubeSearchPending = Math.max(0, (this._youtubeSearchPending || 0) + (busy ? 1 : -1));
    const active = this._youtubeSearchPending > 0;
    const bar = this.elements.librarySearchProgress;
    if (bar) {
      bar.classList.toggle('is-loading', active);
      bar.classList.toggle('is-done', !active);
    }
    if (active) {
      this.elements.songLibrary.setAttribute('aria-busy', 'true');
    } else {
      this.elements.songLibrary.removeAttribute('aria-busy');
    }
  }
  async _requestYouTubeLibraryMatches(effectiveSearchTerm, maxResults, pageToken) {
    const MAX_RETRIES = 5;
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      const keyIndex = this.youtubeKeyIndexFor(effectiveSearchTerm, attempt);
      try {
        let url = `/api/youtube?query=${encodeURIComponent(effectiveSearchTerm)}&maxResults=${maxResults}&type=combined&keyIndex=${keyIndex}`;
        if (pageToken) {
          url += `&pageToken=${encodeURIComponent(pageToken)}`;
        }
        const response = await this.apiFetch(url);
        const result = await response.json();
        if (result.status !== 200) {
          if (result.status === 403) {
            this.exhaustedYouTubeKeys.add(keyIndex);
            console.warn(`API key index ${keyIndex} quota exceeded, retrying with a different key`);
            continue;
          }
          throw new Error(`YouTube API error: ${result.status}`);
        }
        const data = result.data;
        if (data.error && data.error.code === 403) {
          this.exhaustedYouTubeKeys.add(keyIndex);
          console.warn(`API key index ${keyIndex} quota exceeded, retrying with a different key`);
          continue;
        }
        return {
          items: data.items || [],
          nextPageToken: data.nextPageToken || null
        };
      } catch (error) {
        console.error(`YouTube API attempt ${attempt + 1} failed:`, error);
      }
    }
    throw new Error('Unable to complete search after multiple attempts — please try again shortly');
  }
  renderYouTubeLibrarySearchResults(results, searchTerm, nextPageToken = null) {
    this.currentLibrarySearchTerm = searchTerm;
    this.currentLibraryNextPageToken = nextPageToken;
    this.elements.songLibrary.classList.remove('is-compact-view');
    const fragment = document.createDocumentFragment();
    const replaceTarget = this.getReplaceTargetSong();
    if (replaceTarget) {
      const banner = document.createElement('div');
      banner.className = 'youtube-replace-banner';
      banner.innerHTML = `\n        <i class="fas fa-arrows-rotate"></i>\n        <span>Pick the correct video for <strong>${this.escapeHtml(replaceTarget.name)}</strong></span>\n        <button type="button" class="youtube-replace-cancel-btn"><i class="fas fa-times"></i> Cancel</button>\n    `;
      fragment.appendChild(banner);
    }
    const youtubeResultsContainer = document.createElement('div');
    youtubeResultsContainer.classList.add('youtube-library-results');
    results.forEach(video => {
      const card = this.createYouTubeLibraryResultCard(video);
      youtubeResultsContainer.appendChild(card);
    });
    fragment.appendChild(youtubeResultsContainer);
    if (nextPageToken) {
      const loadMoreBtn = document.createElement('button');
      loadMoreBtn.id = 'loadMoreYouTubeBtn';
      loadMoreBtn.className = 'load-more-youtube-btn';
      loadMoreBtn.textContent = 'Load more results';
      loadMoreBtn.addEventListener('click', () => this.loadMoreYouTubeLibraryResults());
      fragment.appendChild(loadMoreBtn);
    }
    this.elements.songLibrary.innerHTML = '';
    this.elements.songLibrary.appendChild(fragment);
    this.showYouTubeSearchSuggestion(searchTerm);
  }
  async loadMoreYouTubeLibraryResults() {
    if (!this.currentLibraryNextPageToken || !this.currentLibrarySearchTerm) {
      return;
    }
    const btn = document.getElementById('loadMoreYouTubeBtn');
    if (btn) {
      btn.textContent = 'Loading...';
      btn.disabled = true;
    }
    try {
      const {items: items, nextPageToken: nextPageToken} = await this.searchYouTubeForLibraryMatches(this.currentLibrarySearchTerm, this.currentLibraryNextPageToken);
      this.currentLibraryNextPageToken = nextPageToken;
      const container = this.elements.songLibrary.querySelector('.youtube-library-results');
      items.forEach(video => {
        const card = this.createYouTubeLibraryResultCard(video);
        container.appendChild(card);
      });
      if (nextPageToken) {
        btn.textContent = 'Load more results';
        btn.disabled = false;
      } else {
        btn?.remove();
      }
    } catch (error) {
      console.error('Failed to load more results:', error);
      if (btn) {
        btn.textContent = 'Load more results';
        btn.disabled = false;
      }
    }
  }
  createYouTubeLibraryResultCard(video) {
    const videoId = video.id.videoId;
    const title = this.decodeHtmlEntities(video.snippet.title);
    const channel = this.decodeHtmlEntities(video.snippet.channelTitle);
    const publishedAt = new Date(video.snippet.publishedAt);
    const thumbnail = video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium.url;
    const uploadDate = this.formatYouTubeUploadDate(publishedAt);
    const viewCount = video.statistics?.viewCount ? this.formatYouTubeViewCount(parseInt(video.statistics.viewCount)) : null;
    const meta = viewCount ? `${viewCount} • ${uploadDate}` : uploadDate;
    const actionButton = this.getReplaceTargetSong() ? `<button class="youtube-result-replace-btn" data-video-id="${this.escapeHtml(videoId)}" title="Use this video for the song">\n                <i class="fas fa-arrows-rotate"></i> Replace\n            </button>` : `<button class="youtube-result-add-btn" data-video-id="${this.escapeHtml(videoId)}" data-title="${this.escapeHtml(title)}" data-channel="${this.escapeHtml(channel)}">\n                <i class="fas fa-plus"></i> Add\n            </button>`;
    const card = document.createElement('div');
    card.classList.add('youtube-library-result-card');
    card.innerHTML = `\n        <img src="${this.escapeHtml(thumbnail)}" alt="${this.escapeHtml(title)}" class="youtube-result-thumbnail" loading="lazy" decoding="async">\n        <div class="youtube-result-info">\n            <div class="youtube-result-title">${this.escapeHtml(title)}</div>\n            <div class="youtube-result-channel">${this.escapeHtml(channel)}</div>\n            <div class="youtube-result-meta">${meta}</div>\n        </div>\n        <div class="youtube-result-actions">\n            <button class="youtube-result-preview-btn" data-video-id="${this.escapeHtml(videoId)}" title="Preview">\n                <i class="fas fa-play"></i> Preview\n            </button>\n            ${actionButton}\n        </div>\n    `;
    return card;
  }
  setupYouTubeLibraryResultsDelegation() {
    this.elements.songLibrary.addEventListener('click', e => {
      const previewBtn = e.target.closest('.youtube-result-preview-btn');
      if (previewBtn) {
        const videoId = previewBtn.dataset.videoId;
        const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
        this.samplePlayTemporarySong(youtubeUrl);
        return;
      }
      const replaceBtn = e.target.closest('.youtube-result-replace-btn');
      if (replaceBtn) {
        this.replaceSongVideoFromSearch(replaceBtn.dataset.videoId);
        return;
      }
      if (e.target.closest('.youtube-replace-cancel-btn')) {
        this.cancelSongVideoReplacement();
        return;
      }
      const addBtn = e.target.closest('.youtube-result-add-btn');
      if (!addBtn) {
        return;
      }
      const videoId = addBtn.dataset.videoId;
      const title = addBtn.dataset.title;
      const channel = addBtn.dataset.channel;
      this.autofillYouTubeVideoFromSearch(videoId, title, channel);
    });
  }
  getReplaceTargetSong() {
    if (this.replaceTargetSongId === null) {
      return null;
    }
    return this.songLibrary.find(song => song.id === this.replaceTargetSongId) || null;
  }
  async startSongVideoReplacement(songId, songName, songAuthor) {
    this.replaceTargetSongId = songId;
    const searchTerm = [ songName, songAuthor ].filter(Boolean).join(' ').trim();
    if (this.elements.librarySearch) {
      this.elements.librarySearch.value = searchTerm;
    }
    this.elements.songLibrary.classList.remove('is-compact-view');
    this.elements.songLibrary.innerHTML = '<div class="empty-library-message"><i class="fas fa-circle-notch fa-spin"></i> Searching YouTube for a replacement…</div>';
    try {
      const {items: items, nextPageToken: nextPageToken} = await this.searchYouTubeForLibraryMatches(searchTerm);
      if (items.length > 0) {
        this.renderYouTubeLibrarySearchResults(items, searchTerm, nextPageToken);
      } else {
        this.cancelSongVideoReplacement();
        this.showNotification('No videos found for that search.', 'error');
      }
    } catch (error) {
      console.error('Replacement search failed:', error);
      this.cancelSongVideoReplacement();
      this.showNotification('YouTube search failed. Please try again.', 'error');
    }
  }
  cancelSongVideoReplacement() {
    this.replaceTargetSongId = null;
    if (this.elements.librarySearch) {
      this.elements.librarySearch.value = '';
    }
    this.hideYouTubeSearchSuggestion();
    this.renderLibraryView();
  }
  async replaceSongVideoFromSearch(videoId) {
    const song = this.getReplaceTargetSong();
    if (!song) {
      this.cancelSongVideoReplacement();
      this.showNotification('That song is no longer in your library.', 'error');
      return;
    }
    if (song.videoId === videoId) {
      this.showNotification('That video is already linked to this song.', 'error');
      return;
    }
    const duplicate = this.songLibrary.find(other => other.videoId === videoId && other.id !== song.id);
    if (duplicate) {
      this.showNotification(`"${duplicate.name}" already uses that video.`, 'error');
      return;
    }
    const songName = song.name;
    try {
      await this.updateSongDetails(song.id, song.name, song.author || '', videoId, song.lyrics || '');
      this.cancelSongVideoReplacement();
      this.showNotification(`Replaced the video for "${songName}".`, 'success');
    } catch (error) {
      console.error('Error replacing song video:', error);
      this.showNotification('Failed to replace the video.', 'error');
    }
  }
  formatYouTubeViewCount(count) {
    if (count >= 1e9) {
      return `${(count / 1e9).toFixed(1)}B views`;
    } else if (count >= 1e6) {
      return `${(count / 1e6).toFixed(1)}M views`;
    } else if (count >= 1e3) {
      return `${(count / 1e3).toFixed(1)}K views`;
    } else {
      return `${count} views`;
    }
  }
  autofillYouTubeVideoFromSearch(videoId, title, channel) {
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    this.openLibraryModal();
    this.elements.songUrlInput.value = youtubeUrl;
    this.elements.songNameInput.value = title;
    this.elements.songAuthorInput.value = this.stripYouTubeTopicSuffix(channel);
    this.handleUrlPaste();
    this.elements.librarySearch.value = '';
    this.hideYouTubeSearchSuggestion();
  }
  formatYouTubeUploadDate(date) {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);
    if (diffYears > 0) {
      return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
    } else if (diffMonths > 0) {
      return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
    } else if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else {
      return 'Today';
    }
  }
  async loadKeybinds() {
    const saved = await this.getSetting('keybinds');
    this._applyKeybinds(saved && typeof saved === 'object' ? saved : undefined);
  }
  _keybindsFromRows(rows) {
    const saved = new Map((Array.isArray(rows) ? rows : []).map(row => [ row?.category, row?.settings ]));
    const current = saved.get('keybindsV2');
    if (current && typeof current === 'object') {
      return current;
    }
    const legacy = saved.get('keybinds');
    return legacy && typeof legacy === 'object' ? this._migrateKeybinds(legacy) : null;
  }
  _migrateKeybinds(legacy) {
    const binds = {};
    if (legacy && typeof legacy === 'object') {
      Object.entries(legacy).forEach(([action, code]) => {
        const id = action.replace(/2$/, '');
        if (Object.hasOwn(AdvancedMusicPlayer.KEYBIND_ACTIONS, id) && typeof code === 'string') {
          binds[id] = binds[id] || [];
          if (code) {
            binds[id].push(code);
          }
        }
      });
    }
    return {
      binds
    };
  }
  _applyKeybinds({binds, values} = {}) {
    const actions = AdvancedMusicPlayer.KEYBIND_ACTIONS;
    const used = new Set();
    const claim = list => (Array.isArray(list) ? list : []).filter(bind => {
      if (typeof bind !== 'string' || !bind || used.has(bind)) {
        return false;
      }
      used.add(bind);
      return true;
    });
    const saved = binds && typeof binds === 'object' ? binds : {};
    const next = {};
    Object.keys(actions).forEach(id => {
      if (Array.isArray(saved[id])) {
        next[id] = claim(saved[id]);
      }
    });
    const kept = Array.isArray(values) ? values.filter(item => item && Object.hasOwn(AdvancedMusicPlayer.KEYBIND_VALUES, item.type)).map(item => ({
      type: item.type,
      value: this._keybindValue(item.type, item.value),
      keys: claim(item.keys)
    })) : null;
    Object.keys(actions).forEach(id => {
      next[id] = next[id] || claim(actions[id][2]);
    });
    this.valueKeybinds = kept || AdvancedMusicPlayer.KEYBIND_VALUE_DEFAULTS.map(([type, value, keys]) => ({
      type,
      value,
      keys: claim(keys)
    }));
    this.keybinds = next;
    this._buildKeyIndex();
  }
  _keybindValue(type, raw) {
    const spec = AdvancedMusicPlayer.KEYBIND_VALUES[type];
    if (spec.options) {
      return Object.hasOwn(spec.options, raw) ? raw : spec.value;
    }
    const number = Number(raw);
    if (raw === '' || !Number.isFinite(number)) {
      return spec.value;
    }
    return Math.min(spec.max, Math.max(spec.min, Math.round(number / spec.step) * spec.step));
  }
  _buildKeyIndex() {
    const index = new Map();
    const prefixes = new Set();
    const add = (bind, target) => {
      index.set(bind, target);
      for (let end = bind.indexOf(' '); end !== -1; end = bind.indexOf(' ', end + 1)) {
        prefixes.add(bind.slice(0, end));
      }
    };
    Object.entries(this.keybinds).forEach(([id, list]) => list.forEach(bind => add(bind, id)));
    this.valueKeybinds.forEach(item => item.keys.forEach(bind => add(bind, item)));
    this._keyIndex = index;
    this._keyPrefixes = prefixes;
  }
  saveKeybinds() {
    this._buildKeyIndex();
    return this.saveSetting('keybinds', {
      binds: this.keybinds,
      values: this.valueKeybinds
    }).catch(error => console.error('Could not save keyboard shortcuts:', error));
  }
  _keyStep(event) {
    return `${event.ctrlKey ? 'Ctrl+' : ''}${event.altKey ? 'Alt+' : ''}${event.shiftKey ? 'Shift+' : ''}${event.metaKey ? 'Meta+' : ''}${event.code}`;
  }
  _isTyping() {
    const field = document.activeElement;
    return Boolean(field) && (field.isContentEditable || field.tagName === 'TEXTAREA' || field.tagName === 'INPUT' && !AdvancedMusicPlayer.NON_TEXT_INPUTS.has(field.type));
  }
  _onShortcutKey(e) {
    if (e.isComposing || !e.code || AdvancedMusicPlayer.MODIFIER_KEY.test(e.code)) {
      return;
    }
    const index = this._keyIndex;
    const strict = this._keyStep(e);
    if (this._isTyping()) {
      this._clearKeySequence();
      const target = index.get(strict);
      if (target !== undefined && (target === 'closeDialog' || /(^|\+)(Ctrl|Alt|Meta)\+/.test(strict)) && this.runKeybind(target, e)) {
        e.preventDefault();
      }
      return;
    }
    const loose = e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey ? e.code : strict;
    const match = prefix => {
      for (const step of strict === loose ? [ strict ] : [ strict, loose ]) {
        const seq = prefix ? `${prefix} ${step}` : step;
        if (index.has(seq) || this._keyPrefixes.has(seq)) {
          return seq;
        }
      }
      return '';
    };
    if (e.repeat) {
      const seq = this._keySeq ? '' : match('');
      if (seq) {
        e.preventDefault();
        const target = index.get(seq);
        if (target !== undefined && !this._keyPrefixes.has(seq) && this._keybindRepeats(target)) {
          this.runKeybind(target, e);
        }
      }
      return;
    }
    const pending = this._keySeq;
    this._clearKeySequence();
    let seq = pending ? match(pending) : '';
    if (pending && !seq && index.has(pending)) {
      this.runKeybind(index.get(pending), null);
    }
    seq = seq || match('');
    if (!seq) {
      return;
    }
    e.preventDefault();
    const target = index.get(seq);
    if (!this._keyPrefixes.has(seq)) {
      this.runKeybind(target, e);
      return;
    }
    this._keySeq = seq;
    this._keySeqTimer = setTimeout(() => {
      this._keySeq = '';
      if (target !== undefined) {
        this.runKeybind(target, null);
      }
    }, target === undefined ? 1000 : 400);
  }
  _clearKeySequence() {
    clearTimeout(this._keySeqTimer);
    this._keySeq = '';
  }
  _keybindRepeats(target) {
    return typeof target === 'string' ? Boolean(AdvancedMusicPlayer.KEYBIND_ACTIONS[target][3]) : Boolean(AdvancedMusicPlayer.KEYBIND_VALUES[target.type].repeat);
  }
  runKeybind(target, event) {
    if (typeof target !== 'string') {
      this._runValueKeybind(target);
      return true;
    }
    switch (target) {
     case 'togglePlayPause':
      this.togglePlayPause();
      break;

     case 'previousSong':
      this.playPreviousSong();
      break;

     case 'nextSong':
      this.playNextSong();
      break;

     case 'restartSong':
      this.restartCurrentSong();
      break;

     case 'seekBackward':
      this.seekBy(-5);
      break;

     case 'seekForward':
      this.seekBy(5);
      break;

     case 'toggleLoop':
      this.toggleLoop();
      break;

     case 'togglePlaylistLoop':
      this.togglePlaylistLoop();
      break;

     case 'toggleAutoplay':
      this.toggleAutoplay();
      this.showQueueNotification(this.isAutoplayEnabled ? 'Autoplay on' : 'Autoplay off');
      break;

     case 'shuffleQueue':
      this.shuffleQueue();
      break;

     case 'toggleFavorite':
      this.favoriteCurrentSong();
      break;

     case 'volumeUp':
      this.adjustVolume(0.1);
      break;

     case 'volumeDown':
      this.adjustVolume(-0.1);
      break;

     case 'volumeUpFine':
      this.adjustVolume(0.01);
      break;

     case 'volumeDownFine':
      this.adjustVolume(-0.01);
      break;

     case 'toggleMute':
      this.toggleMute();
      break;

     case 'speedUp':
      this.stepPlaybackSpeed(1);
      break;

     case 'speedDown':
      this.stepPlaybackSpeed(-1);
      break;

     case 'toggleControlBar':
      this.toggleControlBar();
      break;

     case 'togglePlaylistSidebar':
      this.togglePlaylistSidebar();
      break;

     case 'cycleTab':
      this.cycleToNextTab();
      break;

     case 'showQueue':
      this.showQueueOverlay();
      break;

     case 'toggleVideoFullscreen':
      if (this.ytPlayer && this.elements.currentSongName.textContent !== 'No Song Playing') {
        this.toggleVideoFullscreen();
      }
      break;

     case 'toggleMiniplayer':
      this.toggleMiniplayer();
      break;

     case 'toggleMusicExplorer':
      this.toggleAdditionalDetails();
      break;

     case 'toggleLyricsStage':
      if (this.lyricsStage?.open) {
        this.closeLyricsStage();
      } else {
        this.openLyricsStage(this.lyricsStageMode || localStorage.getItem('lyricsStageMode'));
      }
      break;

     case 'focusSearch':
      this.focusLibrarySearch();
      break;

     case 'toggleTheme':
      this.toggleTheme();
      break;

     case 'openTimer':
      this.openTimerModal();
      break;

     case 'openSettings':
      this.openSettingsSection(null);
      break;

     case 'openShortcuts':
      this.openSettingsSection('keybinds');
      document.getElementById('keybindsSearch')?.focus();
      break;

     case 'closeDialog':
      {
        if (event && this._typingKey(event)) {
          return false;
        }
        const dismissed = this.dismissNotifications();
        return this.closeTopLayer() || dismissed;
      }
    }
    return true;
  }
  _runValueKeybind(item) {
    switch (item.type) {
     case 'setVolume':
      this.setVolume(item.value);
      this.showVolumeIndicator(item.value);
      break;

     case 'setSpeed':
      this.setPlaybackSpeed(item.value);
      this.showVolumeIndicator(0, `Speed: ${item.value}x`);
      break;

     case 'seekBy':
      this.seekBy(item.value);
      break;

     case 'seekToPercent':
      this.seekToFraction(item.value / 100);
      break;

     case 'goToTab':
      this.switchTab(item.value);
      break;
    }
  }
  dismissNotifications() {
    const toasts = document.querySelectorAll('.notification, .undo-toast, .queue-notification');
    toasts.forEach(toast => toast.remove());
    clearTimeout(this._undoToastTimer);
    const indicator = document.getElementById('volumeIndicator');
    const shown = indicator?.style.opacity === '1';
    if (shown) {
      clearTimeout(this.volumeIndicatorTimeout);
      indicator.style.transition = 'none';
      indicator.style.opacity = '0';
      void indicator.offsetWidth;
      indicator.style.transition = 'opacity 0.3s';
    }
    return toasts.length > 0 || shown;
  }
  toggleMute() {
    const current = Number(this.elements.volumeSlider?.value ?? this.savedVolume ?? 0);
    const next = current > 0 ? 0 : this._unmuteVolume || 50;
    if (current > 0) {
      this._unmuteVolume = current;
    }
    this.setVolume(next);
    this.showVolumeIndicator(next, next ? `Volume: ${Math.round(next)}%` : 'Muted');
  }
  stepPlaybackSpeed(direction) {
    const speed = Math.min(2, Math.max(0.25, Math.round((Number(this.currentSpeed) || 1) * 4 + direction) / 4));
    this.setPlaybackSpeed(speed);
    this.showVolumeIndicator(0, `Speed: ${speed}x`);
  }
  seekToFraction(fraction) {
    const local = this.isLocalPlayback && this.localAudio;
    if (!local && !(this.ytPlayer && this.ytPlayerReady)) {
      return;
    }
    try {
      const duration = local ? this.localAudio.duration : this.ytPlayer.getDuration();
      if (duration) {
        this.seekBy(duration * fraction - (local ? this.localAudio.currentTime : this.ytPlayer.getCurrentTime()));
      }
    } catch (error) {
      console.warn('Seek failed:', error);
    }
  }
  favoriteCurrentSong() {
    const playing = this.currentSong;
    const song = playing && (this.songLibrary.find(item => item.id === playing.id) || playing.videoId && this.songLibrary.find(item => item.videoId === playing.videoId));
    if (!song) {
      this.showQueueNotification('Play a song from your library first');
      return;
    }
    this.toggleFavorite(song.id);
    this.showQueueNotification(song.favorite ? 'Added to Favourites' : 'Removed from Favourites');
  }
  focusLibrarySearch() {
    this.switchTab('library');
    const input = document.getElementById('librarySearch');
    input?.focus();
    input?.select();
  }
  openSettingsSection(section) {
    const open = this.elements.settingsModal?.style.display === 'flex';
    if (open && !section) {
      this.handleCloseSettings();
      return;
    }
    if (!open) {
      this.handleOpenSettings();
    }
    if (section) {
      this.showSettingsSection(section);
    }
  }
  getKeyDisplayName(code) {
    if (!code) {
      return 'Not set';
    }
    if (/^Key[A-Z]$/.test(code)) {
      return code.slice(3);
    }
    if (/^Digit\d$/.test(code)) {
      return code.slice(5);
    }
    if (/^Numpad\d$/.test(code)) {
      return `Num ${code.slice(6)}`;
    }
    return AdvancedMusicPlayer.KEY_NAMES[code] || code;
  }
  formatKeyStep(step) {
    const parts = step.split('+');
    const code = parts.pop();
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    return [ ...parts.map(mod => mod === 'Meta' ? mac ? 'Cmd' : 'Win' : mod === 'Alt' && mac ? 'Option' : mod), this.getKeyDisplayName(code) ].join(' + ');
  }
  formatKeybind(bind) {
    const steps = bind.split(' ');
    if (steps.length > 1 && steps.every(step => step === steps[0])) {
      return `${this.formatKeyStep(steps[0])} ×${steps.length}`;
    }
    return steps.map(step => this.formatKeyStep(step)).join(', then ');
  }
  _fillKeybindChip(chip, bind) {
    const steps = bind.split(' ');
    const same = steps.length > 1 && steps.every(step => step === steps[0]);
    (same ? [ steps[0] ] : steps).forEach((step, i) => {
      if (i) {
        chip.append(UI.el('span', 'keybind-then', 'then'));
      }
      const key = document.createElement('kbd');
      key.textContent = this.formatKeyStep(step);
      chip.append(key);
    });
    if (same) {
      chip.append(UI.el('span', 'keybind-then', `×${steps.length}`));
    }
  }
  _keybindList(target) {
    return typeof target === 'string' ? this.keybinds[target] : target.keys;
  }
  _keybindLabel(target) {
    if (typeof target === 'string') {
      return AdvancedMusicPlayer.KEYBIND_ACTIONS[target][1];
    }
    const spec = AdvancedMusicPlayer.KEYBIND_VALUES[target.type];
    return `${spec.label} ${spec.options ? spec.options[target.value] : target.value + spec.unit}`;
  }
  withCloseKey(label) {
    const key = this.keybinds.closeDialog?.[0];
    return key ? `${label} (${this.formatKeybind(key)})` : label;
  }
  renderKeybindsPanel() {
    const root = document.getElementById('keybindsList');
    if (!root) {
      return;
    }
    if (!this._keybindsPanelReady) {
      this._keybindsPanelReady = true;
      this._setupKeybindsPanel(root);
    }
    const {KEYBIND_GROUPS, KEYBIND_ACTIONS, KEYBIND_VALUES} = AdvancedMusicPlayer;
    root.replaceChildren(...KEYBIND_GROUPS.map(([group, title, icon]) => {
      const card = UI.el('section', 'keybind-category');
      const list = UI.el('div', 'keybind-items');
      Object.entries(KEYBIND_ACTIONS).forEach(([id, [home, label, defaults]]) => {
        if (home !== group) {
          return;
        }
        const name = UI.el('span', 'keybind-label');
        name.textContent = label;
        const keys = this.keybinds[id];
        const controls = [];
        if (keys.join() !== defaults.join()) {
          const reset = UI.button('', {
            variant: 'ghost',
            size: 'sm',
            icon: 'fa-undo',
            className: 'keybind-reset'
          });
          reset.title = defaults.length ? `Restore the default (${defaults.map(bind => this.formatKeybind(bind)).join(', ')})` : 'Restore the default (none)';
          reset.setAttribute('aria-label', reset.title);
          controls.push(reset);
        }
        const row = this._keybindRow(name, keys, controls, label);
        row.dataset.action = id;
        list.append(row);
      });
      this.valueKeybinds.forEach((item, i) => {
        if (KEYBIND_VALUES[item.type].group === group) {
          list.append(this._keybindValueRow(item, i));
        }
      });
      const adders = UI.el('div', 'keybind-adders');
      Object.entries(KEYBIND_VALUES).forEach(([type, spec]) => {
        if (spec.group === group) {
          const add = UI.button(spec.add, {
            variant: 'ghost',
            size: 'sm',
            icon: 'fa-plus',
            className: 'keybind-new'
          });
          add.dataset.type = type;
          adders.append(add);
        }
      });
      card.append(UI.el('h4', '', `${UI.icon(icon)} ${title}`), list, adders);
      return card;
    }));
    this.filterKeybinds();
  }
  _keybindRow(name, keys, controls, label) {
    const row = UI.el('div', 'keybind-item');
    const box = UI.el('div', 'keybind-keys');
    keys.forEach(bind => {
      const waits = this._keyPrefixes.has(bind);
      const chip = UI.el('span', waits ? 'keybind-chip keybind-chip--waits' : 'keybind-chip');
      chip.title = waits ? `${this.formatKeybind(bind)} also starts a longer shortcut, so it runs after a short pause` : this.formatKeybind(bind);
      this._fillKeybindChip(chip, bind);
      const remove = UI.button('', {
        variant: 'ghost',
        size: 'sm',
        icon: 'fa-times',
        className: 'keybind-remove'
      });
      remove.dataset.bind = bind;
      remove.title = `Remove ${this.formatKeybind(bind)}`;
      remove.setAttribute('aria-label', remove.title);
      chip.append(remove);
      box.append(chip);
    });
    const add = UI.button('', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-plus',
      className: 'keybind-add'
    });
    add.title = keys.length ? 'Add another shortcut' : 'Add a shortcut';
    add.setAttribute('aria-label', `${add.title} for ${label}`);
    box.append(add, ...controls);
    row.append(name, box);
    row.dataset.search = `${label} ${keys.map(bind => this.formatKeybind(bind)).join(' ')}`.toLowerCase();
    return row;
  }
  _keybindValueRow(item, i) {
    const spec = AdvancedMusicPlayer.KEYBIND_VALUES[item.type];
    const name = UI.el('label', 'keybind-label keybind-label--value');
    let field;
    if (spec.options) {
      field = UI.el('select', 'ui-select keybind-value');
      Object.entries(spec.options).forEach(([value, text]) => field.add(new Option(text, value)));
    } else {
      field = UI.el('input', 'ui-input keybind-value');
      Object.assign(field, {
        type: 'number',
        min: spec.min,
        max: spec.max,
        step: spec.step
      });
    }
    field.value = item.value;
    const unit = UI.el('span', 'keybind-unit');
    unit.textContent = spec.unit?.trim() || '';
    name.append(spec.label, field, unit);
    const remove = UI.button('', {
      variant: 'ghost',
      size: 'sm',
      icon: 'fa-trash-alt',
      className: 'keybind-delete'
    });
    remove.title = 'Delete this action';
    remove.setAttribute('aria-label', remove.title);
    const row = this._keybindRow(name, item.keys, [ remove ], this._keybindLabel(item));
    row.dataset.value = i;
    return row;
  }
  _setupKeybindsPanel(root) {
    root.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) {
        return;
      }
      if (button.classList.contains('keybind-new')) {
        this.addValueKeybind(button.dataset.type);
        return;
      }
      const row = button.closest('.keybind-item');
      const target = row?.dataset.action || this.valueKeybinds[row?.dataset.value];
      if (!target) {
        return;
      }
      if (button.classList.contains('keybind-add')) {
        this.startKeybindRecording(target, button);
      } else if (button.classList.contains('keybind-remove')) {
        this.removeKeybind(target, button.dataset.bind);
      } else if (button.classList.contains('keybind-reset')) {
        this.resetKeybind(target);
      } else if (button.classList.contains('keybind-delete')) {
        this.valueKeybinds.splice(Number(row.dataset.value), 1);
        this.saveKeybinds();
        this.renderKeybindsPanel();
      }
    });
    root.addEventListener('change', e => {
      const field = e.target.closest('.keybind-value');
      const row = field?.closest('.keybind-item');
      const item = row && this.valueKeybinds[row.dataset.value];
      if (!item) {
        return;
      }
      item.value = this._keybindValue(item.type, field.value);
      field.value = item.value;
      row.dataset.search = `${this._keybindLabel(item)} ${item.keys.map(bind => this.formatKeybind(bind)).join(' ')}`.toLowerCase();
      this.saveKeybinds();
    });
    const search = document.getElementById('keybindsSearch');
    search?.addEventListener('input', () => this.filterKeybinds());
    search?.addEventListener('keydown', e => {
      if (e.key === 'Escape' && search.value) {
        e.stopPropagation();
        search.value = '';
        this.filterKeybinds();
      }
    });
  }
  filterKeybinds() {
    const query = document.getElementById('keybindsSearch')?.value.trim().toLowerCase() || '';
    let shown = 0;
    document.querySelectorAll('#keybindsList .keybind-category').forEach(card => {
      let count = 0;
      card.querySelectorAll('.keybind-item').forEach(row => {
        const match = !query || row.dataset.search.includes(query);
        row.hidden = !match;
        count += match ? 1 : 0;
      });
      card.querySelector('.keybind-adders').hidden = Boolean(query);
      card.hidden = Boolean(query) && !count;
      shown += count;
    });
    const empty = document.getElementById('keybindsEmpty');
    if (empty) {
      empty.hidden = shown > 0;
    }
  }
  startKeybindRecording(target, button) {
    this.stopKeybindRecording();
    const live = UI.el('span', 'keybind-chip keybind-chip--recording', 'Press keys');
    button.replaceWith(live);
    const steps = [];
    const finish = () => {
      this.stopKeybindRecording();
      if (steps.length) {
        this.addKeybind(target, steps.join(' '));
      } else {
        live.replaceWith(button);
        button.focus();
      }
    };
    const onKey = e => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat || !e.code || AdvancedMusicPlayer.MODIFIER_KEY.test(e.code)) {
        return;
      }
      const step = this._keyStep(e);
      if (!steps.length && step === 'Escape' && target !== 'closeDialog') {
        finish();
        return;
      }
      steps.push(step);
      live.replaceChildren();
      this._fillKeybindChip(live, steps.join(' '));
      clearTimeout(this._keyRecording.timer);
      this._keyRecording.timer = setTimeout(finish, steps.length < 4 ? 900 : 0);
    };
    const onPointer = e => {
      if (!live.contains(e.target)) {
        finish();
      }
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onPointer, true);
    this._keyRecording = {
      onKey,
      onPointer,
      timer: 0
    };
  }
  stopKeybindRecording() {
    const recording = this._keyRecording;
    if (!recording) {
      return;
    }
    clearTimeout(recording.timer);
    window.removeEventListener('keydown', recording.onKey, true);
    window.removeEventListener('pointerdown', recording.onPointer, true);
    this._keyRecording = null;
  }
  async addKeybind(target, bind) {
    if (bind === 'Alt+Shift+KeyG') {
      this.showQueueNotification('Alt + Shift + G is kept for guide mode');
      this.renderKeybindsPanel();
      return;
    }
    const owner = this._keyIndex.get(bind);
    if (owner !== undefined && owner !== target) {
      const move = await this._confirmKeybind(`${this.formatKeybind(bind)} already does "${this._keybindLabel(owner)}". Move it to "${this._keybindLabel(target)}"?`, 'Move it');
      if (!move) {
        this.renderKeybindsPanel();
        return;
      }
      const from = this._keybindList(owner);
      from.splice(from.indexOf(bind), 1);
    }
    const list = this._keybindList(target);
    if (!list.includes(bind)) {
      list.push(bind);
    }
    this.saveKeybinds();
    this.renderKeybindsPanel();
  }
  removeKeybind(target, bind) {
    const list = this._keybindList(target);
    const at = list.indexOf(bind);
    if (at !== -1) {
      list.splice(at, 1);
      this.saveKeybinds();
    }
    this.renderKeybindsPanel();
  }
  resetKeybind(id) {
    this.keybinds[id] = AdvancedMusicPlayer.KEYBIND_ACTIONS[id][2].filter(bind => {
      const owner = this._keyIndex.get(bind);
      return owner === undefined || owner === id;
    });
    this.saveKeybinds();
    this.renderKeybindsPanel();
  }
  addValueKeybind(type) {
    const spec = AdvancedMusicPlayer.KEYBIND_VALUES[type];
    this.valueKeybinds.push({
      type,
      value: spec.value,
      keys: []
    });
    this.saveKeybinds();
    this.renderKeybindsPanel();
    const field = document.querySelector(`#keybindsList [data-value="${this.valueKeybinds.length - 1}"] .keybind-value`);
    field?.focus();
    field?.select?.();
  }
  async resetKeybindsToDefault() {
    if (!await this._confirmKeybind('Put every shortcut back to its default? Actions you added, such as Set volume to, go back to the four defaults.', 'Reset all')) {
      return;
    }
    this._applyKeybinds({});
    this.saveKeybinds();
    this.renderKeybindsPanel();
  }
  _confirmKeybind(message, confirmLabel) {
    return new Promise(resolve => {
      let answer = false;
      const dialog = UI.modal({
        title: 'Keyboard shortcuts',
        icon: 'fa-keyboard',
        size: 'sm',
        onClose: () => resolve(answer)
      });
      const text = UI.el('p', 'keybind-confirm');
      text.textContent = message;
      dialog.body.append(text);
      const confirm = UI.button(confirmLabel, {
        variant: 'primary',
        onClick: () => {
          answer = true;
          dialog.close();
        }
      });
      dialog.addFooter(UI.button('Cancel', {
        variant: 'ghost',
        onClick: () => dialog.close()
      }), confirm);
      dialog.open();
      confirm.focus();
    });
  }
  async loadDiscordSettings() {
    try {
      const tx = this.db.transaction([ 'settings' ], 'readonly');
      const req = tx.objectStore('settings').get('discordRPC');
      return new Promise(resolve => {
        req.onsuccess = () => {
          if (req.result) {
            this.discordEnabled = req.result.enabled || false;
          }
          resolve();
        };
        req.onerror = () => resolve();
      });
    } catch (error) {}
  }
  async saveDiscordSettings() {
    this.applyToolbarLayout();
    try {
      const tx = this.db.transaction([ 'settings' ], 'readwrite');
      tx.objectStore('settings').put({
        name: 'discordRPC',
        enabled: this.discordEnabled
      });
    } catch (error) {}
  }
  async openDiscordModal() {
    document.getElementById('discordRpcModal')?.classList.add('active');
    await this._discordSyncFields();
    this._discordRefreshModal();
  }
  closeDiscordModal() {
    document.getElementById('discordRpcModal')?.classList.remove('active');
  }
  initDiscordConnection() {
    if (this.discordWs?.readyState === WebSocket.OPEN || this.discordWs?.readyState === WebSocket.CONNECTING) {
      return;
    }
    this._discordConnecting = true;
    this._discordWsOk = false;
    this._discordApiOk = false;
    this._discordAppFound = false;
    this._discordLastError = null;
    this.discordConnected = false;
    this._discordRefreshModal();
    this.updateDiscordButtonUI();
    try {
      this.discordWs = new WebSocket('ws://localhost:9112');
      this.discordWs.onopen = () => {
        this._discordConnecting = false;
        this._discordWsOk = true;
        this._discordApiOk = false;
        this._discordAppFound = true;
        this.discordConnected = false;
        this.discordReconnectAttempts = 0;
        this._discordLastError = null;
        this._discordRefreshModal();
        this.updateDiscordButtonUI();
      };
      this.discordWs.onclose = () => {
        if (!this.discordEnabled) {
          return;
        }
        this._discordConnecting = false;
        this.discordConnected = false;
        this._discordWsOk = false;
        this._discordApiOk = false;
        this._discordStopLastUpdateTick();
        this._discordRefreshModal();
        this.updateDiscordButtonUI();
        if (this.discordReconnectAttempts < this.maxDiscordReconnectAttempts) {
          this.discordReconnectAttempts++;
          clearTimeout(this.discordReconnectTimer);
          this.discordReconnectTimer = setTimeout(() => {
            if (this.discordEnabled) {
              this.initDiscordConnection();
            }
          }, 3e3);
        }
      };
      this.discordWs.onerror = () => {
        this._discordConnecting = false;
        this._discordAppFound = false;
        this._discordWsOk = false;
        this._discordApiOk = false;
        this.discordConnected = false;
        this._discordLastError = 'Cannot reach ws://localhost:9112 — is the SweetEscape desktop app running?';
        if (!this._discordLaunchTimer) {
          this._discordShowError(this._discordLastError);
        }
        this._discordRefreshModal();
        this.updateDiscordButtonUI();
      };
      this.discordWs.onmessage = event => {
        try {
          const r = JSON.parse(event.data);
          if (r.status === 'app_ready') {
            this._discordAppVersion = typeof r.version === 'string' ? r.version : null;
            this._discordLaunchFailed = false;
            this._discordWsOk = true;
            this._discordAppFound = true;
            this._discordApiOk = false;
            this.discordConnected = false;
          } else if (r.status === 'discord_ready') {
            this._discordApiOk = true;
            this.discordConnected = true;
            this._discordLastError = null;
            this._discordLastUpdate = null;
            this._discordShowSuccess('Connected to Discord RPC!');
            this.updateDiscordButtonUI();
            if (this.currentSong && this.isPlaying) {
              this.sendDiscordRPC();
            }
          } else if (r.status === 'backup_request') {
            this._discordSendBackup();
          } else if (r.status === 'restore') {
            this._discordOfferRestore(r);
          } else if (r.status === 'success') {
            this._discordLastUpdate = Date.now();
            this._discordStartLastUpdateTick();
          } else if (r.status === 'error') {
            if (r.stage === 'discord') {
              this._discordWsOk = true;
              this._discordApiOk = false;
              this.discordConnected = false;
              this._discordLastError = r.message;
            } else {
              this._discordApiOk = false;
              this._discordLastError = r.message || 'Discord API error';
            }
            this._discordShowError(this._discordLastError);
            this.updateDiscordButtonUI();
          }
          this._discordRefreshModal();
        } catch (error) {}
      };
    } catch (error) {
      this._discordConnecting = false;
      this._discordLastError = error.message || 'Failed to initialize WebSocket';
      this._discordShowError(this._discordLastError);
      this._discordRefreshModal();
      this.updateDiscordButtonUI();
    }
  }
  closeDiscordConnection() {
    if (this.discordWs?.readyState === WebSocket.OPEN) {
      try {
        this.discordWs.send(JSON.stringify({
          action: 'clear',
          enabled: false
        }));
      } catch (error) {}
      setTimeout(() => {
        this.discordWs?.close();
        this.discordWs = null;
      }, 100);
    } else if (this.discordWs?.readyState === WebSocket.CONNECTING) {
      this.discordWs.close();
      this.discordWs = null;
    }
    clearTimeout(this.discordReconnectTimer);
    this.discordReconnectTimer = null;
    clearInterval(this._discordLaunchTimer);
    this._discordLaunchTimer = null;
    this.discordConnected = false;
    this._discordConnecting = false;
    this._discordWsOk = false;
    this._discordApiOk = false;
    this.discordReconnectAttempts = 0;
    this._discordRefreshModal();
    this.updateDiscordButtonUI();
  }
  async sendDiscordRPC() {
    if (!this.discordEnabled || !this.discordConnected || !this.currentSong) {
      return;
    }
    if (!this.discordWs || this.discordWs.readyState !== WebSocket.OPEN) {
      return;
    }
    const d = await this._discordGetEffective();
    const p = this._discordPlayback();
    try {
      this.discordWs.send(JSON.stringify({
        song: d.song,
        artist: d.artist,
        url: d.url,
        videoId: this.currentSong.videoId || null,
        image: d.thumbnail || null,
        position: p.position,
        duration: p.duration,
        rate: p.rate,
        paused: !this.isPlaying
      }));
      await this._discordSyncPreview();
    } catch (error) {
      console.error('Discord RPC send failed:', error);
    }
  }
  updateDiscordButtonUI() {
    const dot = document.getElementById('discordStatusDot');
    if (!dot) {
      return;
    }
    dot.classList.remove('is-connected', 'is-error', 'is-connecting');
    if (this._discordConnecting) {
      dot.classList.add('is-connecting');
    } else if (this.discordConnected) {
      dot.classList.add('is-connected');
    } else if (this.discordEnabled) {
      dot.classList.add('is-error');
    }
  }
  async _discordRefreshModal() {
    const modal = document.getElementById('discordRpcModal');
    if (!modal?.classList.contains('active')) {
      return;
    }
    const tog = document.getElementById('discordEnabledToggle');
    if (tog) {
      tog.checked = this.discordEnabled;
    }
    const desc = document.getElementById('discordToggleDesc');
    if (desc) {
      desc.textContent = this.discordEnabled ? 'Sharing your activity on Discord' : 'Shows your current song on Discord';
    }
    let state = 'disabled';
    if (this._discordConnecting) {
      state = 'connecting';
    } else if (this.discordConnected) {
      state = 'connected';
    } else if (this.discordEnabled) {
      state = 'disconnected';
    }
    const badge = document.getElementById('discordBadge');
    if (badge) {
      badge.className = 'discord-badge state-' + state;
    }
    const icons = {
      disabled: 'fa-circle-minus',
      connecting: 'fa-circle-notch fa-spin',
      connected: 'fa-circle-check',
      disconnected: 'fa-circle-xmark'
    };
    const titles = {
      disabled: 'Disabled',
      connecting: 'Connecting…',
      connected: 'Connected & Live',
      disconnected: 'Not Connected'
    };
    const subs = {
      disabled: 'Toggle the switch above to enable',
      connecting: 'Looking for the desktop app…',
      connected: 'Your listening activity is live on Discord',
      disconnected: this._discordLastError || 'Connection failed'
    };
    const bi = document.getElementById('discordBadgeIcon');
    if (bi) {
      bi.innerHTML = `<i class="fas ${icons[state]}"></i>`;
    }
    const bt = document.getElementById('discordBadgeTitle');
    if (bt) {
      bt.textContent = titles[state];
    }
    const bs = document.getElementById('discordBadgeSubtitle');
    if (bs) {
      bs.textContent = subs[state];
    }
    this._discordRefreshInstallHint(state);
    this._discordRefreshSteps(state);
    await this._discordSyncPreview();
    this._discordSyncLastUpdate();
    const cb = document.getElementById('discordConnectBtn');
    const db = document.getElementById('discordDisableBtn');
    if (cb) {
      cb.style.display = this.discordEnabled && !this.discordConnected && !this._discordConnecting ? 'inline-flex' : 'none';
    }
    if (db) {
      db.style.display = this.discordConnected ? 'inline-flex' : 'none';
    }
  }
  _discordRefreshSteps(state) {
    const set = (stepId, descId, stepState, desc) => {
      const el = document.getElementById(stepId);
      if (!el) {
        return;
      }
      el.className = 'discord-step step-' + stepState;
      const d = document.getElementById(descId);
      if (d) {
        d.textContent = desc;
      }
      let spinner = el.querySelector('.discord-step-spinner');
      if (stepState === 'pending') {
        if (!spinner) {
          spinner = document.createElement('div');
          spinner.className = 'discord-step-spinner';
          el.appendChild(spinner);
        }
        el.querySelector('.discord-step-icon').innerHTML = '';
      } else {
        spinner?.remove();
        const iconMap = {
          ok: 'fa-check',
          fail: 'fa-times',
          idle: 'fa-circle'
        };
        el.querySelector('.discord-step-icon').innerHTML = `<i class="fas ${iconMap[stepState] || 'fa-circle'}"></i>`;
      }
    };
    if (state === 'disabled') {
      set('discordStep1', 'discordStep1Desc', 'fail', 'Feature is disabled');
      set('discordStep2', 'discordStep2Desc', 'idle', 'Waiting');
      set('discordStep3', 'discordStep3Desc', 'idle', 'Waiting');
      return;
    }
    set('discordStep1', 'discordStep1Desc', 'ok', 'Discord RPC is enabled');
    if (state === 'connecting') {
      set('discordStep2', 'discordStep2Desc', 'pending', 'Connecting to ws://localhost:9112…');
      set('discordStep3', 'discordStep3Desc', 'idle', 'Waiting for WebSocket');
      return;
    }
    if (!this._discordWsOk) {
      set('discordStep2', 'discordStep2Desc', 'fail', 'Cannot reach ws://localhost:9112 — app not running?');
      set('discordStep3', 'discordStep3Desc', 'idle', 'Waiting for WebSocket');
      return;
    }
    set('discordStep2', 'discordStep2Desc', 'ok', this._discordAppVersion ? `Desktop app v${this._discordAppVersion} connected` : 'Desktop app connected');
    if (!this._discordApiOk) {
      set('discordStep3', 'discordStep3Desc', 'fail', 'Desktop app could not reach Discord — is Discord open?');
      return;
    }
    set('discordStep3', 'discordStep3Desc', 'ok', 'Discord API connected — presence is live');
  }
  _discordShowError(msg) {
    const b = document.getElementById('discordErrorBanner');
    const t = document.getElementById('discordErrorText');
    const s = document.getElementById('discordSuccessBanner');
    if (t) {
      t.textContent = msg;
    }
    if (b) {
      b.classList.add('visible');
    }
    if (s) {
      s.classList.remove('visible');
    }
    setTimeout(() => b?.classList.remove('visible'), 6e3);
  }
  _discordShowSuccess(msg) {
    const b = document.getElementById('discordSuccessBanner');
    const t = document.getElementById('discordSuccessText');
    const e = document.getElementById('discordErrorBanner');
    if (t) {
      t.textContent = msg;
    }
    if (b) {
      b.classList.add('visible');
    }
    if (e) {
      e.classList.remove('visible');
    }
    setTimeout(() => b?.classList.remove('visible'), 4e3);
  }
  async _discordSyncPreview() {
    const d = await this._discordGetEffective();
    const el = id => document.getElementById(id);
    if (el('discordPreviewSong')) {
      el('discordPreviewSong').textContent = d.song || 'No song playing';
    }
    if (el('discordPreviewArtist')) {
      el('discordPreviewArtist').textContent = d.artist ? `by ${d.artist}` : '—';
    }
    if (el('discordPreviewUrl')) {
      el('discordPreviewUrl').textContent = d.url || '—';
      el('discordPreviewUrl').href = d.url || '#';
    }
    const thumb = el('discordPreviewThumb');
    if (thumb) {
      thumb.innerHTML = '<i class="fas fa-music"></i>';
      if (d.thumbnail) {
        const img = document.createElement('img');
        img.alt = '';
        img.onload = () => thumb.replaceChildren(img);
        img.src = d.thumbnail;
      }
    }
  }
  async _discordSyncFields() {
    if (!this._discordOverrides) {
      this._discordOverrides = {};
    }
    const a = await this._discordGetAuto();
    const s = id => {
      const e = document.getElementById(id);
      return e ? e : null;
    };
    const set = (id, key, autoVal) => {
      const e = s(id);
      if (e) {
        e.value = this._discordOverrides[key] ?? autoVal;
      }
    };
    set('discordEditSong', 'song', a.song);
    set('discordEditArtist', 'artist', a.artist);
    set('discordEditThumb', 'thumbnail', a.thumbnail);
    await this._discordSyncPreview();
  }
  async _discordOnFieldEdit() {
    if (!this._discordOverrides) {
      this._discordOverrides = {};
    }
    const a = await this._discordGetAuto();
    const handle = (inputId, groupId, badgeId, key, autoVal) => {
      const el = document.getElementById(inputId);
      if (!el) {
        return;
      }
      const modified = el.value !== autoVal;
      this._discordOverrides[key] = modified ? el.value : null;
      document.getElementById(groupId)?.classList.toggle('is-modified', modified);
      const badge = document.getElementById(badgeId);
      if (badge) {
        badge.innerHTML = modified ? '<i class="fas fa-pen"></i> Custom' : '<i class="fas fa-wand-magic-sparkles"></i> Auto';
      }
    };
    handle('discordEditSong', 'discordFieldSong', 'discordBadgeSong', 'song', a.song);
    handle('discordEditArtist', 'discordFieldArtist', 'discordBadgeArtist', 'artist', a.artist);
    handle('discordEditThumb', 'discordFieldThumb', 'discordBadgeThumb', 'thumbnail', a.thumbnail);
    await this._discordSyncPreview();
  }
  async _discordResetFields() {
    this._discordOverrides = {};
    [ 'discordFieldSong', 'discordFieldArtist', 'discordFieldThumb' ].forEach(id => document.getElementById(id)?.classList.remove('is-modified'));
    [ 'discordBadgeSong', 'discordBadgeArtist', 'discordBadgeThumb' ].forEach(id => {
      const e = document.getElementById(id);
      if (e) {
        e.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Auto';
      }
    });
    await this._discordSyncFields();
  }
  _discordSendNow() {
    if (!this.discordConnected) {
      this._discordShowError('Not connected to Discord RPC. Connect first.');
      return;
    }
    this.sendDiscordRPC();
    this._discordShowSuccess('Sent to Discord successfully!');
    const btn = document.getElementById('discordSendNowBtn');
    if (!btn) {
      return;
    }
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
    setTimeout(() => {
      btn.innerHTML = orig;
    }, 1800);
  }
  _discordScheduleSend() {
    clearTimeout(this._discordSendTimer);
    this._discordSendTimer = setTimeout(() => {
      this.sendDiscordRPC();
    }, 1500);
  }
  async _discordGetAuto() {
    const s = this.currentSong;
    const v = s?.videoId || '';
    let thumbnail = '';
    if (v && this._discordThumb?.videoId === v) {
      thumbnail = this._discordThumb.url;
    } else if (v) {
      const maxres = `https://i.ytimg.com/vi/${v}/maxresdefault.jpg`;
      const hq = `https://i.ytimg.com/vi/${v}/hqdefault.jpg`;
      try {
        const res = await fetch(maxres, {
          method: 'HEAD'
        });
        thumbnail = res.ok && Number(res.headers.get('content-length')) > 5e3 ? maxres : hq;
      } catch {
        thumbnail = hq;
      }
      this._discordThumb = {
        videoId: v,
        url: thumbnail
      };
    }
    return {
      song: s?.name || '',
      artist: s?.author || '',
      url: v ? `https://www.youtube.com/watch?v=${v}` : '',
      thumbnail: thumbnail
    };
  }
  async _discordGetEffective() {
    const a = await this._discordGetAuto();
    const o = this._discordOverrides || {};
    return {
      song: o.song ?? a.song,
      artist: o.artist ?? a.artist,
      url: o.url ?? a.url,
      thumbnail: o.thumbnail ?? a.thumbnail
    };
  }
  _discordSyncLastUpdate() {
    const el = document.getElementById('discordLastUpdate');
    const txt = document.getElementById('discordLastUpdateText');
    if (!el || !txt) {
      return;
    }
    if (!this._discordLastUpdate || !this.discordConnected) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';
    const secs = Math.floor((Date.now() - this._discordLastUpdate) / 1e3);
    if (secs < 10) {
      txt.textContent = 'Last sent just now';
    } else if (secs < 60) {
      txt.textContent = `Last sent ${secs}s ago`;
    } else if (secs < 3600) {
      txt.textContent = `Last sent ${Math.floor(secs / 60)}m ago`;
    } else {
      txt.textContent = `Last sent ${Math.floor(secs / 3600)}h ago`;
    }
  }
  _discordStartLastUpdateTick() {
    this._discordStopLastUpdateTick();
    this._discordUpdateTickInterval = setInterval(() => {
      const modal = document.getElementById('discordRpcModal');
      if (modal?.classList.contains('active')) {
        this._discordSyncLastUpdate();
      } else {
        this._discordStopLastUpdateTick();
      }
    }, 15e3);
  }
  _discordStopLastUpdateTick() {
    clearInterval(this._discordUpdateTickInterval);
    this._discordUpdateTickInterval = null;
  }
  _discordPlayback() {
    try {
      if (this.isLocalPlayback && this.localAudio) {
        return {
          position: this.localAudio.currentTime,
          duration: this.localAudio.duration,
          rate: this.localAudio.playbackRate
        };
      }
      if (this.ytPlayer && this.ytPlayerReady) {
        return {
          position: this.ytPlayer.getCurrentTime(),
          duration: this.ytPlayer.getDuration(),
          rate: this.ytPlayer.getPlaybackRate()
        };
      }
    } catch (error) {}
    return {};
  }
  _discordAppOutdated() {
    const have = String(this._discordAppVersion || '0').split('.').map(Number);
    const want = AdvancedMusicPlayer.DISCORD_APP_VERSION.split('.').map(Number);
    for (let i = 0; i < want.length; i++) {
      const diff = (have[i] || 0) - want[i];
      if (diff) {
        return diff < 0;
      }
    }
    return false;
  }
  _discordRefreshInstallHint(state) {
    const hint = document.getElementById('discordInstallHint');
    if (!hint) {
      return;
    }
    const windows = /Windows/i.test(navigator.userAgent);
    const launching = Boolean(this._discordLaunchTimer);
    const outdated = this._discordWsOk && this._discordAppOutdated();
    const missing = !this._discordWsOk && (launching || state === 'disconnected' && !this._discordAppFound);
    hint.classList.toggle('visible', outdated || missing);
    let title = 'Desktop app not running';
    let text = 'Discord only accepts status updates from apps on your computer, so this goes through SweetEscape RPC, a small open-source tray app.';
    if (outdated) {
      title = 'Desktop app update available';
      text = `You're running ${this._discordAppVersion ? 'v' + this._discordAppVersion : 'the original script'}. Version ${AdvancedMusicPlayer.DISCORD_APP_VERSION} includes security updates, shows a progress bar and paused status, reconnects by itself when Discord restarts, and ignores every site except this one.`;
    } else if (launching) {
      title = 'Opening SweetEscape RPC…';
      text = 'If your browser asks, allow it to open the app. If nothing happens, it isn\'t installed yet.';
    } else if (this._discordLaunchFailed) {
      title = 'The app didn\'t answer';
      text = 'If your browser never asked to open SweetEscape RPC, it isn\'t installed yet. Download it and run it once; after that this button can open it.';
    }
    const titleEl = document.getElementById('discordInstallTitle');
    const textEl = document.getElementById('discordInstallText');
    if (titleEl) {
      titleEl.textContent = title;
    }
    if (textEl) {
      textEl.textContent = text;
    }
    const launch = document.getElementById('discordLaunchBtn');
    if (launch) {
      launch.style.display = windows && !outdated ? '' : 'none';
      launch.disabled = launching;
    }
    const download = document.getElementById('discordDownloadLink');
    const label = document.getElementById('discordDownloadLabel');
    if (download && label && !windows) {
      download.href = 'https://github.com/fish-aimf/sweetescape-music-player/tree/main/rpc#install';
      download.target = '_blank';
      label.textContent = 'Run it with Python';
    } else if (label) {
      label.textContent = outdated ? 'Download update' : 'Download for Windows';
    }
  }
  _discordLaunchApp() {
    if (!this.discordEnabled) {
      this.discordEnabled = true;
      this.saveDiscordSettings();
    }
    this._discordLaunchFrame?.remove();
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.src = 'sweetescape-rpc://open';
    document.body.appendChild(frame);
    this._discordLaunchFrame = frame;
    this._discordLaunchFailed = false;
    clearInterval(this._discordLaunchTimer);
    let tries = 0;
    const finish = () => {
      clearInterval(this._discordLaunchTimer);
      this._discordLaunchTimer = null;
      this._discordLaunchFrame?.remove();
      this._discordLaunchFrame = null;
      this._discordLaunchFailed = !this._discordWsOk;
      this._discordRefreshModal();
      this.updateDiscordButtonUI();
    };
    this._discordLaunchTimer = setInterval(() => {
      if (this._discordWsOk || ++tries > 12) {
        finish();
        return;
      }
      if (this.discordWs?.readyState !== WebSocket.OPEN && this.discordWs?.readyState !== WebSocket.CONNECTING) {
        this.discordReconnectAttempts = 0;
        this.initDiscordConnection();
      }
    }, 2500);
    this._discordRefreshModal();
  }
  _discordRetry() {
    if (!this.discordEnabled) {
      this.discordEnabled = true;
      this.saveDiscordSettings();
    }
    if (this.discordWs) {
      this.discordWs.onclose = null;
      this.discordWs.onerror = null;
      this.discordWs.close();
      this.discordWs = null;
    }
    clearTimeout(this.discordReconnectTimer);
    this.discordReconnectTimer = null;
    this.discordReconnectAttempts = 0;
    this._discordConnecting = false;
    this.discordConnected = false;
    this._discordWsOk = false;
    this._discordApiOk = false;
    this._discordAppFound = false;
    this._discordLastError = null;
    this.initDiscordConnection();
    this._discordRefreshModal();
  }
  initDownloadModal() {
    const overlay = document.getElementById('downloadModal');
    const modal = overlay.querySelector('.dl-modal');
    const closeBtn = document.getElementById('dlCloseBtn');
    const modeBtns = document.querySelectorAll('.dl-mode-btn');
    const panels = {
      current: document.getElementById('dlPanelCurrent'),
      search: document.getElementById('dlPanelSearch'),
      url: document.getElementById('dlPanelUrl')
    };
    const currentModeBtn = document.getElementById('dlModeCurrent');
    const currentName = document.getElementById('dlCurrentName');
    const currentAuthor = document.getElementById('dlCurrentAuthor');
    const currentThumb = document.getElementById('dlCurrentThumb');
    const currentDownloaded = document.getElementById('dlCurrentDownloaded');
    const currentAddBtn = document.getElementById('dlCurrentAddBtn');
    const searchInput = document.getElementById('dlSearchInput');
    const searchMeta = document.getElementById('dlSearchMeta');
    const searchResults = document.getElementById('dlSearchResults');
    const urlInput = document.getElementById('dlUrlInput');
    const addUrlBtn = document.getElementById('dlAddUrlBtn');
    const queueSection = document.getElementById('dlQueueSection');
    const queueList = document.getElementById('dlQueueList');
    const downloadAllBtn = document.getElementById('dlDownloadAllBtn');
    const downloadAllLabel = document.getElementById('dlDownloadAllLabel');
    const folderRow = document.getElementById('dlFolderRow');
    const folderName = document.getElementById('dlFolderName');
    const folderPickBtn = document.getElementById('dlFolderPickBtn');
    const folderResetBtn = document.getElementById('dlFolderResetBtn');
    const folderHint = document.getElementById('dlFolderHint');
    const setup = document.getElementById('dlSetup');
    const canPickFolder = !!window.showDirectoryPicker;
    let setupDismissed = false;
    try {
      setupDismissed = localStorage.getItem('dlSetupDismissed') === '1';
    } catch (error) {}
    let chosen = {
      handle: null,
      browser: false
    };
    let saving = Promise.resolve();
    const targetFolder = () => !canPickFolder || chosen.browser ? null : chosen.handle || this.offlineFolder.handle;
    const renderFolder = () => {
      const folder = targetFolder();
      const showSetup = canPickFolder && !folder && !setupDismissed && !this.songLibrary.some(song => song.localFileHandle);
      setup.hidden = !showSetup;
      folderRow.hidden = !canPickFolder || showSetup;
      folderName.textContent = folder ? folder.name : 'Browser downloads';
      folderName.title = folderName.textContent;
      folderResetBtn.hidden = !folder;
      folderHint.hidden = !!folder;
    };
    const setFolder = next => {
      chosen = next;
      if (next.handle && !this.offlineFolder.handle) {
        this.offlineFolder.handle = next.handle;
        this.saveOfflineFolder();
        this.renderOfflineFolder();
        this.showNotification(`${next.handle.name} is now also your music folder, so songs saved there play offline.`, 'success');
      }
      renderFolder();
      this.saveSetting('downloadFolder', next).catch(error => console.warn('Could not save the download folder:', error));
    };
    this.getSetting('downloadFolder').then(saved => {
      if (saved) {
        chosen = {
          handle: typeof saved.handle?.getFileHandle === 'function' ? saved.handle : null,
          browser: saved.browser === true
        };
        renderFolder();
      }
    }).catch(error => console.warn('Could not load the download folder:', error));
    const pickFolder = async () => {
      try {
        const current = targetFolder();
        const handle = await window.showDirectoryPicker({
          id: 'sweetescape-music',
          mode: 'readwrite',
          ...current ? {
            startIn: current
          } : {}
        });
        setFolder({
          handle,
          browser: false
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          this.showNotification('Could not open that folder. Press the button again to choose it.', 'error');
        }
      }
    };
    folderPickBtn.addEventListener('click', pickFolder);
    document.getElementById('dlSetupPickBtn').addEventListener('click', pickFolder);
    document.getElementById('dlSetupDismissBtn').addEventListener('click', () => {
      setupDismissed = true;
      try {
        localStorage.setItem('dlSetupDismissed', '1');
      } catch (error) {}
      renderFolder();
    });
    folderResetBtn.addEventListener('click', () => setFolder({
      handle: null,
      browser: true
    }));
    const folderWritable = async folder => {
      try {
        const access = {
          mode: 'readwrite'
        };
        return await folder.queryPermission(access) === 'granted' || await folder.requestPermission(access) === 'granted';
      } catch (error) {
        return false;
      }
    };
    const fileNameFor = item => {
      const base = String(item.title || item.name || '').replace(/[\\/:*?"<>|~]|\p{C}/gu, ' ').replace(/\s+/g, ' ').replace(/^[. ]+/, '').slice(0, 150).trim();
      return `${base || 'Song'} [${item.videoId}].mp3`;
    };
    const writeFile = async (folder, item) => {
      const response = await fetch(item.link);
      if (!response.ok || /text|json/.test(response.headers.get('content-type') || '')) {
        throw new Error(`The file server answered ${response.status}`);
      }
      const name = fileNameFor(item);
      const existed = await folder.getFileHandle(name).then(() => true, () => false);
      const file = await folder.getFileHandle(name, {
        create: true
      });
      try {
        await response.body.pipeTo(await file.createWritable());
      } catch (error) {
        if (!existed) {
          await folder.removeEntry(name).catch(() => {});
        }
        throw error;
      }
      return file;
    };
    const linkSaved = async (item, file) => {
      const songs = this.songLibrary.filter(song => song.videoId === item.videoId && !song.localFileHandle);
      item.linked = songs.length > 0 || this.songLibrary.some(song => song.videoId === item.videoId && song.localFileName === file.name);
      for (const song of songs) {
        song.localFileHandle = file;
        song.localFileName = file.name;
        await this.saveSingleSong(song);
        this._syncSongRow(song);
      }
      if (songs.length) {
        this.renderOfflineFolder();
      }
    };
    const saveToFolder = async (folder, item) => {
      if (!this.dlQueue.includes(item)) {
        return;
      }
      try {
        const file = await writeFile(folder, item);
        item.opened = true;
        item.saveFailed = false;
        history.set(item.videoId, Date.now());
        saveHistory();
        await linkSaved(item, file).catch(error => console.warn('Could not link the saved file:', error));
        if (item.notify) {
          this.showNotification(`Downloaded “${item.name}”`, 'success');
        }
      } catch (error) {
        console.warn('Could not save the download:', error);
        item.saveFailed = true;
        this.showNotification(`Could not save “${item.name}” to ${folder.name}. Try again or choose another folder.`, 'error');
      }
      item.saving = false;
      renderQueue();
    };
    const downloadItems = async items => {
      const folder = targetFolder();
      if (!folder) {
        items.forEach(startDownload);
        saveHistory();
        renderQueue();
        return;
      }
      if (!await folderWritable(folder)) {
        this.showNotification(`SweetEscape is not allowed to save into ${folder.name}. Allow it when the browser asks, or choose another folder.`, 'error');
        return;
      }
      items.filter(item => !item.saving).forEach(item => {
        item.saving = true;
        saving = saving.then(() => saveToFolder(folder, item));
      });
      renderQueue();
    };
    const track = document.createElement('div');
    const rowsEl = document.createElement('div');
    track.appendChild(rowsEl);
    searchResults.appendChild(track);
    const BUFFER = 8;
    const dateFormat = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium'
    });
    let history;
    try {
      history = new Map(Object.entries(JSON.parse(localStorage.getItem('downloadHistory') || '{}')).filter(([, at]) => Number.isFinite(at)));
    } catch (error) {
      history = new Map();
    }
    let index = null;
    let rows = [];
    let queued = new Set();
    let focusIdx = -1;
    let rowH = 0;
    let paintedStart = -1;
    let paintedEnd = -1;
    let frame = 0;
    const saveHistory = () => {
      try {
        localStorage.setItem('downloadHistory', JSON.stringify(Object.fromEntries(history)));
      } catch (error) {
        console.warn('Could not save download history:', error);
      }
    };
    const downloadedTitle = song => {
      const at = history.get(song.videoId);
      return at ? `Downloaded ${dateFormat.format(at)}` : song.localFileHandle ? 'Linked to a file on this device' : '';
    };
    const downloadedHtml = title => `<span class="song-dl-indicator" title="${this.escapeHtml(title)}"><i class="fas fa-download"></i></span>`;
    const listVisible = () => index !== null && overlay.style.display !== 'none' && panels.search.style.display !== 'none';
    const buildIndex = () => {
      const collator = new Intl.Collator(undefined, {
        sensitivity: 'base',
        numeric: true
      });
      index = this.songLibrary.filter(song => song.videoId).map(song => ({
        song,
        lower: `${song.name || ''}\u0000${song.author || ''}`.toLowerCase(),
        folded: `${this._searchFold(song.name || '')}\u0000${this._searchFold(song.author || '')}`,
        html: ''
      })).sort((a, b) => collator.compare(a.song.name || '', b.song.name || ''));
    };
    const updateMeta = () => {
      const total = index.length;
      if (!total) {
        searchMeta.textContent = '';
        return;
      }
      const done = rows.reduce((n, entry) => n + (history.has(entry.song.videoId) || entry.song.localFileHandle ? 1 : 0), 0);
      const shown = rows.length === total ? '' : `${rows.length.toLocaleString()} of `;
      searchMeta.textContent = `${shown}${total.toLocaleString()} song${total === 1 ? '' : 's'} · ${done.toLocaleString()} downloaded`;
    };
    const rowHtml = i => {
      const entry = rows[i];
      const song = entry.song;
      const title = downloadedTitle(song);
      const inQueue = queued.has(song.videoId);
      if (!entry.html) {
        entry.html = `<div class="dl-result-text"><span class="dl-result-name">${this.escapeHtml(song.name)}</span>${song.author ? `<span class="dl-result-author">${this.escapeHtml(song.author)}</span>` : ''}</div>`;
      }
      return `<div class="dl-result${i === focusIdx ? ' focused' : ''}" data-i="${i}">${entry.html}${title ? downloadedHtml(title) : ''}<button class="dl-result-add" type="button" tabindex="-1" title="${inQueue ? 'In queue' : 'Add to queue'}"${inQueue ? ' disabled' : ''}><i class="fas fa-${inQueue ? 'check' : 'plus'}"></i></button></div>`;
    };
    const paint = force => {
      frame = 0;
      if (index === null) {
        return;
      }
      if (!rows.length) {
        paintedStart = paintedEnd = -1;
        track.style.height = '';
        rowsEl.style.transform = '';
        rowsEl.innerHTML = `<div class="ui-empty"><i class="fas fa-music"></i>${index.length ? `No songs match “${this.escapeHtml(searchInput.value.trim())}”` : 'Your library has no YouTube songs yet'}</div>`;
        return;
      }
      const h = rowH || 52;
      const first = Math.floor(searchResults.scrollTop / h);
      const start = Math.max(0, (Math.floor(first / BUFFER) - 1) * BUFFER);
      const end = Math.min(rows.length, start + Math.ceil(searchResults.clientHeight / h) + BUFFER * 3);
      if (!force && start === paintedStart && end === paintedEnd) {
        return;
      }
      paintedStart = start;
      paintedEnd = end;
      let html = '';
      for (let i = start; i < end; i++) {
        html += rowHtml(i);
      }
      track.style.height = `${rows.length * h}px`;
      rowsEl.style.transform = `translateY(${start * h}px)`;
      rowsEl.innerHTML = html;
      if (!rowH && rowsEl.firstElementChild) {
        rowH = rowsEl.firstElementChild.offsetHeight;
        if (rowH && rowH !== h) {
          paint(true);
        }
      }
    };
    const runSearch = () => {
      if (index === null) {
        buildIndex();
      }
      const term = searchInput.value.toLowerCase().trim();
      if (term) {
        const folded = this._searchFold(term);
        const exact = [];
        const loose = [];
        index.forEach(entry => {
          if (entry.lower.includes(term)) {
            exact.push(entry);
          } else if (folded !== '' && entry.folded.includes(folded)) {
            loose.push(entry);
          }
        });
        rows = exact.concat(loose);
      } else {
        rows = index;
      }
      focusIdx = term && rows.length ? 0 : -1;
      searchResults.scrollTop = 0;
      updateMeta();
      paint(true);
    };
    const refreshList = () => {
      if (listVisible()) {
        updateMeta();
        paint(true);
      }
    };
    const scrollToFocus = () => {
      const h = rowH || 52;
      const top = focusIdx * h;
      if (top < searchResults.scrollTop) {
        searchResults.scrollTop = top;
      } else if (top + h > searchResults.scrollTop + searchResults.clientHeight) {
        searchResults.scrollTop = top + h - searchResults.clientHeight;
      }
      paint(true);
    };
    searchResults.addEventListener('scroll', () => {
      if (!frame) {
        frame = requestAnimationFrame(() => paint(false));
      }
    }, {
      passive: true
    });
    new ResizeObserver(() => {
      if (listVisible()) {
        paint(true);
      }
    }).observe(searchResults);
    searchResults.addEventListener('click', e => {
      const row = e.target.closest('.dl-result');
      if (row) {
        addToQueue(rows[+row.dataset.i].song);
      }
    });
    searchInput.addEventListener('input', runSearch);
    searchInput.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode === 229) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (rows.length) {
          focusIdx = e.key === 'ArrowDown' ? Math.min(focusIdx + 1, rows.length - 1) : Math.max(focusIdx - 1, 0);
          scrollToFocus();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (rows[focusIdx]) {
          addToQueue(rows[focusIdx].song);
        }
        if (searchInput.value) {
          searchInput.value = '';
          runSearch();
        }
      } else if (e.key === 'Escape' && searchInput.value) {
        e.stopPropagation();
        searchInput.value = '';
        runSearch();
      }
    });
    const refreshCurrentPanel = () => {
      const song = this.currentSong;
      if (!song) {
        currentModeBtn.style.display = 'none';
        return;
      }
      currentModeBtn.style.display = '';
      currentName.textContent = song.name || 'Unknown';
      currentAuthor.textContent = song.author || '';
      currentThumb.style.backgroundImage = song.videoId ? `url(https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg)` : '';
      const title = downloadedTitle(song);
      currentDownloaded.style.display = title ? '' : 'none';
      currentDownloaded.title = title;
      const inQueue = queued.has(song.videoId);
      currentAddBtn.disabled = inQueue;
      currentAddBtn.firstElementChild.className = inQueue ? 'fas fa-check' : 'fas fa-plus';
      currentAddBtn.title = inQueue ? 'Already in queue' : title ? 'Add to queue again' : 'Add to queue';
    };
    currentAddBtn.addEventListener('click', () => {
      if (this.currentSong) {
        addToQueue(this.currentSong);
      }
    });
    const setMode = mode => {
      modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
      Object.entries(panels).forEach(([k, el]) => el.style.display = k === mode ? '' : 'none');
      modal.classList.toggle('dl-modal--browse', mode === 'search');
      if (mode === 'search') {
        index === null ? runSearch() : refreshList();
        setTimeout(() => searchInput.focus(), 50);
      }
      if (mode === 'url') {
        setTimeout(() => urlInput.focus(), 50);
      }
    };
    modeBtns.forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
    const open = () => {
      overlay.style.display = 'flex';
      index = null;
      renderFolder();
      refreshCurrentPanel();
      setMode(this.currentSong ? 'current' : 'search');
    };
    const close = () => {
      overlay.style.display = 'none';
      index = null;
      rows = [];
      track.style.height = '';
      rowsEl.textContent = '';
    };
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        close();
      }
    });
    closeBtn.addEventListener('click', close);
    document.getElementById('downloadButton').addEventListener('click', open);
    this.downloadSongs = async (songs, {background = false} = {}) => {
      const list = songs.filter(song => song?.videoId);
      if (!list.length) {
        return;
      }
      const folder = targetFolder();
      const quiet = background && !!folder && (await folder.queryPermission({
        mode: 'readwrite'
      }).catch(() => '')) === 'granted';
      if (!quiet) {
        open();
      }
      const autoSave = quiet || !!folder && await folderWritable(folder);
      for (const song of list) {
        const item = enqueue(song, autoSave);
        if (quiet && item) {
          item.notify = true;
          this.showNotification(item.opened ? `“${item.name}” is already downloaded` : `Downloading “${item.name}”…`);
        }
      }
      renderQueue();
      pump();
    };
    this.downloadSong = (song, options) => this.downloadSongs([ song ], options);
    const addFromUrl = () => {
      const id = this.extractYouTubeId(urlInput.value.trim());
      if (!id) {
        urlInput.style.borderColor = 'var(--error-color)';
        setTimeout(() => urlInput.style.borderColor = '', 1200);
        return;
      }
      addToQueue({
        videoId: id,
        name: id,
        author: ''
      });
      fetch(`/api/song/${id}`).then(r => r.text()).then(html => {
        const m = html.match(/<title>(.*?)<\/title>/);
        if (m) {
          const item = this.dlQueue.find(q => q.videoId === id);
          if (item) {
            item.name = this.decodeHtmlEntities(m[1].replace(/ - .*/, '').trim());
            renderQueue();
          }
        }
      }).catch(() => {});
      urlInput.value = '';
    };
    addUrlBtn.addEventListener('click', addFromUrl);
    urlInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        addFromUrl();
      }
    });
    const addToQueue = (song, autoSave = false) => {
      enqueue(song, autoSave);
      renderQueue();
      pump();
    };
    const enqueue = (song, autoSave) => {
      if (!song.videoId) {
        return;
      }
      const existing = this.dlQueue.find(q => q.videoId === song.videoId);
      if (existing) {
        if (autoSave && existing.status === 'done' && !existing.opened) {
          downloadItems([ existing ]);
        }
        return existing;
      }
      const item = {
        videoId: song.videoId,
        name: song.name,
        author: song.author,
        status: 'idle',
        link: null,
        opened: false,
        autoSave,
        before: !!downloadedTitle(song)
      };
      this.dlQueue.push(item);
      return item;
    };
    const startDownload = item => {
      item.opened = true;
      history.set(item.videoId, Date.now());
      window.open(item.link, '_blank');
    };
    const statusHtml = item => item.saving ? '<span class="dl-spinner"></span> Saving…' : item.saveFailed ? 'Could not save — try again' : item.status === 'idle' ? 'Waiting…' : item.status === 'converting' ? '<span class="dl-spinner"></span> Converting…' : item.status === 'done' && item.linked ? 'Saved · plays offline' : item.status === 'done' && item.opened ? 'Downloaded' : item.status === 'done' ? 'Ready' : item._quotaExceeded ? 'API limit reached' : 'Failed — tap retry';
    const actionHtml = item => item.status === 'done' && !item.opened && !item.saving ? '<button class="dl-qi-download" title="Download"><i class="fas fa-download"></i></button>' : item.status === 'error' ? '<button class="dl-qi-download" title="Retry"><i class="fas fa-redo"></i></button>' : '';
    const renderQueue = () => {
      queued = new Set(this.dlQueue.map(q => q.videoId));
      if (overlay.style.display !== 'none') {
        refreshCurrentPanel();
        refreshList();
      }
      if (!this.dlQueue.length) {
        queueSection.style.display = 'none';
        queueList.textContent = '';
        return;
      }
      queueSection.style.display = '';
      const totalDone = this.dlQueue.filter(q => q.status === 'done').length;
      const notOpened = this.dlQueue.filter(q => q.status === 'done' && !q.opened && !q.saving).length;
      if (this.dlQueue.some(q => q.saving)) {
        downloadAllLabel.textContent = notOpened > 0 ? `Download rest (${notOpened})` : 'Saving…';
      } else if (this.dlQueue.some(q => q.opened)) {
        downloadAllLabel.textContent = notOpened > 0 ? `Download rest (${notOpened})` : 'All downloaded';
      } else {
        downloadAllLabel.textContent = `Download all (${totalDone}/${this.dlQueue.length})`;
      }
      downloadAllBtn.disabled = notOpened === 0;
      queueList.innerHTML = this.dlQueue.map((item, i) => `<div class="dl-queue-item${item.opened ? ' dl-qi-opened' : ''}" data-idx="${i}"><div class="dl-qi-thumb" style="background-image:url(https://i.ytimg.com/vi/${encodeURIComponent(item.videoId)}/mqdefault.jpg)"></div><div class="dl-qi-info"><div class="dl-qi-name">${this.escapeHtml(item.name)}</div><div class="dl-qi-status ${this.escapeHtml(item.status)}">${statusHtml(item)}${item.before || item.opened ? ` ${downloadedHtml(downloadedTitle(item) || 'Downloaded')}` : ''}</div></div><div class="dl-qi-actions">${actionHtml(item)}<button class="dl-qi-remove" title="Remove"><i class="fas fa-times"></i></button></div></div>`).join('');
    };
    queueList.addEventListener('click', e => {
      const btn = e.target.closest('button');
      const el = btn && btn.closest('.dl-queue-item');
      const item = el && this.dlQueue[+el.dataset.idx];
      if (!item) {
        return;
      }
      if (btn.classList.contains('dl-qi-remove')) {
        this.dlQueue.splice(+el.dataset.idx, 1);
        renderQueue();
      } else if (item.status === 'done' && item.link) {
        downloadItems([ item ]);
      } else if (item.status === 'error') {
        item.status = 'idle';
        renderQueue();
        pump();
      }
    });
    const pump = () => {
      let active = this.dlQueue.reduce((n, q) => n + (q.status === 'converting' ? 1 : 0), 0);
      for (const item of this.dlQueue) {
        if (active >= 2) {
          break;
        }
        if (item.status === 'idle' && !item.waiting) {
          active++;
          convertItem(item);
        }
      }
    };
    const convertItem = async item => {
      item.status = 'converting';
      renderQueue();
      try {
        const res = await this.apiFetch(`/api/download?videoId=${item.videoId}`);
        const data = await res.json();
        if (res.status === 429 && data.error === 'rate_limited') {
          item.status = 'idle';
          item.waiting = true;
          renderQueue();
          setTimeout(() => {
            item.waiting = false;
            pump();
          }, Math.min(Math.max(Number(data.retryAfter) || 10, 1), 3600) * 1e3);
          pump();
          return;
        }
        if (data.status === 'ok' && String(data.link || '').startsWith('https://')) {
          item.status = 'done';
          item.link = data.link;
          item.title = data.title ? this.decodeHtmlEntities(data.title) : '';
          if (data.title && item.name === item.videoId) {
            item.name = this.decodeHtmlEntities(data.title);
          }
        } else if (data.progress !== undefined && data.progress < 100) {
          item._retries = (item._retries || 0) + 1;
          if (item._retries >= 5) {
            item.status = 'error';
          } else {
            item.status = 'idle';
            item.waiting = true;
            renderQueue();
            setTimeout(() => {
              item.waiting = false;
              pump();
            }, 8e3);
            pump();
            return;
          }
        } else {
          item.status = 'error';
        }
      } catch {
        item.status = 'error';
        item._quotaExceeded = true;
      }
      renderQueue();
      pump();
      if (item.status === 'error' && item.notify) {
        this.showNotification(`Could not download “${item.name}”. Open Downloads to try again.`, 'error');
      }
      if (item.status === 'done' && item.autoSave && targetFolder()) {
        downloadItems([ item ]);
      }
    };
    downloadAllBtn.addEventListener('click', () => {
      downloadItems(this.dlQueue.filter(item => item.status === 'done' && item.link && !item.opened));
    });
  }
  initShazamModal() {
    const MAX_SECONDS = 12;
    const PX_PER_SECOND = 40;
    const overlay = document.getElementById('shazamModal');
    const closeBtn = document.getElementById('szCloseBtn');
    const captureTabBtn = document.getElementById('szCaptureTabBtn');
    const micBtn = document.getElementById('szMicBtn');
    const uploadBtn = document.getElementById('szUploadBtn');
    const fileInput = document.getElementById('szFileInput');
    const gainSlider = document.getElementById('szGainSlider');
    const meterFill = document.getElementById('szMeterFill');
    const waveWrap = document.getElementById('szWaveWrap');
    const waveCanvas = document.getElementById('szWaveCanvas');
    const waveCtx = waveCanvas.getContext('2d');
    const selInfo = document.getElementById('szSelInfo');
    const identifyRow = document.getElementById('szIdentifyRow');
    const identifySelBtn = document.getElementById('szIdentifySelBtn');
    const identifyAllBtn = document.getElementById('szIdentifyAllBtn');
    const playback = document.getElementById('szPlayback');
    const statusEl = document.getElementById('szStatus');
    const resultCard = document.getElementById('szResultCard');
    const artEl = document.getElementById('szArt');
    const rTitle = document.getElementById('szTitle');
    const rArtist = document.getElementById('szArtist');
    const rAlbum = document.getElementById('szAlbum');
    const rLinks = document.getElementById('szLinks');
    const addToLibraryBtn = document.getElementById('szAddToLibraryBtn');
    const captureTabLabel = captureTabBtn.querySelector('span');
    const captureTabIcon = captureTabBtn.querySelector('i');
    const micLabel = micBtn.querySelector('span');
    const micIcon = micBtn.querySelector('i');
    let audioCtx, sourceNode, gainNode, processorNode, mediaStream;
    let sampleRate = 48e3;
    let chunks = [], levels = [], totalSamples = 0;
    let isListening = false, activeSource = null;
    let selStart = 0, selEnd = 0, dragging = false;
    let currentClipUrl = null;
    let lastMatchedTrack = null;
    const setStatus = msg => {
      statusEl.textContent = msg;
    };
    const openModal = () => {
      overlay.style.display = 'flex';
    };
    const closeModal = () => {
      overlay.style.display = 'none';
      if (isListening) {
        stopCapture();
      }
    };
    const acquireDisplayAudioStream = async () => {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      displayStream.getVideoTracks().forEach(t => t.stop());
      const audioTracks = displayStream.getAudioTracks();
      if (audioTracks.length === 0) {
        throw new Error('no-audio-track');
      }
      audioTracks[0].addEventListener('ended', () => {
        if (activeSource === 'display') {
          stopCapture();
        }
      });
      return new MediaStream(audioTracks);
    };
    const acquireMicStream = () => navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: 1
      }
    });
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      captureTabBtn.disabled = true;
      captureTabBtn.title = 'Not supported in this browser';
    }
    const startCapture = async kind => {
      if (isListening) {
        return;
      }
      try {
        mediaStream = kind === 'display' ? await acquireDisplayAudioStream() : await acquireMicStream();
      } catch (error) {
        if (kind === 'display' && error.message === 'no-audio-track') {
          setStatus('That share had no audio — pick "Share tab audio", or use the microphone');
        } else if (kind === 'display') {
          setStatus('Screen/tab share cancelled or unsupported — try the microphone');
        } else {
          setStatus('Microphone access was denied');
        }
        return;
      }
      chunks = [];
      levels = [];
      totalSamples = 0;
      selStart = 0;
      selEnd = 0;
      identifySelBtn.disabled = true;
      identifyAllBtn.disabled = true;
      selInfo.style.display = 'none';
      waveWrap.style.display = 'block';
      identifyRow.style.display = 'flex';
      resultCard.style.display = 'none';
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      sampleRate = audioCtx.sampleRate;
      sourceNode = audioCtx.createMediaStreamSource(mediaStream);
      gainNode = audioCtx.createGain();
      gainNode.gain.value = parseFloat(gainSlider.value);
      sourceNode.connect(gainNode);
      processorNode = audioCtx.createScriptProcessor(4096, 1, 1);
      gainNode.connect(processorNode);
      const silent = audioCtx.createGain();
      silent.gain.value = 0;
      processorNode.connect(silent);
      silent.connect(audioCtx.destination);
      processorNode.onaudioprocess = e => {
        const copy = new Float32Array(e.inputBuffer.getChannelData(0));
        chunks.push(copy);
        let peak = 0;
        for (let i = 0; i < copy.length; i++) {
          const v = Math.abs(copy[i]);
          if (v > peak) {
            peak = v;
          }
        }
        levels.push(peak);
        meterFill.style.width = Math.min(100, peak * 140) + '%';
        totalSamples += copy.length;
        drawWaveform();
        if (totalSamples / sampleRate >= MAX_SECONDS) {
          stopCapture();
        }
      };
      isListening = true;
      activeSource = kind;
      updateSourceButtons();
      setStatus((kind === 'display' ? 'Capturing tab/system audio' : 'Listening on microphone') + `… up to ${MAX_SECONDS}s, then drag to select the music`);
    };
    const stopCapture = () => {
      if (!isListening) {
        return;
      }
      processorNode?.disconnect();
      gainNode?.disconnect();
      sourceNode?.disconnect();
      mediaStream?.getTracks().forEach(t => t.stop());
      audioCtx?.close();
      isListening = false;
      activeSource = null;
      updateSourceButtons();
      meterFill.style.width = '0%';
      setStatus('Stopped — drag a selection, then identify it');
      identifySelBtn.disabled = selEnd <= selStart;
      identifyAllBtn.disabled = totalSamples === 0;
    };
    const updateSourceButtons = () => {
      const tabActive = isListening && activeSource === 'display';
      const micActive = isListening && activeSource === 'mic';
      captureTabBtn.classList.toggle('sz-recording', tabActive);
      captureTabIcon.className = tabActive ? 'fas fa-stop' : 'fas fa-desktop';
      captureTabLabel.textContent = tabActive ? 'Stop capturing' : 'Tab / System audio';
      captureTabBtn.disabled = isListening && !tabActive;
      micBtn.classList.toggle('sz-recording', micActive);
      micIcon.className = micActive ? 'fas fa-stop' : 'fas fa-microphone';
      micLabel.textContent = micActive ? 'Stop microphone' : 'Microphone';
      micBtn.disabled = isListening && !micActive;
      uploadBtn.disabled = isListening;
    };
    const chunkDurationSec = () => 4096 / sampleRate;
    const drawWaveform = () => {
      const totalDur = totalSamples / sampleRate;
      const width = Math.max(300, Math.ceil(totalDur * PX_PER_SECOND));
      waveCanvas.width = width;
      waveCanvas.height = 70;
      waveCtx.clearRect(0, 0, width, 70);
      waveCtx.fillStyle = 'rgba(255,255,255,0.15)';
      waveCtx.fillRect(0, 34, width, 2);
      const pxPerChunk = PX_PER_SECOND * chunkDurationSec();
      waveCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#4C8DFF';
      levels.forEach((lvl, i) => {
        const h = Math.max(2, lvl * 60);
        waveCtx.fillRect(i * pxPerChunk, 35 - h / 2, Math.max(1, pxPerChunk - 1), h);
      });
      if (selEnd > selStart) {
        const x1 = selStart * PX_PER_SECOND, x2 = selEnd * PX_PER_SECOND;
        waveCtx.fillStyle = 'rgba(93,156,89,0.25)';
        waveCtx.fillRect(x1, 0, x2 - x1, 70);
      }
    };
    const pixelToTime = px => Math.max(0, Math.min(totalSamples / sampleRate, px / PX_PER_SECOND));
    const onWaveMouseDown = e => {
      dragging = true;
      const t = pixelToTime(e.offsetX);
      selStart = t;
      selEnd = t;
    };
    const onWaveMouseMove = e => {
      if (!dragging) {
        return;
      }
      selEnd = pixelToTime(e.offsetX);
      drawWaveform();
    };
    const onWindowMouseUp = () => {
      if (!dragging) {
        return;
      }
      dragging = false;
      if (selEnd < selStart) {
        const t = selStart;
        selStart = selEnd;
        selEnd = t;
      }
      const dur = (selEnd - selStart).toFixed(1);
      selInfo.style.display = 'block';
      selInfo.textContent = dur > 0 ? `Selected ${dur}s` : 'Drag across the waveform to select part of the clip';
      identifySelBtn.disabled = selEnd <= selStart;
      drawWaveform();
    };
    const extractSamples = (startSec, endSec) => {
      const startSample = Math.floor(startSec * sampleRate);
      const endSample = Math.floor(endSec * sampleRate);
      const out = new Float32Array(Math.max(0, endSample - startSample));
      let pos = 0, outIdx = 0;
      for (const chunk of chunks) {
        const chunkStart = pos, chunkEnd = pos + chunk.length;
        if (chunkEnd > startSample && chunkStart < endSample) {
          const from = Math.max(0, startSample - chunkStart);
          const to = Math.min(chunk.length, endSample - chunkStart);
          out.set(chunk.subarray(from, to), outIdx);
          outIdx += to - from;
        }
        pos = chunkEnd;
        if (pos >= endSample) {
          break;
        }
      }
      return out;
    };
    const encodeWAV = (samples, rate) => {
      const buffer = new ArrayBuffer(44 + samples.length * 2);
      const view = new DataView(buffer);
      const writeStr = (o, s) => {
        for (let i = 0; i < s.length; i++) {
          view.setUint8(o + i, s.charCodeAt(i));
        }
      };
      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + samples.length * 2, true);
      writeStr(8, 'WAVE');
      writeStr(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, rate, true);
      view.setUint32(28, rate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeStr(36, 'data');
      view.setUint32(40, samples.length * 2, true);
      let off = 44;
      for (let i = 0; i < samples.length; i++) {
        const s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(off, s < 0 ? s * 32768 : s * 32767, true);
        off += 2;
      }
      return new Blob([ view ], {
        type: 'audio/wav'
      });
    };
    const setClipForPlayback = blob => {
      if (currentClipUrl) {
        URL.revokeObjectURL(currentClipUrl);
      }
      currentClipUrl = URL.createObjectURL(blob);
      playback.src = currentClipUrl;
      playback.style.display = 'block';
    };
    const recognize = async blob => {
      setStatus('Matching…');
      resultCard.style.display = 'none';
      lastMatchedTrack = null;
      identifySelBtn.disabled = true;
      identifyAllBtn.disabled = true;
      try {
        const res = await this.apiFetch('/api/shazam', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/octet-stream'
          },
          body: blob
        });
        const data = await res.json();
        if (!res.ok) {
          setStatus(data.error === 'quota_exceeded' ? 'Recognition quota exhausted for this month' : data.message || `Recognition failed (${res.status})`);
          return;
        }
        if (!data.matches || data.matches.length === 0 || !data.track) {
          setStatus('No match found — try a different part of the clip');
          return;
        }
        renderTrack(data.track);
        setStatus('Matched');
      } catch (error) {
        setStatus('Network error reaching the recognition service');
      } finally {
        identifySelBtn.disabled = selEnd <= selStart;
        identifyAllBtn.disabled = totalSamples === 0;
      }
    };
    const renderTrack = track => {
      rTitle.textContent = track.title || 'Unknown title';
      rArtist.textContent = track.subtitle || '';
      let album = '';
      if (Array.isArray(track.sections)) {
        for (const section of track.sections) {
          const meta = section.metadata;
          if (!Array.isArray(meta)) {
            continue;
          }
          const albumEntry = meta.find(m => /album/i.test(m.title || ''));
          if (albumEntry) {
            album = albumEntry.text;
            break;
          }
        }
      }
      rAlbum.textContent = album;
      const artwork = track.images?.coverarthq || track.images?.coverart || '';
      artEl.style.backgroundImage = artwork ? `url(${artwork})` : '';
      rLinks.innerHTML = '';
      if (track.url) {
        rLinks.innerHTML += `<a class="ui-chip" href="${this.safeUrl(track.url)}" target="_blank" rel="noopener">Shazam</a>`;
      }
      if (Array.isArray(track.hub?.providers)) {
        for (const provider of track.hub.providers) {
          const uri = provider.actions?.[0]?.uri;
          if (uri) {
            rLinks.innerHTML += `<a class="ui-chip" href="${this.safeUrl(uri)}" target="_blank" rel="noopener">${this.escapeHtml(provider.type || 'Listen')}</a>`;
          }
        }
      }
      if (track.hub?.type === 'APPLEMUSIC') {
        const appleUri = track.hub.actions?.find(a => a.type === 'uri')?.uri;
        if (appleUri) {
          rLinks.innerHTML += `<a class="ui-chip" href="${this.safeUrl(appleUri)}" target="_blank" rel="noopener">Apple Music</a>`;
        }
      }
      lastMatchedTrack = track;
      addToLibraryBtn.disabled = false;
      resultCard.style.display = 'flex';
    };
    const sendMatchToLibrarySearch = () => {
      if (!lastMatchedTrack) {
        return;
      }
      const query = `${lastMatchedTrack.title || ''} ${lastMatchedTrack.subtitle || ''}`.trim();
      closeModal();
      const libTabBtn = document.querySelector('.tabs [data-tab="library"]');
      if (libTabBtn && !libTabBtn.classList.contains('active')) {
        libTabBtn.click();
      }
      this.elements.librarySearch.value = query;
      this.elements.librarySearch.dispatchEvent(new Event('input', {
        bubbles: true
      }));
      this.elements.librarySearch.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true
      }));
      this.elements.librarySearch.focus();
    };
    const bindings = [ [ document.getElementById('shazamButton'), 'click', openModal ], [ overlay, 'click', e => {
      if (e.target === overlay) {
        closeModal();
      }
    } ], [ closeBtn, 'click', closeModal ], [ gainSlider, 'input', () => {
      if (gainNode) {
        gainNode.gain.value = parseFloat(gainSlider.value);
      }
    } ], [ captureTabBtn, 'click', () => isListening && activeSource === 'display' ? stopCapture() : startCapture('display') ], [ micBtn, 'click', () => isListening && activeSource === 'mic' ? stopCapture() : startCapture('mic') ], [ uploadBtn, 'click', () => fileInput.click() ], [ fileInput, 'change', () => {
      const file = fileInput.files[0];
      if (!file) {
        return;
      }
      if (file.size > 3 * 1024 * 1024) {
        setStatus('That file is too large — please trim it to a few seconds first');
        return;
      }
      setStatus('Matching uploaded clip…');
      setClipForPlayback(file);
      recognize(file);
    } ], [ waveCanvas, 'mousedown', onWaveMouseDown ], [ waveCanvas, 'mousemove', onWaveMouseMove ], [ window, 'mouseup', onWindowMouseUp ], [ identifySelBtn, 'click', () => {
      const w = encodeWAV(extractSamples(selStart, selEnd), sampleRate);
      setClipForPlayback(w);
      recognize(w);
    } ], [ identifyAllBtn, 'click', () => {
      const w = encodeWAV(extractSamples(0, totalSamples / sampleRate), sampleRate);
      setClipForPlayback(w);
      recognize(w);
    } ], [ addToLibraryBtn, 'click', sendMatchToLibrarySearch ] ];
    bindings.forEach(([el, evt, fn]) => el?.addEventListener(evt, fn));
  }
  handleListeningStatsToggle(event) {
    this.listeningStatsEnabled = event.target.checked;
    this.saveListeningStatsSetting();
    if (!this.listeningStatsEnabled) {
      this.clearListeningStats();
    }
  }
  async saveListeningStatsSetting() {
    this.applyToolbarLayout();
    if (!this.db || !this.db.objectStoreNames.contains('settings')) {
      return;
    }
    const transaction = this.db.transaction([ 'settings' ], 'readwrite');
    transaction.objectStore('settings').put({
      name: 'listeningStatsEnabled',
      value: this.listeningStatsEnabled,
      lastUpdated: (new Date()).toISOString()
    });
  }
  clearListeningStats() {
    if (!this.db || !this.db.objectStoreNames.contains('listeningStats')) {
      return;
    }
    const transaction = this.db.transaction([ 'listeningStats' ], 'readwrite');
    transaction.objectStore('listeningStats').clear();
  }
  _statsDayKey(date = new Date()) {
    return date.toISOString().slice(0, 10);
  }
  _pruneOldDays(days) {
    const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1e3;
    Object.keys(days).forEach(key => {
      if (new Date(key + 'T00:00:00Z').getTime() < cutoff) {
        delete days[key];
      }
    });
  }
  recordSongPlayStat(videoId) {
    if (!this.listeningStatsEnabled || !this.db || !videoId) {
      return;
    }
    if (!this.db.objectStoreNames.contains('listeningStats')) {
      return;
    }
    const transaction = this.db.transaction([ 'listeningStats' ], 'readwrite');
    const store = transaction.objectStore('listeningStats');
    const getReq = store.get(videoId);
    getReq.onsuccess = () => {
      if (getReq.result) {
        this._applyPlayStat(store, getReq.result);
        return;
      }
      const librarySong = this.songLibrary.find(s => s.videoId === videoId);
      const legacyId = librarySong?.id;
      if (legacyId === undefined || legacyId === videoId) {
        this._applyPlayStat(store, {
          id: videoId,
          lifetime: 0,
          days: {}
        });
        return;
      }
      const legacyReq = store.get(legacyId);
      legacyReq.onsuccess = () => {
        const legacy = legacyReq.result;
        if (legacy) {
          store.delete(legacyId);
        }
        this._applyPlayStat(store, {
          ...legacy,
          id: videoId,
          lifetime: legacy?.lifetime || 0,
          days: legacy?.days || {}
        });
      };
      legacyReq.onerror = e => console.error('Failed to read legacy listening stat:', e);
    };
    getReq.onerror = e => console.error('Failed to read listening stat:', e);
  }
  _applyPlayStat(store, record) {
    record.lifetime += 1;
    const todayKey = this._statsDayKey();
    record.days[todayKey] = (record.days[todayKey] || 0) + 1;
    store.put(record);
  }
  _trackPlayStat(current, duration) {
    if (!this.listeningStatsEnabled || !(duration > 0)) {
      return;
    }
    const threshold = Math.min(10, duration / 3);
    if (this._statCountedForCurrentPlay && current < threshold && current < (this._statLastPosition || 0) - 1) {
      this._statCountedForCurrentPlay = false;
    }
    this._statLastPosition = current;
    if (!this._statCountedForCurrentPlay && current >= threshold) {
      this._statCountedForCurrentPlay = true;
      this.recordSongPlayStat(this.currentSong?.videoId);
    }
  }
  _trackYouTubePlayStat() {
    if (this.isLocalPlayback || !this.ytPlayer || typeof this.ytPlayer.getPlayerState !== 'function') {
      return;
    }
    try {
      if (this.ytPlayer.getPlayerState() !== YT.PlayerState.PLAYING) {
        return;
      }
      this._trackPlayStat(this.ytPlayer.getCurrentTime() || 0, this.ytPlayer.getDuration() || 0);
    } catch (error) {
      console.error('Error tracking play stat:', error);
    }
  }
  get30DayCount(record) {
    if (!record || !record.days) {
      return 0;
    }
    const cutoff = this._statsDayKey(new Date(Date.now() - 29 * 864e5));
    return Object.entries(record.days).reduce((sum, [key, n]) => key >= cutoff ? sum + n : sum, 0);
  }
  openStatsModal() {
    document.getElementById('statsModal').style.display = 'flex';
    this.renderListeningStats();
  }
  closeStatsModal() {
    document.getElementById('statsModal').style.display = 'none';
  }
  renderListeningStats() {
    const panel = document.getElementById('lsPanel');
    if (!this.listeningStatsEnabled) {
      this._syncStatsRangeTabs();
      panel.innerHTML = `<div class="ui-empty"><span>Listening statistics are off.</span><span class="ls-empty-hint">Turn them on in Settings → Privacy &amp; stats.</span></div>`;
      return;
    }
    if (!this.db || !this.db.objectStoreNames.contains('listeningStats')) {
      panel.innerHTML = `<div class="ui-empty"><span>No data yet.</span></div>`;
      return;
    }
    const transaction = this.db.transaction([ 'listeningStats' ], 'readonly');
    const request = transaction.objectStore('listeningStats').getAll();
    request.onsuccess = () => {
      const records = request.result || [];
      const timeRecord = records.find(r => r.id === '_global_time');
      const time30dSeconds = timeRecord ? Object.values(timeRecord.days || {}).reduce((a, b) => a + b, 0) : 0;
      const withNames = records.map(r => ({
        ...r,
        song: this.songLibrary.find(s => s.videoId === r.id) || this.songLibrary.find(s => s.id === r.id)
      })).filter(r => r.song);
      const byLifetime = withNames.filter(r => r.lifetime > 0).sort((a, b) => b.lifetime - a.lifetime);
      const by30Day = withNames.map(r => ({
        ...r,
        count30: this.get30DayCount(r)
      })).filter(r => r.count30 > 0).sort((a, b) => b.count30 - a.count30);
      this._statsCache = {
        by30Day: by30Day,
        byLifetime: byLifetime,
        time30dSeconds: time30dSeconds
      };
      if (this._statsRange === undefined) {
        this._statsRange = '30';
      }
      if (this._statsShowAll === undefined) {
        this._statsShowAll = false;
      }
      this._statsSearchTerm = '';
      this._renderStatsPanel();
    };
  }
  _renderStatsPanel() {
    const panel = document.getElementById('lsPanel');
    const c = this._statsCache;
    if (!c) {
      return;
    }
    const isLifetime = this._statsRange === 'lifetime';
    const list = isLifetime ? c.byLifetime : c.by30Day;
    const countKey = isLifetime ? 'lifetime' : 'count30';
    this._syncStatsRangeTabs();
    const seconds = isLifetime ? this.listeningTime : c.time30dSeconds;
    panel.innerHTML = this._buildStatsSummaryHtml(list, countKey, seconds) + this._buildStatsSectionHtml(isLifetime ? 'All time' : 'Last 30 days', list, countKey, this._statsShowAll);
  }
  _syncStatsRangeTabs() {
    const tabs = this.elements.lsRangeTabs;
    if (!tabs) {
      return;
    }
    tabs.querySelectorAll('[data-range]').forEach(tab => {
      const active = tab.dataset.range === this._statsRange;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }
  _formatPlayCount(n) {
    return `${n.toLocaleString()} ${n === 1 ? 'play' : 'plays'}`;
  }
  _buildStatsSummaryHtml(list, countKey, seconds) {
    const plays = list.reduce((sum, r) => sum + r[countKey], 0);
    const byArtist = new Map();
    list.forEach(r => {
      const artist = (r.song.author || '').trim();
      if (artist) {
        byArtist.set(artist, (byArtist.get(artist) || 0) + r[countKey]);
      }
    });
    const topArtist = [ ...byArtist.entries() ].sort((a, b) => b[1] - a[1])[0];
    const tiles = [ [ 'Time listened', this.formatSecondsAsHM(seconds) ], [ 'Plays', plays.toLocaleString() ], [ 'Songs', list.length.toLocaleString() ], [ 'Top artist', topArtist ? topArtist[0] : '—' ] ];
    return `<div class="ls-summary">${this._statsTilesHtml(tiles)}</div>`;
  }
  _statsTilesHtml(tiles) {
    return tiles.map(([label, value]) => `<div class="ls-tile"><span class="ls-tile-value" title="${this.escapeHtml(value)}">${this.escapeHtml(value)}</span><span class="ls-tile-label">${label}</span></div>`).join('');
  }
  _buildStatsSectionHtml(rangeLabel, list, countKey, showAll) {
    if (!list.length) {
      return `<section class="ls-section"><div class="ui-empty"><span>No plays recorded ${rangeLabel === 'All time' ? 'yet' : 'in the last 30 days'}.</span><span class="ls-empty-hint">Songs count as played after 10 seconds of listening.</span></div></section>`;
    }
    if (showAll) {
      return `<section class="ls-section"><div class="ls-section-header"><h3 class="ls-section-title">All songs <span class="ls-section-meta">${list.length.toLocaleString()} · ${rangeLabel}</span></h3><button type="button" class="ls-showall-btn ui-btn ui-btn--ghost ui-btn--sm" data-action="collapse">Top 10</button></div><input type="text" id="lsSearchInput" class="ls-search-input ui-input" placeholder="Search songs or artists" aria-label="Search songs or artists" autocomplete="off"><div id="lsFullListContainer">${this._buildFullListHtml(list, countKey, '')}</div></section>`;
    }
    const rows = list.slice(0, 10).map((r, i) => this._statsRowHtml(r, i + 1, countKey)).join('');
    return `<section class="ls-section"><div class="ls-section-header"><h3 class="ls-section-title">Top songs <span class="ls-section-meta">${rangeLabel}</span></h3>${list.length > 10 ? `<button type="button" class="ls-showall-btn ui-btn ui-btn--ghost ui-btn--sm" data-action="expand">See all ${list.length.toLocaleString()}</button>` : ''}</div><ol class="ls-list">${rows}</ol></section>`;
  }
  filterListeningStatisticsSongResults(list, searchTerm) {
    const ranked = list.map((r, i) => ({
      ...r,
      _rank: i + 1
    }));
    const term = (searchTerm || '').trim();
    if (!term) {
      return ranked;
    }
    const matches = this._searchMatcher(term);
    return ranked.filter(r => matches(r.song.name) || matches(r.song.author));
  }
  _songThumbHtml(song, sizeClass) {
    if (song.videoId) {
      return `<div class="ls-thumb ${sizeClass}" style="background-image:url(https://i.ytimg.com/vi/${encodeURIComponent(song.videoId)}/mqdefault.jpg)"></div>`;
    }
    return `<div class="ls-thumb ${sizeClass}"></div>`;
  }
  _buildFullListHtml(list, countKey, searchTerm) {
    const filtered = this.filterListeningStatisticsSongResults(list, searchTerm);
    if (!filtered.length) {
      return `<div class="ui-empty"><span>No songs match "${this.escapeHtml(searchTerm)}"</span></div>`;
    }
    return `<ol class="ls-list">${filtered.map(r => this._statsRowHtml(r, r._rank, countKey)).join('')}</ol>`;
  }
  _statsRowHtml(r, rank, countKey) {
    return `<li class="ls-row" data-stat-id="${this.escapeHtml(r.id)}" role="button" tabindex="0" title="View play history"><span class="ls-row-rank">${rank}</span>${this._songThumbHtml(r.song, 'ls-row-thumb')}<div class="ls-row-info"><div class="ls-row-name" title="${this.escapeHtml(r.song.name)}">${this.escapeHtml(r.song.name)}</div>${r.song.author ? `<div class="ls-row-artist">${this.escapeHtml(r.song.author)}</div>` : ''}</div><span class="ls-row-count">${this._formatPlayCount(r[countKey])}</span></li>`;
  }
  _handleStatsRowKeydown(e) {
    if (e.key !== 'Enter' && e.key !== ' ') {
      return;
    }
    const row = e.target.closest('[data-stat-id]');
    if (!row || e.target !== row) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    this.openSongStatsModal(row.dataset.statId);
  }
  _statsDateLabel(key, options) {
    return new Date(key + 'T00:00:00Z').toLocaleDateString(undefined, {
      ...options,
      timeZone: 'UTC'
    });
  }
  openSongStatsModal(id) {
    const c = this._statsCache;
    const record = c && (c.byLifetime.find(r => r.id === id) || c.by30Day.find(r => r.id === id));
    if (!record) {
      return;
    }
    const song = record.song;
    const days = record.days || {};
    const datedKeys = Object.keys(days).filter(k => days[k] > 0).sort();
    const datedTotal = datedKeys.reduce((sum, k) => sum + days[k], 0);
    const lifetime = Math.max(record.lifetime || 0, datedTotal);
    const undated = lifetime - datedTotal;
    const best = datedKeys.reduce((b, k) => !b || days[k] >= days[b] ? k : b, null);
    const last = datedKeys[datedKeys.length - 1];
    let range = this._statsRange === 'lifetime' ? 'lifetime' : '30';
    let buckets = [];
    let observer = null;
    const modal = UI.modal({
      title: 'Play history',
      size: 'lg',
      bodyClassName: 'ls-song-body',
      onClose: () => {
        observer?.disconnect();
      }
    });
    const tiles = [ [ 'Last 30 days', this._formatPlayCount(this.get30DayCount(record)) ], [ 'All time', this._formatPlayCount(lifetime) ], [ 'Best day', best ? `${this._formatPlayCount(days[best])} · ${this._statsDateLabel(best, {
      month: 'short',
      day: 'numeric'
    })}` : '—' ], [ 'Last played', last ? this._statsDateLabel(last, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }) : '—' ] ];
    modal.body.innerHTML = `<div class="ls-song-head">${this._songThumbHtml(song, 'ls-song-thumb')}<div class="ls-song-meta"><div class="ls-song-name">${this.escapeHtml(song.name)}</div>${song.author ? `<div class="ls-song-artist">${this.escapeHtml(song.author)}</div>` : ''}</div></div><div class="ls-summary ls-summary--pair">${this._statsTilesHtml(tiles)}</div><div class="ls-chart-card"><div class="ls-chart-head"><div class="ls-chart-heading"><h3 class="ls-chart-title"></h3><span class="ls-chart-sub"></span></div><div class="ls-chart-tabs ui-tabs" role="tablist" aria-label="Time range"><button type="button" class="ui-tab" role="tab" data-range="30">30 days</button><button type="button" class="ui-tab" role="tab" data-range="lifetime">All time</button></div></div><div class="ls-chart" role="img"></div><p class="ls-chart-note" hidden></p><details class="ls-chart-table"><summary>View as table</summary><div class="ls-chart-table-body"></div></details></div>`;
    const q = sel => modal.body.querySelector(sel);
    const chart = q('.ls-chart');
    const tip = document.createElement('div');
    tip.className = 'ls-chart-tip';
    tip.hidden = true;
    const draw = () => {
      chart.innerHTML = this._songStatsChartSvg(buckets, chart.clientWidth);
      chart.appendChild(tip);
      tip.hidden = true;
    };
    const render = () => {
      buckets = this._songStatsBuckets(days, range);
      const total = buckets.reduce((sum, b) => sum + b.count, 0);
      const isLifetime = range === 'lifetime';
      q('.ls-chart-title').textContent = isLifetime ? 'Plays per month' : 'Plays per day';
      q('.ls-chart-sub').textContent = `${this._formatPlayCount(total)} ${isLifetime ? 'since ' + buckets[0].label : 'in the last 30 days'}`;
      chart.setAttribute('aria-label', `Bar chart of ${isLifetime ? 'plays per month' : 'plays per day over the last 30 days'}, ${this._formatPlayCount(total)} in total`);
      modal.body.querySelectorAll('.ls-chart-tabs [data-range]').forEach(tab => {
        const active = tab.dataset.range === range;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      const note = q('.ls-chart-note');
      note.hidden = !(isLifetime && undated > 0);
      note.textContent = `${this._formatPlayCount(undated)} from before daily history was kept ${undated === 1 ? 'is' : 'are'} counted in the all-time total but not shown on the graph.`;
      const rows = buckets.filter(b => b.count > 0).reverse();
      q('.ls-chart-table-body').innerHTML = rows.length ? `<table><thead><tr><th scope="col">${isLifetime ? 'Month' : 'Day'}</th><th scope="col">Plays</th></tr></thead><tbody>${rows.map(b => `<tr><td>${this.escapeHtml(b.label)}</td><td>${b.count.toLocaleString()}</td></tr>`).join('')}</tbody></table>` : '<p class="ls-chart-table-empty">No plays in this period.</p>';
      draw();
    };
    q('.ls-chart-tabs').addEventListener('click', e => {
      const tab = e.target.closest('[data-range]');
      if (tab && tab.dataset.range !== range) {
        range = tab.dataset.range;
        render();
      }
    });
    chart.addEventListener('pointermove', e => {
      const col = e.target.closest('.ls-chart-col');
      if (!col) {
        tip.hidden = true;
        return;
      }
      const b = buckets[Number(col.dataset.i)];
      tip.innerHTML = `<strong>${this._formatPlayCount(b.count)}</strong><span>${this.escapeHtml(b.label)}</span>`;
      tip.hidden = false;
      const half = tip.offsetWidth / 2;
      tip.style.left = `${Math.min(Math.max(Number(col.dataset.x), half), chart.clientWidth - half)}px`;
      tip.style.top = `${col.dataset.y}px`;
    });
    chart.addEventListener('pointerleave', () => {
      tip.hidden = true;
    });
    modal.open();
    render();
    if (typeof ResizeObserver === 'function') {
      let lastWidth = chart.clientWidth;
      observer = new ResizeObserver(() => {
        if (chart.clientWidth !== lastWidth) {
          lastWidth = chart.clientWidth;
          draw();
        }
      });
      observer.observe(chart);
    }
  }
  _songStatsBuckets(days, range) {
    const today = new Date(this._statsDayKey() + 'T00:00:00Z');
    if (range !== 'lifetime') {
      return Array.from({
        length: 30
      }, (_, i) => {
        const key = this._statsDayKey(new Date(today.getTime() - (29 - i) * 864e5));
        return {
          count: days[key] || 0,
          label: this._statsDateLabel(key, {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          }),
          tick: this._statsDateLabel(key, {
            month: 'short',
            day: 'numeric'
          })
        };
      });
    }
    const months = new Map();
    Object.keys(days).forEach(k => months.set(k.slice(0, 7), (months.get(k.slice(0, 7)) || 0) + days[k]));
    const end = today.getUTCFullYear() * 12 + today.getUTCMonth();
    const first = [ ...months.keys() ].sort()[0];
    const start = Math.min(end - 5, first ? Number(first.slice(0, 4)) * 12 + Number(first.slice(5, 7)) - 1 : end);
    const buckets = [];
    for (let i = start; i <= end; i++) {
      const key = new Date(Date.UTC(Math.floor(i / 12), i % 12, 1)).toISOString().slice(0, 10);
      buckets.push({
        count: months.get(key.slice(0, 7)) || 0,
        label: this._statsDateLabel(key, {
          month: 'long',
          year: 'numeric'
        }),
        tick: this._statsDateLabel(key, i === start || i % 12 === 0 ? {
          month: 'short',
          year: '2-digit'
        } : {
          month: 'short'
        })
      });
    }
    return buckets;
  }
  _songStatsChartSvg(buckets, containerWidth) {
    const width = Math.max(240, Math.round(containerWidth || 0));
    const height = width < 480 ? 180 : 220;
    const pad = {
      top: 10,
      right: 14,
      bottom: 26,
      left: 34
    };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const base = pad.top + plotH;
    const max = Math.max(0, ...buckets.map(b => b.count));
    const step = [ 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3, 2e3, 5e3 ].find(s => max / s <= 4) || Math.ceil(max / 4);
    const top = Math.max(step * 2, Math.ceil(max / step) * step);
    const band = plotW / buckets.length;
    const barW = Math.max(2, Math.min(24, band - 2));
    const every = Math.ceil(64 / band);
    const ticks = [];
    for (let v = 0; v <= top; v += step) {
      ticks.push(v);
    }
    const grid = ticks.map(v => {
      const y = base - v / top * plotH;
      return `<line class="ls-chart-grid" x1="${pad.left}" x2="${width - pad.right}" y1="${y}" y2="${y}"></line><text class="ls-chart-axis" x="${pad.left - 8}" y="${y}" text-anchor="end" dominant-baseline="middle">${v.toLocaleString()}</text>`;
    }).join('');
    const cols = buckets.map((b, i) => {
      const cx = pad.left + band * i + band / 2;
      const h = b.count / top * plotH;
      const x0 = cx - barW / 2;
      const yTop = base - h;
      const r = Math.min(4, barW / 2, h);
      const bar = b.count > 0 ? `<path class="ls-chart-bar" d="M${x0},${base}V${yTop + r}Q${x0},${yTop} ${x0 + r},${yTop}H${x0 + barW - r}Q${x0 + barW},${yTop} ${x0 + barW},${yTop + r}V${base}Z"></path>` : '';
      const label = (buckets.length - 1 - i) % every === 0 ? `<text class="ls-chart-axis" x="${cx}" y="${height - 6}" text-anchor="middle">${this.escapeHtml(b.tick)}</text>` : '';
      return `<g class="ls-chart-col" data-i="${i}" data-x="${cx}" data-y="${yTop - 8}"><rect class="ls-chart-hit" x="${pad.left + band * i}" y="${pad.top}" width="${band}" height="${plotH}"></rect>${bar}</g>${label}`;
    }).join('');
    const empty = max === 0 ? `<text class="ls-chart-empty" x="${pad.left + plotW / 2}" y="${pad.top + plotH / 2}" text-anchor="middle" dominant-baseline="middle">No plays in this period</text>` : '';
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">${grid}<line class="ls-chart-baseline" x1="${pad.left}" x2="${width - pad.right}" y1="${base}" y2="${base}"></line>${cols}${empty}</svg>`;
  }
  _handleStatsShowAllClick(e) {
    const btn = e.target.closest('.ls-showall-btn');
    if (!btn) {
      const row = e.target.closest('[data-stat-id]');
      if (row) {
        this.openSongStatsModal(row.dataset.statId);
      }
      return;
    }
    this._statsShowAll = btn.dataset.action === 'expand';
    this._statsSearchTerm = '';
    this._renderStatsPanel();
    document.getElementById('lsPanel').scrollTop = 0;
  }
  _handleStatsRangeToggle(e) {
    const tab = e.target.closest('[data-range]');
    if (!tab || tab.dataset.range === this._statsRange) {
      return;
    }
    this._statsRange = tab.dataset.range;
    this._statsShowAll = false;
    this._statsSearchTerm = '';
    this._renderStatsPanel();
  }
  _handleStatsSearchInput(e) {
    if (e.target.id !== 'lsSearchInput') {
      return;
    }
    this._statsSearchTerm = e.target.value;
    const c = this._statsCache;
    if (!c) {
      return;
    }
    const isLifetime = this._statsRange === 'lifetime';
    const list = isLifetime ? c.byLifetime : c.by30Day;
    const countKey = isLifetime ? 'lifetime' : 'count30';
    const container = document.getElementById('lsFullListContainer');
    if (container) {
      container.innerHTML = this._buildFullListHtml(list, countKey, this._statsSearchTerm);
    }
  }
  _accumulate30DaySecond() {
    this._pending30DaySeconds = (this._pending30DaySeconds || 0) + 1;
    if (this._pending30DaySeconds >= 60) {
      this._flush30DayTime();
    }
  }
  _flush30DayTime() {
    if (!this.db || !this._pending30DaySeconds) {
      return;
    }
    if (!this.db.objectStoreNames.contains('listeningStats')) {
      return;
    }
    const seconds = this._pending30DaySeconds;
    this._pending30DaySeconds = 0;
    const transaction = this.db.transaction([ 'listeningStats' ], 'readwrite');
    const store = transaction.objectStore('listeningStats');
    const getReq = store.get('_global_time');
    getReq.onsuccess = () => {
      const record = getReq.result || {
        id: '_global_time',
        days: {}
      };
      const todayKey = this._statsDayKey();
      record.days[todayKey] = (record.days[todayKey] || 0) + seconds;
      this._pruneOldDays(record.days);
      store.put(record);
    };
    getReq.onerror = e => console.error('Failed to flush 30-day time:', e);
  }
  formatSecondsAsHM(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  }
  updateListeningTimeDisplay() {
    if (!this.elements.listeningTimeDisplay) {
      return;
    }
    const seconds = this.listeningTime % 60;
    const minutes = Math.floor(this.listeningTime / 60) % 60;
    const hours = Math.floor(this.listeningTime / 3600);
    const newText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    if (this.elements.listeningTimeDisplay.textContent !== newText) {
      this.elements.listeningTimeDisplay.textContent = newText;
    }
  }
  stopListeningTimeTracking() {
    if (!this.listeningTimeInterval) {
      return;
    }
    clearInterval(this.listeningTimeInterval);
    this.listeningTimeInterval = null;
    this._flush30DayTime();
    this.updateListeningTimeDisplay();
    this.saveListeningTime();
  }
  startListeningTimeTracking() {
    if (this.listeningTimeInterval) {
      clearInterval(this.listeningTimeInterval);
    }
    this.listeningTimeInterval = setInterval(() => {
      this.listeningTime++;
      this._trackYouTubePlayStat();
      if (this.listeningStatsEnabled) {
        this._accumulate30DaySecond();
      }
      if (this.listeningTime % 60 === 0) {
        this.updateListeningTimeDisplay();
        this.saveListeningTime();
      }
    }, 1e3);
  }
  saveListeningTime() {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }
    this.saveTimeout = setTimeout(() => {
      this.saveSetting('listeningTime', this.listeningTime).catch(error => console.error('Error saving listening time:', error));
    }, 100);
  }
  toggleTopicKeyword() {
    this.topicKeywordEnabled = !this.topicKeywordEnabled;
    this.elements.libTopicBtn.classList.toggle('is-off', !this.topicKeywordEnabled);
  }
  initializeVisibilityTracking() {
    this.handleVisibilityChange = () => {
      const wasVisible = this.isTabVisible;
      this.isTabVisible = !document.hidden;
      if (!wasVisible && this.isTabVisible) {
        this.startVisualizer();
        this._startLyricsInterval();
        if (this.isPlaying) {
          this.updateProgressBar();
          this.syncUIWithCurrentState();
        }
      } else if (wasVisible && !this.isTabVisible) {
        this.suspendHiddenTabWork();
      }
    };
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }
  suspendHiddenTabWork() {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
    clearInterval(this.lyricsInterval);
    this.lyricsInterval = null;
    this.stopVisualizerFrame();
  }
  syncUIWithCurrentState() {
    if (this.isLocalPlayback && this.localAudio) {
      try {
        const currentTime = this.localAudio.currentTime || 0;
        const duration = this.localAudio.duration || 0;
        if (duration > 0 && this.elements.progressBar) {
          const progressPercent = currentTime / duration * 100;
          this.elements.progressBar.value = progressPercent;
          if (this.elements.timeDisplay) {
            this.elements.timeDisplay.textContent = `${this.formatTime(currentTime)}/${this.formatTime(duration)}`;
          }
        }
      } catch (error) {
        console.warn('Could not sync local UI state:', error);
      }
      return;
    }
    if (this.ytPlayer && this.ytPlayerReady) {
      try {
        const currentTime = this.ytPlayer.getCurrentTime() || 0;
        const duration = this.ytPlayer.getDuration() || 0;
        if (duration > 0 && this.elements.progressBar) {
          const progressPercent = currentTime / duration * 100;
          this.elements.progressBar.value = progressPercent;
          if (this.elements.timeDisplay) {
            const formattedCurrentTime = this.formatTime(currentTime);
            const formattedDuration = this.formatTime(duration);
            this.elements.timeDisplay.textContent = `${formattedCurrentTime}/${formattedDuration}`;
          }
        }
      } catch (error) {
        console.warn('Could not sync UI state:', error);
      }
    }
  }
  samplePlayTemporarySong(youtubeUrl, song = null) {
    if (this.dataSaverActive('offline')) {
      this.showStreamingBlocked();
      return;
    }
    const videoId = this.extractYouTubeId(youtubeUrl);
    if (!videoId) {
      this.showNotification('Invalid YouTube URL', 'error');
      return;
    }
    this.openTemporarySongSampleModal();
    this.updateTemporarySongUrlDisplay(videoId);
    this.updateTemporarySongDetails(song);
    this.playTemporarySong(videoId);
    if (this.isPlaying && !this.temporarySongPausedMain) {
      this.togglePlayPause();
      this.temporarySongPausedMain = this.currentSong;
    }
    this.temporarySongArt = {
      videoId: videoId
    };
    this.syncAlbumArtBackdrop();
  }
  updateTemporarySongDetails(song) {
    this.temporarySongDetails = song && song.yt_id ? song : null;
    const title = document.getElementById('tempSongTitleText');
    if (title) {
      title.textContent = song ? [ song.name, song.artist ].filter(Boolean).join(' · ') : 'Song Preview';
    }
    const addBtn = document.getElementById('addTempSongBtn');
    if (addBtn) {
      addBtn.hidden = !this.temporarySongDetails;
    }
  }
  addTemporarySongToLibrary() {
    const song = this.temporarySongDetails;
    if (!song) {
      return;
    }
    this.closeTemporarySongSampleModal();
    if (this.songLibrary.some(item => item.videoId === song.yt_id)) {
      this.showNotification(`"${song.name}" is already in your library`, 'success');
      return;
    }
    this.populateAddSongToLibraryModalFromGlobalLibrary(song, () => this.syncMixLabLibraryState());
  }
  openTemporarySongSampleModal() {
    let modal = document.getElementById('tempSongModal');
    if (!modal) {
      this.createTemporarySongModal();
      modal = document.getElementById('tempSongModal');
    }
    modal.style.display = 'flex';
  }
  updateTemporarySongUrlDisplay(videoId) {
    const urlInput = document.getElementById('tempSongUrlDisplay');
    if (urlInput) {
      urlInput.value = `https://www.youtube.com/watch?v=${videoId}`;
    }
  }
  closeTemporarySongSampleModal() {
    const modal = document.getElementById('tempSongModal');
    if (modal) {
      modal.style.display = 'none';
    }
    this.cleanupTemporarySongPlayer();
    this.temporarySongDetails = null;
    this.temporarySongArt = null;
    this.syncAlbumArtBackdrop();
    const pausedSong = this.temporarySongPausedMain;
    this.temporarySongPausedMain = null;
    if (pausedSong && pausedSong === this.currentSong && !this.isPlaying) {
      this.togglePlayPause();
    }
  }
  createTemporarySongModal() {
    const modal = document.createElement('div');
    modal.id = 'tempSongModal';
    modal.className = 'temp-song-modal ui-overlay';
    modal.innerHTML = `\n\t\t<div class="temp-song-modal-content ui-modal ui-modal--lg">\n\t\t\t<div class="ui-modal__header">\n\t\t\t\t<h3 class="temp-song-title ui-modal__title"><i class="fas fa-play"></i> <span id="tempSongTitleText" class="temp-song-title-text">Song Preview</span></h3>\n\t\t\t\t<button class="temp-song-close-btn ui-modal__close" id="closeTempSongBtn" title="Close"><i class="fas fa-times"></i></button>\n\t\t\t</div>\n\t\t\t<div class="ui-modal__body ui-modal__body--stack">\n\t\t\t<div id="tempYtPlayerContainer" class="temp-song-player-container">\n\t\t\t\t<div id="tempYtPlayer"></div>\n\t\t\t</div>\n\t\t\t<div class="temp-song-url-container">\n\t\t\t\t<input type="text" id="tempSongUrlDisplay" class="temp-song-url-input" readonly>\n\t\t\t\t<button id="copyTempUrlBtn" class="temp-song-action-btn ui-icon-btn" title="Copy URL">\n\t\t\t\t\t<i class="fas fa-copy"></i>\n\t\t\t\t</button>\n\t\t\t\t<button id="openTempUrlBtn" class="temp-song-action-btn ui-icon-btn" title="Open in YouTube">\n\t\t\t\t\t<i class="fas fa-arrow-up-right-from-square"></i>\n\t\t\t\t</button>\n\t\t\t\t<button id="addTempSongBtn" class="temp-song-add-btn ui-btn ui-btn--primary" hidden>\n\t\t\t\t\t<i class="fas fa-plus"></i> Add to library\n\t\t\t\t</button>\n\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t`;
    document.body.appendChild(modal);
    document.getElementById('closeTempSongBtn').addEventListener('click', () => {
      this.closeTemporarySongSampleModal();
    });
    document.getElementById('copyTempUrlBtn').addEventListener('click', () => {
      const urlInput = document.getElementById('tempSongUrlDisplay');
      urlInput.select();
      document.execCommand('copy');
      this.showNotification('URL copied to clipboard!', 'success');
    });
    document.getElementById('addTempSongBtn').addEventListener('click', () => this.addTemporarySongToLibrary());
    document.getElementById('openTempUrlBtn').addEventListener('click', () => {
      const url = document.getElementById('tempSongUrlDisplay').value;
      if (url) {
        window.open(url, '_blank');
      }
    });
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        this.closeTemporarySongSampleModal();
      }
    });
  }
  initializeTemporarySongPlayer(videoIdToLoadWhenReady) {
    if (this.tempYtPlayer) {
      return;
    }
    this.temporarySongPendingVideoId = videoIdToLoadWhenReady;
    this.tempYtPlayer = new YT.Player('tempYtPlayer', {
      host: AdvancedMusicPlayer.YOUTUBE_HOST,
      height: '100%',
      width: '100%',
      playerVars: {
        rel: 0,
        showinfo: 1,
        controls: 1,
        disablekb: 0,
        fs: 1,
        modestbranding: 1,
        playsinline: 1,
        autoplay: 1,
        iv_load_policy: 3,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          this.tempYtPlayerReady = true;
          if (this.temporarySongPendingVideoId) {
            this.tempYtPlayer.loadVideoById(this.temporarySongPendingVideoId);
            this.temporarySongPendingVideoId = null;
          }
        },
        onError: event => {
          console.error('Temporary player error:', event.data);
          this.showNotification('Failed to load video', 'error');
        }
      }
    });
  }
  playTemporarySong(videoId) {
    if (this.tempYtPlayer && this.tempYtPlayerReady) {
      this.tempYtPlayer.loadVideoById(videoId);
    } else if (this.tempYtPlayer && !this.tempYtPlayerReady) {
      this.temporarySongPendingVideoId = videoId;
    } else {
      this.initializeTemporarySongPlayer(videoId);
    }
  }
  cleanupTemporarySongPlayer() {
    if (this.tempYtPlayer) {
      try {
        this.tempYtPlayer.stopVideo();
        this.tempYtPlayer.destroy();
      } catch (error) {
        console.warn('Error destroying temp player:', error);
      }
      this.tempYtPlayer = null;
      this.tempYtPlayerReady = false;
    }
    this.temporarySongPendingVideoId = null;
    const container = document.getElementById('tempYtPlayerContainer');
    if (container) {
      container.innerHTML = '<div id="tempYtPlayer"></div>';
    }
  }
  async loadVersion() {
    try {
      const response = await fetch('/current-version.txt', {
        cache: 'no-store'
      });
      const version = (await response.text()).trim();
      const versionDisplay = document.getElementById('versionDisplay');
      const versionText = document.getElementById('versionText');
      if (versionDisplay && versionText) {
        versionText.textContent = `v${version}`;
        versionDisplay.addEventListener('click', () => {
          this.loadAndShowChangelog();
        });
      }
    } catch (error) {
      console.warn('Could not load version:', error);
    }
  }
  _setupUpdateCheck() {
    const uncontrolled = !navigator.serviceWorker?.controller;
    let bootVersion = null;
    let lastCheck = 0;
    const check = async () => {
      if (this._updateReady) {
        this.showUpdatePrompt();
        return;
      }
      lastCheck = Date.now();
      try {
        const response = await fetch('/current-version.txt', {
          cache: 'no-store'
        });
        const version = response.ok ? (await response.text()).trim() : '';
        if (!/^\d+\.\d+\.\d+$/.test(version) || !uncontrolled) {
          return;
        }
        bootVersion ||= version;
        if (version !== bootVersion) {
          this.showUpdatePrompt();
        }
      } catch {}
    };
    if (pendingAppUpdate) {
      this.showUpdatePrompt();
    }
    setTimeout(check, 5e3);
    setInterval(() => document.hidden || check(), 30 * 60e3);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && Date.now() - lastCheck > 10 * 60e3) {
        check();
      }
    });
  }
  showUpdatePrompt() {
    this._updateReady = true;
    if (this._updateToast?.isConnected) {
      return;
    }
    const toast = UI.el('div', 'update-toast', `<i class="fas fa-rotate" aria-hidden="true"></i><span class="update-toast__text"><strong>New version available</strong><small>Refresh to get the latest SweetEscape.</small></span>`);
    toast.setAttribute('role', 'status');
    const later = UI.button('Later', {
      variant: 'ghost',
      size: 'sm',
      onClick: () => toast.remove()
    });
    const refresh = UI.button('Refresh', {
      variant: 'primary',
      size: 'sm',
      onClick: () => this._applyUpdate(refresh, later)
    });
    toast.append(later, refresh);
    document.body.appendChild(toast);
    this.addDismissLayer(toast, () => toast.remove());
    this._updateToast = toast;
  }
  async _applyUpdate(refresh, later) {
    refresh.disabled = later.disabled = true;
    refresh.textContent = 'Updating…';
    this._reloadingForUpdate = true;
    const sw = navigator.serviceWorker;
    let ready = false;
    try {
      const registration = await sw?.getRegistration();
      if (registration) {
        await registration.update().catch(() => {});
        if (registration.installing || registration.waiting) {
          await new Promise(resolve => {
            sw.addEventListener('controllerchange', resolve, {
              once: true
            });
            setTimeout(resolve, 10e3);
          });
        }
      }
      if (sw?.controller) {
        ready = await new Promise(resolve => {
          const channel = new MessageChannel();
          const timer = setTimeout(() => resolve(false), 15e3);
          channel.port1.onmessage = event => {
            clearTimeout(timer);
            channel.port1.close();
            resolve(event.data?.ok === true);
          };
          sw.controller.postMessage({
            type: 'REFRESH_APP'
          }, [ channel.port2 ]);
        });
      }
      if (!ready) {
        const registrations = await sw?.getRegistrations() || [];
        await Promise.all(registrations.map(r => r.unregister()));
        if (window.caches) {
          const names = await caches.keys();
          await Promise.all(names.filter(name => name.startsWith('se-cache-')).map(name => caches.delete(name)));
        }
        await Promise.all([ '/', '/script.js', '/style.css', '/ui-system.css', '/all.min.css', '/register-sw.js', '/current-version.txt' ].map(url => fetch(url, {
          cache: 'reload'
        }).catch(() => {})));
      }
    } catch (error) {
      console.warn('Could not prepare the update, reloading anyway:', error);
    }
    location.reload();
  }
  async loadAndShowChangelog() {
    try {
      if (!this.fullChangelog) {
        const response = await fetch('changelog.md');
        this.fullChangelog = await response.text();
      }
      this.showChangelogModal();
    } catch (error) {
      console.warn('Could not load changelog:', error);
    }
  }
  showChangelogModal() {
    const modal = document.getElementById('changelogModal');
    const content = document.getElementById('changelogContent');
    if (modal && content && this.fullChangelog) {
      const lines = this.fullChangelog.trim().split('\n').filter(line => line.trim());
      const htmlContent = lines.reverse().map(line => {
        const versionMatch = line.match(/(v\d+\.\d+\.\d+)/);
        if (versionMatch) {
          const version = versionMatch[1];
          const change = line.replace(/^\*\s*/, '').replace(version, '').trim();
          return `<li><span class="changelog-version">${version}</span> - ${change}</li>`;
        }
        return `<li>${line.replace(/^\*\s*/, '')}</li>`;
      }).join('');
      content.innerHTML = `<ul>${htmlContent}</ul>`;
      modal.style.display = 'flex';
    }
  }
  setupChangelogModal() {
    const modal = document.getElementById('changelogModal');
    const closeBtn = document.querySelector('.changelog-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }
    if (modal) {
      modal.addEventListener('click', event => {
        if (event.target === modal) {
          modal.style.display = 'none';
        }
      });
    }
  }
  cleanup() {
    this.saveCurrentState();
    this.clearTimersAndIntervals();
    this.cleanupYouTubePlayer();
    this.cleanupLocalAudio();
    this.cleanupVisualizer();
    this.cleanupBillboardAndGlobalLibrary();
    this.cleanupVirtualScroll();
    this.cleanupDiscoveryObserver();
    this.cleanupMiscState();
    this.restorePageAppearance();
    this.disconnectObservers();
    this.removeDynamicEventListeners();
    if (this.handleVisibilityChange) {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
      this.handleVisibilityChange = null;
    }
    this.closeDiscordConnection();
    this.gracefulDatabaseClose();
  }
  cleanupLocalAudio() {
    if (!this.localAudio) {
      return;
    }
    try {
      if (!this.localAudio.paused) {
        this.localAudio.pause();
      }
      if (this.localAudio.src?.startsWith('blob:')) {
        URL.revokeObjectURL(this.localAudio.src);
      }
      this.localAudio.removeAttribute('src');
      this.localAudio.load();
    } catch (error) {
      console.warn('Error cleaning up local audio:', error.message);
    }
  }
  cleanupVisualizer() {
    try {
      this.destroyVisualizer();
      clearTimeout(this._visualizerGainSaveTimer);
      if (this._visualizerResizeHandler) {
        window.removeEventListener('resize', this._visualizerResizeHandler);
        this._visualizerResizeHandler = null;
      }
      const v = this.visualizer;
      if (v) {
        if (v.ctx) {
          v.ctx.clearRect(0, 0, v.width, v.height);
        }
        if (v.source) {
          try {
            v.source.disconnect();
          } catch (error) {}
        }
        if (v.analyser) {
          try {
            v.analyser.disconnect();
          } catch (error) {}
        }
        if (v.audioCtx && v.audioCtx.state !== 'closed') {
          v.audioCtx.close().catch(() => {});
        }
        v.audioCtx = null;
        v.analyser = null;
        v.source = null;
        v.freq = null;
        v.timeDomain = null;
        v.bands = null;
        v.levels = null;
        v.targets = null;
        v.wavePoints = null;
        v.ribbonTop = null;
        v.ribbonBottom = null;
        v.gradient = null;
        v.glowSprites = null;
        v.ctx = null;
        v.canvas = null;
      }
    } catch (error) {
      console.warn('Error cleaning up visualizer:', error.message);
    }
  }
  cleanupVirtualScroll() {
    try {
      if (this._vsCleanup) {
        this._vsCleanup();
        this._vsCleanup = null;
      }
      if (this._vsContainer) {
        this._vsContainer.style.height = '';
        this._vsContainer.style.position = '';
        this._vsContainer.style.overflowY = '';
        this._vsContainer = null;
      }
    } catch (error) {
      console.warn('Error cleaning up virtual scroll:', error.message);
    }
  }
  cleanupDiscoveryObserver() {
    try {
      this._libraryCleanup?.();
    } catch (error) {
      console.warn('Error disconnecting discovery observer:', error.message);
    }
  }
  cleanupMiscState() {
    try {
      if (this._discordSendTimer) {
        clearTimeout(this._discordSendTimer);
        clearInterval(this._discordSendTimer);
        this._discordSendTimer = null;
      }
      if (this.temporarilySkippedSongs) {
        this.temporarilySkippedSongs.clear();
      }
      if (this.elements?.saveCustomTheme) {
        this.elements.saveCustomTheme.onclick = null;
      }
    } catch (error) {
      console.warn('Error cleaning up misc state:', error.message);
    }
  }
  saveCurrentState() {
    if (this._restoringBackup) {
      return;
    }
    try {
      if (this.listeningTime > 0) {
        localStorage.setItem('musicPlayer_listeningTime', this.listeningTime.toString());
      }
      if (this.elements?.volumeSlider?.value) {
        localStorage.setItem('musicPlayer_volume', this.elements.volumeSlider.value);
      }
      if (this.currentSpeed !== 1) {
        localStorage.setItem('musicPlayer_speed', this.currentSpeed.toString());
      }
      if (this.ytPlayer && this.isPlaying) {
        try {
          const currentTime = this.ytPlayer.getCurrentTime();
          if (currentTime > 0) {
            localStorage.setItem('musicPlayer_lastPosition', currentTime.toString());
          }
        } catch (error) {
          console.warn('Failed to persist current playback position:', error.message);
        }
      }
    } catch (error) {
      console.error('Critical error during state persistence:', error);
    }
  }
  clearTimersAndIntervals() {
    const timers = [ {
      ref: 'progressInterval',
      timer: this.progressInterval
    }, {
      ref: 'listeningTimeInterval',
      timer: this.listeningTimeInterval
    }, {
      ref: 'longPressTimer',
      timer: this.longPressTimer
    }, {
      ref: 'appTimer',
      timer: this.appTimer
    }, {
      ref: '_discordSendTimer',
      timer: this._discordSendTimer
    }, {
      ref: 'discordReconnectTimer',
      timer: this.discordReconnectTimer
    } ];
    timers.forEach(({ref: ref, timer: timer}) => {
      if (timer) {
        clearInterval(timer);
        clearTimeout(timer);
        this[ref] = null;
      }
    });
  }
  cleanupYouTubePlayer() {
    this.destroyVisualizer();
    if (this.ytPlayer) {
      try {
        if (typeof this.ytPlayer.pauseVideo === 'function') {
          this.ytPlayer.pauseVideo();
        }
        if (typeof this.ytPlayer.destroy === 'function') {
          this.ytPlayer.destroy();
        }
        this.ytPlayer = null;
        this.isPlaying = false;
      } catch (error) {
        console.warn('Error during YouTube player cleanup:', error.message);
        this.ytPlayer = null;
        this.isPlaying = false;
      }
    }
  }
  restorePageAppearance() {
    try {
      if (this.originalTitle && document.title !== this.originalTitle) {
        document.title = this.originalTitle;
      }
      const faviconLink = document.querySelector('link[rel="icon"]');
      if (faviconLink && this.originalFavicon && faviconLink.href !== this.originalFavicon) {
        faviconLink.href = this.originalFavicon;
      }
      if (this.isWebEmbedVisible) {
        this.closeWebEmbed();
      }
    } catch (error) {
      console.warn('Error during page appearance restoration:', error.message);
    }
  }
  disconnectObservers() {
    if (this.titleObserver) {
      try {
        this.titleObserver.disconnect();
        this.titleObserver = null;
      } catch (error) {
        console.warn('Error disconnecting title observer:', error.message);
      }
    }
  }
  removeDynamicEventListeners() {
    try {
      const contextMenuHandler = this.contextMenuHandler;
      if (contextMenuHandler) {
        document.removeEventListener('contextmenu', contextMenuHandler);
      }
    } catch (error) {
      console.warn('Error removing context menu listener:', error.message);
    }
    try {
      const keyboardHandler = this.keyboardHandler;
      if (keyboardHandler) {
        document.removeEventListener('keydown', keyboardHandler);
      }
    } catch (error) {
      console.warn('Error removing keyboard listener:', error.message);
    }
    try {
      if (this.elements?.autoplayBtn && this.handleToggleAutoplay) {
        this.elements.autoplayBtn.removeEventListener('click', this.handleToggleAutoplay);
      }
    } catch (error) {
      console.warn('Error removing autoplay button listener:', error.message);
    }
    try {
      const playlistItems = document.querySelectorAll(".playlist-item[draggable='true']");
      playlistItems.forEach(item => {
        item.draggable = false;
      });
    } catch (error) {
      console.warn('Error removing drag functionality:', error.message);
    }
  }
  gracefulDatabaseClose() {
    if (this.db) {
      try {
        setTimeout(() => {
          if (this.db) {
            this.db.close();
            this.db = null;
          }
        }, 100);
      } catch (error) {
        console.warn('Error during database closure:', error.message);
        this.db = null;
      }
    }
  }
  cleanupBillboardAndGlobalLibrary() {
    const billboardModal = document.getElementById('billboardHot100Modal');
    if (billboardModal) {
      billboardModal.remove();
    }
    this.closeGlobalLibrarySearchSuggestionsDropdown();
    this.closeGlobalLibrarySongDetailCard();
    this.closeGlobalLibraryArtistSongsGrid();
    clearTimeout(this.globalLibrarySearchDebounceTimer);
    this.globalLibrarySearchAbortController?.abort();
    if (this.globalLibraryOutsideClick) {
      document.removeEventListener('click', this.globalLibraryOutsideClick);
      this.globalLibraryOutsideClick = null;
    }
    this.watchGlobalLibraryInset(false);
    this.cleanupMixLab();
  }
}

let karaokeShareDepsPromise = null;

const SCRIPT_INTEGRITY = {
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js': 'sha384-TcHRA3zBbn+Lexh5n+Oil4guNPOS3rjNDpGRAN46u/s/mB2IZ50ceC6TYDU2yvgK',
  'https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js': 'sha384-rNlaE5fs9dGIjmxWDALQh/RBAaGRYT5ChrzHo6tRfgrZ36iRFAiquP5g41Jsv+0j'
};

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const remote = /^https?:/i.test(src);
    if (remote && !SCRIPT_INTEGRITY[src]) {
      reject(new Error(`No integrity hash pinned for ${src}`));
      return;
    }
    const script = document.createElement('script');
    if (remote) {
      script.integrity = SCRIPT_INTEGRITY[src];
      script.crossOrigin = 'anonymous';
    }
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function loadKaraokeShareDependencies() {
  if (!karaokeShareDepsPromise) {
    karaokeShareDepsPromise = (async () => {
      if (typeof pako === 'undefined') {
        await loadScriptOnce('https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js');
      }
      if (typeof KaraokeEncoder === 'undefined') {
        await loadScriptOnce('/karaoke-encoder.js');
      }
    })().catch(err => {
      karaokeShareDepsPromise = null;
      throw err;
    });
  }
  return karaokeShareDepsPromise;
}

let pakoLoadPromise = null;

function loadPako() {
  if (typeof pako !== 'undefined') {
    return Promise.resolve();
  }
  if (!pakoLoadPromise) {
    pakoLoadPromise = loadScriptOnce('https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js').catch(err => {
      pakoLoadPromise = null;
      throw err;
    });
  }
  return pakoLoadPromise;
}

function encodeTransferPayload(obj) {
  const utf8 = new TextEncoder().encode(JSON.stringify(obj));
  const compressed = pako.deflate(utf8, {
    level: 9
  });
  let binary = '';
  for (let i = 0; i < compressed.length; i++) {
    binary += String.fromCharCode(compressed[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function decodeTransferPayload(encoded) {
  let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return JSON.parse(new TextDecoder().decode(pako.inflate(bytes)));
}

let musicPlayer;

let pendingAppUpdate = false;

navigator.serviceWorker?.addEventListener('message', event => {
  if (event.data?.type === 'SW_UPDATED') {
    pendingAppUpdate = true;
    musicPlayer?.showUpdatePrompt();
  }
});

const INLINE_ACTIONS = new Set([ 'handleSaveCustomTheme', 'resetCustomTheme', 'exportTheme', 'importTheme', 'saveNamedTheme', 'openBillboardHot100Modal', 'closeBillboardHot100Modal', 'applySavedTheme', 'deleteSavedTheme', 'samplePlayTemporarySong', 'addBillboardSongToLibrary' ]);

document.addEventListener('click', event => {
  const target = event.target.closest?.('[data-call]');
  if (!target || !musicPlayer || !INLINE_ACTIONS.has(target.dataset.call)) {
    return;
  }
  musicPlayer[target.dataset.call](...(target.dataset.args ? JSON.parse(target.dataset.args) : []));
});

document.addEventListener('error', event => {
  const target = event.target;
  const fallback = target?.dataset?.fallback;
  if (!fallback) {
    return;
  }
  delete target.dataset.fallback;
  if (target.tagName === 'SCRIPT') {
    const script = document.createElement('script');
    script.src = fallback;
    document.head.appendChild(script);
  } else {
    target.src = fallback;
  }
}, true);

window.addEventListener('load', () => {
  fetch('/api/count').then(r => r.json()).then(d => {
    document.getElementById('visitor-count').textContent = d.count.toLocaleString();
  });
});

function initializeMusicPlayer() {
  musicPlayer = new AdvancedMusicPlayer();
}

window.addEventListener('pagehide', event => {
  if (!musicPlayer) {
    return;
  }
  if (event.persisted) {
    musicPlayer.saveCurrentState();
  } else {
    musicPlayer.cleanup();
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeMusicPlayer);
} else {
  initializeMusicPlayer();
}