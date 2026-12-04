import { FAQ_CATEGORIES, FAQS } from './faqData';

// Additional FAQs from the Star team (Aurindam, Nov 2026): "MTR Additional
// FAQs", "COA- Additional FAQs" and "RFQ to Quote - FAQs". Kept word for
// word. They show on the MTR, COA and RFQ pages and in the Resources FAQ
// section, next to the FAQs captured from starsoftware.co (faqData.js).

const p = (t) => `<p>${t}</p>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const faq = (category) => ([id, question, html]) => ({ id, category, question, html });

export const MTR_FAQS = [
  ['mtr-x1', 'Can Star automatically validate MTR data against material specifications?',
    p('Yes. Star can compare extracted MTR values against configured material specifications, customer requirements and validation rules. This includes checking chemical composition, mechanical properties, grade requirements and other critical parameters. Values outside the defined limits can be flagged for review before the material is approved.')],
  ['mtr-x2', 'What is the difference between MTR data extraction and MTR validation?',
    p('MTR data extraction captures information from a Material Test Report, including heat numbers, material grades, chemical composition and mechanical properties. MTR validation goes a step further by comparing the extracted information against applicable specifications, purchase order requirements and configured quality rules. Star brings both capabilities into a connected workflow.')],
  ['mtr-x3', 'Can Star distinguish between heat analysis and product analysis in an MTR?',
    p('Yes. Where the document provides the relevant information, Star can extract and distinguish between heat analysis and product analysis values. Configured validation rules can then apply the appropriate checks to each set of results, helping prevent incorrect comparisons during material certification review.')],
  ['mtr-x4', 'Can Star automatically process multiple MTRs in batches?',
    p('Yes. Star can support batch processing of multiple MTR documents, reducing the need to upload and review reports individually. The extracted information can be standardized, validated and prepared for downstream systems, while exceptions can be routed for review.')],
  ['mtr-x5', 'Can MTR automation maintain an audit trail of extracted and validated data?',
    p('An MTR automation workflow can maintain traceability between the original document, extracted fields, validation results and review actions. This helps quality and compliance teams understand where information originated, which checks were applied and which exceptions required human intervention. The exact audit history depends on the configured workflow.')],
  ['mtr-x6', 'Can AI detect incorrect chemical composition or mechanical test values in an MTR?',
    p('AI-powered MTR validation can extract chemical composition and mechanical test results, then compare them against configured specification limits. Star can flag values that fall outside acceptable ranges, helping quality teams identify potential material non-conformities before approval.')],
].map(faq('mtr'));

export const COA_FAQS = [
  ['coa-x1', 'Can COA automation handle different supplier formats and layouts?',
    p('Yes. Suppliers often issue Certificates of Analysis using different templates, layouts, terminology and table structures. Star uses AI-powered document intelligence to identify and extract relevant information across different COA formats, including digital PDFs, scanned documents, images and spreadsheets. This reduces the need to create a separate manual extraction process for every supplier.')],
  ['coa-x2', 'Can Star process multiple COAs and attachments in a single batch?',
    p('Yes. Star can support batch processing of multiple COAs and document attachments. It extracts relevant information from individual documents, organizes the results and prepares structured data for further processing. This is particularly useful for manufacturers and distributors handling large volumes of supplier certificates across multiple products and batches.')],
  ['coa-x3', 'Can AI extract data from complex COA tables with multiple test parameters?',
    p("Yes. COAs frequently contain complex tables with multiple test parameters, results, units, reference ranges and remarks. Star's document intelligence capabilities are designed to identify table structures and associate extracted values with their corresponding test parameters. This helps preserve the relationship between test names, measured results and units during data extraction.")],
  ['coa-x4', 'Can COA automation detect missing or incomplete test results?',
    p('Yes. Star can check extracted COA information against configured field requirements and validation rules. Missing test parameters, incomplete values, blank fields and unavailable certification details can be flagged for further review. This helps quality teams identify incomplete certificates before the information moves into downstream workflows.')],
  ['coa-x5', 'Can Star standardize different units of measurement across supplier COAs?',
    p('Yes. Different suppliers may report test results using different units of measurement or naming conventions. Star can apply configured unit-conversion and normalization rules to standardize extracted data before it is transferred to downstream systems. This helps maintain consistency when comparing information across suppliers, products and batches.')],
  ['coa-x6', 'Can COA automation identify duplicate certificates or repeated batch records?',
    p('Yes. Star can apply configured checks to identify potentially duplicated certificates, repeated batch numbers and matching document records. These checks help prevent duplicate processing and reduce the risk of inconsistent quality records across supplier and product databases.')],
  ['coa-x7', 'Can Star process COAs from different industries?',
    p('Yes. COA automation can be configured for different industries where product quality and laboratory test documentation are important. Common applications include pharmaceuticals, chemicals, food and beverage, cosmetics, packaging and industrial manufacturing. The extraction fields and processing rules can be adapted to the document structures and requirements of each industry.')],
  ['coa-x8', 'Can COA automation handle scanned certificates and documents containing handwritten information?',
    p('Star can process scanned and image-based certificates using AI-powered document processing. Extraction quality depends on document resolution, legibility, table complexity and handwriting quality. Where information cannot be reliably interpreted, the workflow can flag the relevant fields for human review rather than treating uncertain values as verified data.')],
  ['coa-x9', 'Can Star convert extracted COA information into Excel, CSV or JSON?',
    p('Yes. Extracted COA information can be structured into formats such as Excel, CSV and JSON, depending on the configured workflow. This makes it easier to organize laboratory results, share information with other applications and prepare structured data for quality, reporting and operational processes.')],
].map(faq('coa'));

export const RFQ_FAQS = [
  ['rfq-1', 'What is RFQ-to-quote automation?',
    p('RFQ-to-quote automation uses AI and workflow automation to streamline the process of converting customer Requests for Quotation (RFQs) into structured, costed quotes. It helps manufacturers analyze RFQ emails, engineering drawings, bills of materials (BOMs), technical specifications and supporting documents, extract relevant requirements, estimate costs and prepare quotations with less manual effort.')],
  ['rfq-2', 'How does AI automate the RFQ analysis process?',
    p("AI agents analyze incoming RFQ packages to identify customer requirements, product specifications, quantities, materials, manufacturing processes, delivery expectations and other critical details. Star's AI agents can process information across emails, drawings, spreadsheets and technical documents, organize the findings and highlight missing information or potential risks before the quotation is prepared.")],
  ['rfq-3', 'Can AI extract BOMs from engineering drawings and technical documents?',
    p("Yes. AI-powered document processing can identify part numbers, component descriptions, quantities, dimensions and other relevant information from supported engineering documents. Star's drawing and BOM analysis capabilities help organize these details into structured information that can be used during manufacturing cost estimation and quote preparation. Extraction capabilities depend on the drawing format and document quality.")],
  ['rfq-4', 'Can Star analyze multiple drawings and technical specifications within one RFQ?',
    p("Yes. Complex RFQs often contain multiple engineering drawings, technical specifications, BOMs, spreadsheets and email instructions. Star's AI agents can analyze these documents together, connect related information and organize requirements across the RFQ package. This helps estimators avoid reviewing each document in isolation and provides a more complete understanding of the job.")],
  ['rfq-5', 'Can RFQ automation detect drawing revision conflicts?',
    p('Yes. Star can identify revision references and compare relevant information across drawings, specifications and supporting documents. When conflicting revisions or inconsistent requirements are detected, the system can flag them for engineering or customer clarification before the quote is finalized.')],
  ['rfq-6', 'How does AI identify missing costs or requirements in a manufacturing quote?',
    p("Star's AI agents can analyze technical and commercial requirements to identify cost elements that may need attention. These can include raw materials, labor, machining operations, outside processing, inspection, non-destructive testing (NDT), coating, finishing and packaging. Missing or unconfirmed cost inputs can be flagged for review to help prevent underquoting.")],
  ['rfq-7', 'Can RFQ automation use historical quotes to improve cost estimation?',
    p('Yes. Historical quotation data can provide valuable references when estimating new jobs. Where connected and configured, Star can retrieve relevant historical quotes, compare similar parts or jobs, and use available material costs, labor rates, processing information and previous pricing as inputs for quote preparation. Final estimates remain subject to current pricing and business rules.')],
  ['rfq-8', 'Can Star calculate manufacturing costs and prepare customer quotations?',
    p("Star can help structure the costing process by bringing together material costs, labor, manufacturing operations, outside processing, inspection expenses, overheads and configured pricing rules. It can then support the preparation of a structured quotation for review. Final pricing can follow your organization's margin policies, approval thresholds and commercial terms.")],
  ['rfq-9', 'How does RFQ automation help manufacturers protect profit margins?',
    p('Incomplete RFQ analysis can result in missed operations, overlooked inspection requirements, outdated supplier prices and underestimated material or labor costs. Star helps identify these potential gaps before the quote is issued. By bringing technical requirements and cost inputs into one workflow, manufacturers can make more informed pricing decisions and reduce avoidable margin leakage.')],
  ['rfq-10', 'Can RFQ automation handle incomplete or ambiguous customer requirements?',
    p('Yes. Star can identify missing specifications, unclear instructions, conflicting document references and incomplete cost inputs. Instead of treating uncertain information as confirmed, the workflow can flag these issues and route them to engineering, procurement or costing teams for clarification before the quotation is finalized.')],
  ['rfq-11', 'Can AI automate the entire quotation process without human involvement?',
    p('AI can automate significant parts of RFQ intake, document analysis, data extraction, requirement mapping, cost preparation and quotation generation. However, complex engineering decisions, unresolved technical conflicts, commercial approvals and final pricing decisions may still require human involvement. Star supports a human-in-the-loop approach, allowing teams to review exceptions and approve quotations before they are sent to customers.')],
  ['rfq-12', 'Which industries benefit from RFQ-to-quote automation?',
    p('RFQ-to-quote automation is particularly useful for industries that handle complex technical requirements and multi-component quotations. Common applications include:') + ul([
      '<strong>Metal fabrication:</strong> Sheet metal, structural steel and custom fabrication.',
      '<strong>Machining and CNC manufacturing:</strong> Precision components and engineered parts.',
      '<strong>Industrial manufacturing:</strong> Custom equipment, assemblies and machinery.',
      '<strong>Automotive and aerospace:</strong> Component manufacturing and specification-driven quotations.',
      '<strong>Oil and gas:</strong> Industrial equipment, piping and engineered components.',
      '<strong>Construction and engineering:</strong> Fabricated structures, materials and project-based RFQs.',
    ])],
].map(faq('rfq'));

// The Resources FAQ section: the captured FAQs plus these, with COA and RFQ
// tabs after MTR.
export const ALL_FAQ_CATEGORIES = [
  ...FAQ_CATEGORIES.flatMap((c) => (c.id === 'mtr'
    ? [c, { id: 'coa', label: 'COA automation' }, { id: 'rfq', label: 'RFQ to quote' }]
    : [c])),
];
export const ALL_FAQS = [...FAQS, ...MTR_FAQS, ...COA_FAQS, ...RFQ_FAQS];
