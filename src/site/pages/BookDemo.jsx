// Ported from the live site (starsoftware.co), chunk BookDemo-CloAouJ-.js.
import { Breadcrumb } from '../Breadcrumb';
import { usePageMeta, DemoAside, DemoForm } from '../core';
import { Navbar, Footer } from '../Footer';
import './BookDemo.page.css';

function c() {
  return usePageMeta("Book a demo | Star Software"), <div className="dm-page"><Navbar variant="solid" /><main className="dm-page-main"><Breadcrumb trail={[["Book a demo"]]} className="dm-page-crumbs" /><header className="dm-page-head"><p className="dm-eyebrow">Book a demo</p><h1 className="dm-page-title">See Star Software on your own documents</h1></header><div className="dm-shell"><DemoAside /><div className="dm-main"><DemoForm titleId="dm-page-form-title" /></div></div></main><Footer /></div>;
}
export default c;
