// Ported from the live site (starsoftware.co): the shared app code from the main bundle
// (forms, page meta, analytics, the demo dialog, paths and customer stories).
import { useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import LOGO_SRC from '../assets/star-software-logo.png';
import { Check, Phone, User, Mail, LoaderCircle, ArrowRight, Lock, Clock, Video, MessageCircle, X } from 'lucide-react';

const LEGACY_PRODUCT_PAGES = [{
    slug: "procurement-automation",
    path: "/procurement-automation",
    title: "AI Procurement Automation Software | Supplier & PO Automation | Star Software"
  }, {
    slug: "supplier-onboarding-automation",
    path: "/supplier-onboarding-automation",
    title: "Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software"
  }, {
    slug: "ar-automation",
    path: "/ar-automation",
    title: "Accounts Receivable Automation for Metals, Pharma & Distribution | Star Software"
  }, {
    slug: "cash-application",
    path: "/cash-application",
    title: "AI Cash Application Software for Metals, Pharma & Distribution | Star Software"
  }, {
    slug: "metal-fabrication",
    path: "/industries/metal-fabrication",
    title: "AI RFQ to Quote & MTR Automation for Fabricators | Star"
  }, {
    slug: "metal-service-centers",
    path: "/industries/metal-service-centers",
    title: "AI Order, MTR & Invoice Checks for Service Centers | Star"
  }, {
    slug: "steel-metal-manufacturing",
    path: "/industries/steel-metal-manufacturing",
    title: "Mill Cert, Order & Scrap Invoice AI for Steel Makers | Star"
  }, {
    slug: "pharmaceutical-manufacturing",
    path: "/industries/pharmaceutical-manufacturing",
    title: "AI COA Verification for Pharma Manufacturers | Star Software"
  }, {
    slug: "construction",
    path: "/industries/construction",
    title: "AI Bid Package & Pay App Review for Contractors | Star"
  }, {
    slug: "wholesale-distribution",
    path: "/industries/wholesale-distribution",
    title: "AI Order Entry & SPA Claims for Distributors | Star Software"
  }],
  Zv = new Set(["upm-case-study", "basic-metals-case-study"]),
  articlePath = u => `/${u}/`,
  storySection = u => Zv.has(u) ? "our-casestudies" : "our-story",
  storyPath = u => `/${storySection(u)}/${u}/`,
  CUSTOMER_STORIES = [{
    slug: "upm-case-study",
    kind: "case-study",
    company: "United Performance Metals",
    topic: "mtr",
    label: "MTR / QUALITY DATA AUTOMATION",
    title: "United Performance Metals: Automating Mill Test Report Processing for Greater Data Accuracy and Control",
    summary: "Specialty metals operations depend on accurate material data. Extracting, validating, standardizing, and retrieving information from Mill Test Reports (MTRs) can create a substantial manual workload. Star Software helped United Performance Metals streamline this document-intensive process with tailored MTR automation.",
    image: "https://starsoftware.co/wp-content/uploads/2023/11/revenue-operations-concept.jpg",
    metrics: [{
      value: "50–70%",
      label: "Less Manual Effort",
      note: "Potential reduction in repetitive data handling"
    }, {
      value: "95%+",
      label: "Data Extraction Accuracy",
      note: "Target for validated fields, subject to testing"
    }, {
      value: "Up to 60%",
      label: "Faster Processing",
      note: "Potential reduction in processing time"
    }, {
      value: "100%",
      label: "Customized Exports",
      note: "Designed to match required Excel formats"
    }, {
      value: "Standardized",
      label: "Material Data",
      note: "Consistent heat numbers and chemical values"
    }, {
      value: "Seconds",
      label: "Certificate Retrieval",
      note: "A target for searchable, indexed records"
    }],
    cta: "Automate your MTR and material certificate workflows.",
    html: `<h2>The challenge</h2>
<p>UPM needed to extract critical information from material certificates while ensuring chemical composition data was complete and consistent. Manual handling made it difficult to validate chemical values, reconcile “BAL” or “Remaining” entries, standardize heat numbers, convert units, and retrieve the right certificate quickly.</p>
<h2>The Star solution</h2>
<ul><li>Automated extraction of material and chemical composition data.</li><li>Rule-based validation and balancing of chemical values.</li><li>Standardization of heat numbers by removing special characters.</li><li>Automatic unit conversion to reduce manual calculations.</li><li>Customized Excel exports aligned with UPM’s requirements.</li><li>Searchable certificate records using product description, gauge, heat number, and range.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>Less manual data handling during certificate processing.</li><li>More consistent quality data through automated validation, balancing, and unit conversion.</li><li>Faster certificate retrieval through searchable records.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>MTR automation is about more than extracting text from a certificate. It converts complex material documentation into structured, consistent data that supports quality workflows and day-to-day operations.</p></div>`
  }, {
    slug: "basic-metals-case-study",
    kind: "case-study",
    company: "Basic Metals",
    topic: "coa",
    label: "COA / MTR AUTOMATION",
    title: "Basic Metals Achieves 98% Data Accuracy with Automated COA and MTR Processing",
    summary: "In metals manufacturing and distribution, certificate data must be accurate before it reaches the ERP. Star Software helped Basic Metals automate Certificate of Analysis (COA) and Mill Test Report processing, combining intelligent document extraction with chemical validation, unit conversion, and ERP integration.",
    image: "https://starsoftware.co/wp-content/uploads/2023/12/b3d601ab-e193-42e0-8999-d2d2653c7e7c.jpeg",
    metrics: [{
      value: "98%",
      label: "Reported validation and balancing accuracy"
    }, {
      value: "ERP",
      label: "Direct data integration"
    }, {
      value: "Automated",
      label: "Certificate data workflow"
    }],
    cta: "Explore AI-powered COA and MTR automation for your material data operations.",
    html: `<h2>The challenge</h2>
<p>Basic Metals needed to process COAs and MTRs across varied document formats. Chemical composition values had to be checked, heat numbers standardized, and units normalized, while staff also needed efficient certificate retrieval and reliable ERP data.</p>
<h2>The Star solution</h2>
<ul><li>Extracted certificate data from incoming documents.</li><li>Validated chemical components and handled “BAL” or “Remaining” values.</li><li>Standardized heat numbers for consistent records.</li><li>Converted chemical values automatically when units differed.</li><li>Integrated validated data with the ERP to support timely updates.</li><li>Enabled certificate retrieval using product description, gauge, heat number, and other attributes.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>98% reported data accuracy in validation and balancing.</li><li>Reduced manual effort in certificate data entry and ERP integration.</li><li>More consistent chemical data and standardized reporting.</li><li>Faster access to certificate information.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>Automation delivers its greatest value when extraction is connected to validation, normalization, and ERP integration—not treated as an isolated OCR task.</p></div>`
  }, {
    slug: "success-story-apollo-scientific-transforms-operations-with-ap-automation",
    kind: "success-story",
    company: "Apollo Scientific",
    topic: "po",
    label: "CUSTOMER PO / SALES ORDER AUTOMATION",
    title: "Apollo Scientific Cuts Order Processing Time by 50% and Reduces Errors by 75%",
    summary: "As Apollo Scientific expanded, manually processing customer purchase orders put increasing pressure on order operations. Star Software automated customer PO capture, validation, and ERP integration—helping the laboratory chemicals distributor process orders faster, reduce errors, and support growth without a corresponding increase in manual workload.",
    image: "https://starsoftware.co/wp-content/uploads/2024/08/APOLLO.webp",
    metrics: [{
      value: "50%",
      label: "Reduction in processing time"
    }, {
      value: "75%",
      label: "Reduction in order-processing errors"
    }, {
      value: "ERP",
      label: "Connected order workflow"
    }],
    cta: "Automate customer purchase orders and accelerate order processing.",
    html: `<h2>The challenge</h2>
<p>Growing sales order volumes made manual customer purchase order processing cumbersome. Repetitive data entry, missing information, and processing errors created delays and threatened reliable service and rapid delivery.</p>
<h2>The Star solution</h2>
<ul><li>Automatically captured and digitized incoming purchase orders.</li><li>Reduced manual entry of order information.</li><li>Validated orders to identify discrepancies and missing fields.</li><li>Transferred order information into the ERP to support accounting and inventory processes.</li><li>Supported a workflow designed to handle growing order volumes.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>50% reduction in processing time, according to the published story.</li><li>75% reduction in order-processing errors.</li><li>Less manual effort as order volumes grew.</li><li>More consistent order information across operational systems.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>For distributors handling increasing customer PO volumes, automation can improve the speed and reliability of order entry while creating room for growth.</p></div>`
  }, {
    slug: "success-story-nucor-skyline-transforms-financial-operations-with-invoice-automation",
    kind: "success-story",
    company: "Nucor Skyline",
    topic: "ap",
    label: "ACCOUNTS PAYABLE AUTOMATION",
    title: "Nucor Skyline Frees Up to 4,800 Staff Hours Annually with Invoice Automation",
    summary: "Manual invoice processing can become a costly bottleneck as industrial businesses scale. Star Software helped Nucor Skyline automate invoice capture, approval workflows, and ERP voucher creation—reducing handling time, improving invoice visibility, and giving the finance team more capacity for higher-value work.",
    image: "https://starsoftware.co/wp-content/uploads/2024/09/NUCOR-2.webp",
    metrics: [{
      value: "60–86%",
      label: "Less handling time per invoice"
    }, {
      value: "2,400–4,800",
      label: "Estimated staff hours saved annually"
    }, {
      value: "70%",
      label: "Reported reduction in processing errors"
    }],
    cta: "Calculate the potential ROI of AP automation for your finance team.",
    html: `<h2>The challenge</h2>
<p>Nucor Skyline’s manual invoice workflows created processing delays, errors, and limited visibility into invoice status. As invoice volumes increased, the finance team needed a more scalable way to capture documents, manage approvals, and record financial information.</p>
<h2>The Star solution</h2>
<ul><li>Captured invoice information digitally, reducing manual entry.</li><li>Integrated invoice data with the existing ERP.</li><li>Routed invoices through approval and payment workflows.</li><li>Created ERP vouchers and provided real-time invoice status visibility.</li><li>Introduced automated validation to reduce processing errors.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>Approximately 4,000 invoices processed monthly, or 48,000 annually.</li><li>Handling time reduced from 5–7 minutes to 1–2 minutes per invoice in the supplied model.</li><li>Estimated 2,400–4,800 staff hours saved annually.</li><li>70% fewer processing errors, as reported in the published story.</li><li>Illustrative labor value starts at $60,000 annually using 2,400 hours at $25/hour; this is not a verified client cost saving.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>Invoice automation creates value when it connects document capture with approvals, financial systems, and operational visibility. A few minutes saved per invoice can add up to thousands of hours of annual capacity.</p></div>`
  }, {
    slug: "friedman-steel-streamlines-payments-with-automation-solution",
    kind: "success-story",
    company: "Friedman Steel",
    topic: "ap",
    label: "AP / INVOICE AND PAYMENT AUTOMATION",
    title: "Friedman Steel Saves 1,200–2,400 Staff Hours a Year with AP Automation",
    summary: "When finance teams process thousands of invoices every month, manual handling consumes time that could be spent on financial control and supplier relationships. Star Software helped Friedman Steel automate invoice capture, voucher creation, approval workflows, and payment authorization to reduce repetitive work and streamline accounts payable.",
    image: "https://starsoftware.co/wp-content/uploads/2024/09/FRIEDMAN-1-1.jpg",
    metrics: [{
      value: "60–86%",
      label: "Less time per invoice"
    }, {
      value: "1,200–2,400",
      label: "Estimated staff hours saved annually"
    }, {
      value: "~24,000",
      label: "Invoices per year"
    }],
    cta: "Streamline invoice-to-payment operations with Star Software.",
    html: `<h2>The challenge</h2>
<p>Manual AP processing required staff to handle invoice information, enter data, prepare vouchers, and coordinate approvals. Increasing document volumes placed additional pressure on the finance team and created opportunities for delays and errors.</p>
<h2>The Star solution</h2>
<ul><li>Captured invoices received through email.</li><li>Converted invoice information into vouchers.</li><li>Routed transactions through an approval workflow.</li><li>Supported automated payment authorization.</li><li>Reduced repetitive handling between document receipt and financial processing.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>Approximately 2,000 invoices per month, or 24,000 annually.</li><li>Handling time reduced from 5–7 minutes to 1–2 minutes per invoice in the supplied model.</li><li>Estimated 1,200–2,400 staff hours saved annually.</li><li>More connected approval and payment authorization processes.</li><li>Greater capacity for exception resolution and other finance priorities.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>AP automation should streamline the entire invoice journey, not just data extraction. Connecting email intake, voucher generation, approvals, and payment authorization helps finance teams reduce handling effort.</p></div>`
  }, {
    slug: "flack-global-metals-boosts-efficiency-with-automated-mtc-processing",
    kind: "success-story",
    company: "Flack Global Metals",
    topic: "mtr",
    label: "AI-POWERED MTC / MTR AUTOMATION",
    title: "Flack Global Metals Cuts Certificate Processing Time by Up to 93%",
    summary: "Processing material test certificates manually can slow the movement of critical material data into business systems. Star Software helped Flack Global Metals automate certificate data extraction, convert values to ASME and ASTM standards, and integrate structured information into its ERP—reducing repetitive processing and eliminating manual re-entry.",
    image: "https://starsoftware.co/wp-content/uploads/2024/09/Flackglobal-2.jpg",
    metrics: [{
      value: "83–93%",
      label: "Less processing time per certificate"
    }, {
      value: "2,000–2,240",
      label: "Estimated staff hours saved annually"
    }, {
      value: "~4,800",
      label: "Certificates per year"
    }],
    cta: "Automate material certificates and move quality data into your ERP faster.",
    html: `<h2>The challenge</h2>
<p>Flack Global Metals needed to process Material Test Certificates containing chemical composition and other material test information. Diverse document formats and the need to standardize values against industry requirements made manual processing labor-intensive and susceptible to inconsistencies.</p>
<h2>The Star solution</h2>
<ul><li>Extracted chemical properties and material test data from certificates.</li><li>Converted extracted values to applicable ASME and ASTM standards.</li><li>Integrated standardized data into the existing ERP.</li><li>Eliminated the need to re-key extracted data.</li><li>Streamlined the workflow from certificate intake to usable material information.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>Processing time reduced from 30 minutes to 2–5 minutes per MTR in the supplied model.</li><li>Approximately 400 certificates per month, or 4,800 annually.</li><li>Estimated 2,000–2,240 staff hours saved annually.</li><li>Illustrative labor value starts at $50,000 annually using 2,000 hours at $25/hour; not a disclosed client saving.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>Certificate automation delivers operational value when extracted data is standardized and integrated directly into business systems, connecting material documentation, quality information, and ERP operations.</p></div>`
  }, {
    slug: "how-a-global-pharma-supplier-streamlined-accounts-payable-operations-across-multiple-logistics-channels-with-stars-ap-automation",
    kind: "success-story",
    company: "Global pharma supplier",
    topic: "ap",
    label: "AI-POWERED AP / LOGISTICS INVOICE AUTOMATION",
    title: "How a Global Pharma Supplier Streamlined Multi-Channel AP with AI Automation",
    summary: "Complex logistics billing creates a difficult AP challenge: invoice formats vary, shipment details must be verified, contract rates must be checked, and discrepancies need to be resolved before payment. Star Software applied AI-powered document extraction, intelligent matching, and anomaly detection to help a global pharmaceutical supplier streamline AP operations across multiple logistics channels.",
    image: "https://starsoftware.co/wp-content/uploads/2024/12/pharma.jpg",
    metrics: [{
      value: "Up to 90%",
      label: "Straight-through processing reported"
    }, {
      value: "$1.2M",
      label: "Reported annual savings"
    }, {
      value: "900,000+",
      label: "Approximate annual invoices across described channels"
    }],
    cta: "Discover how AI-powered AP automation can improve invoice control across your supply chain.",
    html: `<h2>The challenge</h2>
<p>The supplier processed invoices across retail banner groups, dropship operations, and carrier services. PDFs, spreadsheets, multi-page documents, surcharges, discounts, shipment details, and variable rate calculations complicated reconciliation. Manual review increased the risk of errors and potentially fraudulent billing.</p>
<h2>The Star solution</h2>
<ul><li>Extracted invoice data from varied formats and multi-page documents.</li><li>Categorized incoming email attachments and consolidated invoices.</li><li>Matched invoice details against contract terms and shipment information.</li><li>Flagged unusual billing patterns and discrepancies for review.</li><li>Cross-checked billed services against shipment records.</li><li>Routed exceptions for resolution and improved audit trails and reporting.</li><li>Integrated with SAP, mainframes, and Oracle Transport Management (OTM), as described in the published story.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>Retail banner group: 85% straight-through processing; 500,000+ invoices annually; $750,000 reported annual savings.</li><li>Dropship channel: 200,000 invoices annually and $200,000 reported productivity savings.</li><li>Carrier channel: 200,000 invoices annually and $250,000 reported annual savings.</li><li>Overall reported savings of $1.2 million annually across the described operations.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>High-volume AP automation becomes more valuable when it goes beyond reading invoices. Connecting extraction with contract validation, shipment verification, anomaly detection, and exception management can reduce manual review while improving control over logistics expenditure.</p></div>`
  }, {
    slug: "dover-tubular-alloys-cuts-mtr-processing-time-by-90-using-star-document-automation",
    kind: "success-story",
    company: "Dover Tubular Alloys",
    topic: "mtr",
    label: "AI-POWERED MTR AUTOMATION",
    title: "Dover Tubular Alloys Cuts MTR Processing Time by 90% with AI-Powered Document Automation",
    summary: "When every shipment depends on accurate material certification, manual document processing can become a bottleneck. Dover Tubular Alloys partnered with Star Software to automate Material Test Report processing, connect validated certificate data with its ERP, and make critical documentation accessible—helping teams work faster while maintaining material traceability.",
    image: "https://starsoftware.co/wp-content/uploads/2025/09/Success-Story.jpeg",
    metrics: [{
      value: "90%",
      label: "Less MTR processing time, per headline"
    }, {
      value: "95%",
      label: "MTRs processed automatically, reported"
    }, {
      value: "Hours → Seconds",
      label: "Certificate retrieval"
    }],
    cta: "Automate MTR processing and connect material certificates directly to your ERP.",
    html: `<h2>The challenge</h2>
<p>Dover Tubular Alloys is a U.S. master distributor of stainless steel and aluminum tubular products. Manual scanning, filing, linking certificates to purchase and sales orders, and searching for documents during customer requests and audits consumed staff time. Lost or mismatched certificates could delay responses and create traceability concerns.</p>
<h2>The Star solution</h2>
<ul><li>Collected incoming MTRs from supplier emails.</li><li>Extracted key fields such as heat numbers, grades, specifications, and test results.</li><li>Flagged missing or mismatched information for correction.</li><li>Integrated validated data with INVEX ERP from Invera.</li><li>Stored certificates in AWS S3 for retrieval.</li><li>Supported certificate validation, approval, and distribution workflows.</li></ul>
<h2>Business impact</h2>
<ul class="rh-checklist"><li>90% reduction in MTR processing time, as stated in the published headline.</li><li>95% of MTRs reportedly processed automatically.</li><li>Certificate retrieval reduced from hours to seconds.</li><li>Full deployment completed in under six months; training and validation reportedly completed within 2–3 months.</li><li>Improved certificate traceability and access to documentation for audits and customer requests.</li></ul>
<h2>Business takeaway</h2>
<div class="rh-callout"><p>MTR automation is more than document digitization. It connects material certification to order processing, ERP data, audit readiness, and customer service.</p></div>`
  }],
  $v = {
    "/": {
      title: "Automated Document Processing Solutions | Star Software",
      description: "Transform document processing with our AI-based OCR technology. Streamline workflows, reduce costs, and achieve unparalleled efficiency.",
      ogTitle: "Home",
      ogDescription: "Transform document processing with our AI-based OCR technology. Streamline workflows, reduce costs, and achieve unparalleled efficiency.",
      image: "https://starsoftware.co/wp-content/uploads/2024/05/home-banner-image.webp"
    },
    "/mtr-automation-material-test-certificate-automation/": {
      title: "Material Test Certificate Automation | Mill Test Report Automation",
      description: "Unlock efficiency with our MTR automation. Harness AI and OCR to automate complex texts with 70% less error and 99% data entry reduction.",
      ogTitle: "MTR Automation",
      ogDescription: "Unlock efficiency with our MTR automation. Harness AI and OCR to automate complex texts with 70% less error and 99% data entry reduction.",
      image: "https://starsoftware.co/wp-content/uploads/2025/08/Mtr-image1.webp"
    },
    "/coa-automation/": {
      title: "Automate Certificate of Analysis (COA) Processing | Star Software",
      description: "Unlock efficiency by automating Certificate Of Analysis processing. Automate complex texts with 70% less error and 99% data entry reduction.",
      ogTitle: "COA Automation",
      ogDescription: "Unlock efficiency by automating Certificate Of Analysis processing. Automate complex texts with 70% less error and 99% data entry reduction."
    },
    "/ap-automation/": {
      title: "AP Automation & Auto Invoice Processing | Star Software",
      description: "AP Automation & Auto Invoice Processing software elevates efficiency by simplifying manual tasks to enable data extraction in just seconds!",
      ogTitle: "Ap-Automation",
      ogDescription: "AP Automation & Auto Invoice Processing software elevates efficiency by simplifying manual tasks to enable data extraction in just seconds!",
      image: "https://starsoftware.co/wp-content/uploads/2025/02/aboutbannerimg-1.jpg"
    },
    "/ar-automation/": {
      title: "Accounts Receivable (AR) Automation | Invoice Automation",
      description: "Transform Accounts Receivable (AR) with Star's automation, boosting efficiency by 90%. Save time, reduce costs, and optimize cash flow.",
      ogTitle: "AR Automation",
      ogDescription: "Transform Accounts Receivable (AR) with Star's automation, boosting efficiency by 90%. Save time, reduce costs, and optimize cash flow.",
      image: "https://starsoftware.co/wp-content/uploads/2025/08/ar-automation-top-min.webp"
    },
    "/about-us/": {
      title: "Star Software: Leading AI Document Processing Revolution",
      description: "Revolutionize your document processing with Star Software's AI-powered automation. From invoices to MTRs. Request a demo today",
      ogTitle: "About us",
      ogDescription: "Revolutionize your document processing with Star Software's AI-powered automation. From invoices to MTRs. Request a demo today"
    },
    "/career/": {
      title: "Career at Star Software: Where Talent Meets Culture",
      description: "Discover a career at Star Software. Join us for a rewarding, flexible, and family-oriented work environment",
      ogTitle: "Career",
      ogDescription: "Discover a career at Star Software. Join us for a rewarding, flexible, and family-oriented work environment"
    },
    "/contact/": {
      title: "Contact Us | Star Software",
      description: "Contact Us. Let us help you automate your document process with our cutting-edge AI and OCR based software",
      ogTitle: "Contact Us",
      ogDescription: "Contact Us. Let us help you automate your document process with our cutting-edge AI and OCR based software",
      image: "https://starsoftware.co/wp-content/uploads/2023/07/contact-banner-bg.png"
    },
    "/privacy-policy/": {
      title: "Privacy Policy | Star Software",
      description: "Discover how we protect your data. Our Privacy Policy outlines the measures ensuring your information remains secure and confidential.",
      ogTitle: "Privacy Policy",
      ogDescription: "Discover how we protect your data. Our Privacy Policy outlines the measures ensuring your information remains secure and confidential."
    },
    "/our-casestudies/upm-case-study/": {
      title: "United Performance Metals Case Study - Star Software",
      description: "Star Software’s MTR automation improved efficiency and accuracy at United Performance Metals, reducing manual work in test report management.",
      ogTitle: "United Performance Metals Case Study",
      ogDescription: "Star Software’s MTR automation improved efficiency and accuracy at United Performance Metals, reducing manual work in test report management.",
      image: "https://starsoftware.co/wp-content/uploads/2023/11/revenue-operations-concept.jpg"
    },
    "/our-casestudies/basic-metals-case-study/": {
      title: "Star Software's MTR Automation Solution for Basic Metals",
      description: "Star Software's automation solution ushered in a paradigm shift in Basic Metals' COA data integration processes.",
      ogTitle: "Basic Metals Case Study",
      ogDescription: "Star Software's automation solution ushered in a paradigm shift in Basic Metals' COA data integration processes.",
      image: "https://starsoftware.co/wp-content/uploads/2023/12/b3d601ab-e193-42e0-8999-d2d2653c7e7c.jpeg"
    },
    "/our-story/success-story-apollo-scientific-transforms-operations-with-ap-automation/": {
      title: "Success Story: Apollo Scientific Transforms Operations with AP Automation - Star Software",
      description: "Apollo Scientific improved accounts payable efficiency and accuracy with Star’s AP automation streamlining invoice processing.",
      ogTitle: "Success Story: Apollo Scientific Transforms Operations with AP Automation",
      ogDescription: "Apollo Scientific improved accounts payable efficiency and accuracy with Star’s AP automation streamlining invoice processing.",
      image: "https://starsoftware.co/wp-content/uploads/2024/08/APOLLO.webp"
    },
    "/our-story/success-story-nucor-skyline-transforms-financial-operations-with-invoice-automation/": {
      title: "Success Story: Nucor Skyline Transforms Financial Operations with Invoice Automation - Star Software",
      ogTitle: "Success Story: Nucor Skyline Transforms Financial Operations with Invoice Automation",
      ogDescription: "Success Story: Nucor Skyline Transforms Financial Operations with Invoice Automation Company Overview Nucor Skyline, a premier provider of steel foundation products and solutions, has been a leader in the construction industry for decades. With a reputation for high-quality products, innovation, and exceptional customer service, Nucor Skyline serves a wide range of sectors including infrastructure, energy, […]",
      image: "https://starsoftware.co/wp-content/uploads/2024/09/NUCOR-2.webp"
    },
    "/our-story/friedman-steel-streamlines-payments-with-automation-solution/": {
      title: "Friedman Steel Streamlines Payments with Automation Solution - Star Software",
      description: "Friedman Steel partnered with Star Software to implement a Payment Automation that designed to automate the entire payment process.",
      ogTitle: "Friedman Steel Streamlines Payments with Automation Solution",
      ogDescription: "Friedman Steel partnered with Star Software to implement a Payment Automation that designed to automate the entire payment process.",
      image: "https://starsoftware.co/wp-content/uploads/2024/09/FRIEDMAN-1-1.jpg"
    },
    "/our-story/flack-global-metals-boosts-efficiency-with-automated-mtc-processing/": {
      title: "Flack Global Metals Boosts Efficiency with Automated MTC Processing - Star Software",
      ogTitle: "Flack Global Metals Boosts Efficiency with Automated MTC Processing",
      ogDescription: "Flack Global Metals Boosts Efficiency with Automated MTC Processing Overview Flack Global Metals is a prominent distributor & supplier of metal products and services, renowned for their dedication to quality and innovation. Serving a wide array of industries, Flack Global Metals has earned a reputation for dependability and excellence in the metal supply chain. Challenges […]",
      image: "https://starsoftware.co/wp-content/uploads/2024/09/Flackglobal-2.jpg"
    },
    "/our-story/how-a-global-pharma-supplier-streamlined-accounts-payable-operations-across-multiple-logistics-channels-with-stars-ap-automation/": {
      title: "Global pharma supplier automated AP with Star Software's IDP",
      description: "Global pharma supplier automated AP with Star, enabling multi-system integration, 90% straight-through processing, and major cost savings.",
      ogTitle: "How a Global Pharma Supplier Streamlined Accounts Payable Operations Across Multiple Logistics Channels With Star's AP Automation",
      ogDescription: "Global pharma supplier automated AP with Star, enabling multi-system integration, 90% straight-through processing, and major cost savings.",
      image: "https://starsoftware.co/wp-content/uploads/2024/12/pharma.jpg"
    },
    "/our-story/dover-tubular-alloys-cuts-mtr-processing-time-by-90-using-star-document-automation/": {
      title: "Dover Tubular Alloys reduced MTR processing time by 90%",
      description: "Dover Tubular Alloys reduced MTR processing time by 90% using Star Software’s AI document automation and automated MTR validation.",
      ogTitle: "Dover Tubular Alloys Cuts MTR Processing Time by 90% Using Star Document Automation",
      ogDescription: "Dover Tubular Alloys reduced MTR processing time by 90% using Star Software’s AI document automation and automated MTR validation.",
      image: "https://starsoftware.co/wp-content/uploads/2025/09/Success-Story.jpeg"
    }
  },
  Ym = "https://starsoftware.co",
  yh = "/og/home.jpg",
  ROUTE_META = {
    "/": {
      title: "Automated Document Processing Solutions | Star Software",
      description: "Turn complex documents into trusted, ERP-ready data. AI agents verify documents, detect discrepancies and trigger the right action across your workflows and ERP.",
      image: "/og/home.jpg"
    },
    "/mtr-automation-material-test-certificate-automation/": {
      title: "Material Test Certificate Automation | Mill Test Report Automation",
      description: "Extract, verify and manage mill test reports. Star checks chemistry, mechanical properties, heat numbers and grades against ASTM, ASME, API, EN and your specs.",
      image: "/og/mtr.jpg"
    },
    "/coa-automation/": {
      title: "Automate Certificate of Analysis (COA) Processing | Star Software",
      description: "Star extracts test results, lot numbers and product data from certificates of analysis, checks them against your specs, flags exceptions and updates your ERP or QMS.",
      image: "/og/coa.jpg"
    },
    "/rfq-to-quote/": {
      title: "RFQ to Quote Automation | Star Software",
      description: "Star's AI agents read the RFQ email, drawings, specs and BOMs together, find what's missing and what puts your margin at risk, then help your team build the quote.",
      image: "/og/rfq.jpg"
    },
    "/ap-automation/": {
      title: "AP Automation & Auto Invoice Processing | Star Software",
      description: "Star's AP agent takes every supplier invoice from intake to a posted record, checking the vendor, PO, receipt, contract and your policy. Your team sees only exceptions.",
      image: "/og/ap.jpg"
    },
    "/procurement-automation/": {
      title: "AI Procurement Automation Software | Supplier & PO Automation | Star Software",
      description: "Extract, verify, compare and process procurement documents with AI agents. Catch discrepancies before they reach the ERP and automate supplier communications.",
      image: "/og/procurement.jpg"
    },
    "/supplier-onboarding-automation/": {
      title: "Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software",
      description: "Star's onboarding agent gathers the W-9, bank letter, insurance and quality certificates, checks them against each other and official sources, and flags exceptions.",
      image: "/og/onboarding.jpg"
    },
    "/ar-automation/": {
      title: "Accounts Receivable (AR) Automation | Invoice Automation",
      description: "Star's AI accounts receivable agents send payment requests, read remittances, match cash to open invoices, code short pays and post receipts to your ERP the same day.",
      image: "/og/ar.jpg"
    },
    "/cash-application/": {
      title: "AI Cash Application Software for Metals, Pharma & Distribution | Star Software",
      description: "AI cash application for steel service centers, metal manufacturers, pharma and distributors: read every remittance, match cash to open invoices and post it the same day.",
      image: "/og/cash-application.jpg"
    },
    "/industries/metal-fabrication/": {
      title: "AI RFQ to Quote & MTR Automation for Fabricators | Star",
      description: "Star AI bots read the drawings, spec book, BOM and addenda, check every requirement against your rates and past jobs, and hand your estimator a draft quote.",
      image: "/og/metal-fabrication.jpg"
    },
    "/industries/metal-service-centers/": {
      title: "AI Order, MTR & Invoice Checks for Service Centers | Star",
      description: "Star AI bots read every PO, RFQ, mill cert, invoice and remittance, verify it against your contracts and specs, then approve, route or hold it, and log why.",
      image: "/og/metal-service-centers.jpg"
    },
    "/industries/steel-metal-manufacturing/": {
      title: "Mill Cert, Order & Scrap Invoice AI for Steel Makers | Star",
      description: "Star AI bots understand scrap grades, steel grades, heats, units and surcharges, check every document against your specs and contracts, then approve, route or hold it.",
      image: "/og/steel-metal-manufacturing.jpg"
    },
    "/industries/pharmaceutical-manufacturing/": {
      title: "AI COA Verification for Pharma Manufacturers | Star Software",
      description: "Star AI bots check every supplier COA value against your spec and the monograph, compare it with the supplier's history, then release, route or quarantine it.",
      image: "/og/pharmaceutical-manufacturing.jpg"
    },
    "/industries/construction/": {
      title: "AI Bid Package & Pay App Review for Contractors | Star",
      description: "Star AI bots read the plans, spec book, addenda and contract, check them against your scope, rates and risk policy, and give you a scope sheet, risk list and draft bid.",
      image: "/og/construction.jpg"
    },
    "/industries/wholesale-distribution/": {
      title: "AI Order Entry & SPA Claims for Distributors | Star Software",
      description: "Star AI bots read every emailed PO, RFQ, supplier invoice and remittance, check it against your contracts, SPAs and price files, then approve, route or hold it.",
      image: "/og/wholesale-distribution.jpg"
    },
    "/sales-order-automation/": {
      title: "Sales Order Automation for Manufacturers & Distributors | Star Software",
      description: "Star AI bots read customer POs from PDFs, spreadsheets, scans and emails, map them to your items, check price, stock and credit, and create the sales order in your ERP.",
      image: "/og/sales-order.jpg"
    },
    "/cfo-finance-automation/": {
      title: "Finance Automation for CFOs: AP, Cash Application, Close & Controls | Star Software",
      description: "Lower cost per invoice, faster cash and a cleaner close: AI agents that post every vendor invoice, block duplicate payments and apply cash the day it lands.",
      image: "/og/cfo.jpg"
    },
    "/operations-manufacturing-automation/": {
      title: "Operations & Manufacturing Automation: Receiving, Orders, Shipping & Shop-Floor Paperwork | Star Software",
      description: "AI agents that pre-receive every shipment, turn customer POs into orders, release loads to your carrier and build BOLs and packing lists, keeping material moving.",
      image: "/og/operations.jpg"
    },
    "/quality-compliance-automation/": {
      title: "Quality & Compliance Automation: Certificates, NCR, SCAR, CAPA & Complaints | Star Software",
      description: "From supplier certificate to customer complaint: AI agents that verify every MTR and COA, raise NCRs, send SCARs, open and close CAPAs and send cert packs to customers.",
      image: "/og/quality.jpg"
    },
    "/sales-estimating-automation/": {
      title: "Sales & Estimating Automation: RFQ to Quote, Takeoff & Order Entry | Star Software",
      description: "Star AI bots read your RFQs, drawings and purchase orders, match each line to your catalogue, apply your pricing and margin rules, and hand reps a ready-to-send quote.",
      image: "/og/estimating.jpg"
    },
    "/procurement-supplier-management/": {
      title: "Procurement Automation & Supplier Management for Manufacturers | Star Software",
      description: "Turn supplier emails, PO acknowledgements, packing lists, MTRs and COAs into checked workflows. Flag price increases, short shipments and missing certificates early.",
      image: "/og/procurement-supplier.jpg"
    },
    "/about-us/": {
      title: "Star Software: Leading AI Document Processing Revolution",
      description: "From document intelligence to intelligent workflow automation: Star Software turns fragmented information into connected workflows and meaningful business outcomes.",
      image: "/og/about.jpg"
    },
    "/career/": {
      title: "Career at Star Software: Where Talent Meets Culture",
      description: "Our products and services are excellent, but it is our people who make Star Software the company it is. Build your career with a team that shares your values.",
      image: "/og/career.jpg"
    },
    "/contact/": {
      title: "Contact Us | Star Software",
      description: "Questions about Star, pricing or a project? Send us a message and our team will get back to you.",
      image: "/og/contact.jpg"
    },
    "/privacy-policy/": {
      title: "Privacy Policy | Star Software",
      description: "How Star Software collects, uses, shares and protects personal information across our websites, services and events, and the choices you have about it.",
      image: "/og/home.jpg"
    },
    "/book-a-demo/": {
      title: "Book a Demo | Star Software",
      description: "See Star Software on your own documents: AI agents that verify documents, catch discrepancies and act across your workflows and ERP.",
      image: "/og/book-a-demo.jpg"
    },
    "/resources/": {
      title: "Resources | Star Software — Insights for Smarter Document Automation",
      description: "Practical guides on MTR, COA, AP/AR, QA and RFQ automation from the Star Software team, for enterprises processing mission-critical documents at scale.",
      image: "/og/resources.jpg"
    }
  },
  Fv = {
    "case-study": "Case study",
    "success-story": "Success story"
  };
function Wv(u, r = 155) {
  const s = String(u || "").replace(/\s+/g, " ").trim();
  return s.length <= r ? s : `${s.slice(0, s.lastIndexOf(" ", r - 1)).replace(/[,;:\s—-]+$/, "")}…`;
}
for (const u of CUSTOMER_STORIES) ROUTE_META[storyPath(u.slug)] = {
  title: `${u.company}: ${Fv[u.kind] || "Customer story"} | Star Software`,
  description: Wv(u.summary),
  image: u.image || yh
};
for (const [u, r] of Object.entries($v)) ROUTE_META[u] && (ROUTE_META[u] = {
  ...ROUTE_META[u],
  ...r
});
function routeMeta(u) {
  const r = u.endsWith("/") ? u : `${u}/`;
  return ROUTE_META[r] || null;
}
function el(u, r, s) {
  let o = document.head.querySelector(u);
  if (!s) {
    o == null || o.remove();
    return;
  }
  o || (o = r(), document.head.appendChild(o)), o.setAttribute(o.tagName === "LINK" ? "href" : "content", s);
}
const Ql = (u, r) => () => {
  const s = document.createElement("meta");
  return s.setAttribute(u, r), s;
};
function setMeta({
  title: u,
  description: r,
  ogTitle: s,
  ogDescription: o,
  image: d,
  path: m
}) {
  u && (document.title = u);
  const v = m ? `${Ym}${m}` : null,
    A = d ? new URL(d, Ym).href : null;
  el('meta[name="description"]', Ql("name", "description"), r), el('link[rel="canonical"]', () => Object.assign(document.createElement("link"), {
    rel: "canonical"
  }), v), el('meta[property="og:title"]', Ql("property", "og:title"), s || u), el('meta[property="og:description"]', Ql("property", "og:description"), o || r), el('meta[property="og:url"]', Ql("property", "og:url"), v), el('meta[property="og:image"]', Ql("property", "og:image"), A), el('meta[name="twitter:card"]', Ql("name", "twitter:card"), A ? "summary_large_image" : null);
}
function RouteMeta() {
  const {
    pathname: u
  } = useLocation();
  return useEffect(() => {
    const r = routeMeta(u);
    r && setMeta({
      ...r,
      path: u
    });
  }, [u]), null;
}
function usePageMeta(u, r, s) {
  const {
    pathname: o
  } = useLocation();
  useEffect(() => {
    routeMeta(o) || !u || setMeta({
      title: u,
      description: r,
      image: s || yh,
      path: o
    });
  }, [o, u, r, s]);
}
/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const DEMO_PATH = "/book-a-demo",
  THANK_YOU_PATH = "/book-a-demo/thank-you",
  x0 = "245515479",
  O0 = "4f29edd1-56e7-493b-87e3-b8506eada4a9",
  C0 = "",
  INFO_EMAIL = "info@starsoftware.co",
  CALENDLY_URL = "https://calendly.com/robinstar/15min",
  CONTACT_PATH = "/contact",
  CONTACT_ANCHOR = "/#contact",
  LEAD_STORAGE_KEY = "star-demo-lead",
  WP_API = "https://cms.starsoftware.co/wp-json/wp/v2".replace(/\/$/, ""),
  j0 = WP_API.replace(/\/wp\/v2$/, "/contact-form-7/v1"),
  D0 = "6.1.7",
  U0 = {
    ciwhjh9794: "574281",
    field_9c4e21a7: ""
  },
  REQUEST_FORM = {
    id: 835,
    fields: {
      name: "requestname",
      company: "orgname",
      email: "requestemail",
      phone: "tel-784",
      message: "requestmessage",
      time: "timestamp",
      page: "source_page"
    },
    required: ["name", "company", "email"]
  },
  QA_FORM = {
    id: 5486,
    fields: {
      name: "qaf-name",
      company: "qaf-company",
      email: "qaf-email",
      phone: "qaf-phone",
      message: "qarequestmessage",
      time: "timestamp"
    },
    required: ["name", "company", "email"]
  },
  CAREER_FORM = {
    id: 1237,
    fields: {
      name: "career-name",
      email: "career-email",
      position: "career-position",
      file: "career-file"
    },
    required: ["name", "email", "position", "file"]
  },
  CAREER_FILE_TYPES = ".pdf,.txt",
  L0 = 8e3;
function splitName(u) {
  const [r = "", ...s] = u.trim().split(/\s+/);
  return {
    first: r,
    last: s.join(" ")
  };
}
const al = (u, r) => ({
  objectTypeId: "0-1",
  name: u,
  value: r
});
async function Ah(u, r) {
  var v;
  if (!u) return {
    sent: false
  };
  const s = (v = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)) == null ? void 0 : v[1],
    o = {
      pageUri: window.location.href,
      pageName: document.title,
      ...(s ? {
        hutk: s
      } : {})
    },
    d = new AbortController(),
    m = setTimeout(() => d.abort(), L0);
  try {
    const A = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${x0}/${u}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fields: r,
        context: o
      }),
      signal: d.signal
    });
    if (!A.ok) throw new Error(`HubSpot answered ${A.status}`);
    return {
      sent: true
    };
  } finally {
    clearTimeout(m);
  }
}
const Eh = u => {
  const {
    first: r,
    last: s
  } = splitName(u);
  return [al("firstname", r), ...(s ? [al("lastname", s)] : [])];
};
function H0({
  name: u,
  email: r,
  phone: s
}) {
  const o = [...Eh(u), al("email", r)];
  return Ah(O0, o);
}
function B0({
  name: u,
  email: r,
  phone: s,
  company: o,
  message: d
}) {
  return Ah(C0, [...Eh(u), al("email", r), al("phone", s), al("company", o), al("message", d)]);
}
const Y0 = ["starsoftware.co", "www.starsoftware.co"],
  Vm = "G-E64MTQX7FF",
  G0 = "AW-16532884840",
  Q0 = "AW-16532884840/SMQXCIbRoKcZEOiav8s9",
  V0 = ["pyran991mr", "vulu6mxphp"],
  X0 = "1721324298724583",
  Xm = "6937444",
  Z0 = "l063zujdtsuopilfain1wghkqwzk3bmp",
  Zm = "E63P0HYYQLOW",
  Th = () => typeof window < "u" && Y0.includes(window.location.hostname);
function Jl(u) {
  const r = document.createElement("script");
  r.async = true, r.src = u, document.head.appendChild(r);
}
function k0() {
  window.dataLayer = window.dataLayer || [], window.gtag = function () {
    window.dataLayer.push(arguments);
  }, window.gtag("js", new Date()), window.gtag("config", Vm), window.gtag("config", G0), Jl(`https://www.googletagmanager.com/gtag/js?id=${Vm}`);
}
function K0(u) {
  window.clarity = window.clarity || function (...s) {
    (window.clarity.q = window.clarity.q || []).push(s);
  }, Jl(`https://www.clarity.ms/tag/${u}`);
}
function J0() {
  if (window.fbq) return;
  const u = function r(...s) {
    r.callMethod ? r.callMethod(...s) : r.queue.push(s);
  };
  u.push = u, u.loaded = true, u.version = "2.0", u.queue = [], window.fbq = u, window._fbq || (window._fbq = u), u("init", X0), u("track", "PageView"), Jl("https://connect.facebook.net/en_US/fbevents.js");
}
function $0() {
  window._linkedin_partner_id = Xm, window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [], window._linkedin_data_partner_ids.push(Xm), window.lintrk || (window.lintrk = (u, r) => window.lintrk.q.push([u, r]), window.lintrk.q = []), Jl("https://snap.licdn.com/li.lms-analytics/insight.min.js");
}
function F0() {
  if (window.faitracker) return;
  const u = new CustomEvent("FAITRACKER_QUEUED_EVENT"),
    r = {
      q: [],
      init(s, o, d) {
        this.TOKEN = s, this.INIT_PARAMS = o, this.INIT_CALLBACK = d, window.dispatchEvent(new CustomEvent("FAITRACKER_INIT_EVENT"));
      },
      call(...s) {
        const [o = "", ...d] = s;
        this.q.push({
          k: o,
          a: d
        }), window.dispatchEvent(u);
      }
    };
  window.addEventListener("message", s => {
    var o;
    ((o = s.data) == null ? void 0 : o.origin) === "faitracker" && r.call("message", s.data.type, s.data.message);
  }), window.faitracker = r, r.init(Z0, {
    host: "https://api.factors.ai"
  }), Jl("https://app.factors.ai/assets/factors.js");
}
function W0() {
  window.reb2b || (window.reb2b = {
    loaded: true
  }, Jl(`https://ddwl4m2hdecbv.cloudfront.net/b/${Zm}/${Zm}.js.gz`));
}
let ar = false;
function loadAnalytics() {
  if (ar || !Th()) return;
  ar = true;
  const u = [k0, ...V0.map(r => () => K0(r)), J0, $0, F0, W0];
  for (const r of u) try {
    r();
  } catch (s) {
    console.warn("A tracking tag could not start.", s);
  }
}
function trackLead(u) {
  !ar || typeof window.gtag != "function" || (window.gtag("event", "conversion", {
    send_to: Q0
  }), window.gtag("event", "generate_lead", {
    form: u
  }));
}
const tS = 2e4,
  lr = "star-lead-source",
  eS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "msclkid", "fbclid", "li_fat_id"],
  nr = "star:lead-test-mode",
  _h = () => {
    try {
      return window.sessionStorage;
    } catch {
      return null;
    }
  };
function captureLeadSource() {
  if (typeof window > "u") return;
  const u = _h();
  if (!u || u.getItem(lr)) return;
  const r = new URLSearchParams(window.location.search),
    s = {};
  for (const o of eS) {
    const d = r.get(o);
    d && (s[o] = d.slice(0, 200));
  }
  document.referrer && !document.referrer.startsWith(window.location.origin) && (s.referrer = document.referrer.slice(0, 300)), s.landing_page = window.location.href.slice(0, 300);
  try {
    u.setItem(lr, JSON.stringify(s));
  } catch {}
}
function lS() {
  var u;
  try {
    return JSON.parse(((u = _h()) == null ? void 0 : u.getItem(lr)) || "{}");
  } catch {
    return {};
  }
}
function nS(u, r, s) {
  const o = [];
  r != null && r.trim() && o.push(r.trim(), "");
  for (const [v, A] of s) A && o.push(`${v}: ${A}`);
  o.push(`Form: ${u}`, `Page: ${window.location.href}`);
  const d = lS(),
    m = Object.entries(d).map(([v, A]) => `${v}: ${A}`);
  return m.length && o.push("", "Visit source", ...m), o.join(`
`);
}
const iS = () => Math.random().toString(36).slice(2, 7).toUpperCase();
async function uS(u, r) {
  const s = new FormData();
  s.set("_wpcf7", String(u.id)), s.set("_wpcf7_version", D0), s.set("_wpcf7_locale", "en_US"), s.set("_wpcf7_unit_tag", `wpcf7-f${u.id}-o1`), s.set("_wpcf7_container_post", "0");
  for (const [v, A] of Object.entries(u.fields)) {
    let y = r[v];
    if (y == null || y === "") if (u.required.includes(v) && v !== "file") y = "Not asked on this form";else continue;
    y instanceof Blob ? s.set(A, y, y.name) : s.set(A, String(y));
  }
  const o = iS();
  s.set("random-text-cf7", o), s.set("input-captcha-cf7", o);
  for (const [v, A] of Object.entries(U0)) s.set(v, A);
  const d = new AbortController(),
    m = setTimeout(() => d.abort(), tS);
  try {
    const v = await fetch(`${j0}/contact-forms/${u.id}/feedback`, {
        method: "POST",
        body: s,
        signal: d.signal
      }),
      A = await v.json().catch(() => ({}));
    if (A.status !== "mail_sent") {
      const y = (A.invalid_fields || []).map(h => `${h.field}: ${h.message}`).join("; ");
      throw new Error(`Contact Form 7 ${u.id} answered ${A.status || v.status}${y ? ` (${y})` : ""}`);
    }
    return true;
  } finally {
    clearTimeout(m);
  }
}
async function sendForm(u, {
  label: r,
  details: s = [],
  hubspot: o,
  ...d
}) {
  if (!Th()) return console.info(`[test mode] "${r}" was not sent. It would go to Contact Form 7 form ${u.id}${o ? ` and HubSpot (${o})` : ""}.`), window.dispatchEvent(new CustomEvent(nr)), {
    sent: true,
    test: true
  };
  const m = {
    ...d
  };
  "message" in u.fields && (m.message = nS(r, d.message, s)), "time" in u.fields && (m.time = new Date().toISOString()), "page" in u.fields && (m.page = window.location.href);
  const v = {
      name: d.name,
      email: d.email,
      phone: d.phone,
      company: d.company,
      message: d.message
    },
    [A, y] = await Promise.allSettled([uS(u, m), o === "demo" ? H0(v) : o === "contact" ? B0(v) : Promise.resolve({
      sent: false
    })]);
  return A.status === "rejected" && console.warn(`"${r}" could not be sent to WordPress.`, A.reason), y.status === "rejected" && console.warn(`"${r}" could not be sent to HubSpot.`, y.reason), {
    sent: A.status === "fulfilled" || y.status === "fulfilled" && y.value.sent,
    test: false
  };
}
const ir = [{
    code: "IN",
    dial: "91",
    name: "India",
    digits: [10]
  }, {
    code: "CA",
    dial: "1",
    name: "Canada",
    digits: [10]
  }, {
    code: "US",
    dial: "1",
    name: "United States",
    digits: [10]
  }, {
    code: "GB",
    dial: "44",
    name: "United Kingdom",
    digits: [10]
  }, {
    code: "AE",
    dial: "971",
    name: "United Arab Emirates",
    digits: [8, 9]
  }, {
    code: "AU",
    dial: "61",
    name: "Australia",
    digits: [9]
  }, {
    code: "DE",
    dial: "49",
    name: "Germany"
  }, {
    code: "MX",
    dial: "52",
    name: "Mexico",
    digits: [10]
  }, {
    code: "SG",
    dial: "65",
    name: "Singapore",
    digits: [8]
  }, {
    code: "OTHER",
    dial: "",
    name: "Other (type the + code)"
  }],
  Rh = u => ir.find(r => r.code === u) || ir[0];
function phoneError(u, r, {
  required: s = true
} = {}) {
  const o = r.trim();
  if (!o) return s ? "Please enter your phone number." : "";
  if (/[^\d\s().+-]/.test(o)) return "Use digits only (spaces and dashes are fine).";
  const d = Rh(u);
  let m = o.replace(/\D/g, "");
  if (d.code === "OTHER") return o.startsWith("+") ? m.length >= 8 && m.length <= 15 ? "" : "That number looks too short or too long." : "Start with + and the country code, e.g. +33 1 23 45 67 89.";
  if (o.startsWith("+")) {
    if (!m.startsWith(d.dial)) return `This number doesn't start with +${d.dial}. Pick its country, or leave out the + code.`;
    m = m.slice(d.dial.length);
  }
  return d.dial === "1" && m.length === 11 && m.startsWith("1") && (m = m.slice(1)), m.startsWith("0") && (m = m.replace(/^0+/, "")), (d.digits ? d.digits.includes(m.length) : m.length >= 6 && m.length <= 13) ? d.code === "IN" && !/^[6-9]/.test(m) ? "An Indian mobile number starts with 6, 7, 8 or 9." : "" : d.digits ? `Numbers in ${d.name} have ${d.digits.join(" or ")} digits after +${d.dial}.` : "That number looks too short or too long.";
}
function formatPhone(u, r) {
  const s = Rh(u);
  let o = r.replace(/\D/g, "");
  return s.code === "OTHER" ? `+${o}` : (r.trim().startsWith("+") && o.startsWith(s.dial) && (o = o.slice(s.dial.length)), s.dial === "1" && o.length === 11 && o.startsWith("1") && (o = o.slice(1)), `+${s.dial}${o.replace(/^0+/, "")}`);
}
function PhoneField({
  id: u,
  label: r = "Phone number",
  country: s,
  number: o,
  onCountry: d,
  onNumber: m,
  error: v,
  optional: A = false
}) {
  return <div className="dm-field"><label htmlFor={`${u}-number`}>{r}{A && <small> (optional)</small>}</label><div className="dm-phone"><select id={`${u}-country`} name="country" className="dm-cc" value={s} onChange={y => d(y.target.value)} aria-label="Country code" autoComplete="tel-country-code">{ir.map(y => <option key={y.code} value={y.code}>{y.dial ? `${y.name} (+${y.dial})` : y.name}</option>)}</select><div className="dm-input"><Phone size={17} aria-hidden="true" /><input id={`${u}-number`} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder={s === "IN" ? "98765 43210" : s === "OTHER" ? "+33 1 23 45 67 89" : "514 555 0123"} value={o} onChange={y => m(y.target.value)} aria-invalid={!!v} aria-describedby={v ? `${u}-error` : void 0} /></div></div>{v && <p className="dm-error" id={`${u}-error`}>{v}</p>}</div>;
}
const fS = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function km({
  name: u,
  email: r,
  country: s,
  phone: o
}) {
  const d = {};
  u.trim().length < 2 && (d.name = "Please enter your name."), fS.test(r.trim()) || (d.email = "Please enter a valid email address.");
  const m = phoneError(s, o);
  return m && (d.phone = m), d;
}
function DemoForm({
  titleId: u,
  onDone: r
}) {
  const s = useNavigate(),
    o = useId(),
    d = useRef(null),
    [m, v] = useState({
      name: "",
      email: "",
      country: "IN",
      phone: ""
    }),
    [A, y] = useState({}),
    [h, O] = useState(false),
    [x, N] = useState(false),
    G = (L, F) => {
      const K = {
        ...m,
        [L]: F
      };
      v(K), h && y(km(K));
    },
    X = L => F => G(L, F.target.value),
    B = async L => {
      var mt, bt;
      if (L.preventDefault(), x) return;
      const F = km(m);
      y(F), O(true);
      const K = Object.keys(F)[0];
      if (K) {
        (bt = (mt = d.current) == null ? void 0 : mt.elements.namedItem(K === "phone" ? "phone" : K)) == null || bt.focus();
        return;
      }
      const st = {
        name: m.name.trim(),
        email: m.email.trim(),
        phone: formatPhone(m.country, m.phone),
        sent: false
      };
      N(true), {
        sent: st.sent
      } = await sendForm(REQUEST_FORM, {
        ...st,
        label: "Book a demo",
        hubspot: "demo"
      }), st.sent && trackLead("book_a_demo");
      try {
        sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(st));
      } catch {}
      N(false), r == null || r(), s(THANK_YOU_PATH, {
        state: {
          lead: st
        }
      });
    },
    Y = L => ({
      id: `${o}-${L}`,
      name: L,
      value: m[L],
      onChange: X(L),
      "aria-invalid": !!A[L],
      "aria-describedby": A[L] ? `${o}-${L}-error` : void 0
    });
  return <div className="dm-form-wrap"><div className="dm-progress" aria-label="Step 1 of 2: your details"><span className="dm-progress-label">Step 1 <i>of 2</i></span><span className="dm-progress-bar" aria-hidden="true"><span /></span></div><h2 className="dm-title" id={u}>Book your demo</h2><p className="dm-text">A few quick details, then pick a time that suits you.</p><form ref={d} className="dm-form" noValidate={true} onSubmit={B}><div className="dm-field"><label htmlFor={`${o}-name`}>Full name</label><div className="dm-input"><User size={17} aria-hidden="true" /><input {...Y("name")} type="text" autoComplete="name" placeholder="Jane Cooper" /></div>{A.name && <p className="dm-error" id={`${o}-name-error`}>{A.name}</p>}</div><div className="dm-field"><label htmlFor={`${o}-email`}>Work email</label><div className="dm-input"><Mail size={17} aria-hidden="true" /><input {...Y("email")} type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" /></div>{A.email && <p className="dm-error" id={`${o}-email-error`}>{A.email}</p>}</div><PhoneField id={`${o}-phone`} country={m.country} number={m.phone} onCountry={L => G("country", L)} onNumber={L => G("phone", L)} error={A.phone} /><button type="submit" className="dm-submit" disabled={x}>{x ? <><LoaderCircle size={18} className="dm-spin" aria-hidden="true" /> Sending…</> : <>Continue to pick a time{" "}<ArrowRight size={18} aria-hidden="true" /></>}</button><p className="dm-note"><Lock size={13} aria-hidden="true" /> Used only to arrange your demo. No spam.</p></form></div>;
}

function DemoAside() {
  return <aside className="dm-aside"><span className="dm-aside-glow" aria-hidden="true" /><img className="dm-aside-logo" src={LOGO_SRC} alt="Star Software" /><p className="dm-aside-kicker">Live product demo</p><p className="dm-aside-title">See your own documents processed, start to finish.</p><ul className="dm-aside-list"><li><Check size={15} strokeWidth={2.5} aria-hidden="true" />Extraction from your MTRs, COAs, invoices or RFQs</li><li><Check size={15} strokeWidth={2.5} aria-hidden="true" />Checks against your specs and business rules</li><li><Check size={15} strokeWidth={2.5} aria-hidden="true" />Hand-off into the ERP you already run</li></ul><div className="dm-aside-meta"><span><Clock size={15} aria-hidden="true" /> 15 minutes</span><span><Video size={15} aria-hidden="true" /> Video call</span></div></aside>;
}
function DemoDialog() {
  const u = useRef(null),
    [r, s] = useState(false),
    o = useLocation();
  return useEffect(() => {
    const d = m => {
      var y, h;
      if (m.defaultPrevented || m.button !== 0 || m.metaKey || m.ctrlKey || m.shiftKey || m.altKey) return;
      const v = (h = (y = m.target).closest) == null ? void 0 : h.call(y, "a[href]");
      if (!v || v.target && v.target !== "_self") return;
      const A = new URL(v.href, window.location.href);
      A.origin !== window.location.origin || A.pathname !== DEMO_PATH || window.location.pathname !== DEMO_PATH && (m.preventDefault(), s(true));
    };
    return document.addEventListener("click", d, true), () => document.removeEventListener("click", d, true);
  }, []), useEffect(() => {
    s(false);
  }, [o.key]), useEffect(() => {
    var m;
    const d = u.current;
    if (d) return r && !d.open && (d.showModal(), window.matchMedia("(pointer: fine)").matches && ((m = d.querySelector("input")) == null || m.focus())), !r && d.open && d.close(), document.documentElement.classList.toggle("dm-locked", r), () => document.documentElement.classList.remove("dm-locked");
  }, [r]), <dialog ref={u} className="dm-dialog" aria-labelledby="dm-dialog-title" onClose={() => s(false)} onClick={d => {
    d.target === d.currentTarget && s(false);
  }}>{r && <div className="dm-panel"><button type="button" className="dm-close" aria-label="Close" onClick={() => s(false)}><X size={20} aria-hidden="true" /></button><DemoAside /><div className="dm-main"><DemoForm titleId="dm-dialog-title" onDone={() => s(false)} /></div></div>}</dialog>;
}
const gS = 7e3;
function TestModeNote() {
  const [u, r] = useState(false);
  return useEffect(() => {
    let s;
    const o = () => {
      r(true), clearTimeout(s), s = setTimeout(() => r(false), gS);
    };
    return window.addEventListener(nr, o), () => {
      window.removeEventListener(nr, o), clearTimeout(s);
    };
  }, []), <div className="test-mode-note" role="status" aria-live="polite">{u && <p><b>Test mode:</b> this preview address doesn’t send forms. Nothing was sent; on starsoftware.co this form reaches the Star team.</p>}</div>;
}
const vS = ["/contact"];
function TalkToUs() {
  const {
      pathname: u
    } = useLocation(),
    r = vS.some(d => u === d || u.startsWith(`${d}/`)),
    [s, o] = useState(false);
  return useEffect(() => {
    if (r) return;
    let d = 0;
    const m = () => {
        d = 0;
        const A = window.innerHeight,
          y = window.scrollY > A * .9,
          h = document.querySelector("footer"),
          O = h ? h.getBoundingClientRect().top < A : false;
        o(y && !O);
      },
      v = () => {
        d || (d = requestAnimationFrame(m));
      };
    return m(), window.addEventListener("scroll", v, {
      passive: true
    }), window.addEventListener("resize", v), () => {
      d && cancelAnimationFrame(d), window.removeEventListener("scroll", v), window.removeEventListener("resize", v);
    };
  }, [r, u]), r ? null : <div className={`ftalk${s ? " is-on" : ""}`}><Link className="ftalk-btn" to="/contact"><MessageCircle size={18} strokeWidth={2.2} aria-hidden="true" />Talk to us</Link></div>;
}
export { storyPath, CONTACT_PATH, DEMO_PATH, LEGACY_PRODUCT_PAGES, QA_FORM, articlePath, CONTACT_ANCHOR, THANK_YOU_PATH, WP_API, DemoAside, DemoForm, CAREER_FILE_TYPES, sendForm, CAREER_FORM, REQUEST_FORM, INFO_EMAIL, PhoneField, formatPhone, LOGO_SRC, trackLead, usePageMeta, phoneError, splitName, LEAD_STORAGE_KEY, CALENDLY_URL, CUSTOMER_STORIES, RouteMeta, DemoDialog, TestModeNote, TalkToUs, loadAnalytics, captureLeadSource, storySection, ROUTE_META, setMeta, routeMeta };
