<span class="anchor" id="-publications"></span>

# Publications

<p class="publication-legend"><span><sup>*</sup> Equal contribution &nbsp;&nbsp; <sup>†</sup> Project lead</span> <span>The leading papers are <mark>highlighted</mark>.</span></p>

<div class="publication-filter" role="group" aria-label="Filter publications by research topic">
  <button class="publication-filter__button is-active" type="button" data-publication-filter="all" aria-pressed="true">All <span class="publication-filter__count" aria-hidden="true"></span></button>
  <button class="publication-filter__button" type="button" data-publication-filter="reinforcement-learning" aria-pressed="false">Reinforcement Learning <span class="publication-filter__count" aria-hidden="true"></span></button>
  <button class="publication-filter__button" type="button" data-publication-filter="data-synthesis" aria-pressed="false">Data Synthesis <span class="publication-filter__count" aria-hidden="true"></span></button>
  <button class="publication-filter__button" type="button" data-publication-filter="multimodal" aria-pressed="false">Multimodal <span class="publication-filter__count" aria-hidden="true"></span></button>
  <button class="publication-filter__button" type="button" data-publication-filter="llm-safety" aria-pressed="false">LLM Safety <span class="publication-filter__count" aria-hidden="true"></span></button>
</div>

<p id="publication-filter-status" class="screen-reader-text" aria-live="polite"></p>

<article class="paper-box paper-box--leading" data-paper-tags="reinforcement-learning">
  <div class="paper-box-image">
    <div>
      <div class="badge">arXiv 2026</div>
      <a href="https://arxiv.org/abs/2603.14473"><img src="images/paper/arxiv_aicanlearn.webp" alt="AI Can Learn Scientific Taste" width="1920" height="1049" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-tags" aria-label="Research topics">
      <li><button class="paper-tag" type="button" data-publication-filter="reinforcement-learning">Reinforcement Learning</button></li>
    </ul>
  </div>
  <div class="paper-box-text">
    <h3 class="paper-title"><a href="https://arxiv.org/abs/2603.14473">AI Can Learn Scientific Taste</a></h3>
    <div class="paper-authors-wrap">
      <p class="paper-authors" id="paper-authors-aicanlearn"><span class="paper-authors__muted">Jingqi Tong<sup>*</sup>, </span><strong>Mingzhe Li</strong><sup>*</sup><span class="paper-authors__muted">, Hangcheng Li<sup>*</sup>, Yongzhuo Yang, Yurong Mou, Weijie Ma, Zhiheng Xi, Hongji Chen, Xiaoran Liu, Qinyuan Cheng, Ming Zhang, Qiguang Chen, Weifeng Ge, Qipeng Guo, Tianlei Ying, Tianxiang Sun, Yining Zheng, Xinchi Chen, Jun Zhao, Ning Ding, Xuanjing Huang, Yugang Jiang, Xipeng Qiu</span>.</p>
      <button class="paper-authors-toggle" type="button" aria-controls="paper-authors-aicanlearn" aria-expanded="false" hidden><span class="paper-authors-toggle__label">Show all authors</span><span class="paper-authors-toggle__icon" aria-hidden="true"></span></button>
    </div>
    <div class="paper-resources">
      <a href="https://huggingface.co/papers/2603.14473"><img src="https://img.shields.io/badge/%F0%9F%A4%97%20%231%20paper%20of%20the%20month-yellow" alt="HuggingFace #1 paper of the month" loading="lazy" decoding="async"></a>
      <a href="https://github.com/tongjingqi/AI-Can-Learn-Scientific-Taste"><img src="https://img.shields.io/github/stars/tongjingqi/AI-Can-Learn-Scientific-Taste?style=social&label=Code+Stars" alt="Code Stars" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-highlights">
      <li>Introduces <strong>Reinforcement Learning from Community Feedback (RLCF)</strong>, leveraging large-scale citation data as training signals for scientific evaluation.</li>
      <li>Develops <strong>Scientific Judge</strong> (trained on 700K paper pairs) and <strong>Scientific Thinker</strong> for generating high-impact research proposals.</li>
    </ul>
  </div>
</article>

<article class="paper-box" data-paper-tags="data-synthesis">
  <div class="paper-box-image">
    <div>
      <div class="badge">ACL (Findings) 2025</div>
      <a href="https://arxiv.org/abs/2507.23440"><img src="images/paper/acl25_self-foveate.webp" alt="Self-Foveate" width="1920" height="1049" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-tags" aria-label="Research topics">
      <li><button class="paper-tag" type="button" data-publication-filter="data-synthesis">Data Synthesis</button></li>
    </ul>
  </div>
  <div class="paper-box-text">
    <h3 class="paper-title"><a href="https://arxiv.org/abs/2507.23440">Self-Foveate: Enhancing Diversity and Difficulty of Synthesized Instructions from Unsupervised Text via Multi-Level Foveation</a></h3>
    <div class="paper-authors-wrap">
      <p class="paper-authors" id="paper-authors-self-foveate"><strong>Mingzhe Li</strong><sup>†</sup><span class="paper-authors__muted">, Xin Lu, Yanyan Zhao</span>.</p>
      <button class="paper-authors-toggle" type="button" aria-controls="paper-authors-self-foveate" aria-expanded="false" hidden><span class="paper-authors-toggle__label">Show all authors</span><span class="paper-authors-toggle__icon" aria-hidden="true"></span></button>
    </div>
    <div class="paper-resources">
      <a href="https://github.com/Mubuky/self-foveate"><img src="https://img.shields.io/github/stars/Mubuky/self-foveate?style=social&label=Code+Stars" alt="Code Stars" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-highlights">
      <li>Proposes an automated <strong>LLM-driven framework</strong> named Self-Foveate for instruction synthesis from unsupervised text.</li>
      <li>Introduces a <strong>“Micro-Scatter-Macro” multi-level foveation</strong> methodology guiding LLMs to extract fine-grained and diverse information.</li>
      <li>Demonstrates <strong>superior performance</strong> across multiple unsupervised corpora and model architectures.</li>
    </ul>
  </div>
</article>

<article class="paper-box" data-paper-tags="multimodal">
  <div class="paper-box-image">
    <div>
      <div class="badge">CVPR 2026</div>
      <a href="https://arxiv.org/abs/2511.04570"><img src="images/paper/arxiv_thinkingwithvideo.webp" alt="Thinking with Video" width="1920" height="1049" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-tags" aria-label="Research topics">
      <li><button class="paper-tag" type="button" data-publication-filter="multimodal">Multimodal</button></li>
    </ul>
  </div>
  <div class="paper-box-text">
    <h3 class="paper-title"><a href="https://arxiv.org/abs/2511.04570">Thinking with Video: Video Generation as a Promising Multimodal Reasoning Paradigm</a></h3>
    <div class="paper-authors-wrap">
      <p class="paper-authors" id="paper-authors-thinking-video"><span class="paper-authors__muted">Jingqi Tong<sup>*</sup>, Yurong Mou<sup>*</sup>, Hangcheng Li<sup>*</sup>, </span><strong>Mingzhe Li</strong><sup>*</sup><span class="paper-authors__muted">, Yongzhuo Yang<sup>*</sup>, Ming Zhang, Qiguang Chen, Tianyi Liang, Xiaomeng Hu, Yining Zheng, Xinchi Chen, Jun Zhao, Xuanjing Huang, Xipeng Qiu</span>.</p>
      <button class="paper-authors-toggle" type="button" aria-controls="paper-authors-thinking-video" aria-expanded="false" hidden><span class="paper-authors-toggle__label">Show all authors</span><span class="paper-authors-toggle__icon" aria-hidden="true"></span></button>
    </div>
    <div class="paper-resources">
      <a href="https://huggingface.co/papers/2511.04570"><img src="https://img.shields.io/badge/%F0%9F%A4%97%201st%20paper%20of%20the%20month-yellow" alt="HuggingFace 1st paper of the month" loading="lazy" decoding="async"></a>
      <a href="https://github.com/tongjingqi/Thinking-with-Video"><img src="https://img.shields.io/github/stars/tongjingqi/Thinking-with-Video?style=social&label=Code+Stars" alt="Code Stars" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-highlights">
      <li>Introduces <strong>“Thinking with Video”</strong>, a new paradigm unifying visual and textual reasoning through video generation models.</li>
      <li>Develops <strong>VideoThinkBench</strong>, a reasoning benchmark for video generation models covering both vision-centric and text-centric tasks.</li>
      <li>Demonstrates that Sora-2 <strong>surpasses SOTA VLMs</strong> on several tasks.</li>
    </ul>
  </div>
</article>

<article class="paper-box" data-paper-tags="llm-safety">
  <div class="paper-box-image">
    <div>
      <div class="badge">arXiv 2026</div>
      <a href="https://arxiv.org/abs/2601.03537"><img src="images/paper/arxiv_star-s.webp" alt="STAR-S" width="1920" height="1049" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-tags" aria-label="Research topics">
      <li><button class="paper-tag" type="button" data-publication-filter="llm-safety">LLM Safety</button></li>
    </ul>
  </div>
  <div class="paper-box-text">
    <h3 class="paper-title"><a href="https://arxiv.org/abs/2601.03537">STAR-S: Improving Safety Alignment through Self-Taught Reasoning on Safety Rules</a></h3>
    <div class="paper-authors-wrap">
      <p class="paper-authors" id="paper-authors-star-s"><span class="paper-authors__muted">Di Wu, Yanyan Zhao, Xin Lu, </span><strong>Mingzhe Li</strong><span class="paper-authors__muted">, Bing Qin</span>.</p>
      <button class="paper-authors-toggle" type="button" aria-controls="paper-authors-star-s" aria-expanded="false" hidden><span class="paper-authors-toggle__label">Show all authors</span><span class="paper-authors-toggle__icon" aria-hidden="true"></span></button>
    </div>
    <div class="paper-resources">
      <a href="https://github.com/pikepokenew/STAR_S"><img src="https://img.shields.io/github/stars/pikepokenew/STAR_S?style=social&label=Code+Stars" alt="Code Stars" loading="lazy" decoding="async"></a>
    </div>
    <ul class="paper-highlights">
      <li>Proposes <strong>STAR-S</strong> (Self-TAught Reasoning based on Safety rules), a framework that integrates safety rule reasoning learning into a self-taught loop.</li>
      <li>Introduces a <strong>synergistic cycle</strong> where models reason and reflect on safety rules, then use fine-tuning to enhance safety reasoning capabilities.</li>
      <li>Demonstrates <strong>superior defense against jailbreak attacks</strong> compared to baseline models through iterative improvement of safety rule understanding.</li>
    </ul>
  </div>
</article>
