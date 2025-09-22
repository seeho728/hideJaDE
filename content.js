const targetObjects = {
  "#iframe_biz_essMeessme12": [
    "#essWrap > div.e-infoConWrap > div.e-infoConArea > ul > li:nth-child(13) > dl > dd > p.salaryArea > span",
    "#essWrap > div.e-infoConWrap > div.e-infoConArea > ul > li:nth-child(12) > dl > dd > ul > li > span.detailMainTxt",
    "#essWrap > div.e-infoConWrap > div.e-infoConArea > ul > li > dl > dd:nth-child(2) > span",
  ],
  "#iframe_biz_essMeessme13": [
    "#essWrap > div:nth-child(2) > ul > li > dl > dd", // 맨 상위 제일 큰 텍스트
    "#essWrap > div.e-payArea.e-yscrollC > div:nth-child(3) > div > ul > li > span:nth-child(2)", // 중간에 큰 텍스트 Summary
    "#paymentArea > dl:nth-child(1) > dd > ul > li > span:nth-child(2)", // 작은 텍스트
    "#TOT_DLIST > li > span:nth-child(2)", // 작은 텍스트
    "#ACC_INFO > li > span.alignR",
  ],
};

const maskingString = "•••••";

function maskTextContent(el) {
  if (el.textContent !== maskingString) {
    el.textContent = maskingString;
    console.log("[TextHider] Masked:", el);
  }
}

function scanAndMask(rootDoc, selectors) {
  try {
    selectors.forEach((selector) => {
      const nodes = rootDoc.querySelectorAll(selector);
      nodes.forEach(maskTextContent);
    });
  } catch (err) {
    console.warn("[TextHider] scanAndMask failed:", err);
  }
}

function tryInit() {
  try {
    Object.entries(targetObjects).forEach(([iframeSelector, selectors]) => {
      const outerIframe = document.querySelector(iframeSelector);
      if (
        !outerIframe ||
        !outerIframe.contentDocument ||
        !outerIframe.contentDocument.body
      ) {
        console.log(`[TextHider] Waiting for ${iframeSelector}...`);
        return;
      }

      let rootDoc = outerIframe.contentDocument;

      const innerIframe = rootDoc.querySelector("#iframe01");
      if (
        innerIframe?.tagName === "IFRAME" &&
        innerIframe.contentDocument?.body
      ) {
        rootDoc = innerIframe.contentDocument;
      }

      scanAndMask(rootDoc, selectors);
    });

    requestAnimationFrame(tryInit);
  } catch (err) {
    console.error("[TextHider] Error during setup:", err);
    requestAnimationFrame(tryInit);
  }
}

// 시작
tryInit();
