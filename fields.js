import { listBodyFields } from './body-data.js';

const hero = [
  ['hero-title', '主标题', 'One Spin.\nZero Search.'],
  ['hero-description', '产品简介', 'A workflow organization system designed for makers, creators, engineers, and DIY enthusiasts.'],
  ['hero-signup-top', '报名说明第一行', 'Join the launch list and unlock exclusive'],
  ['hero-signup-tail', '报名说明第二行', 'launch pricing'],
  ['hero-email', '邮箱输入提示', 'Enter your email'],
  ['hero-signup-button', '报名按钮文案', 'Sign Up'],
  ['hero-signup-offer', '报名按钮下方说明', "After signup,\nreserve for $5 and save up to $163 at launch."],
].map(([id, label, value]) => ({ id, label, value, device: 'shared', section: '首屏', type: 'text' }));

hero.push(
  { id: 'hero-logo-desktop', device: 'desktop', section: '首屏', label: '桌面页头标志', type: 'media', imageOnly: true, value: { kind: 'image', src: 'assets/hero-logo-desktop.svg' } },
  { id: 'hero-logo-mobile', device: 'mobile', section: '首屏', label: '手机页头标志', type: 'media', imageOnly: true, value: { kind: 'image', src: 'assets/hero-logo-mobile.svg' } },
  { id: 'hero-kickstarter', device: 'shared', section: '首屏', label: '报名说明标识（Kickstarter）', type: 'media', imageOnly: true, value: { kind: 'image', src: 'assets/hero-kickstarter.png' } },
  { id: 'hero-media', device: 'shared', section: '首屏', label: '正式首屏主图', type: 'media', posterRequired: true, value: { kind: 'image', src: 'assets/hero-photo.webp' } },
  { id: 'mobile-opening-media', device: 'mobile', section: '首屏', label: '手机开场主图', type: 'media', posterRequired: true, value: { kind: 'image', src: 'assets/intro-mobile-photo.webp' } },
);

export const fields = [...hero, ...listBodyFields()];
export const defaultValues = Object.fromEntries(fields.map(({ id, value }) => [id, value]));
