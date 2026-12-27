import { accessibility } from "@/data/accessibility";
import { emailRepair, formStudy } from "@/data/email-repair";
import { profile, siteUrl, socials } from "@/data/profile";
import type { Project } from "./project-types";
import type { CaseStudy } from "./case-study-types";

const personId = `${siteUrl}/#person`;

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: profile.fullName,
  alternateName: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  description: profile.siteDescription,
  jobTitle: "Web developer",
  knowsAbout: ["Email deliverability", "SPF, DKIM and DMARC", "Web accessibility", "WCAG 2.2", "Next.js", "React", "TypeScript", "Rust", "Linux", "GTK"],
  sameAs: [socials.github.href, socials.linkedin.href],
  knowsLanguage: ["en", "bn"],
  homeLocation: { "@type": "Country", name: "Bangladesh" },
};

/** Home > page breadcrumb trail. `trail` is the path after Home, as [name, path] pairs. */
export const breadcrumbSchema = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    ...trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 2, name, item: `${siteUrl}${path}` })),
  ],
});

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: `${profile.fullName} — ${profile.role}`,
  description: profile.siteDescription,
  inLanguage: "en",
  publisher: { "@id": personId },
};

const projectList = (projects: Project[]) => ({
  "@type": "ItemList",
  name: "Projects",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "SoftwareSourceCode",
      name: p.name,
      description: p.description,
      codeRepositoryType: "GitHub",
      ...(p.github ? { codeRepository: p.github } : {}),
      programmingLanguage: p.tech,
      author: { "@id": personId },
      url: `${siteUrl}/projects/${p.slug}`,
    },
  })),
});

/** The contact form repair service, described in full on /services. */
const emailServiceSchema = {
  "@type": "Service",
  "@id": `${siteUrl}/#email-service`,
  name: emailRepair.name,
  serviceType: "Website contact form email repair",
  description: emailRepair.description,
  provider: { "@id": personId },
  audience: { "@type": "BusinessAudience", audienceType: "Web agencies" },
  url: `${siteUrl}/services`,
  offers: emailRepair.offer.prices.map((p) => ({
    "@type": "Offer",
    name: p.name,
    description: p.note,
    price: String(p.amount),
    priceCurrency: "USD",
    url: `${siteUrl}/services#offer`,
  })),
};

/** The accessibility service, described in full on /services/accessibility. */
const storeServiceSchema = {
  "@type": "Service",
  "@id": `${siteUrl}/#service`,
  name: "Accessibility fixes for Next.js and React online stores",
  serviceType: "Web accessibility audit and remediation",
  description:
    "I find and fix accessibility problems in Next.js and React online stores, in your own code and checked against WCAG 2.2 AA.",
  provider: { "@id": personId },
  areaServed: ["United States", "European Union"],
  url: `${siteUrl}/services/accessibility`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Accessibility services",
    itemListElement: accessibility.offers.items.map((o) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: o.name, description: o.forWho },
    })),
  },
};

/** The questions shown on a service page. */
const faqSchema = (items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/** Person + project list. Used by /projects. */
export const projectsSchema = (projects: Project[]) => ({
  "@context": "https://schema.org",
  "@graph": [personSchema, projectList(projects), breadcrumbSchema([["Side projects", "/projects"]])],
});

/** Home page: person and both services. */
export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [personSchema, emailServiceSchema, storeServiceSchema],
};

/** Services page: the form repair service, its prices and the FAQ. */
export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [personSchema, emailServiceSchema, faqSchema(emailRepair.faq), breadcrumbSchema([["Services", "/services"]])],
};

/** /services/accessibility: the accessibility service, its offers and the FAQ. */
export const accessibilityServiceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    storeServiceSchema,
    faqSchema(accessibility.faq),
    breadcrumbSchema([
      ["Services", "/services"],
      ["Accessibility", "/services/accessibility"],
    ]),
  ],
};

export const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      url: `${siteUrl}/about`,
      name: `About ${profile.fullName}`,
      mainEntity: personSchema,
    },
    breadcrumbSchema([["About", "/about"]]),
  ],
};

export const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: `${siteUrl}/contact`,
      name: `Contact ${profile.fullName}`,
      about: { "@id": personId },
    },
    breadcrumbSchema([["Contact", "/contact"]]),
  ],
};

export const accessibilitySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      url: `${siteUrl}/accessibility`,
      name: "Accessibility statement",
      about: { "@id": `${siteUrl}/#website` },
    },
    breadcrumbSchema([["Accessibility statement", "/accessibility"]]),
  ],
};

export const projectSchema = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/projects/${p.slug}#project`,
      url: `${siteUrl}/projects/${p.slug}`,
      name: p.name,
      description: p.description,
      programmingLanguage: p.tech,
      author: { "@id": personId },
      dateModified: p.updatedAt,
      ...(p.github ? { codeRepository: p.github } : {}),
      ...(p.live ? { sameAs: [p.live] } : {}),
    },
    personSchema,
    breadcrumbSchema([
      ["Side projects", "/projects"],
      [p.name, `/projects/${p.slug}`],
    ]),
  ],
});

const caseStudyArticle = (c: CaseStudy) => ({
  "@type": "TechArticle",
  "@id": `${siteUrl}/work/${c.slug}#article`,
  url: `${siteUrl}/work/${c.slug}`,
  headline: c.title,
  description: c.summary,
  datePublished: c.publishedAt,
  dateModified: c.statusDate,
  inLanguage: "en",
  author: { "@id": personId },
  about: ["Web accessibility", c.standard, c.projectName].filter(Boolean),
  isBasedOn: c.links[0]?.href,
});

/** The write-up of this site's own contact form. */
const formStudyArticle = {
  "@type": "TechArticle",
  "@id": `${siteUrl}${formStudy.path}#article`,
  url: `${siteUrl}${formStudy.path}`,
  headline: formStudy.title,
  description: formStudy.summary,
  datePublished: formStudy.publishedAt,
  inLanguage: "en",
  author: { "@id": personId },
  about: ["Email deliverability", "SPF, DKIM and DMARC", "Contact forms"],
};

export const formStudySchema = {
  "@context": "https://schema.org",
  "@graph": [
    formStudyArticle,
    personSchema,
    breadcrumbSchema([
      ["Case studies", "/work"],
      [formStudy.title, formStudy.path],
    ]),
  ],
};

/** /work: person and the list of case studies. */
export const caseStudiesSchema = (caseStudies: CaseStudy[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "ItemList",
      name: "Case studies",
      itemListElement: [formStudyArticle, ...caseStudies.map(caseStudyArticle)].map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item,
      })),
    },
    breadcrumbSchema([["Case studies", "/work"]]),
  ],
});

export const caseStudySchema = (c: CaseStudy) => ({
  "@context": "https://schema.org",
  "@graph": [
    caseStudyArticle(c),
    personSchema,
    breadcrumbSchema([
      ["Case studies", "/work"],
      [c.title, `/work/${c.slug}`],
    ]),
  ],
});

/** /luma: the Luma product page as a SoftwareApplication, with its maker and breadcrumb. */
export const lumaSchema = ({
  name,
  description,
  license,
  repo,
  version,
  downloadUrl,
  screenshots,
}: {
  name: string;
  description: string;
  license: string;
  repo: string;
  version: string | null;
  downloadUrl: string;
  screenshots: string[];
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/luma#app`,
      url: `${siteUrl}/luma`,
      name,
      description,
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "File manager",
      operatingSystem: "Linux",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: `https://spdx.org/licenses/${license}.html`,
      isAccessibleForFree: true,
      downloadUrl,
      screenshot: screenshots,
      sameAs: [repo],
      author: { "@id": personId },
      ...(version ? { softwareVersion: version } : {}),
    },
    personSchema,
    breadcrumbSchema([
      ["Side projects", "/projects"],
      [name, "/luma"],
    ]),
  ],
});
