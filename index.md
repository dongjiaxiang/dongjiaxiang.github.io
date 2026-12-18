---
layout: homepage
---

<aside class="profile" aria-labelledby="name">
  <img class="portrait" src="./{{ site.avatar }}" width="800" height="1120" alt="{{ site.title }}" fetchpriority="high">
  <div class="identity">
    <h1 id="name">{{ site.title }}</h1>
    <p>{{ site.research_focus }}<br><a href="https://www.tensorworld.com/" title="TensorWorld (物原科技)">TensorWorld</a></p>
    <span class="location"><svg aria-hidden="true"><use href="#pin"/></svg>{{ site.address }}</span>
  </div>
  <div class="contacts">
    <a href="mailto:{{ site.email }}"><svg aria-hidden="true"><use href="#mail"/></svg>{{ site.email }}</a>
    <a href="{{ site.google_scholar | escape }}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#scholar"/></svg>Google Scholar<svg aria-hidden="true"><use href="#outward"/></svg></a>
    <a href="{{ site.github_link }}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg>GitHub<svg aria-hidden="true"><use href="#outward"/></svg></a>
  </div>
</aside>

<div class="content" markdown="0">
<section class="bio" aria-labelledby="bio-title">
  <h2 id="bio-title"><svg aria-hidden="true"><use href="#person"/></svg>About Me</h2>
  <p>I currently work at <a href="https://www.tensorworld.com/" title="TensorWorld (物原科技)">TensorWorld</a>, where I develop <strong>world models that serve as learned physics engines</strong> for robotics. These <a href="https://research.tensorworld.com/blog/tensororbit?lang=en">physical world simulators</a> predict how objects move, slip, or deform in response to a robot’s actions.</p>
  <p>Previously, I developed algorithms for pretraining large language models (LLMs) as part of Baidu’s <a href="https://ernie.baidu.com/">ERNIE Pre-training Team</a>.</p>
  <p>In 2025, I earned my Ph.D. in Software Engineering from <a href="https://www.tsinghua.edu.cn/">Tsinghua University</a>’s <a href="https://www.thss.tsinghua.edu.cn/">School of Software</a>, where I was advised by Prof. <a href="https://www.thss.tsinghua.edu.cn/faculty/zhangli.htm">Li Zhang</a> and Prof. <a href="https://www.thss.tsinghua.edu.cn/faculty/longmingsheng.htm">Mingsheng Long</a>. My doctoral research focused on <strong>sequence modeling and pretraining methods</strong>.</p>
</section>

{% include projects.md %}

<section id="experience" class="background" aria-labelledby="experience-title">
  <h2 id="experience-title"><svg aria-hidden="true"><use href="#scholar"/></svg>Education &amp; Experience</h2>
  <ol class="timeline">
    <li><span>Current</span><div><strong>{{ site.research_focus }} for Robotics</strong><br><a href="https://www.tensorworld.com/" title="TensorWorld (物原科技)">TensorWorld</a><br>Developing learned physics engines to simulate robot–object interactions</div></li>
    <li><span>After my Ph.D.</span><div><strong>Pretraining Algorithms for Large Language Models</strong><br><a href="https://ernie.baidu.com/">ERNIE Pre-training Team</a>, Baidu</div></li>
    <li><span>2020 – 2025</span><div><strong>Ph.D. in Software Engineering</strong><br><a href="https://www.thss.tsinghua.edu.cn/">School of Software</a>, <a href="https://www.tsinghua.edu.cn/en">Tsinghua University</a><br>Doctoral research on sequence modeling and pretraining methods</div></li>
    <li><span>2019 – 2020</span><div><strong>Research Assistant</strong><br><a href="https://nercbds.tsinghua.edu.cn/index.html">National Engineering Research Center for Big Data Software</a></div></li>
    <li><span>2018 – 2019</span><div><strong>Search Reliability Engineer</strong><br><a href="https://en.wikipedia.org/wiki/Baidu">Baidu Online Network Technology (Beijing) Co., Ltd.</a></div></li>
    <li><span>2016 – 2018</span><div><strong>M.S. in Computer Science and Technology</strong><br><a href="https://cc.nankai.edu.cn/">College of Computer Science</a>, <a href="https://www.nankai.edu.cn">Nankai University</a></div></li>
    <li><span>2012 – 2016</span><div><strong>B.S. in Software Engineering</strong><br><a href="https://ss.tiangong.edu.cn">School of Software</a>, <a href="https://www.tiangong.edu.cn/main.htm">Tianjin Polytechnic University</a></div></li>
  </ol>
</section>

<section id="awards" class="background" aria-labelledby="awards-title">
  <h2 id="awards-title"><svg aria-hidden="true"><use href="#award"/></svg>Selected Awards</h2>
  <ul class="records">
    <li><span>2023, 2024</span>Comprehensive Excellence Award of Tsinghua</li>
    <li><span>2019</span>Excellent Thesis Award for Master of Engineering, Tianjin (Top 5%)</li>
    <li><span>2015</span>Oracle Database 10g Administrator Certified Master (OCM)</li>
    <li><span>2014</span>Oracle Database 10g Administrator Certified Professional (OCP)</li>
    <li><span>2014</span>Oracle Database SQL Certified Expert</li>
  </ul>
</section>

<section id="service" class="background" aria-labelledby="service-title">
  <h2 id="service-title"><svg aria-hidden="true"><use href="#service-icon"/></svg>Academic Service</h2>
  <h3>Conference Reviewer</h3>
  <ul class="records">
    <li><span>2025</span>International Conference on Machine Learning (ICML)</li>
    <li><span>2024</span>Neural Information Processing Systems (NeurIPS)</li>
    <li><span>2023 – 2025</span>International Conference on Learning Representations (ICLR)</li>
    <li><span>2023</span>Knowledge Discovery and Data Mining (KDD)</li>
  </ul>
</section>
</div>
