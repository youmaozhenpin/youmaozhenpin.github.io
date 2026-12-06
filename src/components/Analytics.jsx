import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GA4_ID, CLARITY_ID } from '../config/analytics';

/* 统一的埋点入口：没填 ID 就什么都不加载 */
function loadScript(src, async = true) {
  const el = document.createElement('script');
  el.async = async;
  el.src = src;
  document.head.appendChild(el);
  return el;
}

export default function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!GA4_ID && !CLARITY_ID) return;

    if (GA4_ID && !window.gtag) {
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID, { send_page_view: false });
    }

    if (CLARITY_ID && !window.clarity) {
      window.clarity = function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    }
  }, []);

  /* 路由切换记录 page_view，并用页面标题作为页面名 */
  useEffect(() => {
    if (!GA4_ID || !window.gtag) return;
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [pathname]);

  /* WhatsApp / 邮件 / 电话 点击自动记为转化事件 */
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      let eventName = null;
      if (href.includes('wa.me')) eventName = 'whatsapp_click';
      else if (href.startsWith('mailto:')) eventName = 'email_click';
      else if (href.startsWith('tel:')) eventName = 'phone_click';
      if (!eventName) return;
      if (window.gtag) {
        window.gtag('event', eventName, {
          link_url: href,
          page_path: pathname,
        });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname]);

  return null;
}