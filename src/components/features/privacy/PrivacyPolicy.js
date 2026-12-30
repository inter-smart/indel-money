import PageBreadcrumb from "@/components/common/PageBreadcrumb";
import parse, { domToReact, htmlToDOM } from "html-react-parser";
import React from "react";
import HeroBannerEnquiry from "@/components/features/home/HeroBannerEnquiry";

function formatSlugToTitle(slug) {
  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return `<span>${title}</span>`;
}

const options = {
  replace: (node) => {
    if (node.name === "li") {
      return (
        <li className="3xl:text-[20px] 2xl:text-[15px] xl:text-[13px] text-[12px] text-[#323232] my-[10px] relative pl-[20px] before:content-[''] before:absolute before:top-[6px] 2xl:before:top-[10px] before:left-0 before:rounded-full before:bg-base1 before:w-[6px] 2xl:before:w-[8px] before:h-[6px] 2xl:before:h-[8px] mb-[3px] last:mb-0">
          {domToReact(node.children, options)}
        </li>
      );
    }
    // Optional: strip <ul> class and use your own outside
    if (node.name === "ul") {
      return (
        <ul className="w-full bg-[#ECF4FF] rounded-[20px] xl:rounded-[24px] overflow-hidden my-[15px] px-[20px] xl:px-[25px] 2xl:px-[30px] py-[15px] mb-[15px] xl:mb-[20px] 2xl:mb-[35px]">
          {domToReact(node.children, options)}
        </ul>
      );
    }

    if (node.name === "ol") {
      return React.createElement(
        node.name,
        {
          className:
            "w-full bg-[#ECF4FF] rounded-[20px] xl:rounded-[24px] overflow-hidden px-[20px] xl:px-[25px] 2xl:px-[30px] py-[15px] mb-[15px] xl:mb-[20px] 2xl:mb-[35px] list-decimal",
        },
        domToReact(node.children, options)
      );
    }

    if (node.name === "table") {
      return (
        <div className="tableScrollWrap">
          <table>{domToReact(node.children, options)}</table>
        </div>
      );
    }
  },
};

function findImage(nodes) {
  for (const node of nodes) {
    if (node.name === "img") return node;
    const found = node.children && findImage(node.children);
    if (found) return found;
  }
  return null;
}

// Takes the first image (with its wrapping link/paragraph) out of the content,
// so the enquiry form can slide over it
function splitBanner(html) {
  const nodes = htmlToDOM(html);
  let banner = findImage(nodes);
  if (!banner) return { banner: null, body: nodes };

  while (banner.parent?.name === "a" || banner.parent?.name === "p") banner = banner.parent;
  const siblings = banner.parent ? banner.parent.children : nodes;
  siblings.splice(siblings.indexOf(banner), 1);

  return { banner, body: nodes };
}

export default function PrivacyPolicy({ content, type, title }) {
  const heading = title?.trim() ? `<span>${title.trim()}</span>` : type ? formatSlugToTitle(type) : "";

  const isContest = type === "contest";
  const { banner, body } = isContest && content ? splitBanner(content) : {};

  return (
    <section className="w-full pt-[30px] pb-[20px] 2xl:pt-[50px]  2xl:pb-[70px] md:pb-[40px] sm:pt-[30px] sm:pb-[30px] cmnContent">
      <div className="container">
        <div className="w-full pb-[20px] lg:pb-[30px] 2xl:pb-[40px] ">
          <h1 className="text-title2 text-black mb-[15px] 2xl:mb-[20px] [&>span]:text-base2  [&>span]:font-bold ">
            {heading ? parse(heading) : ""}
          </h1>
          <PageBreadcrumb />
        </div>
        {banner && (
          <div className="w-full relative overflow-hidden mb-[20px]">
            {/* image sizing stays on this inner box so it can't stretch the form's icons */}
            <div className="[&_img]:w-full [&_img]:h-auto">{domToReact([banner], options)}</div>
            <HeroBannerEnquiry variant="contained" />
          </div>
        )}
        {isContest && !banner && <HeroBannerEnquiry variant="inline" />}
        <div className="policyBody">{body ? domToReact(body, options) : content ? parse(content) : ""}</div>
      </div>
    </section>
  );
}
