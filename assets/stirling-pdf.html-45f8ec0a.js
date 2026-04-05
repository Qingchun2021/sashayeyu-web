import{_ as t}from"./plugin-vue_export-helper-c27b6911.js";import{r as o,o as l,c as i,a as s,b as a,d as p,e as c}from"./app-f6458118.js";const r={},u={href:"https://github.com/Frooodle/Stirling-PDF",target:"_blank",rel:"noopener noreferrer"};function d(k,n){const e=o("ExternalLinkIcon");return l(),i("div",null,[s("p",null,[s("a",u,[n[0]||(n[0]=a("Stirling-PDF",-1)),p(e)]),n[1]||(n[1]=a(" 基于 Web 的 PDF 文档开源工具箱，允许您对 PDF 文件执行各种操作，例如拆分合并、转换、重新组织、添加图像、旋转、压缩等。",-1))]),n[2]||(n[2]=c(`<div class="language-yaml line-numbers-mode" data-ext="yml"><pre class="language-yaml"><code><span class="token key atrule">version</span><span class="token punctuation">:</span> <span class="token string">&#39;3.3&#39;</span>
<span class="token key atrule">services</span><span class="token punctuation">:</span>
  <span class="token key atrule">stirling-pdf</span><span class="token punctuation">:</span>
    <span class="token key atrule">image</span><span class="token punctuation">:</span> frooodle/s<span class="token punctuation">-</span>pdf<span class="token punctuation">:</span>latest
    <span class="token key atrule">ports</span><span class="token punctuation">:</span>
      <span class="token punctuation">-</span> <span class="token string">&#39;8080:8080&#39;</span>
    <span class="token key atrule">volumes</span><span class="token punctuation">:</span>
      <span class="token punctuation">-</span> /location/of/trainingData<span class="token punctuation">:</span>/usr/share/tesseract<span class="token punctuation">-</span>ocr/4.00/tessdata <span class="token comment">#Required for extra OCR languages</span>
      <span class="token punctuation">-</span> /location/of/extraConfigs<span class="token punctuation">:</span>/configs 
      <span class="token comment"># - /location/of/customFiles:/customFiles/</span>
    <span class="token key atrule">environment</span><span class="token punctuation">:</span>
      <span class="token punctuation">-</span> DOCKER_ENABLE_SECURITY=false
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,1))])}const f=t(r,[["render",d],["__file","stirling-pdf.html.vue"]]);export{f as default};
